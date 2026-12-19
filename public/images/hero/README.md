# Panduan Foto Hero Section - Bengkel Mobil Bunul

Folder ini menyimpan gambar utama (Hero) di bagian atas halaman website **Bengkel Mobil Bunul**.

---

## 📸 Spesifikasi Foto Rekomendasi

- **Format File**: `.webp`
- **Nama File Target**: `hero-workshop.webp`
- **Rasio Aspek**: **16:9** atau **3:2** (Landscape)
- **Dimensi Ideal**: `1920 × 1280 px` (disimpan dengan `quality: 90` agar tetap tajam di layar HiDPI/Retina & monitor besar)
- **Konten Foto yang Disarankan**: Foto sudut pandang luas workshop modern Bengkel Mobil Bunul, mekanik bekerja di area servis, atau mobil di bay servis.

---

## ⚡ Cara Mengompresi Foto Otomatis

1. Simpan foto mentah resolusi tinggi di folder **luar repository** (misalnya `D:\Foto-Bengkel\hero\`), atau sementara di `public/images/hero/raw/` (sudah diabaikan `.gitignore` agar tidak ikut ter-deploy).
2. Jalankan perintah di terminal proyek:
   ```bash
   # Rekomendasi: baca langsung dari folder luar
   node scripts/optimize-images.mjs hero "D:\Foto-Bengkel\hero"

   # Atau dari folder raw/ lokal
   node scripts/optimize-images.mjs hero
   ```
   _(atau jalankan `npm run optimize:images` untuk mengompresi seluruh folder `raw/` sekaligus)._
3. Foto akan otomatis di-crop presisi ke `1920×1280 px` (tanpa upscale bila sumber lebih kecil), dikonversi ke WebP (`quality: 90`), dibersihkan metadata EXIF, dan disimpan ke `public/images/hero/hero-workshop.webp`.
   > Catatan: selalu gunakan foto asli beresolusi tinggi (≥ `1920×1280`) dari kamera/HP langsung, hindari mengirim foto via chat/WhatsApp karena otomatis terkompresi.
