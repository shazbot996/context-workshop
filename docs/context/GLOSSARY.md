---
type: glossary
title: Glossary — Progressive Context Workshop
authority: prescriptive
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:50:00Z
    mode: revise
---

# Glossary — Progressive Context Workshop

This glossary defines canonical Progressive Context Architecture and curriculum terminology used across specifications, plans, documentation, and application views.

## One entry per term: what it means here, and what it does not

### Antigravity Harness
- **What it means**: The execution environment (Google Antigravity CLI or Antigravity 2.0 IDE surface) that orchestrates model reasoning, workspace file tools, terminal verification commands, skills, and MCP servers against repository context.
- **What it does not mean**: The underlying language model weights alone, or an unguided chat box disconnected from repository files and build checks.

### Spec Tree
- **What it means**: The progressive-disclosure hierarchy of repository Markdown documents—`Root` (`README.md`, `CHANGELOG.md`, `AGENTS.md`), `Core` (`docs/context/*`), `Knowledge` (`docs/knowledge/*`), `Decisions` (`docs/decisions/*`), and `Specs` (`docs/specs/*`)—loaded from broad invariants down to narrow feature rules, with explicit `prescriptive`, `descriptive`, or `historical` authority.
- **What it does not mean**: Passive wiki pages allowed to drift silently from code, or monolithic single-file prompts that duplicate shared tokens and schemas.

### Knowledge Boundary & MCP URI
- **What it means**: The architectural split between stable, small-footprint domain schemas stored directly in repository `Knowledge` contracts (`docs/knowledge/*-KNOWLEDGE.md`) and large, dynamic, or external enterprise catalogs referenced via metadata-only Model Context Protocol (MCP) resource URIs (such as `mcp://catalog/...`).
- **What it does not mean**: Embedding live production database rows, PII, credentials, or multi-megabyte data dumps inside Markdown specifications.

### Atomic Execution Plan
- **What it means**: A step-numbered prescriptive document (`docs/plans/active/*-PLAN.md`) derived from a parent `Spec` where every step declares its exact target `Files` and an observable `Done when` verification condition.
- **What it does not mean**: An open-ended backlog wish list, architectural trade-off debate, or unverified single-shot rewrite of the entire codebase.

### Diff-Gated Autonomy
- **What it means**: The operating discipline in which an agent executes bounded plan steps autonomously inside isolated file seams while pausing at explicit human diff-review and compilation gates (`npm run typecheck`, `npm run build`) before advancing or expanding scope.
- **What it does not mean**: Blindly auto-accepting sweeping multi-directory edits without inspecting file boundaries or running deterministic verification checks.

### Ephemeral Code Layer
- **What it means**: Treating implementation code under `app/` and `lib/` as a clean, regenerable downstream artifact synthesized from durable `Core`, `Knowledge`, and `Spec` documents through an `Atomic Execution Plan`.
- **What it does not mean**: Throwaway prototype quality, skipping strict TypeScript types, or letting ad-hoc code edits silently override `prescriptive` specifications.

### Workshop Companion
- **What it means**: This repository's self-referential, unofficial light-mode Next.js web console that serves simultaneously as the instructor's live presentation medium and the hands-on application students assemble across Labs 1, 2, and 3.
- **What it does not mean**: An official Google Cloud web console, a multi-tenant hosted SaaS dashboard, or a server-backed management portal.

## Open Questions

None.
