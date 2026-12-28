# Sistem Perundangan Malaysia — Filem Animasi 3D (Chapter One)

**Filem animasi 3D sinematik 60 minit** (01:00:00), 1280×720, 60 FPS, H.264 + AAC.

- **Tajuk:** Sistem Perundangan Malaysia — Chapter One: Falsafah, Sumber Undang-Undang & Sistem Kehakiman
- **Struktur:** 60 babak × 60 saat mengikut garis masa induk:
  - 00:00–01:00 Pembukaan
  - 01:00–18:00 Topik 1.1 (Sifat Undang-Undang, Undang-Undang Awam, Jenayah, Tort)
  - 18:00–44:00 Topik 1.2 (Sumber Undang-Undang: Perlembagaan, Perundangan, Common Law, Adat, Islam, Inggeris, Kes)
  - 44:00–59:00 Topik 1.3 (Sistem Kehakiman: Mahkamah Atasan & Rendah, Bidang Kuasa, Mahkamah Khas, Syariah, Anak Negeri)
  - 59:00–60:00 Penutup
- **Bahasa:** Naratif berselang-seli Inggeris & Bahasa Melayu (istilah undang-undang Inggeris dikekalkan), sari kata Bahasa Melayu sepanjang filem.
- **Watak 3D:** Aina, Mei, Arjun, Hafiz, Prof. Dr. Farid, Hakim, Hakim Syarie, Peguam, Ahli Parlimen, Peniaga, Pegawai, Remaja.
- **Lokasi 3D:** Kampus, Perpustakaan, Mahkamah, Parlimen, Bandar, Kampung (Rumah Minangkabau), Borneo (Rumah Panjang), Mahkamah Syariah, Pelabuhan.
- **Audio:** Suara neural (edge-tts: en-US-GuyNeural / ms-MY-YasminNeural) dengan sandaran gTTS/espeak-ng; muzik latar prosedur mengikut mood; ambiens & kesan bunyi asli; campuran stereo 44.1 kHz.
- **Teknologi:** Three.js r128 (WebGL) + bloodmotion 0.5.0, dirender sebagai 60 segmen 60 saat di GitHub Actions dan digabung dengan ffmpeg.

## Fail
- `Sistem_Perundangan_Malaysia_720p60.mp4` — filem penuh (H.264 High, yuv420p, 1280×720, 60 fps, AAC 160 kbps).
- `Sari_Kata_3D_Bahasa_Melayu.srt` — sari kata Bahasa Melayu (244 baris dialog).
- `Kontak_Sentuh_60_Minit.jpg` — lembaran sentuh 36 bingkai (setiap 100 saat).
- `ffprobe_final.txt` — metadata teknikal fail akhir.

## Nota jujur
- Animasi ialah 3D sebenar (WebGL/Three.js) gaya kartun low-poly dengan watak ekspresif, bukan kualiti filem animasi studio besar.
- Sumber kandungan dibina semula daripada sumber undang-undang Malaysia yang berwibawa dalam talian (Perlembagaan Persekutuan, Akta Bahasa Kebangsaan, Akta Undang-Undang Sivil, Akta Mahkamah Kehakiman 1964, Akta Kanak-Kanak 2001, Akta Angkatan Tentera 1972, Akta Mahkamah Khas 1993, dsb.) kerana PDF bab tidak dapat diakses dalam persekitaran produksi.
- Laporan produksi penuh (masa sebenar, kaedah, had) disertakan dalam repositori: `LAPORAN_PRODUKSI.md`.
