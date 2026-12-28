#!/usr/bin/env python3
"""Jana klip suara neural (edge-tts) untuk filem 3D Sistem Perundangan Malaysia.

Mod:
  python3 tools/gen_tts.py                - jana semua klip -> law3d/audio/voices/<id>.mp3
  python3 tools/gen_tts.py --timing-only  - hanya jana law3d/timing.js + law3d/subtitles.srt
                                            (anggaran masa dari script.js, untuk snapshot)

Suara: EN = en-US-GuyNeural, MS = ms-MY-YasminNeural (edge-tts).
Sandaran: gTTS -> espeak-ng. Setiap klip dipendekkan (rate edge-tts) supaya
muat dalam tempoh baris: maxdur = line.d - 0.55 saat.
"""
import argparse
import asyncio
import concurrent.futures
import hashlib
import json
import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
import time

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILM = os.path.join(ROOT, "law3d")
SCRIPT = os.path.join(FILM, "script.js")
AUDIO = os.path.join(FILM, "audio")
VOICES = os.path.join(AUDIO, "voices")
MANIFEST = os.path.join(VOICES, "manifest.json")
REPORT = os.path.join(AUDIO, "voices_report.json")

VOICES_EDGE = {"en": "en-US-GuyNeural", "ms": "ms-MY-YasminNeural"}
GTTS_LANG = {"en": "en", "ms": "ms"}
ESPEAK_VOICE = {"en": "en-us", "ms": "ms"}
MAX_RATE = 60
MIN_RATE = -8
FIT_MARGIN = 0.55  # saat ruang untuk pernafasan/transisi


def log(*a):
    print(*a, flush=True)


def run(cmd, check=True, timeout=180):
    r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, timeout=timeout)
    if check and r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "ignore")[-2000:])
        raise RuntimeError("command failed: " + " ".join(cmd))
    return r


def load_film():
    with open(SCRIPT, encoding="utf-8") as f:
        raw = f.read()
    i = raw.find("{")
    j = raw.rfind("}")
    if i < 0 or j <= i:
        raise SystemExit("script.js: tiada objek JSON dijumpai")
    film = json.loads(raw[i:j + 1])
    return film


ZONES = {"campus", "library", "court", "parliament", "city", "kampung", "borneo", "syariah", "port"}
SKIES = {"morning", "day", "sunset", "interior"}
MOODS = {"curious", "grand", "hopeful", "serene", "solemn", "tense", "warm"}
CAMS = {"wide", "close", "ending"}
ACTORS = {"aina", "mei", "arjun", "hafiz", "prof", "judge", "judge_syariah", "lawyer", "mp",
          "peniaga", "pegawai", "remaja"}
ANIMS = {"walk", "cheer", "explain", "point", "argue", "judge"}


def validate(film):
    errs = []
    chs = film.get("chapters", [])
    if len(chs) != 60:
        errs.append("jumlah babak %d (mesti 60)" % len(chs))
    seen = set()
    n_lines = 0
    for i, ch in enumerate(chs):
        if ch.get("id") != i:
            errs.append("babak %d: id=%r" % (i, ch.get("id")))
        if ch.get("zone") not in ZONES:
            errs.append("babak %d: zone=%r" % (i, ch.get("zone")))
        if ch.get("sky") not in SKIES:
            errs.append("babak %d: sky=%r" % (i, ch.get("sky")))
        if ch.get("mood") not in MOODS:
            errs.append("babak %d: mood=%r" % (i, ch.get("mood")))
        if ch.get("cam") not in CAMS:
            errs.append("babak %d: cam=%r" % (i, ch.get("cam")))
        actors = ch.get("actors") or []
        if not actors:
            errs.append("babak %d: tiada pelakon" % i)
        whos = []
        for a in actors:
            if a.get("who") not in ACTORS:
                errs.append("babak %d: who=%r" % (i, a.get("who")))
            if a.get("anim") and a["anim"] not in ANIMS:
                errs.append("babak %d: anim=%r" % (i, a.get("anim")))
            whos.append(a.get("who"))
        if len(set(whos)) != len(whos):
            errs.append("babak %d: pelakon berulang %r" % (i, whos))
        if "presenter" in ch and not (isinstance(ch["presenter"], int) and 0 <= ch["presenter"] < len(actors)):
            errs.append("babak %d: presenter=%r" % (i, ch["presenter"]))
        prev_end = 0.0
        lines = ch.get("lines") or []
        if len(lines) not in (4, 6):
            errs.append("babak %d: %d baris" % (i, len(lines)))
        for ln in lines:
            n_lines += 1
            lid = ln.get("id")
            if not lid or lid in seen:
                errs.append("babak %d: id baris berulang/kosong %r" % (i, lid))
            seen.add(lid)
            if ln.get("v") not in ("en", "ms"):
                errs.append("babak %d %s: v=%r" % (i, lid, ln.get("v")))
            s, d = float(ln.get("s", -1)), float(ln.get("d", -1))
            if s < 1.0 and i != 0:
                errs.append("babak %d %s: s=%s terlalu awal" % (i, lid, s))
            if s < prev_end + 0.3:
                errs.append("babak %d %s: bertindih (s=%.2f prev_end=%.2f)" % (i, lid, s, prev_end))
            if s + d > 60.05:
                errs.append("babak %d %s: melebihi 60s (%.2f)" % (i, lid, s + d))
            if not ln.get("text") or not ln.get("sub"):
                errs.append("babak %d %s: text/sub kosong" % (i, lid))
            prev_end = s + d
        for c in ch.get("cards") or []:
            if not (0 <= c.get("t", -1) <= 59 and c.get("dur", 0) > 0):
                errs.append("babak %d: kad t/dur buruk %r" % (i, c.get("t")))
            k = c.get("kind")
            if k == "compare":
                for fld in ("leftTitle", "left", "rightTitle", "right"):
                    if fld not in c:
                        errs.append("babak %d: kad compare tiada %s" % (i, fld))
            elif k == "table":
                if "cols" not in c or "rows" not in c:
                    errs.append("babak %d: kad table tidak lengkap" % i)
            elif k in ("list", "flow"):
                if not c.get("items"):
                    errs.append("babak %d: kad %s tiada items" % (i, k))
            else:
                errs.append("babak %d: kind kad=%r" % (i, k))
    if errs:
        for e in errs[:40]:
            log("RALAT:", e)
        raise SystemExit("Validasi script.js gagal: %d ralat" % len(errs))
    log("Validasi script.js OK: %d babak, %d baris, %d kad" % (
        len(chs), n_lines, sum(len(c.get("cards") or []) for c in chs)))
    return chs


def wrap_text(text, width=78):
    words = text.split()
    lines, cur = [], ""
    for w in words:
        if not cur:
            cur = w
        elif len(cur) + 1 + len(w) <= width:
            cur += " " + w
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return "\n".join(lines)


def srt_time(t):
    ms = int(round(max(0.0, t) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return "%02d:%02d:%02d,%03d" % (h, m, s, ms)


def write_timing_js(timing):
    ordered = {}
    for k in sorted(timing.keys()):
        ordered[k] = timing[k]
    txt = "window.LAW_TIMING = " + json.dumps(ordered, ensure_ascii=False, separators=(",", ":")) + ";\n"
    with open(os.path.join(FILM, "timing.js"), "w", encoding="utf-8") as f:
        f.write(txt)


def write_srt(entries, path):
    """entries: list of (start_global, end_global, text)."""
    with open(path, "w", encoding="utf-8") as f:
        for i, (a, b, text) in enumerate(entries, 1):
            f.write("%d\n%s --> %s\n%s\n\n" % (i, srt_time(a), srt_time(b), wrap_text(text, 78)))


def planned_timing(film):
    timing, srt = {}, []
    for ci, ch in enumerate(film["chapters"]):
        lines = ch["lines"]
        for li, ln in enumerate(lines):
            s = float(ln["s"])
            d = float(ln["d"])
            e = s + d
            if li + 1 < len(lines):
                e = min(e, float(lines[li + 1]["s"]) - 0.25)
            e = min(e, 59.75)
            timing[ln["id"]] = {"s": round(s, 2), "e": round(e, 2)}
            srt.append((ci * 60 + s, ci * 60 + e, ln["sub"]))
    return timing, srt


def ffprobe_duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path])
    try:
        return float(r.stdout.decode().strip())
    except Exception:
        return 0.0


def clip_key(text, v):
    return hashlib.sha1((VOICES_EDGE[v] + "|" + text).encode("utf-8")).hexdigest()[:16]


def load_manifest():
    if os.path.exists(MANIFEST):
        try:
            with open(MANIFEST, encoding="utf-8") as f:
                return json.load(f)
        except Exception:
            return {}
    return {}


def save_manifest(m):
    os.makedirs(VOICES, exist_ok=True)
    tmp = MANIFEST + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(m, f, ensure_ascii=False, indent=1)
    os.replace(tmp, MANIFEST)


def _edge_call(text, voice, rate, out):
    import edge_tts
    async def _go():
        comm = edge_tts.Communicate(text, voice, rate=rate)
        await comm.save(out)
    asyncio.run(_go())


def edge_tts(text, v, rate_pct, out):
    rate = ("+%d%%" % rate_pct) if rate_pct >= 0 else ("%d%%" % rate_pct)
    last = None
    for attempt, delay in enumerate((0.0, 1.5, 3.5, 6.0)):
        if delay:
            time.sleep(delay)
        try:
            _edge_call(text, VOICES_EDGE[v], rate, out)
            if os.path.exists(out) and os.path.getsize(out) > 1500:
                return
            last = "fail kosong"
        except Exception as ex:  # noqa
            last = repr(ex)
    raise RuntimeError("edge-tts gagal: " + str(last))


def gtts_call(text, v, out):
    from gtts import gTTS
    last = None
    for attempt, delay in enumerate((0.0, 2.0, 4.0)):
        if delay:
            time.sleep(delay)
        try:
            tts = gTTS(text=text, lang=GTTS_LANG[v], slow=False)
            tts.save(out)
            if os.path.exists(out) and os.path.getsize(out) > 1000:
                return
            last = "fail kosong"
        except Exception as ex:  # noqa
            last = repr(ex)
    raise RuntimeError("gTTS gagal: " + str(last))


def espeak_call(text, v, out):
    if not shutil.which("espeak-ng"):
        raise RuntimeError("espeak-ng tidak dipasang")
    tmp = out + ".wav"
    run(["espeak-ng", "-v", ESPEAK_VOICE[v], "-s", "155", "-w", tmp, text])
    run(["ffmpeg", "-y", "-v", "error", "-i", tmp, "-codec:a", "libmp3lame", "-qscale:a", "5", out])
    try:
        os.remove(tmp)
    except OSError:
        pass
    if not os.path.exists(out) or os.path.getsize(out) < 1000:
        raise RuntimeError("espeak-ng menghasilkan fail kosong")


def synth_one(task):
    """Satu klip: cuba edge-tts (rate 0 -> rate dipercepat), gTTS, espeak-ng."""
    lid, v, text, budget = task
    dst = os.path.join(VOICES, lid + ".mp3")
    tmp = os.path.join(VOICES, lid + ".part.mp3")
    info = {"method": "edge-tts", "rate": 0, "duration": 0.0, "budget": round(budget, 2)}
    try:
        if os.path.exists(tmp):
            os.remove(tmp)
        edge_tts(text, v, 0, tmp)
        dur = ffprobe_duration(tmp)
        rate = 0
        if dur > budget:
            # kira rate baharu daripada durasi sebenar
            rate = int(math.ceil((dur / budget - 1.0) * 100.0)) + 3
            rate = max(1, min(MAX_RATE, rate))
            os.remove(tmp)
            edge_tts(text, v, rate, tmp)
            dur2 = ffprobe_duration(tmp)
            log("  [rate] %-6s %s  %.2fs -> %.2fs (rate +%d%%, budget %.2fs)" % (lid, v, dur, dur2, rate, budget))
            dur = dur2
            info["rate"] = rate
        os.replace(tmp, dst)
        info["duration"] = round(dur, 3)
        return lid, info
    except Exception as ex:
        log("  [edge-tts gagal] %s: %s" % (lid, str(ex)[:160]))
        try:
            if os.path.exists(tmp):
                os.remove(tmp)
        except OSError:
            pass
    # fallback gTTS
    try:
        gtts_call(text, v, tmp)
        dur = ffprobe_duration(tmp)
        os.replace(tmp, dst)
        info["method"] = "gtts"
        info["rate"] = 0
        info["duration"] = round(dur, 3)
        log("  [gTTS] %s %.2fs" % (lid, dur))
        return lid, info
    except Exception as ex:
        log("  [gTTS gagal] %s: %s" % (lid, str(ex)[:160]))
        try:
            if os.path.exists(tmp):
                os.remove(tmp)
        except OSError:
            pass
    # fallback espeak-ng
    espeak_call(text, v, tmp)
    dur = ffprobe_duration(tmp)
    os.replace(tmp, dst)
    info["method"] = "espeak-ng"
    info["rate"] = 0
    info["duration"] = round(dur, 3)
    log("  [espeak-ng] %s %.2fs" % (lid, dur))
    return lid, info


def generate_all(film, workers=8, force=False):
    os.makedirs(VOICES, exist_ok=True)
    manifest = load_manifest()
    tasks = []
    skipped = 0
    for ci, ch in enumerate(film["chapters"]):
        for ln in ch["lines"]:
            lid, v, text = ln["id"], ln["v"], ln["text"]
            budget = max(1.2, float(ln["d"]) - FIT_MARGIN)
            key = clip_key(text, v)
            dst = os.path.join(VOICES, lid + ".mp3")
            m = manifest.get(lid)
            if (not force) and m and m.get("key") == key and os.path.exists(dst) and os.path.getsize(dst) > 1000:
                skipped += 1
                continue
            tasks.append((lid, v, text, budget, key))

    log("Klip perlu dijana: %d, guna semula cache: %d" % (len(tasks), skipped))
    results = {}
    t0 = time.time()
    if tasks:
        fut = {}
        with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
            for lid, v, text, budget, key in tasks:
                future = ex.submit(synth_one, (lid, v, text, budget))
                fut[future] = (lid, key)
            done = 0
            for f in concurrent.futures.as_completed(fut):
                lid, key = fut[f]
                try:
                    lid2, info = f.result()
                except Exception as ex:  # noqa
                    log("  [GAGAL TOTAL] %s: %s" % (lid, ex))
                    results[lid] = {"key": key, "method": "FAILED", "duration": 0.0}
                    continue
                info["key"] = key
                results[lid] = info
                done += 1
                if done % 20 == 0 or done == len(tasks):
                    log("  siap %d/%d (%.0fs)" % (done, len(tasks), time.time() - t0))
    for lid, info in results.items():
        manifest[lid] = info
    save_manifest(manifest)

    # laporan
    rep = {"total_clips": 0, "methods": {}, "en_seconds": 0.0, "ms_seconds": 0.0, "total_seconds": 0.0, "clips": {}}
    failed = []
    for ch in film["chapters"]:
        for ln in ch["lines"]:
            lid, v = ln["id"], ln["v"]
            m = manifest.get(lid)
            dst = os.path.join(VOICES, lid + ".mp3")
            if not m or not os.path.exists(dst) or m.get("method") == "FAILED":
                failed.append(lid)
                continue
            dur = ffprobe_duration(dst)
            rep["clips"][lid] = {"v": v, "method": m.get("method"), "rate": m.get("rate", 0),
                                 "duration": round(dur, 3), "budget": round(float(ln["d"]) - FIT_MARGIN, 2)}
            rep["total_clips"] += 1
            rep["methods"][m.get("method", "?")] = rep["methods"].get(m.get("method", "?"), 0) + 1
            rep["total_seconds"] += dur
            if v == "en":
                rep["en_seconds"] += dur
            else:
                rep["ms_seconds"] += dur
    rep["en_seconds"] = round(rep["en_seconds"], 1)
    rep["ms_seconds"] = round(rep["ms_seconds"], 1)
    rep["total_seconds"] = round(rep["total_seconds"], 1)
    rep["failed"] = failed
    with open(REPORT, "w", encoding="utf-8") as f:
        json.dump(rep, f, ensure_ascii=False, indent=1)
    log("TTS siap: %d klip, kaedah=%s, EN=%.0fs, MS=%.0fs, jumlah=%.0fs" % (
        rep["total_clips"], rep["methods"], rep["en_seconds"], rep["ms_seconds"], rep["total_seconds"]))
    if failed:
        log("KLIP GAGAL:", failed)
        raise SystemExit("TTS gagal untuk %d klip" % len(failed))
    return rep


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--timing-only", action="store_true")
    ap.add_argument("--workers", type=int, default=8)
    ap.add_argument("--force", action="store_true")
    args = ap.parse_args()

    film = load_film()
    validate(film)

    if args.timing_only:
        timing, srt = planned_timing(film)
        write_timing_js(timing)
        write_srt(srt, os.path.join(FILM, "subtitles.srt"))
        log("Mod timing-only: law3d/timing.js (%d baris) + law3d/subtitles.srt ditulis (anggaran)." % len(timing))
        return

    if not shutil.which("ffmpeg") or not shutil.which("ffprobe"):
        raise SystemExit("ffmpeg/ffprobe diperlukan")
    generate_all(film, workers=max(1, args.workers), force=args.force)


if __name__ == "__main__":
    main()
