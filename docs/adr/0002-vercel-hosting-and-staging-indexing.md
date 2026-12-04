---
status: superseded by ADR-0003
---

# Vercel Hosting, Pre-Domain Staging Guard, and Launch Telemetry

Untuk fase peluncuran pertama website **Bengkel Mobil Bunul**, proyek di-host di **Vercel** (terhubung ke GitHub dengan alur `main` ke *Production* dan branch/PR ke *Preview*) sambil memberlakukan proteksi *staging `noindex`* otomatis hingga domain kanonik `https://bengkelbunul.co.id` resmi aktif.

## Considered Options

- **Vercel** (dipilih): Dukungan *native* Next.js 16 (termasuk `next/image` dan `opengraph-image.tsx` berbasis `next/og`), deploy otomatis dari GitHub, serta konfigurasi SSL dan redirect `www.bengkelbunul.co.id` → `bengkelbunul.co.id` tanpa adapter tambahan.
- **Cloudflare Pages / Netlify / VPS**: Membutuhkan adapter tambahan (seperti `@opennextjs/cloudflare`) atau pemeliharaan server manual tanpa keuntungan yang sepadan untuk profil single-page Fase 1.
- **Pembelian domain `.com` bersamaan (catatan terhadap ADR-0001)**: Untuk rilis awal, pembelian diprioritaskan pada `bengkelbunul.co.id` beserta redirect varian `www`; domain alternatif `bengkelbunul.com` ditunda sebagai opsi tambahan dan hanya di-*301 redirect* jika nanti dibeli.

## Consequences

- Selama domain `bengkelbunul.co.id` masih disiapkan dan deploy berjalan di `*.vercel.app` (atau *Preview Deployment*), `robots.ts` dan metadata `robots` harus memblokir indexing (`Disallow: /`, `noindex, nofollow`). Indexing hanya aktif ketika environment adalah `production` **dan** `NEXT_PUBLIC_SITE_URL` mengarah ke `https://bengkelbunul.co.id`.
- Pelacakan konversi menggunakan **Google Analytics 4 (GA4)** melalui `NEXT_PUBLIC_GA_MEASUREMENT_ID` untuk submit **Reservasi Servis**, klik **WhatsApp langsung**, dan klik **telepon / Google Maps**, ditambah verifikasi **Google Search Console** (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`).
- Konfigurasi Next.js dilengkapi *security headers* standar (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), dan rilis produksi selalu melewati `npm run lint` serta `npm run build`.
