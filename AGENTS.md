# AGENTS.md

Instructions and architectural boundaries for coding agents working in `goonjaa`.

---

## 1. System Overview & Core Invariants

`goonjaa` is a brand-led e-commerce web application for handcrafted terracotta jewellery sculpted and painted by a solo woman artisan.

- **Brand Invariant:** Strictly lowercase `goonjaa` in all UI text, headings, and code, unless an external API enforces title case.
- **Tone & Register:** Warm, grounded, artistic, patient. Avoid generic luxury clichés, factory jargon, or aggressive sales hype.
- **Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS / Vanilla CSS tokens, Lucide React, Supabase (PostgreSQL, RLS).

---

## 2. Context On-Demand (Read When Applicable)

Do not read all project documentation upfront. Consult relevant specifications and knowledge bundles contextually:

- **Brand identity, design tokens, or copy tone:** Consult [`docs/DESIGN.md`](docs/DESIGN.md), [`docs/VOICE.md`](docs/VOICE.md), and [`docs/TONE.md`](docs/TONE.md).
- **Database schema, RLS policies, or Supabase backend:** Consult [`docs/SUPABASE_BACKEND.md`](docs/SUPABASE_BACKEND.md) and [`supabase/`](supabase/).
- **Feature requirements & acceptance criteria:** Check active specifications under [`specs/`](specs/).
- **Core architectural invariants & SDD rules:** Consult [`.specify/memory/constitution.md`](.specify/memory/constitution.md).

---

## 3. Before Review

Run these without asking, and fix what your change breaks (CI runs all four):
`npm run lint`, `npm test`, `npm run validate:docs`, `npm run build`.

---

## 4. Guardrails

- **Row Level Security (RLS):** Every Supabase table must enforce RLS. Never commit service role keys or bypass security policies.
- **Design Tokens:** Reuse the CSS variables in `src/index.css` (earthen terracotta, clay, warm sand, charcoal).
