// The blog text, in reading order. Two inline marks are supported in text:
// `code` and [link label](/path).
export type Block =
  | { type: "h2" | "h3" | "p"; text: string }
  | { type: "list"; items: { lead?: string; text: string }[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | {
      type: "image";
      src: string;
      width: number;
      height: number;
      alt: string;
      padded?: boolean;
    }
  | { type: "tools" };

export const title = {
  lead: "AI Design Tools Are Great at the First Draft—Not the Final One.",
  accent: "Here's How I Built an AI-Ready Design System at Balto.",
};

export const blocks: Block[] = [
  {
    type: "p",
    text: "Give Claude Design, Figma Make, or Google Stitch a two-sentence prompt and you'll have a decent-looking dashboard in thirty seconds. Getting a first draft has never been easier.",
  },
  {
    type: "p",
    text: "Getting something shippable, though, is a completely different story. Whenever I tried to refine those AI-generated screens, I ended up fighting the tool—fixing broken logic, cleaning up hard-coded styles, and re-explaining basic product rules. I realized the issue wasn't the AI itself, it was that it was designing blindly without knowing our components, guidelines, or product.",
  },
  {
    type: "p",
    text: "So at Balto, I stopped trying to write better prompts and fixed the root cause instead. I made our design system AI-ready and ideated [Tiger MCP](/case-studies/tiger), an internal prototyping tool powered by our actual codebase. Because it reads directly from the repo, it already understands our navigation, how our product's information architecture is structured, and how everything fits together—it actually knows the product when drafting a prototype. This blog shows a step-by-step playbook of how I pulled it off.",
  },
  { type: "tools" },
  { type: "h2", text: "What AI Design Tools Still Get Wrong (The 6 Frustrations I Ran Into)" },
  {
    type: "p",
    text: "When I initially let AI tools invent UI patterns without strict structural constraints, six recurring problems showed up every single time.",
  },
  { type: "h3", text: "1. They Only Design the \"Happy Path\"" },
  {
    type: "p",
    text: "AI defaults to the most optimistic scenario imaginable: short user names, crisp avatar photos, neatly truncated data strings, and full database tables.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Zero edge cases:",
        text: "AI rarely anticipates empty states, first-time user onboarding screens, or partial permission views.",
      },
      {
        lead: "Ignored failures:",
        text: "Network timeout banners, validation warnings, and inline error states are consistently absent.",
      },
      {
        lead: "Brittle data assumptions:",
        text: "Text containers break the moment a non-English string or a real customer name with 34 characters flows into the component.",
      },
    ],
  },
  { type: "h3", text: "2. \"Looks Finished\" Masks Broken UX Logic" },
  {
    type: "p",
    text: "The sheer visual polish of generated screens creates a dangerous illusion of engineering readiness.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Information architecture bloat:",
        text: "Screens routinely fill up with decorative metric cards, redundant tab systems, and gratuitous icon wrappers that serve no structural purpose.",
      },
      {
        lead: "Missing critical steps:",
        text: "Dangerous actions (like deleting an organization or re-routing billing) lack confirmation dialogs, multi-step validation, or recovery states.",
      },
      {
        lead: "Hallucinated data models:",
        text: "A financial chart may showcase numbers that contradict the breakdown in the table directly beside it, confusing engineering partners during handoff.",
      },
    ],
  },
  { type: "h3", text: "3. Weak Design System and Component Hygiene" },
  {
    type: "p",
    text: "Inspecting the generated canvas in Figma or code view exposes architectural debt immediately.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Hardcoded values:",
        text: "AI frequently spits out raw hex codes (e.g., `#2563EB`) and arbitrary margin offsets (`17px`, `23px`) instead of linking to global design tokens.",
      },
      {
        lead: "Detached geometry:",
        text: "Layouts consist of flat, ungrouped frames rather than standardized Auto Layout containers.",
      },
      {
        lead: "Non-reusable components:",
        text: "Buttons, avatars, and dropdowns are generated as one-off vector drawings rather than instances pulled from a centralized component library.",
      },
    ],
  },
  { type: "h3", text: "4. The \"AI Slop\" / Generic SaaS Aesthetic" },
  {
    type: "p",
    text: "Because generative models train on the mean of the modern web, output defaults to a predictable, homogenous visual style.",
  },
  {
    type: "list",
    items: [
      {
        lead: "The standard template:",
        text: "Bento grids, dark blue or purple mesh gradients, glassmorphism cards, and default Tailwind/Shadcn UI conventions.",
      },
      {
        lead: "Brand erasure:",
        text: "Subtle brand nuances—such as bespoke border radiuses, idiosyncratic typographic scales, or distinct density requirements—are smoothed out in favor of web averages.",
      },
    ],
  },
  { type: "h3", text: "5. \"Whack-a-Mole\" Iteration and Prompt Fatigue" },
  {
    type: "p",
    text: "Refining an existing design via natural language often breaks more things than it fixes.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Context drift:",
        text: "Asking an AI to \"increase the padding inside the summary card\" frequently results in altered colors, newly invented typography sizes, or swapped icon sets across the rest of the layout.",
      },
      {
        lead: "Effort imbalance:",
        text: "Designers spend twenty minutes fine-tuning prompts to achieve an alignment that would have taken five seconds using native layout controls.",
      },
    ],
  },
  { type: "h3", text: "6. Broken Responsiveness and Accessibility" },
  {
    type: "p",
    text: "Generative engines treat layout as a fixed painting rather than a dynamic, accessible interface.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Desktop-only assumptions:",
        text: "Shrinking a generated viewport causes overlapping layers, unreadable text scaling, and missing mobile navigation patterns.",
      },
      {
        lead: "Severe accessibility oversights:",
        text: "Contrast ratios routinely fall below WCAG AA thresholds, icon buttons ship without accessible labels or `aria-label` tags, and tap targets fall far short of the standard 44×44px minimum.",
      },
    ],
  },
  { type: "h2", text: "The Shift: Why I Decided to Own an AI-Ready Design System at Balto" },
  {
    type: "p",
    text: "Prompt engineering alone couldn't fix this because the AI was guessing from noisy global web patterns instead of Balto's actual product context. Instead of treating our design system as static Figma sticker sheets, I rebuilt it into an AI-ready design system that forces AI tools to assemble our verified blocks.",
  },
  { type: "h2", text: "How I Made Balto's Design System AI-Ready (Step-by-Step Playbook)" },
  {
    type: "p",
    text: "Transforming our design library into a platform that generative tools could parse accurately required a systematic, step-by-step rollout.",
  },
  { type: "h3", text: "Step 1: Establish a Single Source of Truth" },
  {
    type: "p",
    text: "I started by eliminating fragmented files and conflicting local components, standardizing primitives across Balto before exposing anything to automation.",
  },
  {
    type: "list",
    items: [
      {
        lead: "Consolidate semantic tokens:",
        text: "Provide clear, structured variables for color roles (e.g., `surface-primary`, `text-muted`), spacing scales, and typography styles.",
      },
      {
        lead: "Deprecate one-off assets:",
        text: "Ensure there is only one authoritative version of every core component (buttons, inputs, tables, badges).",
      },
    ],
  },
  { type: "h3", text: "Step 2: Attach Usage Guidelines to Every Component (\"When to Use What\")" },
  {
    type: "p",
    text: "I noticed that a component name is never enough context for an LLM. Without explicit rules, the model would constantly guess—picking a Modal when an inline Drawer or Popover made far more sense for the workflow.",
  },
  {
    type: "list",
    items: [
      {
        text: "I documented strict Do's and Don'ts directly alongside our component definitions.",
      },
      {
        text: "I established explicit intent mapping (e.g., \"Use a Modal for disruptive, high-friction confirmations; use a Drawer for contextual side-by-side editing; use a Banner for non-blocking system alerts\").",
      },
    ],
  },
  {
    type: "table",
    head: ["Component", "Intended Use Case", "Anti-Pattern / Don't"],
    rows: [
      [
        "Modal",
        "Critical confirmation, destructive flows, isolated tasks.",
        "Navigating complex, multi-page data inputs.",
      ],
      [
        "Drawer",
        "High-density editing, detail panels, contextual inspectors.",
        "Simple alerts, short binary decisions.",
      ],
      [
        "Inline Alert",
        "Immediate feedback tied directly to a local form or block.",
        "Global system outages or major notifications.",
      ],
      [
        "Toast",
        "Transient, low-priority success acknowledgments.",
        "Action-required errors or complex forms.",
      ],
    ],
  },
  {
    type: "image",
    src: "/images/ai-ready-design-system/card-when-not-to-use.png",
    width: 1656,
    height: 430,
    alt: "The Card page in Storybook, listing when not to use a card and which component to use instead",
    padded: true,
  },
  { type: "h3", text: "Step 3: Bake Accessibility Rules into Every Component" },
  {
    type: "p",
    text: "I refused to treat accessibility as a post-generation audit step. Instead, I worked to embed accessibility requirements directly into component metadata so the AI cannot compile elements without them.",
  },
  {
    type: "list",
    items: [
      {
        text: "We specified mandatory attributes like `aria-label`, role types, and focus state requirements.",
      },
      {
        text: "We declared minimum touch dimensions (44×44px minimum bounding box) and enforced tokenized color pairings that guarantee WCAG AA contrast by default.",
      },
    ],
  },
  { type: "h3", text: "Step 4: Put It All Together in Storybook & Install It in Your Repo" },
  {
    type: "p",
    text: "A static Figma file provides visual instruction, but a codebase provides functional constraint. At Balto, we made Storybook the central hub where live component code, variant states, usage documentation, and accessibility constraints live side-by-side.",
  },
  {
    type: "list",
    items: [
      {
        text: "We maintained clean component stories displaying every supported state: loading, error, empty, and edge cases.",
      },
      {
        text: "We kept MDX documentation directly next to component files to give tools structured explanations of component logic.",
      },
    ],
  },
  {
    type: "image",
    src: "/images/ai-ready-design-system/card-anatomy.png",
    width: 1644,
    height: 624,
    alt: "A Card component with its six parts numbered: container, icon, title, actions, status pills and body",
  },
  { type: "h3", text: "Step 5: Configure Storybook's MCP Server" },
  {
    type: "p",
    text: "This was the critical unlock. Because I don't write production backend code every day, setting up this integration empowered me to leverage our real codebase without having to become a full-time software engineer.",
  },
  {
    type: "list",
    items: [
      {
        text: "By configuring Storybook's Model Context Protocol (MCP) server, we created a direct communication bridge between AI interfaces (like Claude) and Balto's actual UI inventory.",
      },
      {
        text: "Instead of the AI pulling from general web knowledge, it queried our MCP server to read exact component names, permitted variant properties, valid semantic tokens, and operational rules in real time.",
      },
    ],
  },
  { type: "h3", text: "Step 6: Own the Maintenance of Storybook & MCP Design Instructions" },
  {
    type: "p",
    text: "An AI-ready system is not a set-it-and-forget-it project; I quickly learned that it requires active, ongoing stewardship.",
  },
  {
    type: "list",
    items: [
      {
        text: "I treated the AI's generation mistakes as telemetry. If Claude kept picking the wrong card layout or applying incorrect margins, I revisited the documentation in Storybook and tightened the decision rules.",
      },
      {
        text: "We deprecated patterns ruthlessly. Any outdated or duplicated components left in Storybook created hallucinations and degraded generations.",
      },
    ],
  },
  { type: "h3", text: "Step 7: Build Your Own AI Prototyping MCP Server (How We Built Tiger MCP)" },
  {
    type: "p",
    text: "Once our tokens, components, accessibility constraints, and usage guidelines lived in one structured place, we realized we didn't have to rely on external tools that design screens in silos. As the culmination of this initiative at Balto, I helped pioneer our own internal AI prototyping tool: [Tiger MCP](/case-studies/tiger).",
  },
  {
    type: "p",
    text: "Tiger MCP generates and integrates prototypes directly inside an authentic copy of our live Balto product—complete with functional routing, persistent navigation, and realistic data models—rather than designing onto a blank canvas or rendering an isolated mockup. Because the proposed feature compiles directly into an environment mirroring production, the experience feels real. We are handed the actual product with the prototype baked in, empowering us to click through, explore live interactions, and evaluate features holistically across one cohesive ecosystem.",
  },
  {
    type: "p",
    text: "Instead of waiting for third-party platforms to guess our context, we housed the intelligence directly inside our internal repository:",
  },
  {
    type: "list",
    items: [
      {
        lead: "Storybook & token integration:",
        text: "We connected the MCP server directly to Storybook so the model can inspect live components, authorized variant props, and active token definitions.",
      },
      {
        lead: "Dedicated context markdown files:",
        text: "We placed structured `.md` files right inside the MCP repository containing Balto's overarching product vision, UX patterns, content guidelines, and our team's design philosophy.",
      },
    ],
  },
  {
    type: "p",
    text: "The beauty of this architecture is that I didn't have to touch production code. I simply interacted with an AI interface connected to our MCP server (using Claude), described the feature and target user problem in plain language, and let the server orchestrate the build. I never had to micromanage token names, padding rules, or specific dropdown states—the MCP server enforced those decisions automatically.",
  },
  {
    type: "p",
    text: "Consider how traditional tools broke down on complex cross-surface initiatives at Balto. When leadership asked us to explore an omnipresent AI agent chatbot across our entire web app, siloed generators like Claude Design or Figma Make forced us to feed in screenshots or HTML page-by-page. Testing how a persistent widget interacted across tables, dashboards, drawers, and modal overlays was nearly impossible. With Tiger MCP, I generated a live preview link, navigated through every actual route in our product, and validated how that persistent chatbot felt across real workflows within minutes.",
  },
  { type: "h2", text: "Why It Pays Off: From Prototype Straight to Engineering" },
  {
    type: "p",
    text: "Moving from isolated mockups to connected, system-backed prototypes fundamentally transformed the relationship between design and engineering at Balto.",
  },
  {
    type: "list",
    items: [
      {
        lead: "A massive head start on engineering handoff:",
        text: "Because our prototype is already built in real UI code using our actual components and tokens, handoff stops being a game of translating static mockups. Our engineers review the front-end code, make needed refinements, wire up the real backend APIs, and ship to production far faster than rebuilding from scratch.",
      },
      {
        lead: "Zero drift between design and code:",
        text: "Since the AI pulls straight from Balto's Storybook components and design system rules, what I approve in the prototype is already faithful to how our product actually works—slashing back-and-forth during QA.",
      },
      {
        lead: "Faster, higher-confidence decisions:",
        text: "Testing a real, interactive feature inside a copy of our live product makes it easy for leadership and stakeholders to judge the true user experience early, before engineering invests heavy effort into full backend development.",
      },
      {
        lead: "Dramatically better usability testing with real customers:",
        text: "Earlier, handing customers a Figma prototype meant testing something that clearly felt like a mockup—missing real interactions, realistic data, and the broader product context—so the feedback rarely reflected how users would actually behave in production. Because Tiger MCP builds prototypes inside a live copy of your real product, you can put them in front of customers early for genuine validation. At Balto, we send these prototypes directly to users for usability testing while FullStory automatically records their sessions—giving designers immediate access to watch real interactions, spot friction, and decide exactly what to iterate on next.",
      },
    ],
  },
  { type: "h2", text: "Closing Thought" },
  {
    type: "p",
    text: "AI will not replace systems-minded designers. What building this at Balto proved to me is that AI will radically empower the designers who step up to build and govern the guardrails.",
  },
  {
    type: "p",
    text: "When your design system remains a passive UI kit, AI will continue generating generic, throwaway mockups that demand tedious manual fixes. But when you take ownership of an AI-ready design system grounded in structured tokens, usage logic, and MCP integration, AI transforms from an unreliable novelty into a powerhouse teammate. Don't wait for third-party tools to solve this for you—start turning your design system into an AI-ready engine today.",
  },
];
