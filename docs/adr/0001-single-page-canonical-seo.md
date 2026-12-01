---
status: accepted
---

# Single-Page Landing Architecture & Canonical `.co.id` Domain for Launch SEO

Untuk rilis awal, seluruh profil bisnis, 9 layanan spesialis, portofolio video, ulasan, reservasi, dan lokasi tetap disajikan dalam satu halaman (`/`), dengan `https://bengkelbunul.co.id` ditetapkan sebagai satu-satunya domain kanonik utama.

## Considered Options

- **Multi-page (`/layanan/[slug]` + blog)** sejak pra-deployment vs **Single-page (`/`)** dengan domain kanonik tunggal dan redirect dari domain alternatif (`.com`).
- Mempertahankan halaman terpadu menjaga konsistensi funnel konversi WhatsApp dan mempercepat peluncuran tanpa menambah beban konten halaman tipis (*thin content*), sementara `.co.id` dipilih sebagai identitas bisnis lokal Indonesia yang resmi.

## Consequences

- `sitemap.xml` hanya mendaftarkan URL root `/` dan seluruh tautan internal menggunakan anchor section (`#layanan`, `#reservasi`, dst.).
- Domain alternatif (`bengkelbunul.com`) dan varian `www` harus diarahkan melalui *301 redirect* di level DNS/hosting ke `https://bengkelbunul.co.id` agar tidak terjadi duplikasi indeks.
- Ekspansi ke halaman layanan terpisah atau artikel edukasi di fase berikutnya bersifat aditif tanpa merusak URL utama.
