---
run: schiele/0014
at: 2026-12-07T15:06:49.728Z
mode: create
agent: create
model: agy:gemini-4-neon
target: docs/design/active/workshop-companion-design-system-DESIGN.md
template: create
prompt-sha: 3b860c002bad
template-sha: 6b9f9e7af5a9
commit: d93b633+
attachments: []
read:
  - AGENTS.md
  - prompts/builtin/examples/design.md
  - app/globals.css
  - app/layout.tsx
  - app/page.tsx
  - docs/context/CONVENTIONS.md
  - docs/specs/active/workshop-foundation-SPEC.md
  - package.json
  - docs/context/CONSTRAINTS.md
  - docs/context/ARCH.md
outcome: success
usage:
  input: 89417
  output: 9689
  peak: 33402
  window: 2000000
cost: 0
---

---
type: design
title: Workshop Companion Design System
authority: prescriptive
status: active
describes:
  - app/**
provenance:
  - run: schiele/0013
    at: 2026-12-07T15:06:49.728Z
    mode: create
---

# Workshop Companion Design System

This document establishes the shared visual identity, light-mode color tokens, typography, layout grid, component styling conventions, and accessibility standards for all Next.js applications built in `context-workshop`. Applications in this repository are styled as an informal, open-source Google Cloud-inspired training resource—built by Googlers to present in a familiar engineering aesthetic—without including official Google or Google Cloud corporate branding, logos, or legal claims. Downstream feature specifications cite this document rather than repeating visual rules.

## Design Philosophy & Core Invariants

- **Informal Googler Training Aesthetic**: Present technical concepts with the clarity, density, and calm visual hierarchy associated with Google Cloud developer consoles and training labs—white content surfaces on a cool light-gray canvas, crisp hairline borders, generous whitespace, and restrained Google Blue accents.
- **Unofficial Open-Source Identity**: Never include official Google or Google Cloud logos, the four-color "G" mark, trademark symbols, "Official Google Cloud" copy, or corporate legal footers. Use neutral iconography (inline SVGs) and plain workshop titles (e.g., `Progressive Context Workshop`).
- **Light Mode Only**: All views render exclusively in the light theme (`#f8f9fa` canvas and `#ffffff` cards). Do not introduce dark-mode toggles, theme switchers, or dark-variant token overrides.
- **Tool-Agnostic Workshop Copy**: Following `WF-1` and `WF-2`, UI chrome, badges, and empty states use Progressive Context Architecture terminology and never display CR2 or conformance-skill branding.
- **Utility-First Tailwind CSS v4**: Express all layout, spacing, color, and state styling using Tailwind CSS v4 utilities (`app/globals.css`) and the shared token palette below rather than custom CSS frameworks or component libraries.
- **Content Over Chrome**: Keep navigation, headers, and card borders low-contrast and predictable so interactive workshop views, code comparisons, and architectural diagrams remain the visual focal point on classroom projectors and laptop screens.

## Color System & Theme Tokens

All surfaces, text, borders, and semantic indicators draw from this light-mode palette grounded in `WF-4`, `app/globals.css`, and `app/page.tsx`.

### Surfaces, Borders & Text

| Role | Hex Value | Tailwind Usage | Purpose |
|---|---|---|---|
| Canvas Background | `#f8f9fa` | `bg-[#f8f9fa]` (`--background`) | Page backdrop behind cards and main content |
| Surface / Card | `#ffffff` | `bg-white` | Elevated cards, top header bar, sidebar panel |
| Subtle Hover Fill | `#f1f3f4` | `hover:bg-[#f1f3f4]` | Inactive sidebar item hover, subtle chip fill |
| Subtle Tint Hover | `#f8fafd` | `hover:bg-[#f8fafd]` | Secondary outline button hover |
| Hairline Border | `#dadce0` | `border-[#dadce0]` | 1px card borders, header/sidebar dividers, input borders |
| Text Primary | `#202124` | `text-[#202124]` (`--foreground`) | Headings, primary labels, body copy |
| Text Secondary | `#5f6368` | `text-[#5f6368]` | Descriptions, subtitles, inactive navigation labels |
| Text Muted | `#80868b` | `text-[#80868b]` | Breadcrumb separators, footer metadata, helper hints |

### Brand Accent & Semantic Status

| Role | Foreground / Accent | Surface Tint | Indicator Dot | Purpose |
|---|---|---|---|---|
| Primary Accent | `#1a73e8` (hover `#1557b0`) | `#e8f0fe` | `#1a73e8` | Primary actions, active nav item, selected states, links |
| Success / Complete | `#137333` | `#e6f4ea` | `#34a853` | Passed checks, completed labs, `prescriptive` / ready badges |
| Warning / Attention | `#b06000` | `#fef7e0` | `#f9ab00` | Pending labs, caution callouts, partial readiness states |
| Error / Alert | `#c5221f` | `#fce8e6` | `#ea4335` | Validation failures, anti-pattern highlights, missing items |

## Typography Scale & Hierarchy

- **UI Font Stack**: Inherit the system sans-serif stack configured in `app/globals.css` (`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`) with `antialiased` rendering on `<body>`.
- **Monospace Font Stack**: Use Tailwind `font-mono` (`ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`) for file paths, YAML frontmatter keys, rule IDs, CLI commands, and code snippets.

| Element | Tailwind Classes | Usage |
|---|---|---|
| Page / View Title (`h1`) | `text-xl font-semibold text-[#202124] tracking-tight` | Top heading of the active workshop view |
| Section Heading (`h2`) | `text-base font-semibold text-[#202124]` | Major panel or sub-section title |
| Card Title (`h3`) | `text-sm font-semibold text-[#202124]` | Card headers, comparison column titles |
| Body Copy | `text-sm text-[#5f6368] leading-relaxed` | Explanatory paragraphs and lab guidance |
| Compact Body / Metadata | `text-xs text-[#5f6368]` | Card descriptions, table metadata, helper text |
| Badges & Micro-Labels | `text-[11px] font-medium` | Status pills, authority tags, tier indicators |
| Inline Code | `font-mono text-xs bg-[#f1f3f4] text-[#202124] px-1.5 py-0.5 rounded` | File paths (`docs/context/BRIEF.md`), commands (`npm run build`) |

## Spacing, Layout Grid & Elevation

- **Application Shell (`WF-8`)**: Full-viewport light shell (`flex h-screen flex-col overflow-hidden bg-[#f8f9fa] text-[#202124]`) composed of:
  - **Top Header Bar**: Fixed `h-12` (`48px`), full-width `bg-white`, `border-b border-[#dadce0]`, `px-4`, `shadow-xs`. Contains the sidebar toggle button, unofficial workshop title/breadcrumb, and optional lightweight status context (no authentication controls).
  - **Collapsible Left Sidebar**: `bg-white`, `border-r border-[#dadce0]`, smooth width transition (`transition-all duration-200`) between `w-64` (`256px` expanded) and `w-16` (`64px` icon-only collapsed). Navigation items stack with `space-y-1 px-2` and a compact footer notice separated by `border-t border-[#dadce0]`.
  - **Scrollable Main Content Area**: `flex-1 overflow-y-auto p-6`, containing a centered content column (`mx-auto max-w-5xl space-y-6`) so content stays readable on wide monitors and classroom projectors.
- **Grid & Rhythm**:
  - Card grids use `grid grid-cols-1 gap-4 md:grid-cols-2` or `md:grid-cols-3` depending on view density.
  - Card internal padding defaults to `p-5` for standard grid cards and `p-6` for primary overview or comparison panels.
  - Spacing follows Tailwind's 4px base scale (`gap-2` / `8px` for badge rows, `gap-3` / `12px` for header/nav items, `gap-4` / `16px` for card grids, `space-y-6` / `24px` between major sections).
- **Radii & Elevation**:
  - Cards and major panels use `rounded-lg` (`8px`), `border border-[#dadce0]`, and `shadow-xs`.
  - Buttons, navigation links, inputs, and badges use `rounded` (`4px`) or `rounded-md` (`6px`); status pills and indicator dots use `rounded-full` when appropriate.
  - Avoid heavy drop shadows (`shadow-lg`, `shadow-xl`) or glassmorphism; hierarchy comes from surface contrast (`#ffffff` on `#f8f9fa`) and `1px` `#dadce0` borders.
- **Responsive Behavior**:
  - **Narrow / Split-Screen (`< 768px`)**: Multi-column card grids collapse to `grid-cols-1`; sidebar defaults to collapsed or toggles cleanly to preserve horizontal reading room when students place their browser beside their IDE.
  - **Standard / Projector (`>= 768px`)**: Sidebar remains visible alongside the `max-w-5xl` main workspace; two- and three-column comparison and summary grids expand horizontally.

## Component Styling Conventions

- **Cards & Containers**: `rounded-lg border border-[#dadce0] bg-white p-5 shadow-xs`. Interactive cards add `transition-colors duration-150 hover:border-[#1a73e8]` without shifting layout geometry.
- **Navigation Items**:
  - Active item: `bg-[#e8f0fe] text-[#1a73e8] font-medium rounded px-3 py-2 text-sm`.
  - Inactive item: `text-[#5f6368] hover:bg-[#f1f3f4] font-medium rounded px-3 py-2 text-sm`.
- **Buttons**:
  - Primary action: `rounded bg-[#1a73e8] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1557b0] transition-colors`.
  - Secondary / outline action: `rounded border border-[#dadce0] bg-white px-3 py-1.5 text-xs font-medium text-[#1a73e8] hover:bg-[#f8fafd] transition-colors`.
  - Icon button: `flex h-8 w-8 items-center justify-center rounded text-[#5f6368] hover:bg-[#f1f3f4]`.
- **Badges & Pills**: Compact rectangular pills (`rounded px-2.5 py-0.5 text-xs font-medium`) pairing a semantic tint background with its matching dark foreground (e.g., `bg-[#e8f0fe] text-[#1a73e8]` for informational tags, `bg-[#e6f4ea] text-[#137333]` for ready/prescriptive states, `bg-[#fef7e0] text-[#b06000]` for pending/warning states).
- **Code & Spec Snippets**: Render inside `rounded-md border border-[#dadce0] bg-[#f8f9fa] p-4 font-mono text-xs text-[#202124] overflow-x-auto` so file excerpts and prompt comparisons stay clearly separated from surrounding prose.
- **Icons**: Use crisp 20px (`h-5 w-5`) or 16px (`h-4 w-4`) inline Material-style SVGs with `fill="currentColor"` or `stroke="currentColor"` so icon packages are not required and colors inherit cleanly.

## Accessibility & Compliance Invariants

- **WCAG AA Contrast**: Primary text (`#202124` on `#ffffff` and `#f8f9fa`), secondary text (`#5f6368` on `#ffffff`), primary actions (`#ffffff` on `#1a73e8` and `#1a73e8` on `#e8f0fe`), and semantic badges (`#137333` on `#e6f4ea`, `#b06000` on `#fef7e0`, `#c5221f` on `#fce8e6`) maintain at least 4.5:1 contrast for normal text and 3:1 for large text and UI boundaries.
- **Keyboard Navigation & Focus Rings**: Every interactive control (buttons, sidebar links, tabs, expandable sections, scorecard checkboxes) must be natively focusable and display a visible focus indicator (`focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1a73e8] focus-visible:ring-offset-1`).
- **Semantic Landmarks & ARIA**: Use semantic HTML elements (`<header>`, `<aside>`, `<nav>`, `<main>`, `<section>`, `<button>`) rather than clickable `<div>` elements. Icon-only buttons (such as the sidebar toggle) require an explicit `aria-label`, and active navigation tabs declare `aria-current="page"` or `aria-selected`.
- **Non-Color Status Encoding**: Never communicate state (lab readiness, pass/fail, authority tier) by color alone; always pair semantic colors or indicator dots with a visible text label.
- **Reduced Motion**: Keep transitions subtle (`duration-150` or `duration-200`) and avoid continuous animations or auto-playing motion.

## Settled without asking

- **Derived (WF-1, WF-2, WF-8).** Excluded CR2 branding, conformance-skill badges, and authentication controls from the design system and aligned the application shell with the self-referential Workshop Companion layout.
- **Derived (WF-4, app/globals.css, app/page.tsx, docs/context/CONVENTIONS.md).** Grounded the light-mode color tokens (`#1a73e8`, `#202124`, `#5f6368`, `#80868b`, `#f8f9fa`, `#ffffff`, `#dadce0`, `#e8f0fe`, `#f1f3f4`, `#e6f4ea`, `#137333`), `h-12` header, `w-64`/`w-16` collapsible sidebar, Tailwind CSS v4 setup, and system sans-serif font stack in the existing repository configuration and foundation specification.
- **Default.** Standardized warning (`#b06000` on `#fef7e0`) and error (`#c5221f` on `#fce8e6`) semantic badge tokens from the standard Google Cloud Material light palette so all four status states maintain WCAG AA contrast.
- **Default.** Scoped frontmatter `describes` to `app/**` because all Next.js UI layouts, pages, stylesheets, and components reside under `app/` in this repository.

## Changes needed elsewhere

- **docs/context/CONVENTIONS.md.** Reference `DESIGN.md` as the authoritative source for Google Cloud-inspired light-mode UI tokens and unofficial branding rules rather than duplicating color hex values inline.
- **docs/specs/active/workshop-foundation-SPEC.md.** Reference `DESIGN.md` in `WF-4` and `WF-8` instead of repeating the full color token list, and include `DESIGN.md` in the `Root` context tier referenced by `WF-5`.
- **docs/context/ARCH.md.** Replace "Google Cloud Customer Engineering console interface" and "Google Cloud design guidelines" wording with the unofficial Google Cloud-inspired Workshop Companion styling governed by `DESIGN.md`.

## Open Questions

- **Typography loading (system font stack vs. Google Fonts).** Should the application keep the zero-network system sans-serif stack currently in `app/globals.css`, or load `Roboto` / `Roboto Mono` via `next/font/google`? Recommended: Keep the system sans-serif and system monospace stacks, because zero external font requests guarantee instant, offline-friendly classroom rendering while still using `Roboto` natively on ChromeOS and Linux devices.
- **Unofficial header badge and attribution placement.** Should the top header bar display a subtle unofficial badge (such as `Unofficial Workshop` or `Community Lab`) alongside the application title, or omit any attribution badge in the header and place the open-source disclaimer only in the sidebar footer? Recommended: Use a neutral inline SVG icon (no `G` mark) with a subtle `Unofficial Workshop` pill in the header and a one-line open-source notice in the sidebar footer, because it immediately communicates the informal Googler-built training context without implying official Google Cloud endorsement.
