# Deployment & Telemetry Runbook (Netlify + GA4 + GSC)

Operational notes for deploying **Bengkel Mobil Bunul** (`bengkelbunul-creator/bengkel-bunul`) on Netlify.

## 1. Netlify Environment Variables

- Enter values in the Netlify UI **without** surrounding quotes (`.env.local` may wrap values like `'G-...'`, which will fail `GA_ID_PATTERN` validation if pasted with quotes).
- Ensure **Builds** scope is enabled for all `NEXT_PUBLIC_*` variables, since Next.js inlines them during `npm run build`.
- After updating any `NEXT_PUBLIC_*` variable, trigger **Deploys → Trigger deploy → Clear cache and deploy site**.
- Keep **Project configuration → Access & security → Visitor access** set to **Public / Unrestricted** when testing externally or launching; staging `*.netlify.app` remains protected from search engines via `robots.txt` (`Disallow: /`), `<meta name="robots" content="noindex, nofollow">`, and `X-Robots-Tag: noindex, nofollow`.

## 2. Verifying GA4 Events

- Standard GA4 reports (_Engagement → Events_, _Acquisition_) lag **24–48 hours**. Verify live hits using **Reports → Realtime** or **Admin → Data display → DebugView** (paired with `https://tagassistant.google.com/`).
- Test from an Incognito window without ad/tracking blockers; confirm `google-analytics.com/g/collect` returns `200`/`204` with `tid=G-...` and event names (`reservation_submit`, `whatsapp_click`, `phone_click`, `maps_click`).

## 3. Cutover Checklist (`bengkelbunul.co.id`)

1. Add `bengkelbunul.co.id` (Primary) and `www.bengkelbunul.co.id` (redirect) in Netlify **Domain management** and configure registrar DNS until SSL is active.
2. Add `bengkelbunul.co.id` in Google Search Console (URL prefix → HTML tag) and copy the `content` token.
3. Set `NEXT_PUBLIC_SITE_URL=https://bengkelbunul.co.id` and `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=<token>` in Netlify Production env vars, then run **Clear cache and deploy site**.
4. Confirm `https://bengkelbunul.co.id/robots.txt` returns `Allow: /` and `Sitemap: https://bengkelbunul.co.id/sitemap.xml`, click **Verify** in GSC, submit `sitemap.xml`, and update the GA4 Web Stream URL to `https://bengkelbunul.co.id`.

## 4. Saving Netlify Credits (Free Plan: 300 credits/month)

On Netlify's credit-based Free Plan, **production deploys (`main`) cost 15 credits**, **Deploy Previews / Branch Deploys cost 0 credits**, bandwidth costs **20 credits/GB**, web requests cost **2 credits / 10,000**, and failed deploys/rollbacks cost **0 credits**.

- **Develop on feature branches (`feat/...`):** run `npm run typecheck`, `npm test`, `npm run lint`, and `npm run build` locally before pushing.
- **Use PR Deploy Previews (0 credits) for visual QA:** review desktop/mobile changes on the preview URL, and batch multiple small edits into a single release PR before merging to `main` (target ≤ 4 production merges/month ≈ 60 credits, keeping ~240 credits for real traffic).
- **Never click "Publish deploy" on a Deploy Preview:** Deploy Previews build with `CONTEXT=deploy-preview`, which bakes `Disallow: /` and `noindex, nofollow` into production. Always merge PRs into `main` so production builds with `CONTEXT=production`.
- **Automatic skip for non-runtime edits:** `netlify.toml` defines `[build].ignore` so commits touching only `*.md`, `docs/`, `.agents/`, `.github/`, or `tests/` exit `0` and skip building. For ad-hoc non-release commits on `main`, include `[skip netlify]` in the commit message.
- **Keep images compressed:** run `npm run optimize:images` for any new **Workshop** photos to minimize bandwidth credit usage.
