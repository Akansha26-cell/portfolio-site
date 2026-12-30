# Design System — portfolio-site

This project uses **Tailwind CSS** + **shadcn/ui** components powered by **Base UI (`@base-ui/react`)** and the **Nova** preset. All styling must use semantic CSS variable tokens defined in `app/globals.css`.

## 1. Color Tokens (Semantic Only)
- **Primary / Accent:** `bg-primary`, `text-primary-foreground` (main CTAs, active states)
- **Secondary:** `bg-secondary`, `text-secondary-foreground` (subtle buttons, tags)
- **Backgrounds:** `bg-background` (page canvas), `bg-card` (cards & elevated surfaces)
- **Text:** `text-foreground` (headings/body), `text-muted-foreground` (captions, metadata)
- **Borders:** `border-border`
- **Destructive:** `bg-destructive`, `text-destructive-foreground`

**Rule:** Never use hardcoded hex codes (e.g., `#3b82f6`) or arbitrary Tailwind colors (e.g., `bg-blue-500`) in components unless explicitly asked to test a brand-new token in `app/globals.css`.

## 2. Typography
- Font family: Configured in `app/layout.tsx` via `next/font/google`
- Scale:
  - Page Title (H1): `text-4xl font-bold tracking-tight md:text-5xl`
  - Section Title (H2): `text-2xl font-semibold tracking-tight md:text-3xl`
  - Card Title (H3): `text-lg font-semibold`
  - Body: `text-base leading-relaxed text-muted-foreground`
  - Metadata / Labels: `text-sm font-medium`

## 3. Spacing & Layout
- Max page container width: `max-w-5xl mx-auto px-6`
- Vertical section spacing: `py-16 md:py-24`
- Grid gap for case study cards: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6`
- Border radius: Inherit from `--radius` (`rounded-lg`, `rounded-md`, `rounded-sm`).

## 4. Accessibility
- All interactive elements must preserve **Base UI (`@base-ui/react`)** keyboard navigation, ARIA attributes, and focus rings (`focus-visible:ring-2`).
- Maintain a minimum `4.5:1` contrast ratio for body text.