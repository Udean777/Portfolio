# DESIGN.md: Netra-Inspired Monochrome Precision System

## Identity & Character
- **Product:** Personal portfolio of Sajudin Ma'ruf, Fullstack & Mobile Developer in Deli Serdang, Indonesia.
- **Visual Language:** Netra-inspired monochrome precision system adapted for a software engineer's portfolio. Crisp elevated white surface cards resting on a quiet `neutral-50` canvas, hairline borders, stepped control radii (`6px` to `12px`), subtle structural guide rails, and focused micro-interactions (hover text scramble on primary actions, slide-over project inspector drawer, and top-anchored toast feedback).
- **Design Read:** Reading this as: Fullstack & Mobile Developer portfolio for hiring managers and freelance clients, in a Netra monochrome precision style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.
- **Dials:** `Dial: ENERGY 2 / RHYTHM 3 / MOTION 2`

## Color Palette (Strict Monochrome Neutral Ladder + Single Real-Status Accent)
- **Light Mode:**
  - Page Canvas (`--surface-canvas`): `#FAFAFA` (`neutral-50`)
  - Elevated Surface / Card (`--surface-card`): `#FFFFFF`
  - Recessed Surface / Segmented Track / Pill (`--surface-subtle`): `#F2F2F2`
  - Hover Surface (`--surface-hover`): `#EBEBEB`
  - Primary Ink (`--ink-primary`): `#0A0A0A` (19.80:1 on card, 18.97:1 on canvas)
  - Secondary Ink (`--ink-secondary`): `#4A4A4A` (8.86:1 on card, 8.49:1 on canvas)
  - Quiet / Metadata Ink (`--ink-muted`): `#5C5C5C` (6.41:1 on canvas, 5.97:1 on pill)
  - Hairline Border (`--border-subtle`): `rgba(229, 229, 229, 0.75)` (`#E5E5E5`)
  - Interactive Control Border (`--border-control`): `#D4D4D4` / hover `#8C8C8C`
  - Primary CTA Fill (`--cta-bg` / `--cta-ink`): `#0A0A0A` / `#FFFFFF` (19.80:1)
  - Real-Status Accent (`--status-live`): `#146C34` (>= 5.7:1 on pill and card, used strictly for live availability and active state)
- **Dark Mode (Netra Inverted Neutral Ladder):**
  - Page Canvas (`--surface-canvas`): `#0C0C0C`
  - Elevated Surface / Card (`--surface-card`): `#141414`
  - Recessed Surface / Segmented Track / Pill (`--surface-subtle`): `#1E1E1E`
  - Hover Surface (`--surface-hover`): `#262626`
  - Primary Ink (`--ink-primary`): `#F5F5F5` (17.94:1 on canvas, 16.90:1 on card)
  - Secondary Ink (`--ink-secondary`): `#B8B8B8` (9.86:1 on canvas, 9.29:1 on card)
  - Quiet / Metadata Ink (`--ink-muted`): `#969696` (6.61:1 on canvas, 5.64:1 on pill)
  - Hairline Border (`--border-subtle`): `#262626`
  - Interactive Control Border (`--border-control`): `#383838` / hover `#595959`
  - Primary CTA Fill (`--cta-bg` / `--cta-ink`): `#F5F5F5` / `#0C0C0C` (17.94:1)
  - Real-Status Accent (`--status-live`): `#4ADE80` (10.57:1 on card, 9.57:1 on pill)

## Typography
- **Display (`--font-display`):** `Bricolage Grotesque` (Netra's display voice for hero H1, section headings, and featured titles).
- **UI & Body (`--font-sans`):** `Inter` (Netra's interface typeface for crisp scanning across cards, tables, and prose).
- **Monospace (`--font-mono`):** `IBM Plex Mono` (Netra's technical monospace for periods, tech stack tokens, indices, and path markers).

## Sizes, Radii & Elevation
- **Control Height & Radius Scale:** `sm` (36px, `8px`), `md` (40px, `10px`), `lg` (44px, `12px`); mobile touch targets enforce `44px` minimum.
- **Card Container:** `12px` radius, `1px` hairline border, Netra's signature micro-elevation `.card-shadow` (`0 4px 4px -5px rgba(0, 0, 0, 0.12)`).
- **Glassmorphism Dose Cap (R-10):** Limited to the sticky top bar (`backdrop-blur: 8px`) and modal/drawer backdrop overlay (`backdrop-blur: 4px`).

## Written Reasons for Major Visual Decisions (R-31)
- **Why monochrome neutrals + single green status:** Follows Netra's disciplined neutral palette so real project screenshots and product icons carry the visual color without competing UI chrome; green is restricted strictly to real status ("Open to work").
- **Why Bricolage Grotesque + Inter + IBM Plex Mono:** Directly implements Netra's typographic triad: expressive grotesque display titles paired with utilitarian UI copy and precise monospace metadata.
- **Why varied section compositions (RHYTHM 3):** Hero uses an asymmetric editorial split with a structured specs card; Selected Work highlights flagship projects in a horizontal spotlight + paired feature layout before transitioning to a filterable 3-column directory; Experience uses a Netra-style hairline table card; About pairs narrative prose with a grouped stack surface; Contact uses a split action panel.
- **Why a Slide-Over Project Drawer & Toast:** Brings Netra's interactive documentation primitives (`Drawer` floating 8px from right edge, top `Toast`) into the portfolio so visitors can inspect deep project specs without leaving the page and get immediate feedback when copying contact details.
- **Why hover text scramble on primary buttons (R-19, MOTION 2):** Adopts Netra's signature primary button micro-interaction for desktop fine pointers while respecting `prefers-reduced-motion: reduce` and disabling on touch devices, with zero endless loops.
