# DESIGN.md: Interactive Workbench / Inspector Canvas

## Identity & Character
- **Product:** Personal portfolio of Sajudin Ma'ruf, Frontend & Mobile Developer in Deli Serdang, Indonesia.
- **Visual Language:** Interactive Workbench / Inspector Canvas. Combines technical documentation clarity with an interactive product inspection workspace where visitors can filter, inspect, and verify shipped web and mobile applications.
- **Design Read:** Reading this as: Frontend & Mobile Developer portfolio for hiring managers and freelance clients, in an Interactive Workbench / Inspector Canvas style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.
- **Dials:** `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`

## Color Palette (2 Core Neutrals + 1 Deliberate Accent)
- **Light Mode (Warm Slate & Emerald Forest):**
  - Canvas Base (`--color-paper`): `#F2F4F3`
  - Panel Surface (`--color-paper-2`): `#E6EAE8`
  - Control Surface (`--color-paper-3`): `#DAE0DD`
  - Primary Ink (`--color-ink`): `#111615` (16.54:1 contrast on canvas)
  - Secondary Ink (`--color-ink-2`): `#3A4542` (9.01:1 contrast on canvas)
  - Metadata Ink (`--color-ink-3`): `#4C5955` (6.63:1 contrast on canvas, 6.03:1 on panel)
  - Structural Rule (`--color-rule`): `#6C7A75` (4.06:1 non-text contrast on canvas)
  - Deliberate Accent (`--color-accent`): `#0D6852` (6.09:1 contrast on canvas)
- **Dark Mode (Deep Pine & Mint Crisp):**
  - Canvas Base (`--color-paper`): `#0B1110`
  - Panel Surface (`--color-paper-2`): `#121B19`
  - Control Surface (`--color-paper-3`): `#1A2623`
  - Primary Ink (`--color-ink`): `#ECF2F0` (16.81:1 contrast on canvas)
  - Secondary Ink (`--color-ink-2`): `#B5C4BF` (10.54:1 contrast on canvas)
  - Metadata Ink (`--color-ink-3`): `#8FA39C` (7.16:1 contrast on canvas, 6.59:1 on panel)
  - Structural Rule (`--color-rule`): `#637972` (3.77:1 non-text contrast on panel)
  - Deliberate Accent (`--color-accent`): `#34D399` (9.91:1 contrast on canvas)

## Typography
- **Display (`--font-display`):** `Bricolage Grotesque` (humanist technical grotesque that gives headings architectural personality without terminal clichés).
- **Body (`--font-body`):** `Plus Jakarta Sans` (clean, high-x-height sans-serif engineered for long-form readability across desktop and mobile screens).
- **Monospace (`--font-mono`):** `JetBrains Mono` (used strictly for coordinate indices, interactive stack filter tokens, and technical specifications).

## Written Reasons for Major Visual Decisions (R-31)
- **Why this color palette:** Warm slate and deep pine reduce eye strain like a physical cutting mat, while a single emerald/mint accent marks active inspection states and primary actions.
- **Why this layout:** Every section uses a distinct composition tailored to its content: a specification split for the hero, an interactive filter bar for the stack, a master-detail inspector plus platform-differentiated showcase for projects, a chronological ledger for experience, a two-column dossier for profile facts, and a dispatch desk for contact.
- **Why this typography:** Bricolage Grotesque provides unmistakable studio character at display sizes, Plus Jakarta Sans keeps project narratives effortless to scan, and JetBrains Mono distinguishes interactive stack filters from prose.
- **Why this spacing:** Exposed structural hairlines and stepped vertical padding (`--space-xl` to `--space-3xl`, scaled down on tablet and mobile) group related inspector cells without relying on floating shadows.
- **Why project items vary in shape:** Featured Flagship Web apps (`Vivnio.com`) span the full workbench width as a master case study, while local-first web tools and mobile apps use platform-specific aspect frames (`16:9` vs `1:1` icon/device frame) to reflect their real form factor.
- **Why real screenshots and logos are used:** Real product visuals (`vivnio.webp`, `bareuang.webp`, `taraya.webp`, `fun-english.webp`, `keycoach.webp`, `henka-convert.webp`) provide verifiable evidence of shipped software instead of decorative illustrations.
- **Why motion and transitions are choreographed (R-19, MOTION 2):** One-shot entry and scroll-reveal animations orient the visitor as modules enter the viewport, keyed panel transitions confirm state changes in the Project Inspector and mobile drawer, pointer hover micro-interactions (`translate`, `scale`, directional arrow shifts) signal inspectable controls on desktop, and `:active` press states provide immediate tactile feedback on touch screens without any endless loops.
- **Why the Hero portrait card uses a 3D tilt and elevation shadow on hover (R-12, R-19, R-31):** The developer portrait card acts as a physical workbench ID badge; a restrained `perspective(960px)` tilt (`max ±5.5deg`) and single-element elevation shadow on hover/touch give tactile physical depth when inspecting the card, while every other panel remains flat on the canvas plane.
