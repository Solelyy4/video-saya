#!/usr/bin/env python3
"""Bina runut bunyi asli (muzik + SFX + suara dubbing) untuk filem 300 saat.

Output:
  film/audio/score.mp3      - runut bunyi akhir 300.0 s (stereo 44.1 kHz)
  film/subtitles.srt        - sari kata Bahasa Melayu (SRT)
  film/audio/timing.json    - jadual dialog (untuk rujukan)
"""
import json
import math
import os
import subprocess
import sys
import wave

import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILM = os.path.join(ROOT, "film")
AUDIO = os.path.join(FILM, "audio")
VOICES = os.path.join(AUDIO, "voices")
TMP = os.path.join(ROOT, ".audio_tmp")
os.makedirs(TMP, exist_ok=True)

SR = 44100
DUR = 300.0
N = int(SR * DUR)


def run(cmd):
    r = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    if r.returncode != 0:
        sys.stderr.write(r.stderr.decode("utf-8", "ignore")[-3000:])
        raise SystemExit("command failed: " + " ".join(cmd))
    return r.stdout


def decode(path, ch=1, sr=SR):
    raw = run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", str(ch), "-ar", str(sr), "pipe:1"])
    return np.frombuffer(raw, dtype=np.float32).astype(np.float32).copy()


def wav_write(path, data):
    pcm = np.clip(data.T, -1, 1)
    pcm = (pcm * 32767.0).astype("<i2")
    with wave.open(path, "wb") as w:
        w.setnchannels(pcm.shape[1])
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


# ---------------------------------------------------------------- dialog
PITCH = {
    "bobo": (1.12, "highpass=f=150"),
    "piko": (1.34, "aecho=0.8:0.45:28|64:0.20|0.09,tremolo=f=24:d=0.10,highpass=f=330,lowpass=f=5600"),
    "kucing": (0.86, "aecho=0.8:0.5:55:0.13,lowpass=f=5200"),
    "dino": (0.76, "aecho=0.8:0.5:95:0.20,lowpass=f=4200"),
}
PAN = {"bobo": -0.10, "piko": 0.16, "kucing": -0.22, "dino": 0.12}


def process_voice(vid, spk):
    src = os.path.join(VOICES, vid + ".mp3")
    dst = os.path.join(TMP, vid + ".wav")
    p, extra = PITCH.get(spk, (1.0, ""))
    chain = "aresample=48000,asetrate=%.0f,atempo=%.6f,aformat=channel_layouts=mono" % (48000 * p, 1.0 / p)
    if extra:
        chain += "," + extra
    run(["ffmpeg", "-y", "-v", "error", "-i", src, "-af", chain, "-ar", "48000", "-ac", "1", dst])
    y = decode(dst)
    f = int(0.008 * SR)
    if len(y) > 2 * f:
        y[:f] *= np.linspace(0, 1, f, dtype=np.float32)
        y[-f:] *= np.linspace(1, 0, f, dtype=np.float32)
    return y


def read_lines():
    lines = []
    with open(os.path.join(ROOT, "tools", "lines.tsv"), encoding="utf-8") as f:
        for row in f:
            row = row.rstrip("\n")
            if not row.strip():
                continue
            vid, spk, start, text = row.split("\t", 3)
            lines.append({"id": vid, "speaker": spk, "start": float(start), "text": text})
    return lines


def srt_time(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return "%02d:%02d:%02d,%03d" % (h, m, s, ms)


# ---------------------------------------------------------------- synth
def mf(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def note(freq, dur, kind="bell", amp=0.3):
    n = max(1, int(dur * SR))
    t = np.arange(n, dtype=np.float32) / SR
    if kind == "bell":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.42 * np.sin(2 * np.pi * freq * 2.76 * t) * np.exp(-t * 9)
             + 0.22 * np.sin(2 * np.pi * freq * 5.4 * t) * np.exp(-t * 15)) * np.exp(-t * 4.3)
        env = np.minimum(1.0, t / 0.006)
    elif kind == "pluck":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.34 * np.sin(2 * np.pi * freq * 2 * t)
             + 0.14 * np.sin(2 * np.pi * freq * 3 * t)) * np.exp(-t * 6.8)
        env = np.minimum(1.0, t / 0.005)
    elif kind == "pad":
        y = (0.50 * np.sin(2 * np.pi * freq * t)
             + 0.24 * np.sin(2 * np.pi * freq * 2.003 * t + 0.3)
             + 0.12 * np.sin(2 * np.pi * freq * 3.0 * t + 1.1)
             + 0.07 * np.sin(2 * np.pi * freq * 4.01 * t + 2.0))
        env = np.clip(np.minimum(t / 0.5, 1.0) * np.minimum((dur - t) / 0.6, 1.0), 0, 1)
        env = env * (1.0 + 0.06 * np.sin(2 * np.pi * 0.35 * t))
    elif kind == "bass":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.30 * np.sin(2 * np.pi * 2 * freq * t) * np.exp(-t * 5)
             + 0.10 * np.sin(2 * np.pi * 3 * freq * t) * np.exp(-t * 9)) * np.exp(-t * 2.4)
        env = np.minimum(1.0, t / 0.008)
    elif kind == "lead":
        y = (np.sin(2 * np.pi * freq * t)
             + 0.36 * np.sin(2 * np.pi * 2 * freq * t)
             + 0.18 * np.sin(2 * np.pi * 3 * freq * t)
             + 0.08 * np.sin(2 * np.pi * 4 * freq * t))
        env = np.minimum(1.0, t / 0.012) * np.minimum(1.0, (dur - t) / 0.05)
    else:
        y = np.sin(2 * np.pi * freq * t)
        env = np.minimum(1.0, t / 0.005)
    return (y * env * amp).astype(np.float32)


def kick(amp=0.7):
    n = int(0.24 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 42.0 + 105.0 * np.exp(-t * 36)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 15)
    return (amp * y).astype(np.float32)


def hat(amp=0.12, seed=1):
    rng = np.random.default_rng(seed)
    n = int(0.045 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    x = np.diff(x, prepend=0) * 0.8
    return (amp * x * np.exp(-t * 95)).astype(np.float32)


def snare(amp=0.32, seed=2):
    rng = np.random.default_rng(seed)
    n = int(0.16 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    x = np.diff(x, prepend=0) * 0.6 + 0.35 * np.sin(2 * np.pi * 190 * t)
    return (amp * x * np.exp(-t * 27)).astype(np.float32)


def wood(amp=0.18, freq=880.0):
    n = int(0.09 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = (np.sin(2 * np.pi * freq * t) + 0.4 * np.sin(2 * np.pi * freq * 2.43 * t)) * np.exp(-t * 46)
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


# bpm, root, scale, progression (one chord per bar), arp kind, arp steps per beat, arp gain,
# bass gain, perc pattern, pad gain, lead gain, lead octave
SPECS = [
    # 01 pintu misteri: rasa ingin tahu, lembut
    dict(bpm=96, root=60, scale="major", prog=[0, 5, 3, 4], arp="bell", steps=2, arp_g=0.30, bass_g=0.24, perc="k.h.", pad_g=0.30, lead_g=0.0),
    # 02 dunia gula-gari: ceria, bouncy
    dict(bpm=124, root=65, scale="major", prog=[0, 3, 4, 0], arp="bell", steps=4, arp_g=0.34, bass_g=0.34, perc="k.h.s.hh", pad_g=0.20, lead_g=0.13),
    # 03 donat hidup: aksi kejar-kejaran
    dict(bpm=156, root=62, scale="minor", prog=[0, 5, 6, 4], arp="pluck", steps=4, arp_g=0.32, bass_g=0.44, perc="kssksssh", pad_g=0.12, lead_g=0.14),
    # 04 lautan terapung: lapang, ajaib
    dict(bpm=84, root=67, scale="lydian", prog=[0, 1, 4, 5], arp="bell", steps=2, arp_g=0.30, bass_g=0.22, perc="....", pad_g=0.42, lead_g=0.0),
    # 05 bandar kucing: jazzy swing
    dict(bpm=108, root=69, scale="dorian", prog=[0, 2, 3, 1], arp="pluck", steps=2, arp_g=0.28, bass_g=0.36, perc="k.hs.h.", pad_g=0.18, lead_g=0.10, swing=0.16),
    # 06 perlumbaan angkasa: laju, sinematik
    dict(bpm=144, root=64, scale="minor", prog=[0, 5, 3, 6], arp="lead", steps=4, arp_g=0.26, bass_g=0.42, perc="ksshkssh", pad_g=0.22, lead_g=0.13),
    # 07 planet terbalik: pelik, lucu
    dict(bpm=110, root=71, scale="minor", prog=[0, 3, 5, 2], arp="pluck", steps=4, arp_g=0.28, bass_g=0.34, perc="k.w.k.ww", pad_g=0.16, lead_g=0.10),
    # 08 hutan cendawan: ambient tenang
    dict(bpm=76, root=69, scale="major", prog=[0, 2, 5, 4], arp="bell", steps=2, arp_g=0.30, bass_g=0.20, perc="....", pad_g=0.46, lead_g=0.0),
    # 09 naga mini: comel, main-main
    dict(bpm=116, root=72, scale="major", prog=[0, 3, 4, 0], arp="pluck", steps=4, arp_g=0.26, bass_g=0.28, perc="k.hh..h.", pad_g=0.18, lead_g=0.14),
    # 10 dunia jam: tik-tok mekanikal
    dict(bpm=120, root=62, scale="dorian", prog=[0, 3, 6, 2], arp="pluck", steps=4, arp_g=0.30, bass_g=0.30, perc="w.h.w.hh", pad_g=0.18, lead_g=0.08),
    # 11 bandar dalam air: gelembung lembut
    dict(bpm=90, root=67, scale="major", prog=[0, 4, 5, 3], arp="bell", steps=2, arp_g=0.32, bass_g=0.26, perc="..h...h.", pad_g=0.38, lead_g=0.0),
    # 12 dunia dinamik: bertenaga, berubah
    dict(bpm=128, root=60, scale="major", prog=[0, 3, 4, 5], arp="lead", steps=4, arp_g=0.26, bass_g=0.36, perc="k.hsk.hs", pad_g=0.20, lead_g=0.12),
    # 13 portal tidak stabil: tegang, glitchy
    dict(bpm=140, root=66, scale="minor", prog=[0, 5, 6, 4], arp="pluck", steps=4, arp_g=0.28, bass_g=0.42, perc="ksskskss", pad_g=0.24, lead_g=0.0),
    # 14 kepulangan epik: wira sinematik
    dict(bpm=132, root=57, scale="minor", prog=[0, 5, 6, 4], arp="lead", steps=4, arp_g=0.26, bass_g=0.42, perc="ksshkssh", pad_g=0.30, lead_g=0.18),
    # 15 plot twist: misteri lucu, penutup
    dict(bpm=100, root=60, scale="major", prog=[0, 4, 5, 0], arp="bell", steps=2, arp_g=0.28, bass_g=0.22, perc="k...w...", pad_g=0.26, lead_g=0.10),
]


def build_music():
    music = np.zeros((2, N), dtype=np.float32)
    scene_len = 20.0
    for si, sp in enumerate(SPECS):
        s0 = si * scene_len
        ns = int(scene_len * SR)
        buf = np.zeros((2, ns), dtype=np.float32)
        rng = np.random.default_rng(1000 + si)
        bpm = sp["bpm"]
        beat = 60.0 / bpm
        bar = beat * 4.0
        bars = int(math.ceil(scene_len / bar))
        root, sc, prog = sp["root"], sp["scale"], sp["prog"]
        ct = lambda d, o=0, size=3: chord_notes(root, sc, d, o, size)

        def put(y, t, gain=1.0, pan=0.0):
            i = int(t * SR)
            if i >= ns:
                return
            j = min(ns, i + len(y))
            if j <= i:
                return
            seg = y[: j - i] * gain
            gl = math.cos((pan + 1) * math.pi / 4)
            gr = math.sin((pan + 1) * math.pi / 4)
            buf[0, i:j] += seg * gl
            buf[1, i:j] += seg * gr

        for b in range(bars):
            t_bar = b * bar
            deg = prog[b % len(prog)]
            cn = ct(deg)
            # pad
            if sp["pad_g"] > 0:
                for k, m in enumerate(cn):
                    put(note(mf(m), bar * 1.05, "pad", 0.30), t_bar, sp["pad_g"], pan=-0.35 + 0.35 * k)
            # arp
            steps = sp["steps"]
            step_dur = bar / (steps * 4)
            tones = [cn[0], cn[1], cn[2], cn[0] + 12, cn[1] + 12, cn[2] + 12]
            seq = [0, 2, 1, 3, 2, 4, 3, 5] if steps == 4 else [0, 2, 1, 4, 2, 5, 3, 4]
            nsteps = steps * 4
            for st in range(nsteps):
                tt = t_bar + st * step_dur
                if tt >= scene_len - 0.05:
                    break
                if si == 12 and (st % 8 in (3, 6)) and (b % 2 == 1):
                    continue  # glitch rest
                m = tones[seq[st % 8] % len(tones)]
                if sp["arp"] == "lead":
                    y = note(mf(m + 12), step_dur * 1.6, "lead", 0.26)
                elif sp["arp"] == "pluck":
                    y = note(mf(m + 12), step_dur * 2.2, "pluck", 0.34)
                else:
                    y = note(mf(m + 12), step_dur * 3.0, "bell", 0.34)
                put(y, tt, sp["arp_g"], pan=0.28 * math.sin(st * 1.7 + b))
            # bass
            if sp["bass_g"] > 0:
                bn = [cn[0] - 24, cn[0] - 24, cn[2] - 24, cn[1] - 24]
                for q in range(4):
                    tt = t_bar + q * beat
                    if tt >= scene_len - 0.05:
                        break
                    if si in (2, 5, 12, 13):
                        put(note(mf(bn[q]), beat * 0.92, "bass", 0.5), tt, sp["bass_g"], 0.0)
                        put(note(mf(bn[q]), beat * 0.4, "bass", 0.35), tt + beat * 0.5, sp["bass_g"] * 0.6, 0.0)
                    else:
                        put(note(mf(bn[q]), beat * 1.1, "bass", 0.5), tt, sp["bass_g"], 0.0)
            # lead melody
            if sp["lead_g"] > 0:
                sc_list = SCALES[sc]
                lead_pat = [0, 4, 2, 5, 3, 4, 1, 2]
                for q in range(4):
                    tt = t_bar + q * beat
                    if tt >= scene_len - 0.05:
                        break
                    if (b + q) % 3 == 2:
                        continue
                    m = root + 12 + sc_list[lead_pat[(b * 4 + q) % len(lead_pat)] % len(sc_list)]
                    put(note(mf(m), beat * 0.85, "lead", 0.22), tt, sp["lead_g"], -0.12)
            # perc
            pat = sp["perc"]
            sw = sp.get("swing", 0.0)
            e8 = beat * 0.5
            for q in range(8):
                ch = pat[q % len(pat)]
                if ch == ".":
                    continue
                tt = t_bar + q * e8 + (sw * e8 if q % 2 == 1 else 0.0)
                if tt >= scene_len - 0.03:
                    break
                if ch == "k" and q % 2 == 0:
                    put(kick(0.65), tt, 0.62, 0.0)
                elif ch == "s":
                    put(snare(0.30, 300 + b + q), tt, 0.50, 0.05)
                elif ch == "h":
                    put(hat(0.11, 400 + b * 8 + q), tt, 0.55, 0.3 if q % 2 else -0.2)
                elif ch == "w":
                    put(wood(0.15, 760 if q % 4 == 0 else 990), tt, 0.5, 0.2)
        # scene-level fade in/out tiny
        fi = int(0.15 * SR)
        buf[:, :fi] *= np.linspace(0, 1, fi, dtype=np.float32)
        buf[:, -fi:] *= np.linspace(1, 0, fi, dtype=np.float32)
        # place into global
        g0 = int(s0 * SR)
        g1 = min(N, g0 + ns)
        music[:, g0:g1] += buf[:, : g1 - g0]
    return music


# ---------------------------------------------------------------- sfx
def env_exp(n, decay):
    t = np.arange(n, dtype=np.float32) / SR
    return np.exp(-t * decay)


def sfx_whoosh(dur=0.7, f0=300.0, f1=2400.0, seed=7):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    x = rng.standard_normal(n).astype(np.float32)
    x = np.diff(x, prepend=0)
    e = np.sin(np.pi * t / dur) ** 1.6
    sweep = np.sin(2 * np.pi * (f0 + (f1 - f0) * (t / dur) ** 1.4) * t) * 0.25
    return (x * 0.55 + sweep) * e


def sfx_portal(dur=1.4, seed=11):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    rng = np.random.default_rng(seed)
    base = (np.sin(2 * np.pi * (70 + 180 * (t / dur) ** 1.8) * t)
            + 0.5 * np.sin(2 * np.pi * (140 + 360 * (t / dur) ** 1.8) * t + 1.0))
    shimmer = np.diff(rng.standard_normal(n).astype(np.float32), prepend=0) * 0.25 * (0.5 + 0.5 * np.sin(2 * np.pi * 7 * t))
    e = np.sin(np.pi * t / dur) ** 1.3
    return (base * 0.42 + shimmer) * e


def sfx_land(amp=0.8):
    n = int(0.45 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = 46 + 90 * np.exp(-t * 18)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
    rng = np.random.default_rng(13)
    y += rng.standard_normal(n).astype(np.float32) * 0.18 * np.exp(-t * 24)
    return (amp * y).astype(np.float32)


def sfx_boing(dur=0.55, f0=280.0, f1=620.0):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = f0 + (f1 - f0) * (1 - np.exp(-t * 9)) + 28 * np.sin(2 * np.pi * 13 * t)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 5.5)
    return (0.55 * y).astype(np.float32)


def sfx_pop(freq=700.0, amp=0.5):
    n = int(0.12 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = freq * (1 + 0.8 * np.exp(-t * 40))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 34)
    return (amp * y).astype(np.float32)


def sfx_sparkle(dur=0.9, base=1568.0, amp=0.34):
    n = int(dur * SR)
    y = np.zeros(n, dtype=np.float32)
    rng = np.random.default_rng(17)
    for k in range(6):
        f = base * (1.0 + 0.25 * k + 0.06 * rng.random())
        t0 = int(k * 0.055 * SR)
        m = min(n - t0, int(0.45 * SR))
        tt = np.arange(m, dtype=np.float32) / SR
        y[t0:t0 + m] += (np.sin(2 * np.pi * f * tt) * np.exp(-tt * 11)) * amp
    return y


def sfx_bubble(f0=380.0, f1=820.0, dur=0.14, amp=0.38):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = f0 + (f1 - f0) * (t / dur) ** 0.7
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / dur) ** 0.8
    return (amp * y).astype(np.float32)


def sfx_chime(base=880.0, amp=0.34):
    return (note(base, 1.1, "bell", amp) + note(base * 1.5, 1.0, "bell", amp * 0.5)).astype(np.float32)


def sfx_tick(freq=1400.0, amp=0.34):
    return wood(amp, freq)


def sfx_tvstatic(dur=0.9, amp=0.3, seed=23):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    x = np.diff(x, prepend=0)
    e = np.minimum(1.0, t / 0.03) * np.minimum(1.0, (dur - t) / 0.08)
    return (amp * x * e).astype(np.float32)


def sfx_clink(amp=0.3):
    n = int(0.6 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    y = (np.sin(2 * np.pi * 2350 * t) + 0.6 * np.sin(2 * np.pi * 3120 * t) + 0.3 * np.sin(2 * np.pi * 4100 * t)) * np.exp(-t * 12)
    return (amp * y).astype(np.float32)


def sfx_step(amp=0.22, seed=31):
    rng = np.random.default_rng(seed)
    n = int(0.09 * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    y = np.sin(2 * np.pi * 120 * t) * 0.6 + np.diff(x, prepend=0) * 0.35
    return (amp * y * np.exp(-t * 40)).astype(np.float32)


def sfx_rocket(dur=1.6, seed=41):
    rng = np.random.default_rng(seed)
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    x = rng.standard_normal(n).astype(np.float32)
    x = np.cumsum(x) * 0.02
    x = np.diff(x, prepend=0) * 4.0
    y = x * 0.35 + np.sin(2 * np.pi * (60 + 40 * (t / dur)) * t) * 0.35
    e = np.minimum(1.0, t / 0.12) * np.minimum(1.0, (dur - t) / 0.4)
    return (y * e * 0.6).astype(np.float32)


def sfx_riser(dur=2.4, f0=160.0, f1=900.0):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.3
    y += np.sin(2 * np.pi * np.cumsum(f * 1.5) / SR) * 0.12
    e = (t / dur) ** 1.8
    return (y * e).astype(np.float32)


def sfx_zap(dur=0.3, f0=1800.0, f1=220.0, amp=0.4):
    n = int(dur * SR)
    t = np.arange(n, dtype=np.float32) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR)
    return (amp * y * np.exp(-t * 8)).astype(np.float32)


SFX_FUNCS = {
    "whoosh": sfx_whoosh, "portal": sfx_portal, "land": sfx_land, "boing": sfx_boing,
    "pop": sfx_pop, "sparkle": sfx_sparkle, "bubble": sfx_bubble, "chime": sfx_chime,
    "tick": sfx_tick, "tvstatic": sfx_tvstatic, "clink": sfx_clink, "step": sfx_step,
    "rocket": sfx_rocket, "riser": sfx_riser, "zap": sfx_zap,
}


def build_sfx():
    sfx = np.zeros((2, N), dtype=np.float32)
    events = []
    # transisi portal di setiap sempadan babak
    for si in range(1, 15):
        t = si * 20.0
        events.append((t - 0.75, "whoosh", 0.50, 0.0))
        events.append((t - 0.55, "portal", 0.46, 0.0))
        events.append((t + 0.20, "sparkle", 0.30, 0.15 if si % 2 else -0.15))
    # fail tambahan jika ada
    extra = os.path.join(ROOT, "tools", "sfx.tsv")
    if os.path.exists(extra):
        with open(extra, encoding="utf-8") as f:
            for row in f:
                row = row.strip()
                if not row or row.startswith("#"):
                    continue
                parts = row.split("\t")
                t, kind, gain, pan = float(parts[0]), parts[1], float(parts[2]), float(parts[3])
                events.append((t, kind, gain, pan))
    for i, (t, kind, gain, pan) in enumerate(events):
        fn = SFX_FUNCS.get(kind)
        if fn is None:
            print("SFX tidak dikenali:", kind, file=sys.stderr)
            continue
        y = fn()
        j0 = int(t * SR)
        if j0 < 0:
            y = y[-j0:]
            j0 = 0
        j1 = min(N, j0 + len(y))
        if j1 <= j0:
            continue
        seg = y[: j1 - j0] * gain
        gl = math.cos((pan + 1) * math.pi / 4)
        gr = math.sin((pan + 1) * math.pi / 4)
        sfx[0, j0:j1] += seg * gl
        sfx[1, j0:j1] += seg * gr
    return sfx


# ---------------------------------------------------------------- mix
def main():
    lines = read_lines()
    voices = np.zeros((2, N), dtype=np.float32)
    timing = []
    intervals = []
    for ln in lines:
        y = process_voice(ln["id"], ln["speaker"])
        dur = len(y) / SR
        ln["dur"] = dur
        ln["end"] = round(ln["start"] + dur + 0.35, 2)
        timing.append({k: ln[k] for k in ("id", "speaker", "start", "end", "text")})
        intervals.append((ln["start"], ln["start"] + dur))
        j0 = int(ln["start"] * SR)
        j1 = min(N, j0 + len(y))
        if j1 <= j0:
            continue
        seg = y[: j1 - j0] * 0.95
        pan = PAN.get(ln["speaker"], 0.0)
        voices[0, j0:j1] += seg * math.cos((pan + 1) * math.pi / 4)
        voices[1, j0:j1] += seg * math.sin((pan + 1) * math.pi / 4)
        print("  %-5s %-6s %6.2f -> %6.2f  (%4.2fs)  %s" % (ln["id"], ln["speaker"], ln["start"], ln["end"], dur, ln["text"]))
        # elak pertindihan
        if len(intervals) > 1 and ln["start"] < intervals[-2][1] + 0.1:
            print("  AMARAN: dialog bertindih:", ln["id"])
    # hadkan akhir sari kata sebelum baris seterusnya
    for i, ln in enumerate(lines):
        nxt = lines[i + 1]["start"] if i + 1 < len(lines) else DUR
        ln["end"] = min(ln["end"], nxt - 0.25, DUR - 0.2)

    # ducking mengikut dialog
    duck = np.ones(N, dtype=np.float32)
    att = int(0.28 * SR)
    for (a, b) in intervals:
        i0 = max(0, int((a - 0.30) * SR))
        i1 = min(N, int((b + 0.35) * SR))
        i2 = max(0, int(a * SR))
        i3 = min(N, int(b * SR))
        duck[i0:i2] = np.minimum(duck[i0:i2], np.linspace(1, 0.40, max(1, i2 - i0), dtype=np.float32))
        duck[i2:i3] = np.minimum(duck[i2:i3], 0.40)
        j3 = min(N, i3 + att)
        duck[i3:j3] = np.minimum(duck[i3:j3], np.linspace(0.40, 1, max(1, j3 - i3), dtype=np.float32))

    print("Menjana muzik latar...")
    music = build_music()
    print("Menjana kesan bunyi...")
    sfx = build_sfx()

    mix = voices * 0.92 + music * (duck * 0.62)[None, :] + sfx * 0.72
    # master: lembut clip + normalisasi puncak
    peak = float(np.max(np.abs(mix))) or 1.0
    if peak > 0.92:
        mix *= 0.92 / peak
    # fade masuk / keluar filem
    fi = int(0.4 * SR)
    fo = int(1.6 * SR)
    mix[:, :fi] *= np.linspace(0, 1, fi, dtype=np.float32)
    mix[:, -fo:] *= np.linspace(1, 0, fo, dtype=np.float32)

    wavp = os.path.join(TMP, "score.wav")
    wav_write(wavp, mix)
    mp3p = os.path.join(AUDIO, "score.mp3")
    run(["ffmpeg", "-y", "-v", "error", "-i", wavp, "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "44100", "-t", "300", mp3p])
    print("Ditulis:", mp3p, os.path.getsize(mp3p), "bait")

    # SRT
    with open(os.path.join(FILM, "subtitles.srt"), "w", encoding="utf-8") as f:
        for i, ln in enumerate(lines, 1):
            f.write("%d\n%s --> %s\n%s\n\n" % (i, srt_time(ln["start"]), srt_time(ln["end"]), ln["text"]))
    with open(os.path.join(AUDIO, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(timing, f, ensure_ascii=False, indent=2)
    # jadual untuk JS
    print("TIMING_JSON=" + json.dumps(timing, ensure_ascii=False))


if __name__ == "__main__":
    main()
