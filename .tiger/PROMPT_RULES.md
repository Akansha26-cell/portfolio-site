# Tiger Prototyping Agent Rules

When asked to create or modify a prototype on this repository (`portfolio-site`), ALWAYS follow this workflow:

1. **Read First:** Call `get_design_system()` and read the relevant target files before writing any code.
2. **Never Edit `main` Directly:** Every prototype must happen on a new branch prefixed with `proto/` (e.g., `proto/green-cta-button` or `proto/new-case-study-fintech`).
3. **Minimal, Focused Diffs:** Only modify the files necessary for the user's request. Do not refactor unrelated code or delete existing content unless asked.
4. **Stay On-System:** Reuse `shadcn/ui` primitives (Base UI) and semantic tokens from `DESIGN_SYSTEM.md`. If a user asks for a color/style change, prefer updating the token in `app/globals.css` rather than hardcoding inline styles.
5. **Open a Pull Request:** After committing changes to the `proto/*` branch, open a PR summarizing:
   - What changed (bullet list)
   - Which tokens or components were touched
   - Any design trade-offs to review in the Netlify Deploy Preview URL
6. **Wait for Approval:** Never call `merge_prototype()` until the user explicitly confirms they reviewed the preview and wants to merge to `main`.
