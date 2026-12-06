# Coding Standards

Repo-specific judgement calls for review (`AGENTS.md` holds navigation; automated syntax/type/lint rules live in ESLint, TypeScript, and Prettier).

## React Server vs Client Boundaries

- Keep page sections and layout shells (`FaqSection`, `Footer`) as Server Components when they do not hold local React state.
- Extract small interactive leaf wrappers into `src/components/ui/` (following `SectionLink.tsx`, `TrackedLink.tsx`, and `FallbackImage.tsx`) rather than adding `"use client"` to entire sections.

## Single Source of Truth for Types & Config

- Derive UI prop unions directly from their source module (`Extract<ConversionEvent, ...>`) instead of duplicating string literal unions across components.
- Share cross-section browser events via typed helpers (`src/lib/service-events.ts`) and shared horizontal snap-carousel scroll sync via `src/hooks/useCarouselTrack.ts` rather than duplicating DOM listeners.
- Read business contact info, canonical URLs, indexing policy, and GA4 helpers from `src/lib/site.ts` and `src/lib/analytics.ts` rather than hardcoding URLs or phone numbers in components.

## Domain Language & Visual Fidelity

- Match `GLOSSARY.md` terminology in all UI copy, metadata, and docs (use **Bengkel Mobil Bunul**, **Workshop**, **Layanan Spesialis**, **Reservasi Servis**).
- Keep UI edits aligned with `DESIGN.md` tokens and Tailwind classes; split unrelated copy/doc cleanup from feature commits.
