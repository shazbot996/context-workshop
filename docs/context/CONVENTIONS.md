---
type: conventions
title: Conventions — Progressive Context Workshop
authority: prescriptive
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:50:00Z
    mode: revise
---

# Conventions — Progressive Context Workshop

This document establishes the development, styling, TypeScript, and specification-authoring conventions for `context-workshop`, along with the reason each convention holds.

## One section per area, each convention with its reason

### Light-Mode UI Tokens & Unofficial Branding
- **Cite the shared Design System**: All Next.js layouts and components follow `docs/design/active/workshop-companion-design-system-DESIGN.md` for Tailwind CSS v4 light-mode tokens (`#1a73e8` primary accent, `#202124` primary text, `#5f6368` secondary text, `#f8f9fa` canvas, `#ffffff` card/header/sidebar surface, `#dadce0` hairline border, `#e8f0fe` active tint) and unofficial open-source identity (`Unofficial Workshop` badge, inline SVGs, no corporate logos), because centralizing visual rules in one design document keeps classroom views consistent without bloating feature specs.
- **Semantic HTML & Non-Color Status Labels**: Pair every status badge color with an explicit text label (such as `Preview` or `Ready`) and use native `<header>`, `<aside>`, `<nav>`, `<main>`, and `<button>` landmarks with visible focus rings (`focus-visible:ring-2 focus-visible:ring-[#1a73e8]`), because projector contrast and keyboard navigation must hold for every student without extra accessibility libraries.

### Strict TypeScript & Module Imports
- **Zero `any` under `strict: true`**: Every module in `lib/` and `app/` compiles with `strict: true` and uses explicit interfaces, `readonly` arrays, and string-literal discriminated unions rather than `any` or unsafe casts, because deterministic compile-time errors give Google Antigravity immediate self-correction signals during `npm run typecheck`.
- **Root Path Aliases (`@/*`)**: Cross-directory imports use `@/lib` and `@/app/components/...` rather than deep relative `../../` chains, because stable root-anchored imports remain valid when components are refactored inside a view seam.

### Progressive-Disclosure Citations
- **Cite Upstream Tiers Instead of Copying**: Downstream feature `Specs` (`docs/specs/active/*-SPEC.md`) cite `docs/design/active/workshop-companion-design-system-DESIGN.md` for visual tokens, `docs/context/CONSTRAINTS.md` for runtime guardrails, and `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` for curriculum schemas rather than pasting hex tables or dataset literals inline, because thin specs keep agent attention focused on view-specific behavior and eliminate multi-file sync drift.
- **Curated YAML Frontmatter**: Managed Markdown documents in `README.md`, `CHANGELOG.md`, and `docs/**` start with YAML frontmatter (`type`, `title`, `authority`, `status`, plus `describes` on specs/descriptive docs and `parent` on plans), while `AGENTS.md` stays plain Markdown, because frontmatter makes document authority and parent-child lineage explicit in any IDE.

### In-Spec Local Truth vs. MCP URI Data Boundaries
- **Small Deterministic Contracts Live in `Knowledge`, Dynamic Catalogs Use MCP URIs**: Compact, version-controlled workshop schemas and invariants live in `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` and `lib/curriculum.ts`, whereas external or high-cardinality enterprise assets are modeled exclusively as metadata-only MCP resource URIs (`mcp://...`), because mixing live external payloads into Markdown corrupts git history and overflows context budgets.

### View-Scoped Component Seams
- **One Directory per Syllabus Lab**: Interactive lab implementations live inside isolated kebab-case directories under `app/components/` (`harness-explorer/`, `spec-tree-canvas/`, `plan-runner-studio/`), while shared shell framing stays in `app/page.tsx`, `app/components/WorkshopOverview.tsx`, and `app/components/GhostedLabPreview.tsx`, because strict file seams prevent Labs 1, 2, and 3 from colliding or overwriting sibling work.
- **Client Interactivity Boundary**: Interactive views and stateful components declare `"use client";` at line 1 while `app/layout.tsx` remains a clean Server Component for metadata and document framing, because Next.js App Router requires explicit client boundaries for React state hooks.

## Open Questions

None.
