---
type: decision
title: Zero-backend client-side Next.js architecture
authority: historical
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:52:00Z
    mode: create
---

# ADR 0001: Zero-backend client-side Next.js architecture

## Context

`context-workshop` is delivered live in a three-hour (`180`-minute) classroom setting where dozens of engineers clone the repository onto heterogeneous laptops, corporate environments, and conference Wi-Fi networks. The application must act simultaneously as the instructor's slide-replacing visual companion and the local workspace students assemble with Google Antigravity across three labs. Any setup step requiring database daemons, cloud credentials, `.env` secrets, OAuth callbacks, or live external API calls introduces classroom failure modes that consume lab time without teaching Progressive Context Architecture.

## Decision

We build `context-workshop` as a zero-backend, client-side Next.js App Router application backed exclusively by deterministic, read-only TypeScript data modules in `lib/` (`lib/types.ts`, `lib/curriculum.ts`, `lib/index.ts`), plus self-contained offline HTML handouts in `docs/publish/`. All interactive state (active syllabus tab, sidebar collapse, runtime mode comparisons, spec graph inspection, and plan diff gates) runs in client memory inside the browser with zero server API routes, zero databases, zero authentication providers, and zero external CDN assets.

## Alternatives

- **Local SQLite / Prisma Backend with Next.js Route Handlers**: Provides realistic CRUD persistence, but native binary builds, schema migrations, and local file locks break frequently across locked-down developer machines and add boilerplate outside the workshop's pedagogical scope.
- **Live Cloud Service & MCP Backend Integration**: Connects student apps to hosted cloud catalogs and live model endpoints, but requires per-student IAM credentials, `.env` secret distribution, and stable outbound network access during class.
- **Static Markdown Slide Deck Only**: Eliminates runtime dependencies altogether, but sacrifices the self-referential hands-on feedback loop where students compile and verify real React/TypeScript views from progressive specifications.

## Consequences

- Cloning the repository and running `npm install && npm run dev` works reliably offline or on restricted networks with zero `.env` configuration.
- `npm run typecheck` and `npm run build` serve as fast, deterministic, credential-free verification gates for Google Antigravity after every plan step.
- Interactive selections reset on full page reload unless stored in component state, and external enterprise data sources (such as MCP catalog URIs) are modeled through deterministic metadata schemas rather than live network queries.

## Open Questions

None.
