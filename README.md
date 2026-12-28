# Filem animasi bloodmotion (HTML → MP4)

Projek filem [bloodmotion](https://github.com/bikinmotion/bloodmotion) 0.5.0: halaman HTML + CSS + GSAP
dirender terus menjadi `film.mp4` tanpa pelayar.

## Filem utama — *Pengembaraan Paling Pelik di Alam Semesta*

- **300 saat (5 minit)**, 16:9, sasaran **4K UHD (3840×2160) 60 fps**, kualiti tinggi.
- **15 babak** (20 saat setiap satu): Pintu Misteri, Dunia Gula-gula, Donat Hidup, Lautan Terapung,
  Bandar Kucing, Perlumbaan Angkasa, Planet Terbalik, Hutan Cendawan Bercahaya, Naga Mini,
  Dunia Dalam Jam, Bandar Bawah Laut, Empat Zon Pelik, Portal Tidak Stabil, Pulang ke Rumah,
  Tetamu daripada TV.
- **Watak:** Bobo (anak panda berhod kuning, beg biru, kasut merah) dan Piko (robot terapung biru).
- **Dubbing Bahasa Melayu** (30 dialog), **sari kata** putih beroutline hitam di bawah tengah
  (maksimum 2 baris) + fail **SRT** berasingan (`film/subtitles.srt`).
- **Muzik latar + SFX** asli yang dijana secara prosedur oleh `tools/build_audio.py` (numpy/ffmpeg).
- Skrip babak, garis masa, dan gaya ada dalam `film/`:
  - `index.html`, `style.css`, `core.js` (watak & pembantu), `assemble.js` (dialog, transisi, garis masa)
  - `s01.js`–`s15.js` (satu fail setiap babak), `audio/voices/*.mp3` (klip suara)
- `tools/lines.tsv` — senarai 30 dialog; `tools/build_audio.py` — bina runut bunyi, SRT dan `timing.json`.
- `.github/workflows/render-video.yml` — bina audio, semak filem (`bloodmotion check`), rakam lembaran
  pratonton, render MP4 dan muat naik artifak `video` (`film.mp4`, `check.json`, `snapshot.json`,
  `review/`, `subtitles.srt`).

### Muat turun

Hasil render 4K dimuat naik sebagai aset **GitHub Release**:
<https://github.com/Solelyy4/video-saya/releases/latest>

### Render semula di GitHub Actions

Tab **Actions → Render video (bloodmotion) → Run workflow**:

- `quality`: `high` (akhir) atau `draft` (cepat)
- `resolution`: `4k`, `1080p`, atau `720p`
- `start` / `end`: potong julat saat tertentu (pilihan)
- `at`: rakam snapshot pada saat tertentu sahaja, cth. `3,10,16` (tidak render MP4)

Push yang mengubah `film/**`, `tools/**` atau workflow akan menjalankan semakan + audio + snapshot
sahaja (render MP4 penuh hanya melalui *workflow_dispatch* atau mesej commit `[render]`).

### Nota jujur tentang hasil

- Visual ialah animasi **2.5D kartun** (HTML/CSS/GSAP: gradien, bayang, perspektif, lapisan parallax,
  squash & stretch) — bukan 3D ray-traced atau motion blur sebenar.
- Suara dubbing ialah **TTS sintetik**; penyegerakan bibir adalah anggaran mengikut tempoh klip.
- Sari kata guna **font sans-serif sistem** kerana enjin render tiada font Montserrat/Nunito.
- `bloodmotion check` melaporkan `ok: true` dengan amaran susun atur (bukan ralat).

## Projek terdahulu — *SI BULAT*

Filem pendek 60 saat, 1920×1080, 60 fps, 9 sari kata Melayu (Release v1.0). Kod asalnya telah diganti
oleh filem 300 saat di atas; versi lama kekal dalam sejarah Git.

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
bloodmotion render film/ -o film.mp4 --resolution 4k --quality high --progress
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
  15 babak (mula setiap 20 s), dialog, transisi portal dan pudar akhir.
- Semua gerakan berada dalam garis masa GSAP dan mesti **deterministik** — tiada `setTimeout`,
  `Date.now()` atau `Math.random()` tanpa benih (`B.rng(seed)` disediakan dalam `core.js`).
- Saiz/tempoh filem: atribut `data-duration="300"`, `data-width="1920"`, `data-height="1080"`,
  `data-fps="60"` pada `#root`.
- Dialog dan masa mula ada dalam `tools/lines.tsv` serta jadual `LINES` dalam `assemble.js`
  (masa tamat mesti sepadan dengan log `python3 tools/build_audio.py`).
- Untuk pratonton pantas dalam pelayar: buka `film/index.html` dengan `?preview` di Chrome.
