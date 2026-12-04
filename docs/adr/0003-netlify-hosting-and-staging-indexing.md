---
status: accepted
---

# Netlify Hosting, Pre-Domain Staging Guard, and Launch Telemetry

Untuk fase peluncuran website komersial **Bengkel Mobil Bunul**, target hosting dipindahkan dari Vercel ke **Netlify** (Starter/Free plan yang mengizinkan penggunaan komersial secara resmi tanpa biaya bulanan) dengan alur GitHub (`main` → *Production*, PR → *Deploy Preview*), menggantikan ADR-0002.

## Considered Options

- **Netlify** (dipilih): Mendukung Next.js 16 (`next/image`, `opengraph-image.tsx` berbasis `next/og`, dan `headers()` di `next.config.ts`) tanpa mengubah komponen aplikasi, serta mengizinkan situs bisnis/komersial pada paket gratis.
- **Vercel Hobby** (ditolak — membatalkan ADR-0002): Membatasi penggunaan komersial dan mengharuskan upgrade ke plan Pro untuk website bisnis resmi.
- **Cloudflare Pages / VPS**: Opsi cadangan jika suatu saat membutuhkan bandwidth tanpa batas atau kontrol server penuh, namun memerlukan penyesuaian static export/adapter atau pemeliharaan server.

## Consequences

- Selama domain `bengkelbunul.co.id` masih disiapkan dan deploy berjalan di `*.netlify.app` (atau *Deploy Preview*), `robots.ts` dan metadata `robots` memblokir indexing (`Disallow: /`, `noindex, nofollow`), ditambah header `X-Robots-Tag: noindex, nofollow` untuk host `*.netlify.app` di `next.config.ts`. Indexing hanya aktif ketika Netlify `CONTEXT=production`, `URL` & `DEPLOY_PRIME_URL` (bila ada) mengarah ke `https://bengkelbunul.co.id`, dan `NEXT_PUBLIC_SITE_URL=https://bengkelbunul.co.id`.
- Pelacakan konversi **GA4** (`NEXT_PUBLIC_GA_MEASUREMENT_ID`), verifikasi **Google Search Console** (`NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`), *security headers*, dan CI check (`npm test`, `npm run lint`, `npm run build`) tetap dipertahankan.
