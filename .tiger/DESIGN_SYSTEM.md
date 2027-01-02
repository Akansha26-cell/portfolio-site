# Design System — Portfolio Site

## Aesthetic Direction
Modern, high-craft SaaS / Design Engineer portfolio (inspired by Linear, Vercel, and Stripe Docs). Clean, generous whitespace, strong visual hierarchy, crisp borders, subtle shadows, and purposeful color accents.

## Typography
- **Font family:** `Roboto` for all headings, UI copy and body text, loaded with `next/font/google` in `app/layout.tsx` and exposed as `--font-roboto` (mapped to `font-sans` in `app/globals.css`). Fall back to system sans; never a serif.
- **Headings & UI Copy:** `Roboto` with tight tracking (`tracking-tight`) on headings.
- **Body Text:** `text-base` (16px) with `leading-relaxed` for readability.
- **Minimum size for descriptive text is 16px (`text-base`).** This covers body copy, card titles and descriptions, list items, table headers and cells, metadata such as bylines and fact labels, and tab and accordion labels. Never set descriptive text at `text-sm` or smaller.
- **14px (`text-sm`) is for captions only:** image and figure captions, chart captions and before/after image labels.
- Badges and button labels keep the sizes built into their `@/components/ui` components.
- **Monospace:** `Geist Mono` (`font-mono`), strictly reserved for code snippets, branch names (`proto/*`), file paths, and MCP tool names.

## Color Palette & Semantics
- **Neutral Base:** Clean slate scale (`slate-50` / `white` surfaces, `slate-200` borders, `slate-900` headings, `slate-600` body). Dark slate (`slate-950`) for hero media containers and code blocks.
- **Primary Buttons:** Near-black with near-white text, from the `--primary` and `--primary-foreground` tokens in `app/globals.css`. Use the default `Button` variant as is; do not override its background with indigo.
- **Brand Accent:** Electric Indigo (`indigo-600` / `#4F46E5`) for active states, icons, link hovers, focus rings, and key highlights. Not for primary button backgrounds.
- **Tiger Accent:** Warm Amber (`amber-500` / `#F59E0B`) used sparingly for Tiger badges, eyebrows, and callouts.
- **Semantic Status Badges:**
  - Read / Safe: Emerald (`emerald-50` bg, `emerald-700` text, `emerald-200` border)
  - Write / Branch: Indigo (`indigo-50` bg, `indigo-700` text, `indigo-200` border)
  - Human-Gated Merge: Amber (`amber-50` bg, `amber-800` text, `amber-200` border)

## Layout & Spacing
- Max container width: `max-w-5xl` or `max-w-6xl` centered with `px-6`.
- Generous vertical section rhythm: `py-20` to `py-24`.
- Cards: Rounded corners (`rounded-xl`), crisp 1px border, subtle hover lift/border highlight.