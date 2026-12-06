<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Navigation Pointers

- Domain terminology (naming, avoided terms) → read `GLOSSARY.md`.
- Architecture, SEO canonical rules (`.co.id`), and Netlify hosting policies → read `docs/adr/`.
- Visual design tokens, typography, and section specs → read `DESIGN.md` before UI edits.
- Centralized business info, indexing policy, and GA4 events → check `src/lib/site.ts` and `src/lib/analytics.ts`.
- Judgement-call conventions for code review → read `CODING_STANDARDS.md`.
- Netlify / GA4 / `.co.id` launch checklist and known gotchas → read `docs/deployment-runbook.md`.
- Current release status, Phase 1 next steps, and Phase 2+ roadmap → read `docs/roadmap.md`.

## UI/UX & Redesign Skill Workflow

- **Design Tokens & Specs**: Always read `DESIGN.md` before any UI edit. Use `learn-taste` (`.agents/skills/learn-taste`) to persist new design corrections/rules into `DESIGN.md`.
- **Design & Polish**: Combine `ui-ux-designer` with `emil-design-eng` (`.agents/skills/`) for component craft, interaction states, and visual polish.
- **Implementation & Motion (`framer-motion`)**: Use `frontend-developer` with `animate`, `choreograph`, `animation-performance`, and `mobile-native` (`.agents/skills/`).
- **Audit & QA**: Use `ui-visual-validator` alongside `fix-layout-shift`, `break-ui`, and `review-animations` (`.agents/skills/`).
