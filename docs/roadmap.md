# Rencana Selanjutnya & Roadmap Pengembangan

Dokumen ini mencatat posisi rilis **Bengkel Mobil Bunul** saat ini, langkah menuju _go-live_ domain resmi, serta rencana pengembangan pasca-rilis. Untuk prosedur teknis cutover Netlify/GA4/GSC, lihat [deployment-runbook.md](deployment-runbook.md).

## 1. Status Saat Ini (Staging Terverifikasi)

- **Hosting & Repo:** Aplikasi Next.js 16 berjalan di **Netlify** (`https://bengkel-bunul.netlify.app/`) terhubung ke `bengkelbunul-creator/bengkel-bunul` (`main`).
- **Proteksi Staging:** Search engine diblokir melalui `robots.txt` (`Disallow: /`), `<meta name="robots" content="noindex, nofollow">`, dan header `X-Robots-Tag: noindex, nofollow` pada host `*.netlify.app`.
- **Telemetri & Guardrail:** GA4 (`reservation_submit`, `whatsapp_click`, `phone_click`, `maps_click`) aktif dan terverifikasi mengirim `g/collect`; security headers, GitHub Actions CI (`typecheck`, `test`, `lint`, `build`), serta Husky `pre-commit` sudah berjalan.

## 2. Langkah Selanjutnya (Menuju Live Fase 1)

### A. Persiapan Non-Teknis & Konten Final

1. **Akuisisi Domain `bengkelbunul.co.id`:** Siapkan dokumen legal usaha (NIB/SIUP/KTP sesuai ketentuan PANDI) dan beli domain melalui registrar pilihan.
2. **Audit Konten Bisnis:** Pastikan foto **Workshop**, daftar 9 **Layanan Spesialis**, jadwal operasional, **Ulasan Google**, video **Portofolio Digital**, dan nomor WhatsApp admin (`0851-0020-7777`) sudah final dari pemilik.

### B. Cutover Produksi (Tahap 4–6)

1. Jalankan checklist cutover di [deployment-runbook.md](deployment-runbook.md#3-cutover-checklist-bengkelbunulcoid) (pasang `bengkelbunul.co.id` + `www` redirect di Netlify, verifikasi HTML tag Google Search Console, aktifkan `NEXT_PUBLIC_SITE_URL=https://bengkelbunul.co.id` + redeploy, lalu submit `sitemap.xml` dan perbarui Stream URL GA4).
2. Hapus skrip sementara wizard deploy di folder `scratch/` setelah Tahap 6 selesai.

### C. Evaluasi Pasca-Launch (Minggu 1–4)

Pantau target metrik Fase 1 (sesuai [prd-fase-1.md](../prd-fase-1.md)):

- **Performa & Teknis:** Lighthouse Performance ≥ 90, LCP < 2.5 detik, dan 0 error _Mobile Usability_ / _Indexing_ di Google Search Console.
- **Konversi GA4:** Evaluasi event `reservation_submit`, `whatsapp_click`, `phone_click`, dan `maps_click` (target ≥ 5% konversi ke WhatsApp, _bounce rate_ < 50%, rata-rata durasi > 2 menit).

## 3. Rencana Pengembangan ke Depan (Fase 2+)

Prioritaskan perubahan di bawah ini berdasarkan data GA4 & Google Search Console setelah website live:

1. **Ekspansi SEO Halaman Layanan & Edukasi (Aditif — lihat [ADR-0001](adr/0001-single-page-canonical-seo.md)):**
   - Tambahkan halaman detail per **Layanan Spesialis** (`/layanan/[slug]`) untuk kata kunci pencarian spesifik Malang Raya (mis. spooring 3D, servis AC, ECU scanning, body repair) tanpa mengubah struktur anchor di halaman utama `/`.
   - Tambahkan artikel edukasi/perawatan kendaraan hanya jika kapasitas penulisan konten riil sudah siap (hindari _thin content_).
2. **Pembaruan Berkala Portofolio Digital & Ulasan Google:**
   - Perbarui `src/data/videos.json` dari **Media Sosial Resmi** (`@bengkelmobilbunul` di TikTok/Instagram, `@bengkelbunul` di YouTube) dan segarkan kurasi **Ulasan Google** di `src/data/testimonials.json`.
   - Pertimbangkan integrasi otomasi atau panel konten ringan jika frekuensi update sudah tinggi.
3. **Proteksi Merek Domain Alternatif (Opsional):**
   - Jika diputuskan untuk membeli `bengkelbunul.com`, pasang di Netlify dengan _301 redirect_ ke `https://bengkelbunul.co.id` sesuai [ADR-0001](adr/0001-single-page-canonical-seo.md).
4. **Evolusi Alur Reservasi Servis (Jika Volume Antrean Meningkat):**
   - Evaluasi kebutuhan backend/CRM/penjadwalan slot bay **Workshop** (mis. konfirmasi status antrean atau pengingat servis berkala) hanya apabila alur WhatsApp client-side Fase 1 mulai kewalahan menangani volume booking.

---

### Cara Memulai Pekerjaan Fase Berikutnya

Saat membuka sesi baru untuk fitur Fase 2, gunakan `/grill-with-docs` lebih dulu untuk mengunci ruang lingkup & ADR baru sebelum implementasi.
