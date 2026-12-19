# Rencana Selanjutnya & Roadmap Pengembangan

Dokumen ini mencatat posisi rilis **Bengkel Mobil Bunul** saat ini, langkah menuju _go-live_ domain resmi, serta rencana pengembangan pasca-rilis. Untuk prosedur teknis cutover Netlify/GA4/GSC, lihat [deployment-runbook.md](deployment-runbook.md).

## 1. Status Saat Ini (Live — 19 Desember 2026)

- **Domain & SSL Produksi:** Live di **`https://bengkelbunul.co.id`** (DNS Rumahweb: `@` → `75.2.60.5`, `www` → `bengkel-bunul.netlify.app` dengan `301` redirect ke root; SSL Let's Encrypt & HSTS aktif).
- **Hosting & Repo:** Aplikasi Next.js 16 berjalan di **Netlify** (`bengkel-bunul.netlify.app`) terhubung ke `bengkelbunul-creator/bengkel-bunul` (`main`).
- **SEO & Proteksi Preview:** Produksi sudah terindeks (`robots.txt` `Allow: /` + `Sitemap: https://bengkelbunul.co.id/sitemap.xml`, `<meta name="robots" content="index, follow">`, `canonical`, verifikasi **Google Search Console** aktif, dan `sitemap.xml` sudah disubmit). Host `*.netlify.app` dan _Deploy Preview_ tetap diblokir via header `X-Robots-Tag: noindex, nofollow`.
- **Telemetri & Guardrail:** GA4 (`G-H0FS5TL3SL`, Web Stream URL sudah diperbarui ke `https://bengkelbunul.co.id`) melacak `reservation_submit`, `whatsapp_click`, `phone_click`, dan `maps_click`; security headers, GitHub Actions CI (`typecheck`, `test`, `lint`, `build`), serta Husky `pre-commit` aktif.

## 2. Langkah Selanjutnya (Pasca-Launch Fase 1)

### A. Status Cutover (Selesai — 19 Desember 2026)

- [x] Domain `bengkelbunul.co.id` dibeli di Rumahweb dan dihubungkan ke Netlify (`Primary`) dengan redirect `www` → root dan SSL aktif.
- [x] Environment variables produksi (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`) diaktifkan dan di-redeploy.
- [x] Indexing produksi diverifikasi (`Allow: /`, `index, follow`, tanpa `X-Robots-Tag`). _(Bug validasi `DEPLOY_PRIME_URL` pada Netlify produksi sudah diperbaiki pada commit `364ca29`.)_
- [x] Google Search Console terverifikasi, `sitemap.xml` disubmit, dan GA4 Web Stream URL diperbarui ke `https://bengkelbunul.co.id`.

### B. Evaluasi Pasca-Launch (Minggu 1–4)

Pantau target metrik Fase 1 (sesuai [prd-fase-1.md](../prd-fase-1.md)):

- **Performa & Teknis:** Lighthouse Performance ≥ 90, LCP < 2.5 detik, dan 0 error _Mobile Usability_ / _Indexing_ di Google Search Console.
- **Konversi GA4:** Evaluasi event `reservation_submit`, `whatsapp_click`, `phone_click`, dan `maps_click` (target ≥ 5% konversi ke WhatsApp, _bounce rate_ < 50%, rata-rata durasi > 2 menit).
- **Audit Konten Berkala:** Pastikan foto **Workshop**, daftar 9 **Layanan Spesialis**, jadwal operasional, **Ulasan Google**, video **Portofolio Digital**, dan nomor WhatsApp admin (`0851-0020-7777`) selalu mutakhir sesuai konfirmasi pemilik.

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
