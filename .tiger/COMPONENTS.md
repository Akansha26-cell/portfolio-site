# Component Inventory

Always check and reuse these existing components before creating new ones.

## UI Primitives (`components/ui/`)
Powered by **shadcn/ui** (`@base-ui/react` + Nova preset). Do not replace these with raw HTML elements when a primitive exists.
- **Button** (`@/components/ui/button`): Supports `variant` (`default`, `secondary`, `outline`, `ghost`, `destructive`, `link`) and `size` (`default`, `sm`, `lg`, `icon`).
- **Card** (`@/components/ui/card`): Contains `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`.
- **Badge** (`@/components/ui/badge`): Used for project tags, roles, and tech stack pills (`default`, `secondary`, `outline`).

## Custom Portfolio Components (`components/`)
- **Navbar** (`@/components/Navbar.tsx`): Top navigation bar with site title/logo and links (`Work`, `About`, `Contact`). *(Create when building the first homepage layout.)*
- **CaseStudyCard** (`@/components/CaseStudyCard.tsx`): Reusable project card displaying cover image, title, summary, tags, and link to `/work/[slug]`. *(Create when building the first homepage layout.)*

## Pages (`app/`)
- `/` (`app/page.tsx`): Homepage with Hero section and grid of case study cards.
- `/work/[slug]` (`app/work/[slug]/page.tsx`): Dynamic case study detail page.