# Tiger Prototyping Rules

1. **Always inspect the design system first** by calling `get_design_system` before writing or modifying UI code.
2. **Use shadcn/ui components (`@/components/ui/*`), `lucide-react` icons, and `framer-motion`** where appropriate—never build plain, static, monochrome README-style pages.
3. **Interactivity over walls of text:** For case studies and complex workflows, include interactive elements (such as `Tabs`, clickable steppers, filter pills, or expandable payloads).
4. **Never commit directly to `main`.** Always create a `proto/*` branch, commit changes, and open a Pull Request so Netlify generates a Deploy Preview URL.
5. **Never merge a PR without explicit human approval.**