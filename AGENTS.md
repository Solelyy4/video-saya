# Nota untuk sesi akan datang (preferensi pengguna & pengalaman)

## Preferensi wajib pengguna
- **Resolusi lalai: 720p sahaja** untuk sebarang video baharu, melainkan pengguna meminta lain secara jelas.
  Jangan guna 4K/1080p secara lalai. Render 720p jauh lebih pantas (filem 300 saat 4K ambil ~27 min; 720p hanya beberapa minit).
- Jawab dalam Bahasa Melayu, ringkas dan jujur tentang had pipeline.
- Hantar hasil sebagai fail yang boleh dimuat turun (GitHub Release + aset video dan SRT).

## Pengalaman daripada dua filem terdahulu
- *SI BULAT* (60 s, v1.0) dan *Pengembaraan Paling Pelik di Alam Semesta* (300 s, v2.0) sudah siap.
- Guna semula pipeline sedia ada supaya lebih pantas:
  - `film/` — `index.html`, `style.css`, `core.js` (watak Bobo/Piko/dino, dialog, zarah), `sXX.js` (satu fail satu babak), `assemble.js` (garis masa, transisi, `LINES`), `gsap.min.js` (tempatan).
  - `tools/lines.tsv` + `tools/build_audio.py` — klip TTS dalam `film/audio/voices/`, jana `score.mp3`, `subtitles.srt`, `timing.json`.
  - `.github/workflows/render-video.yml` — audio → doctor → check → snapshot → render MP4 → artifact `video`.
- Langkah pantas: tulis babak modular → dispatch snapshot (`at` diisi, `quality=draft`, `resolution=720p`) → semak lembaran sentuh → betulkan → render penuh 720p (`quality=draft` atau `high` ikut kesesuaian) → muat turun artifact → GitHub Release (aset MP4 + SRT).
- Perkara yang memecahkan `bloodmotion check`:
  - Font bukan sistem (cth. Montserrat/Nunito) menyebabkan `supported: false` → sentiasa guna `sans-serif`.
  - Jangan guna `:nth-of-type` pada adik-beradik div bercampur; beri kelas eksplisit.
  - Amaran `escaped_container` / `container_overflow` / `panel_out_of_canvas` tidak fatal; ralat sebenar (`errors`) mesti 0.
- Alatan setempat dalam sandbox Android: tiada node/python/ffmpeg — guna GitHub Actions untuk render; `sleep` + API polling untuk pantau; token di `/data/data/ai.opencode.android/cache/opencode/gh_token.json` (jangan cetak).
