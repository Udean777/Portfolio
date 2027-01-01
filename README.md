# Sajudin Ma'ruf | Portfolio

Personal portfolio of **Sajudin Ma'ruf**, Fullstack & Mobile Developer, built with SvelteKit, Svelte 5, and Tailwind CSS v4.

Live site: [sajudin.my.id](https://sajudin.my.id)

## Design System

The interface follows a Netra-inspired monochrome precision design system documented in [DESIGN.md](./DESIGN.md) and tokenized in [tokens.css](./tokens.css):

- **Palette:** Strict monochrome neutral ladder (`#FAFAFA` / `#FFFFFF` / `#F2F2F2` in light mode, inverted `#0C0C0C` / `#141414` / `#1E1E1E` in dark mode) with WCAG AA verified contrast and a single green status accent for availability.
- **Typography:** `Bricolage Grotesque` for display headings, `Inter` for UI and body copy, and `IBM Plex Mono` for metadata, dates, and technical tags.
- **UI Primitives:** Elevated hairline cards, stepped control radii (`6px` to `12px`), primary buttons with desktop hover text-scramble (`NetraButton`), slide-over project inspector (`ProjectDrawer`), and top-anchored toast notifications (`NetraToast`).

## Key Features

- **Featured Projects & Filterable Directory:** Highlights current focus projects (**Sendrift** and **Kovert**), followed by a platform-filterable project directory (`All`, `Web`, `Mobile`, `Desktop`).
- **Slide-Over Project Inspector:** Opens a right-floating drawer (`Escape` and overlay dismissible) with project details, stack breakdown, and direct live/source links without leaving the page.
- **Career Ledger & Tabbed Stack:** Structured work experience table card and a platform-tabbed technical stack (`Web`, `Mobile`, `Desktop`) with brand icons from `simple-icons`.
- **Light & Dark Theme:** System-aware theme detection with persistent manual toggle and zero flash on load.
- **Accessibility & Motion:** Keyboard-navigable controls, visible `:focus-visible` rings, `44px` mobile touch targets, and full `prefers-reduced-motion` support.
- **SEO & Metadata:** Open Graph, Twitter Card, JSON-LD structured data (`Person`, `ProfilePage`, `WebSite`), `robots.txt`, and `sitemap.xml`.

## Tech Stack

- [SvelteKit](https://svelte.dev/docs/kit) & [Svelte 5](https://svelte.dev) (runes-based reactivity)
- [Tailwind CSS v4](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
- [simple-icons](https://simpleicons.org)
- [Bun](https://bun.sh) (package manager & script runner)

## Project Structure

```text
src/
  lib/
    components/
      netra/          # Header, Hero, Projects, Experience, About, Contact, Footer
      ui/             # NetraButton, ProjectDrawer, NetraToast
    data/
      portfolio.ts    # Typed profile, projects, experience, and stack data
    stores/
      theme.ts        # Persistent light/dark theme store
      toast.svelte.ts # Reactive toast notification store
  routes/
    +layout.svelte
    +page.svelte
    +page.server.ts
    robots.txt/
    sitemap.xml/
DESIGN.md             # Design direction, palette, and component rationale
tokens.css            # Light/dark CSS custom properties and scales
```

## Development

```bash
bun install
bun run dev
```

## Build & Preview

```bash
bun run build
bun run preview
```

## Type Check & Format

```bash
bun run check
bun run lint
bun run format
```
