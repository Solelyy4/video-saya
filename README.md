# Filem animasi bloodmotion (HTML → MP4)

Projek filem [bloodmotion](https://github.com/bikinmotion/bloodmotion) 0.5.0: halaman HTML + CSS + GSAP
dirender terus menjadi `film.mp4` tanpa pelayar.

## Filem utama — *Misi Rahsia Kampung Seri Embun*

- **600 saat (10 minit)**, 16:9, **720p (1280×720) 60 fps**, H.264 + audio stereo.
- **20 babak** (30 saat setiap satu) mengikut papan cerita: Pagi di Kampung, Objek Misteri, Robot KIKO,
  Isyarat dari Bengkel, Bengkel Tok Rahim, Makmal Rahsia, Mesin Kristal, Sarung Tangan Ajaib, Kristal
  Tenaga, Larian ke Dusun, Dusun Durian, Jambatan Kayu, Gua Tersembunyi, Robot Penjaga, Mod Hiburan,
  Kawan Lama, Perlumbaan Pulang, Misi Terakhir, Kampung Kembali Normal, Roti Canai & Plot Twist.
- **Watak:** Amir (baju hijau, seluar kelabu, kasut putih), Sara (tudung ungu muda, jaket biru),
  Danial (baju oren, cermin mata bulat, beg serong), KIKO (robot heksagon putih terapung, mata biru),
  Tok Rahim (misai putih, bekas jurutera), Robot Penjaga, Monyet dan Mak Cik Timah.
- **Dubbing Bahasa Melayu** (63 dialog, tiada pertindihan), **sari kata** putih beroutline hitam di bawah
  tengah (maksimum 2 baris) + fail **SRT** berasingan (`film/subtitles.srt`).
- **Muzik latar + SFX** asli yang dijana secara prosedur oleh `tools/build_audio.py` (numpy/ffmpeg).
- Skrip babak, garis masa, dan gaya ada dalam `film/`:
  - `index.html`, `style.css`, `core.js` (watak & pembantu), `assemble.js` (dialog, transisi, garis masa)
  - `s01.js`–`s20.js` (satu fail setiap babak), `audio/voices/*.mp3` (63 klip suara)
- `tools/lines.tsv` — senarai 63 dialog; `tools/sfx.tsv` — senarai kesan bunyi;
  `tools/build_audio.py` — bina runut bunyi, SRT dan `timing.json`.
- `.github/workflows/render-video.yml` — bina audio, semak filem (`bloodmotion check`), rakam lembaran
  pratonton, render MP4 dan muat naik artifak `video` (`film.mp4`, `check.json`, `snapshot.json`,
  `review/`, `subtitles.srt`).

### Muat turun

Hasil render 720p dimuat naik sebagai aset **GitHub Release**:
<https://github.com/Solelyy4/video-saya/releases/latest>

- `Misi_Rahsia_Kampung_Seri_Embun_720p.mp4` — filem penuh 600 saat
- `Subtitle_Bahasa_Melayu.srt` — sari kata Bahasa Melayu (63 dialog)

### Render semula di GitHub Actions

Tab **Actions → Render video (bloodmotion) → Run workflow**:

- `quality`: `high` (akhir) atau `draft` (cepat)
- `resolution`: `720p` (lalai, disyorkan), `1080p`, atau `4k`
- `start` / `end`: potong julat saat tertentu (pilihan)
- `at`: rakam snapshot pada saat tertentu sahaja, cth. `3,10,16` (tidak render MP4)

Push yang mengubah `film/**`, `tools/**` atau workflow akan menjalankan semakan + audio + snapshot
sahaja (render MP4 penuh hanya melalui *workflow_dispatch* atau mesej commit `[render]`).

### Nota jujur tentang hasil

- Visual ialah animasi **2.5D kartun** (HTML/CSS/GSAP: gradien, bayang, perspektif, lapisan parallax,
  squash & stretch) — bukan 3D ray-traced atau motion blur sebenar.
- Suara dubbing ialah **TTS sintetik**; penyegerakan bibir adalah anggaran mengikut tempoh klip.
- Sari kata guna **font sans-serif sistem** kerana enjin render tiada font Montserrat/Nunito.
- Render 720p dipilih kerana lebih pantas; `bloodmotion check` melaporkan `ok: true` dengan 0 ralat.

## Ujian 3D WebGL sebenar (10 saat) — Release v3.1

- Folder `test3d/` (`index.html` + `three.min.js` r128) — babak 3D **Three.js/WebGL** sebenar:
  warung kampung, pokok low-poly, bukit, matahari terbenam, lampu, zarah api; watak Amir, Sara,
  Danial dan robot KIKO dibina daripada primitif 3D dengan bayang sebenar, kamera mengorbit 3D.
- Render melalui `.github/workflows/test-3d.yml` (`bloodmotion check test3d/` → snapshot →
  `bloodmotion render test3d/ -o test3d.mp4 --resolution 720p --fps 60`).
- Keputusan: 1280×720, 60 fps, 600 bingkai, 10 saat, H.264 (tanpa audio); `check` = `ok: true`,
  0 ralat, 0 amaran, `unsupported: []`; render kualiti `high` 720p ambil **~75 saat** di runner CPU
  GitHub Actions (SwiftShader).
- Muat turun: <https://github.com/Solelyy4/video-saya/releases/tag/v3.1>
  (`Ujian_3D_WebGL_10s_720p.mp4` + `Lembaran_Sentuh_Ujian_3D.jpg`).

## Filem penuh 3D WebGL — Release v4.0

- Folder `film3d/` ialah filem penuh **Three.js/WebGL sebenar** selama 600 saat (10 minit), 20 babak
  dan 63 dialog Bahasa Melayu. Watak, robot, warung, bengkel, hutan dan gua dibina daripada primitif
  3D low-poly dengan kamera, lampu, bayang dan zarah.
- Hasil akhir: **1280×720, 60 fps, H.264 + audio stereo**, dengan sari kata SRT berasingan.
- Render berlaku di GitHub Actions dalam **30 segmen 20 saat** supaya render panjang stabil. `check3d.json`
  melaporkan `ok: true`, 0 ralat dan 0 amaran; semua segmen berjaya digabungkan menjadi video 600 saat.
- Muat turun: <https://github.com/Solelyy4/video-saya/releases/tag/v4.0>
  (`Misi_Rahsia_Kampung_Seri_Embun_3D_720p.mp4`, `Subtitle_3D_Bahasa_Melayu.srt` dan lembaran sentuh).

Nota: gaya visual 3D ini ialah low-poly WebGL, bukan CGI ray-traced. Suara ialah TTS sintetik dan muzik
latar dijana secara prosedur.

## Projek terdahulu

- *Pengembaraan Paling Pelik di Alam Semesta* — 300 saat (5 minit), 4K UHD 60 fps, 15 babak, 30 dialog
  (Release v2.0). Kodnya kekal dalam sejarah Git.
- *SI BULAT* — 60 saat, 1080p 60 fps, 9 sari kata Melayu (Release v1.0).

## Kenapa render di GitHub Actions, bukan di telefon?

Aplikasi OpenCode berjalan dalam sandbox Android: storan boleh tulis dipasang `noexec`, dan binari
Linux bloodmotion memerlukan glibc 2.39 (Android guna bionic). Jadi filem ditulis di sini dan
dirender di GitHub Actions (Ubuntu 24.04).

- `film/gsap.min.js` — GSAP 3.15.1 disimpan setempat (enjin tidak membaca rangkaian).
- Skill `bloodmotion` sudah dipasang di OpenCode (`config/opencode/skills/bloodmotion/SKILL.md`).

## Komputer sendiri

Perlu: Linux x86-64/arm64 dengan glibc 2.39+ (Ubuntu 24.04, Debian 13, Fedora 40+),
macOS 15+ (Apple silicon), atau Windows 10/11 x86-64 — dan `ffmpeg`.

```sh
curl -fsSL https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
sudo apt install ffmpeg          # macOS: brew install ffmpeg
bloodmotion doctor               # semak keperluan

python3 -m pip install numpy
python3 tools/build_audio.py     # bina score.mp3, subtitles.srt, timing.json
bloodmotion check film/ --json
bloodmotion snapshot film/ --review --json --out review
bloodmotion render film/ -o film.mp4 --resolution 720p --quality high --progress
```

Windows (PowerShell): `irm https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.ps1 | iex`
dan `winget install Gyan.FFmpeg`.

## Termux + Ubuntu

```sh
pkg install proot-distro
proot-distro install ubuntu
proot-distro login ubuntu \
  --bind /storage/emulated/0/Android/data/ai.opencode.android/files/workspace:/workspace
```

Dalam Ubuntu: `apt update && apt install -y ffmpeg curl python3-numpy`, pasang bloodmotion seperti
di atas, kemudian jalankan `python3 tools/build_audio.py` dan `bloodmotion render ...`. CPU telefon
lebih perlahan; guna `--quality draft` atau `--resolution 720p` semasa mencuba.

## Menyunting filem

- Setiap babak didaftarkan ke `window.__scenes` melalui `film/sXX.js`; `assemble.js` menyusun
  20 babak (mula setiap 30 s), dialog, transisi dan pudar akhir.
- Semua gerakan berada dalam garis masa GSAP dan mesti **deterministik** — tiada `setTimeout`,
  `Date.now()` atau `Math.random()` tanpa benih (`B.rng(seed)` disediakan dalam `core.js`).
- Saiz/tempoh filem: atribut `data-duration="600"`, `data-width="1920"`, `data-height="1080"`,
  `data-fps="60"` pada `#root`.
- Dialog dan masa mula ada dalam `tools/lines.tsv` serta jadual `LINES` dalam `assemble.js`
  (masa tamat mesti sepadan dengan log `python3 tools/build_audio.py`).
- Untuk pratonton pantas dalam pelayar: buka `film/index.html` dengan `?preview` di Chrome.
