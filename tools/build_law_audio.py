#!/usr/bin/env python3
"""Bina runut bunyi 3600 saat untuk filem 3D Sistem Perundangan Malaysia.

Output:
  law3d/audio/score.mp3         - runut akhir 3600 s (stereo 44.1 kHz, 160 kbps)
  law3d/audio/audio_report.json - statistik sebenar (durasi suara, kaedah TTS, dll.)
  law3d/timing.js               - masa sebenar setiap baris (s, e) dalam babak
  law3d/subtitles.srt           - sari kata Bahasa Melayu (masa global filem)

Dijana secara berperingkat (60 babak x 60 s) supaya penggunaan memori rendah.
Muzik latar prosedur mengikut mood babak, ambiens zon, kesan bunyi lembut,
ducking di bawah dialog, dan hadkan puncak.
"""
import json
import math
import os
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILM = os.path.join(ROOT, "law3d")
AUDIO = os.path.join(FILM, "audio")
VOICES = os.path.join(AUDIO, "voices")
TMP = os.path.join(ROOT, ".law_audio_tmp")
os.makedirs(TMP, exist_ok=True)
os.makedirs(AUDIO, exist_ok=True)

SR = 44100
CH_DUR = 60.0
NCH = 60
TOTAL = CH_DUR * NCH

VOICE_GAIN = 0.95
MUSIC_GAIN = 0.62
AMB_GAIN = 1.0
SFX_GAIN = 1.0
DUCK_LEVEL = 0.38


def log(*a):
    print(*a, flush=True)


def run(cmd, check=True):
    r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if check and r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "ignore")[-3000:])
        raise RuntimeError("command failed: " + " ".join(cmd))
    return r


def decode(path, ch=1, sr=SR):
    raw = run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", str(ch), "-ar", str(sr), "pipe:1"]).stdout
    return np.frombuffer(raw, dtype=np.float32).astype(np.float32).copy()


def ffprobe_duration(path):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", path])
    try:
        return float(r.stdout.decode().strip())
    except Exception:
        return 0.0


def load_film():
    with open(os.path.join(FILM, "script.js"), encoding="utf-8") as f:
        raw = f.read()
    film = json.loads(raw[raw.find("{"):raw.rfind("}") + 1])
    if len(film["chapters"]) != NCH:
        raise SystemExit("script.js: dijangka %d babak" % NCH)
    return film


def srt_time(t):
    ms = int(round(max(0.0, t) * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return "%02d:%02d:%02d,%03d" % (h, m, s, ms)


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


# =====================================================================
# SUARA
# =====================================================================
SPK_PAN = {
    "aina": -0.20, "mei": 0.08, "arjun": 0.24, "hafiz": 0.12, "prof": -0.10,
    "judge": 0.0, "judge_syariah": 0.04, "lawyer": 0.10, "mp": -0.12,
    "peniaga": 0.22, "pegawai": -0.24, "remaja": 0.14,
}


def speaker_who(ch, li):
    actors = ch["actors"]
    n = len(actors)
    if "presenter" in ch:
        p = int(ch["presenter"]) % n
        seq = [p, (p + 1) % n, p, (p + 2) % n, p, (p + 3) % n]
        sp = seq[li % len(seq)]
    else:
        sp = li % n
    return actors[sp]["who"]


def load_voice(ln, stats):
    lid = ln["id"]
    path = os.path.join(VOICES, lid + ".mp3")
    if not os.path.exists(path):
        raise SystemExit("Klip suara tiada: " + path)
    y = decode(path)
    if len(y) < int(0.2 * SR):
        raise SystemExit("Klip suara terlalu pendek: " + lid)
    # buang senyap depan/belakang
    pk = float(np.max(np.abs(y))) or 1.0
    thr = max(0.0025, pk * 0.018)
    idx = np.where(np.abs(y) > thr)[0]
    if len(idx) > 100:
        a = max(0, int(idx[0]) - int(0.035 * SR))
        b = min(len(y), int(idx[-1]) + int(0.085 * SR))
        y = y[a:b]
    maxdur = max(1.0, float(ln["d"]) - 0.30)
    dur = len(y) / float(SR)
    tempo = 1.0
    if dur > maxdur * 1.005:
        tempo = min(1.32, dur / maxdur)
        n2 = max(2, int(len(y) / tempo))
        y = np.interp(np.linspace(0, len(y) - 1, n2), np.arange(len(y)), y).astype(np.float32)
        stats["fit_tempo"] += 1
        stats["max_tempo"] = max(stats["max_tempo"], tempo)
        dur = len(y) / float(SR)
    # normalisasi aras
    pk = float(np.max(np.abs(y))) or 1.0
    y = y / pk
    act = y[np.abs(y) > 0.03]
    rms = float(np.sqrt(np.mean(act * act))) if len(act) else 0.1
    g = min(1.9, max(0.62, 0.105 / max(rms, 1e-4)))
    y = y * g
    pk = float(np.max(np.abs(y))) or 1.0
    if pk > 0.94:
        y = y * (0.94 / pk)
    f = int(0.010 * SR)
    if len(y) > 2 * f:
        y[:f] *= np.linspace(0, 1, f, dtype=np.float32)
        y[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    stats["resampled"] += 1 if tempo > 1.0 else 0
    return y.astype(np.float32), dur


# =====================================================================
# SINTESIS MUZIK
# =====================================================================
def mf(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def note(freq, dur, kind="bell", amp=0.3):
    n = max(1, int(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    if kind == "bell":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.40 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 8)
             + 0.18 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 15)) * np.exp(-t * 3.6)
        env = np.minimum(1.0, t / 0.008)
    elif kind == "pluck":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.32 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 3)
             + 0.12 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 6)) * np.exp(-t * 5.2)
        env = np.minimum(1.0, t / 0.006)
    elif kind == "pad":
        y = (0.50 * np.sin(2 * np.pi * freq * t)
             + 0.24 * np.sin(2 * np.pi * freq * 2.003 * t + 0.3)
             + 0.11 * np.sin(2 * np.pi * freq * 3.0 * t + 1.1)
             + 0.06 * np.sin(2 * np.pi * freq * 4.01 * t + 2.0))
        a = np.minimum(1.0, t / 0.55)
        r = np.clip((dur - t) / 0.65, 0.0, 1.0)
        env = a * r * (1.0 + 0.05 * np.sin(2 * np.pi * 0.31 * t + freq))
    elif kind == "bass":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.28 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 5)
             + 0.09 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 9)) * np.exp(-t * 2.2)
        env = np.minimum(1.0, t / 0.012)
    elif kind == "lead":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.32 * np.sin(2 * np.pi * 2 * freq * t)
             + 0.15 * np.sin(2 * np.pi * 3 * freq * t)
             + 0.06 * np.sin(2 * np.pi * 4 * freq * t))
        env = np.minimum(1.0, t / 0.02) * np.clip((dur - t) / 0.08, 0.0, 1.0)
    else:
        y = np.sin(2 * np.pi * freq * t)
        env = np.minimum(1.0, t / 0.005)
    return (y * env * amp).astype(np.float32)


def kick(amp=0.55):
    n = int(0.26 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 42.0 + 96.0 * np.exp(-t * 34)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14)
    return (amp * y).astype(np.float32)


def hat(amp=0.14, seed=1):
    rng = np.random.default_rng(seed)
    n = int(0.05 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    x = np.diff(x, prepend=0) * 0.8
    return (amp * x * np.exp(-t * 90)).astype(np.float32)


def wood(amp=0.4, freq=760.0):
    n = int(0.10 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = (np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.43 * t)) * np.exp(-t * 44)
    return (amp * y).astype(np.float32)


SCALES = {
    "major": [0, 2, 4, 5, 7, 9, 11],
    "minor": [0, 2, 3, 5, 7, 8, 10],
    "dorian": [0, 2, 3, 5, 7, 9, 10],
    "lydian": [0, 2, 4, 6, 7, 9, 11],
    "penta": [0, 3, 5, 7, 10],
}


def chord_notes(root, scale_name, degree, octave=0, size=3):
    sc = SCALES[scale_name]
    out = []
    for i in range(size):
        d = degree + 2 * i
        out.append(root + sc[d % len(sc)] + 12 * (d // len(sc)) + 12 * octave)
    return out


MOOD_SPECS = {
    "warm":    dict(bpm=94,  root=60, scale="major",  prog=[0, 4, 5, 3], arp="bell",  steps=2, arp_g=0.24, bass_g=0.16, perc="k...w.h.", pad_g=0.30, lead_g=0.035, swing=0.03),
    "curious": dict(bpm=100, root=62, scale="dorian", prog=[0, 3, 5, 1], arp="pluck", steps=2, arp_g=0.22, bass_g=0.17, perc="k..w..h.", pad_g=0.26, lead_g=0.045, swing=0.04),
    "solemn":  dict(bpm=74,  root=57, scale="minor",  prog=[0, 5, 3, 4], arp="bell",  steps=2, arp_g=0.20, bass_g=0.14, perc="k.....w.", pad_g=0.34, lead_g=0.0,   swing=0.0),
    "grand":   dict(bpm=86,  root=55, scale="major",  prog=[0, 3, 4, 0], arp="bell",  steps=2, arp_g=0.22, bass_g=0.20, perc="k...w...", pad_g=0.32, lead_g=0.05,  swing=0.0),
    "tense":   dict(bpm=112, root=59, scale="minor",  prog=[0, 5, 6, 4], arp="pluck", steps=2, arp_g=0.20, bass_g=0.24, perc="k.h.w.hs", pad_g=0.22, lead_g=0.035, pulse=True, swing=0.0),
    "serene":  dict(bpm=68,  root=62, scale="lydian", prog=[0, 1, 4, 5], arp="bell",  steps=2, arp_g=0.22, bass_g=0.10, perc="....w...", pad_g=0.34, lead_g=0.0,   swing=0.0),
    "hopeful": dict(bpm=92,  root=62, scale="major",  prog=[0, 3, 4, 5], arp="bell",  steps=2, arp_g=0.24, bass_g=0.17, perc="k...w.h.", pad_g=0.28, lead_g=0.08,  swing=0.03),
}


def build_music_chunk(mood, ci, dur=CH_DUR):
    spec = MOOD_SPECS.get(mood) or MOOD_SPECS["warm"]
    ns = int(round(dur * SR))
    buf = np.zeros((2, ns), dtype=np.float32)
    bpm = spec["bpm"]
    beat = 60.0 / bpm
    bar = beat * 4.0
    bars = int(math.ceil(dur / bar))
    sc_name = spec["scale"]
    sc = SCALES[sc_name]
    prog = spec["prog"]
    rot = ci % len(prog)
    prog = prog[rot:] + prog[:rot]
    root = spec["root"] + (((ci * 5) % 5) - 2)

    def put(y, t, gain=1.0, pan=0.0):
        i = int(t * SR)
        if i < 0:
            y = y[-i:]
            i = 0
        if i >= ns or len(y) == 0:
            return
        j = min(ns, i + len(y))
        if j <= i:
            return
        seg = y[: j - i] * gain
        gl = math.cos((pan + 1.0) * math.pi / 4.0)
        gr = math.sin((pan + 1.0) * math.pi / 4.0)
        buf[0, i:j] += seg * gl
        buf[1, i:j] += seg * gr

    for b in range(bars):
        t_bar = b * bar
        if t_bar >= dur - 0.05:
            break
        deg = prog[b % len(prog)]
        cn = chord_notes(root, sc_name, deg)
        # pad
        if spec["pad_g"] > 0:
            for k, m in enumerate(cn):
                put(note(mf(m), bar * 1.03, "pad", 0.30), t_bar, spec["pad_g"], -0.32 + 0.32 * k)
        # arp
        if spec["arp_g"] > 0:
            steps = spec["steps"]
            step_dur = bar / (steps * 4.0)
            tones = [cn[0], cn[1], cn[2], cn[0] + 12, cn[1] + 12, cn[2] + 12]
            seq = [0, 2, 1, 3, 2, 4, 3, 5] if steps == 2 else [0, 2, 1, 3, 2, 4, 3, 5, 1, 3, 2, 4, 3, 5, 4, 2]
            nsteps = steps * 4
            for st in range(nsteps):
                tt = t_bar + st * step_dur + (spec.get("swing", 0.0) * step_dur if st % 2 == 1 else 0.0)
                if tt >= dur - 0.08:
                    break
                m = tones[seq[st % len(seq)] % len(tones)]
                if spec["arp"] == "lead":
                    y = note(mf(m + 12), step_dur * 1.7, "lead", 0.26)
                elif spec["arp"] == "pluck":
                    y = note(mf(m + 12), step_dur * 2.4, "pluck", 0.34)
                else:
                    y = note(mf(m + 12), step_dur * 3.2, "bell", 0.32)
                put(y, tt, spec["arp_g"], 0.26 * math.sin(st * 1.7 + b + ci))
        # bass
        if spec["bass_g"] > 0:
            bn = [cn[0] - 24, cn[0] - 24, cn[2] - 24, cn[1] - 24]
            for q in range(4):
                tt = t_bar + q * beat
                if tt >= dur - 0.10:
                    break
                if spec.get("pulse"):
                    put(note(mf(bn[q]), beat * 0.92, "bass", 0.46), tt, spec["bass_g"], 0.0)
                    put(note(mf(bn[q]), beat * 0.40, "bass", 0.32), tt + beat * 0.5, spec["bass_g"] * 0.55, 0.0)
                else:
                    put(note(mf(bn[q]), beat * 1.05, "bass", 0.46), tt, spec["bass_g"], 0.0)
        # melodi lembut
        if spec["lead_g"] > 0:
            lead_pat = [0, 4, 2, 5, 3, 4, 1, 2]
            for q in range(4):
                tt = t_bar + q * beat
                if tt >= dur - 0.12:
                    break
                if (b + q + ci) % 3 == 2:
                    continue
                m = root + 12 + sc[lead_pat[(b * 4 + q + ci) % len(lead_pat)] % len(sc)]
                put(note(mf(m), beat * 0.82, "lead", 0.22), tt, spec["lead_g"], -0.14)
        # perkusi lembut
        pat = spec["perc"]
        sw = spec.get("swing", 0.0)
        e8 = beat * 0.5
        for q in range(8):
            ch = pat[q % len(pat)]
            if ch == ".":
                continue
            tt = t_bar + q * e8 + (sw * e8 if q % 2 == 1 else 0.0)
            if tt >= dur - 0.06:
                break
            if ch == "k" and q % 2 == 0:
                put(kick(0.55), tt, 0.30, 0.0)
            elif ch == "s":
                put(wood(0.5, 860.0), tt, 0.26, 0.08)
            elif ch == "h":
                put(hat(0.16, 300 + b * 8 + q + ci), tt, 0.34, 0.25 if q % 2 else -0.2)
            elif ch == "w":
                put(wood(0.42, 640.0 if q % 4 == 0 else 780.0), tt, 0.34, 0.16)
    # pudar hujung supaya peralihan babak lembut
    fi = int(0.22 * SR)
    fo = int(0.30 * SR)
    buf[:, :fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    buf[:, -fo:] *= np.linspace(1, 0, fo, dtype=np.float32)
    return buf


# =====================================================================
# AMBIENS & SFX
# =====================================================================
def noise_bed(n, cutoff, rng, hp=None, order=2):
    x = rng.standard_normal(n).astype(np.float32)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, d=1.0 / SR)
    ff = np.maximum(f, 1.0)
    H = 1.0 / np.sqrt(1.0 + (ff / float(cutoff)) ** (2 * order))
    if hp:
        r = ff / float(hp)
        H *= (r ** 1.0) / np.sqrt(1.0 + r * r)
    y = np.fft.irfft(X * H, n).astype(np.float32)
    sd = float(np.std(y)) or 1.0
    return y / sd


def bird_chirp(dur=0.34, f0=2350.0):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = f0 * (1.0 + 0.22 * np.sin(2 * np.pi * 10.5 * t)) * (1.0 + 0.16 * np.sin(2 * np.pi * 3.3 * t + 0.4))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.1 * np.exp(-t * 2.0)
    return (y * e).astype(np.float32)


def make_ambience(zone, ci, ns, rng):
    t = np.arange(ns, dtype=np.float32) / SR
    L = np.zeros(ns, dtype=np.float32)
    R = np.zeros(ns, dtype=np.float32)

    def add(y, gain=1.0):
        nonlocal L, R
        L += y[:ns] * gain
        R += y[:ns] * gain

    outdoor = zone in ("campus", "kampung", "borneo")
    if outdoor:
        slow = 0.55 + 0.28 * np.sin(2 * np.pi * 0.065 * t + ci) + 0.14 * np.sin(2 * np.pi * 0.17 * t + 1.2)
        bl = noise_bed(ns, 480, rng) * slow
        br = noise_bed(ns, 480, rng) * slow
        L += bl * 0.032
        R += br * 0.032
        if zone == "borneo":
            flow = 0.5 + 0.3 * np.sin(2 * np.pi * 0.11 * t + 0.7)
            L += noise_bed(ns, 1500, rng, hp=250) * flow * 0.024
            R += noise_bed(ns, 1500, rng, hp=250) * flow * 0.024
        # burung
        nb = 4 + int(rng.integers(0, 4))
        for k in range(nb):
            tt = float(rng.uniform(1.0, CH_DUR - 1.5))
            f0 = float(rng.uniform(1950, 2950))
            ch = bird_chirp(dur=float(rng.uniform(0.22, 0.42)), f0=f0) * float(rng.uniform(0.03, 0.055))
            i = int(tt * SR)
            pan = float(rng.uniform(-0.55, 0.55))
            gl = math.cos((pan + 1) * math.pi / 4)
            gr = math.sin((pan + 1) * math.pi / 4)
            j = min(ns, i + len(ch))
            if j > i:
                L[i:j] += ch[: j - i] * gl * 1.2
                R[i:j] += ch[: j - i] * gr * 1.2
    elif zone == "city":
        slow = 0.6 + 0.25 * np.sin(2 * np.pi * 0.09 * t + 0.4) + 0.12 * np.sin(2 * np.pi * 0.23 * t)
        L += noise_bed(ns, 260, rng) * slow * 0.040
        R += noise_bed(ns, 260, rng) * slow * 0.040
        hum = (0.5 * np.sin(2 * np.pi * 55 * t) + 0.25 * np.sin(2 * np.pi * 110 * t + 0.6)) * 0.008
        L += hum
        R += hum
        for k in range(2):
            tt = float(rng.uniform(4.0, CH_DUR - 4.0))
            ch = bird_chirp(dur=0.3, f0=float(rng.uniform(2000, 2800))) * 0.020
            i = int(tt * SR)
            pan = float(rng.uniform(-0.5, 0.5))
            j = min(ns, i + len(ch))
            if j > i:
                L[i:j] += ch[: j - i] * (0.5 - 0.3 * pan)
                R[i:j] += ch[: j - i] * (0.5 + 0.3 * pan)
    elif zone == "port":
        swell = 0.45 + 0.32 * np.sin(2 * np.pi * 0.17 * t + ci * 0.7) + 0.14 * np.sin(2 * np.pi * 0.07 * t + 2.0)
        L += noise_bed(ns, 520, rng) * swell * 0.070
        R += noise_bed(ns, 520, rng) * swell * 0.070
        L += noise_bed(ns, 320, rng) * 0.022
        R += noise_bed(ns, 320, rng) * 0.022
    elif zone == "syariah":
        L += noise_bed(ns, 180, rng) * 0.020
        R += noise_bed(ns, 180, rng) * 0.020
        ft = 0.6 + 0.25 * np.sin(2 * np.pi * 0.4 * t) + 0.1 * np.sin(2 * np.pi * 1.3 * t + 0.5)
        L += noise_bed(ns, 2400, rng, hp=600) * ft * 0.018
        R += noise_bed(ns, 2400, rng, hp=600) * ft * 0.018
    elif zone == "parliament":
        L += noise_bed(ns, 170, rng) * 0.026
        R += noise_bed(ns, 170, rng) * 0.026
        hum = np.sin(2 * np.pi * 50 * t) * 0.005
        L += hum
        R += hum
    elif zone == "court":
        L += noise_bed(ns, 160, rng) * 0.022
        R += noise_bed(ns, 160, rng) * 0.022
        hum = np.sin(2 * np.pi * 50 * t) * 0.004
        L += hum
        R += hum
    else:  # library
        L += noise_bed(ns, 200, rng) * 0.018
        R += noise_bed(ns, 200, rng) * 0.018
    f = int(0.30 * SR)
    L[:f] *= np.linspace(0, 1, f, dtype=np.float32)
    R[:f] *= np.linspace(0, 1, f, dtype=np.float32)
    L[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    R[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    return np.stack([L, R], axis=0).astype(np.float32)


def sfx_whoosh(dur=0.85, f0=260.0, f1=2100.0, seed=7):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    x = np.diff(rng.standard_normal(n).astype(np.float32), prepend=0)
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(n, d=1.0 / SR)
    H = 1.0 / (1.0 + (f / 1800.0) ** 2)
    x = np.fft.irfft(X * H, n).astype(np.float32)
    e = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.7
    sweep = np.sin(2 * np.pi * (f0 + (f1 - f0) * (t / dur) ** 1.3) * t) * 0.22
    return ((x * 0.5 + sweep) * e).astype(np.float32)


def sfx_chime(base=784.0, amp=0.22):
    notes = [
        note(base, 1.4, "bell", amp),
        note(base * 1.5, 1.4, "bell", amp * 0.55),
        note(base * 2.0, 1.2, "bell", amp * 0.28),
    ]
    out = np.zeros(max(len(x) for x in notes), dtype=np.float32)
    for x in notes:
        out[:len(x)] += x
    return out.astype(np.float32)


def sfx_gavel(seed=11):
    rng = np.random.default_rng(seed)
    n = int(0.30 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    thud = np.sin(2 * np.pi * 118 * t) * np.exp(-t * 22)
    click = np.diff(rng.standard_normal(n).astype(np.float32), prepend=0) * np.exp(-t * 70) * 0.5
    return (0.34 * (thud + click)).astype(np.float32)


def sfx_token(freq=880.0, amp=0.16):
    return wood(amp, freq)


def place_sfx(buf, y, t, gain=1.0, pan=0.0):
    i = int(t * SR)
    ns = buf.shape[1]
    if i < 0:
        y = y[-i:]
        i = 0
    if i >= ns or len(y) == 0:
        return
    j = min(ns, i + len(y))
    seg = y[: j - i] * gain
    gl = math.cos((pan + 1) * math.pi / 4)
    gr = math.sin((pan + 1) * math.pi / 4)
    buf[0, i:j] += seg * gl
    buf[1, i:j] += seg * gr


def build_sfx_chunk(ch, ci, ns):
    buf = np.zeros((2, ns), dtype=np.float32)
    rng = np.random.default_rng(5000 + ci)
    # loceng lembut di awal babak (selepas babak pertama)
    if ci > 0:
        place_sfx(buf, sfx_chime(784.0 + 40.0 * (ci % 4), 0.11), 0.35, 1.0, 0.0)
    # whoosh peralihan di hujung babak
    place_sfx(buf, sfx_whoosh(0.95, 240.0, 1800.0 + 200.0 * (ci % 3), 900 + ci), 59.18, 0.85, 0.0)
    # isyarat kad maklumat
    for card in ch.get("cards") or []:
        t0 = max(0.4, float(card["t"]) - 0.12)
        place_sfx(buf, sfx_token(980.0 if card.get("kind") != "table" else 820.0, 0.15), t0, 0.9, 0.2)
        place_sfx(buf, sfx_token(1320.0, 0.10), t0 + 0.09, 0.8, 0.24)
    # ketukan kayu hakim (babak mahkamah dengan hakim)
    who_list = [a.get("who") for a in ch.get("actors") or []]
    if ("judge" in who_list or "judge_syariah" in who_list) and ch.get("zone") in ("court", "syariah"):
        place_sfx(buf, sfx_gavel(700 + ci), 0.98, 0.62, 0.0)
        place_sfx(buf, sfx_gavel(701 + ci), 1.26, 0.52, 0.0)
    # pembuka & penutup
    if ci == 0:
        for k, m in enumerate((60, 64, 67, 72)):
            place_sfx(buf, note(mf(m + 12), 1.8, "bell", 0.20), 0.85 + k * 0.24, 0.9, -0.2 + 0.13 * k)
        place_sfx(buf, sfx_whoosh(1.1, 200.0, 1500.0, 4242), 0.1, 0.5, 0.0)
    if ci == NCH - 1:
        for k, m in enumerate((60, 64, 67, 72, 76)):
            place_sfx(buf, note(mf(m + 12), 2.6, "bell", 0.22), 56.95 + k * 0.16, 0.95, -0.24 + 0.12 * k)
    return buf


def duck_curve(ns, spans):
    duck = np.ones(ns, dtype=np.float32)
    for (a, b) in spans:
        i0 = max(0, int((a - 0.28) * SR))
        i2 = max(0, int(a * SR))
        i3 = min(ns, int(b * SR))
        i1 = min(ns, int((b + 0.33) * SR))
        if i2 > i0:
            duck[i0:i2] = np.minimum(duck[i0:i2], np.linspace(1.0, DUCK_LEVEL, i2 - i0, dtype=np.float32))
        if i3 > i2:
            duck[i2:i3] = np.minimum(duck[i2:i3], DUCK_LEVEL)
        if i1 > i3:
            duck[i3:i1] = np.minimum(duck[i3:i1], np.linspace(DUCK_LEVEL, 1.0, i1 - i3, dtype=np.float32))
    return duck


# =====================================================================
# UTAMA
# =====================================================================
def main():
    film = load_film()
    wav_path = os.path.join(TMP, "score.wav")
    w = wave.open(wav_path, "wb")
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)

    timing = {}
    timing_order = []
    srt_entries = []
    report = {
        "sample_rate": SR, "channels": 2, "duration_target": TOTAL,
        "chapters": NCH, "lines": 0, "voice_seconds": 0.0, "en_seconds": 0.0, "ms_seconds": 0.0,
        "music_seconds": 0.0, "moods": {},
    }
    vstats = {"fit_tempo": 0, "resampled": 0, "max_tempo": 0.0}
    peak_global = 0.0
    sum_sq = 0.0
    ns = int(round(CH_DUR * SR))

    for ci, ch in enumerate(film["chapters"]):
        lines = ch["lines"]
        voices = np.zeros((2, ns), dtype=np.float32)
        spans = []
        chapter_times = []
        prev_e = 0.0
        for li, ln in enumerate(lines):
            y, dur = load_voice(ln, vstats)
            s = float(ln["s"])
            next_s = float(lines[li + 1]["s"]) if li + 1 < len(lines) else CH_DUR + 1.6
            e = min(s + dur + 0.42, next_s - 0.25, 59.82)
            e = round(max(s + 0.8, e), 2)
            if s < prev_e + 0.15:
                log("  AMARAN bertindih: %s (s=%.2f, prev_e=%.2f)" % (ln["id"], s, prev_e))
            prev_e = e
            timing[ln["id"]] = {"s": round(s, 2), "e": e}
            timing_order.append(ln["id"])
            g_start = ci * CH_DUR + s
            g_end = ci * CH_DUR + e
            chapter_times.append((g_start, g_end, ln["sub"]))
            who = speaker_who(ch, li)
            pan = SPK_PAN.get(who, 0.0)
            i0 = int(s * SR)
            i1 = min(ns, i0 + len(y))
            if i1 > i0:
                seg = y[: i1 - i0] * 0.92
                voices[0, i0:i1] += seg * math.cos((pan + 1) * math.pi / 4)
                voices[1, i0:i1] += seg * math.sin((pan + 1) * math.pi / 4)
            spans.append((s, s + dur))
            report["lines"] += 1
            report["voice_seconds"] += dur
            if ln["v"] == "en":
                report["en_seconds"] += dur
            else:
                report["ms_seconds"] += dur
            report["moods"][ch["mood"]] = report["moods"].get(ch["mood"], 0) + 1

        mood = ch.get("mood", "warm")
        music = build_music_chunk(mood, ci)
        if music.shape[1] != ns:
            m2 = np.zeros((2, ns), dtype=np.float32)
            k = min(ns, music.shape[1])
            m2[:, :k] = music[:, :k]
            music = m2
        rng = np.random.default_rng(9000 + ci)
        amb = make_ambience(ch.get("zone", "campus"), ci, ns, rng)
        sfx = build_sfx_chunk(ch, ci, ns)
        duck = duck_curve(ns, spans)

        mix = (voices * VOICE_GAIN
               + music * (MUSIC_GAIN * duck)[None, :]
               + amb * (AMB_GAIN * (0.72 + 0.28 * duck))[None, :]
               + sfx * SFX_GAIN)
        # pudar masuk filem & pudar keluar filem
        if ci == 0:
            f = int(0.6 * SR)
            mix[:, :f] *= np.linspace(0, 1, f, dtype=np.float32)
        if ci == NCH - 1:
            f = int(2.0 * SR)
            mix[:, -f:] *= np.linspace(1, 0, f, dtype=np.float32)
        # hadkan puncak & lembut klip
        pk = float(np.max(np.abs(mix))) or 1.0
        peak_global = max(peak_global, pk)
        if pk > 0.97:
            mix *= 0.97 / pk
        sum_sq += float(np.sum(mix.astype(np.float64) ** 2))
        pcm = (np.clip(mix.T, -1.0, 1.0) * 32767.0).astype("<i2")
        w.writeframes(pcm.tobytes())
        srt_entries.extend(chapter_times)
        report["music_seconds"] += CH_DUR
        if (ci + 1) % 5 == 0 or ci == 0 or ci == NCH - 1:
            log("  babak %2d/%d siap: mood=%s zone=%s (puncak tempatan %.3f)" % (ci + 1, NCH, mood, ch.get("zone"), pk))

    w.close()
    log("WAV ditulis: %.1f MB" % (os.path.getsize(wav_path) / 1e6))

    # --- law3d/timing.js ---
    ordered = {k: timing[k] for k in timing_order}
    with open(os.path.join(FILM, "timing.js"), "w", encoding="utf-8") as f:
        f.write("window.LAW_TIMING = " + json.dumps(ordered, ensure_ascii=False, separators=(",", ":")) + ";\n")

    # --- law3d/subtitles.srt ---
    with open(os.path.join(FILM, "subtitles.srt"), "w", encoding="utf-8") as f:
        for i, (a, b, text) in enumerate(srt_entries, 1):
            f.write("%d\n%s --> %s\n%s\n\n" % (i, srt_time(a), srt_time(b), wrap_text(text, 78)))

    # --- law3d/audio/score.mp3 ---
    mp3_path = os.path.join(AUDIO, "score.mp3")
    run(["ffmpeg", "-y", "-v", "error", "-i", wav_path, "-codec:a", "libmp3lame", "-b:a", "160k",
         "-ar", str(SR), "-ac", "2", "-t", str(int(TOTAL)), mp3_path])
    mp3_dur = ffprobe_duration(mp3_path)
    log("MP3 ditulis: %s (%.1f MB, %.2f s)" % (mp3_path, os.path.getsize(mp3_path) / 1e6, mp3_dur))

    # --- laporan ---
    report["voice_seconds"] = round(report["voice_seconds"], 1)
    report["en_seconds"] = round(report["en_seconds"], 1)
    report["ms_seconds"] = round(report["ms_seconds"], 1)
    report["voice_total_with_gaps"] = 0.0
    report["mix_peak_before_limit"] = round(peak_global, 4)
    report["mix_rms_overall"] = round(math.sqrt(sum_sq / (ns * NCH * 2)), 4)
    report["fit_tempo_count"] = vstats["fit_tempo"]
    report["fit_tempo_max"] = round(vstats["max_tempo"], 3)
    report["score_mp3_bytes"] = os.path.getsize(mp3_path)
    report["score_mp3_duration"] = round(mp3_dur, 2)
    report["subtitle_entries"] = len(srt_entries)
    report["timing_entries"] = len(ordered)
    report["first_subtitle"] = [round(srt_entries[0][0], 2), round(srt_entries[0][1], 2)]
    report["last_subtitle"] = [round(srt_entries[-1][0], 2), round(srt_entries[-1][1], 2)]
    # gabung laporan suara jika ada
    vr = os.path.join(AUDIO, "voices_report.json")
    if os.path.exists(vr):
        try:
            with open(vr, encoding="utf-8") as f:
                vrep = json.load(f)
            report["tts_methods"] = vrep.get("methods")
            report["tts_clips"] = vrep.get("total_clips")
        except Exception:
            pass
    with open(os.path.join(AUDIO, "audio_report.json"), "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=1)
    log("LAPORAN: " + json.dumps({k: report[k] for k in ("lines", "voice_seconds", "en_seconds", "ms_seconds",
                                                           "tts_methods", "mix_peak_before_limit", "mix_rms_overall",
                                                           "score_mp3_duration", "fit_tempo_count", "fit_tempo_max")},
                                  ensure_ascii=False))


if __name__ == "__main__":
    main()
