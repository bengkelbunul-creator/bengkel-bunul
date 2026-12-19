# Panduan Foto About Section - Bengkel Mobil Bunul

Folder ini menyimpan 3 foto dokumentasi teknis pada bagian Tentang Kami (**About Section**).

---

## 🗂️ Pemetaan Foto & Spesifikasi

| Nama File Target        | Posisi di Halaman         | Rasio & Ukuran Ideal                        | Konten Foto Disarankan                                                                  |
| ----------------------- | ------------------------- | ------------------------------------------- | --------------------------------------------------------------------------------------- |
| `about-inspection.webp` | Bento Atas (`col-span-2`) | **16:9 Landscape** (`1200 × 675 px`)        | Foto horizontal teknisi sedang inspeksi roda, kaki-kaki, atau kendaraan di bay workshop |
| `about-scanner.webp`    | Bento Kiri Bawah          | **16:10 / 16:9 Landscape** (`800 × 500 px`) | Foto mekanik memegang/memantau laptop scanner OBD-2 atau diagnostik digital             |
| `about-engine.webp`     | Bento Kanan Bawah         | **16:10 / 16:9 Landscape** (`800 × 500 px`) | Foto mekanik memeriksa komponen mesin, ruang bakar, atau oli                            |

---

## ⚡ Cara Mengompresi Foto Otomatis

1. Simpan foto mentah di folder **luar repository** (misalnya `D:\Foto-Bengkel\about\`), atau sementara di `public/images/about/raw/` (sudah diabaikan `.gitignore` agar tidak ikut ter-deploy).
   _(Beri nama file yang memuat kata kunci seperti `inspection.jpg`, `scanner.jpg`, atau `engine.jpg`.)_
2. Jalankan perintah di terminal proyek:
   ```bash
   # Rekomendasi: baca langsung dari folder luar
   node scripts/optimize-images.mjs about "D:\Foto-Bengkel\about"

   # Atau dari folder raw/ lokal
   node scripts/optimize-images.mjs about
   ```
   _(atau jalankan `npm run optimize:images` untuk memproses seluruh folder `raw/` sekaligus)._
3. Foto akan otomatis di-crop presisi ke rasio landscape sesuai posisi (`about-inspection.webp` ke `1200×675`, lainnya ke `800×500`, tanpa upscale bila sumber lebih kecil), dikompresi ke WebP, dibersihkan metadata EXIF, dan siap tampil di website.
