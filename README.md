# Buat video dengan bloodmotion (HTML → MP4)

Projek ini ialah templat filem [bloodmotion](https://github.com/bikinmotion/bloodmotion) 0.5.0:
satu halaman HTML (dengan GSAP) dirender menjadi `film.mp4` tanpa browser.

- `film/index.html` — filem pendek animasi 3D kartun *SI BULAT* (60 saat, 1920×1080, 60fps, 9 sari kata dalam Bahasa Melayu).
- `film/gsap.min.js` — GSAP 3.15.1, disimpan setempat (enjin tidak membaca rangkaian).
- `.github/workflows/render-video.yml` — render automatik di GitHub Actions (Ubuntu 24.04).
- Skill `bloodmotion` sudah dipasang di OpenCode (`config/opencode/skills/bloodmotion/SKILL.md`).

> Kenapa bukan terus di telefon ini? Aplikasi OpenCode berjalan dalam sandbox Android:
> storan yang boleh ditulis dipasang `noexec`, dan binari Linux bloodmotion memerlukan
> glibc 2.39 (Android guna bionic). Jadi kita tulis filem di sini, dan render di
> GitHub Actions / komputer / Termux.

## 1. GitHub Actions (disyorkan, tiada komputer diperlukan)

1. Cipta repositori kosong di GitHub (contoh: `video-saya`).
2. Muat naik projek ini ke repositori itu. Dua cara:
   - **Minta saya push:** beri URL repositori dan token GitHub (fine-grained token,
     permission *Contents: Read and write* pada repo itu sahaja). Saya push dan cetuskan render.
   - **Manual di telefon:** di halaman repo, tekan **Add file → Upload files** dan muat naik
     `film/index.html`, `film/gsap.min.js`, `README.md`. Untuk workflow, tekan
     **Add file → Create new file**, taip `.github/workflows/render-video.yml` sebagai nama fail,
     dan tampal kandungannya.
3. Di GitHub: tab **Actions → Render video (bloodmotion) → Run workflow** (pilih `high` atau `draft`).
   Workflow juga berjalan automatik setiap kali `film/` berubah.
4. Bila selesai, buka run tersebut → bahagian **Artifacts** → muat turun **video** (zip).
   Di dalamnya: `film.mp4`, `check.json`, `snapshot.json`, dan `review/` (lembaran gambar pratonton).

Kos: percuma untuk repositori awam; repo peribadi menggunakan kuota minit Actions.
Masa render: beberapa minit untuk filem 60 saat (runner 4 teras CPU).

## 2. Komputer sendiri

Perlu: Linux x86-64/arm64 dengan glibc 2.39+ (Ubuntu 24.04, Debian 13, Fedora 40+),
macOS 15+ (Apple silicon), atau Windows 10/11 x86-64 — dan `ffmpeg`.

```sh
# Linux / macOS
curl -fsSL https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
sudo apt install ffmpeg          # macOS: brew install ffmpeg
bloodmotion doctor               # semak semuanya lengkap

cd folder-projek
bloodmotion check film/ --json
bloodmotion snapshot film/ --review --json --out review
bloodmotion render film/ -o film.mp4 --quality draft   # cepat semasa mengedit
bloodmotion render film/ -o film.mp4 --quality high    # render akhir
```

Windows (PowerShell): `irm https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.ps1 | iex`
dan `winget install Gyan.FFmpeg`.

## 3. Termux + Ubuntu (render dalam telefon yang sama)

Pasang Termux (F-Droid), kemudian:

```sh
pkg install proot-distro
proot-distro install ubuntu
proot-distro login ubuntu \
  --bind /storage/emulated/0/Android/data/ai.opencode.android/files/workspace:/workspace
```

Dalam Ubuntu:

```sh
apt update && apt install -y ffmpeg curl
curl -fsSL https://github.com/bikinmotion/bloodmotion/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"
cd /workspace
bloodmotion doctor
bloodmotion check film/ --json
bloodmotion render film/ -o film.mp4 --quality draft
```

CPU telefon lebih perlahan daripada komputer; guna `--quality draft` atau
`--resolution 720p` semasa mencuba.

## Pratonton pantas dalam pelayar

Buka `film/index.html` dalam Chrome dengan `?preview` di hujung URL untuk melihat animasi
bermain dalam gelung. (Render sebenar tidak menggunakan parameter ini.)

## Menukar video

Semua kandungan dan animasi ada dalam `film/index.html`:

- Setiap babak ialah `.clip` dengan `data-start`, `data-duration`, `data-track-index`.
- Semua gerakan berada dalam satu garis masa GSAP (`window.__timelines.main`) dan mesti
  deterministik — tiada `setTimeout`, `Date.now()` atau `Math.random()` tanpa seed.
- Saiz/tempoh filem: atribut `data-duration`, `data-width`, `data-height`, `data-fps` pada `#root`.
- Untuk muzik: letak fail audio dalam `film/` dan tambah
  `<audio src="muzik.mp3" data-start="0" data-duration="60" data-track-index="5" data-volume="0.6"></audio>`
  dalam `#root`.
