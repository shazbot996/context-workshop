---
type: constraints
title: Constraints — Progressive Context Workshop
authority: prescriptive
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:50:00Z
    mode: revise
---

# Constraints — Progressive Context Workshop

This document defines the non-negotiable architectural, portability, and document-authority guardrails for `context-workshop`. When code conflicts with a constraint here, the code is in violation.

## One section per constraint: the rule, why it holds, and how a violation would be noticed

### Zero-Backend, Offline-Capable Client Runtime
- **The Rule**: The application must run entirely as a local client-side Next.js App Router front end backed by static TypeScript modules in `lib/`, with zero databases, ORMs, server API routes requiring external credentials, third-party login SDKs, or external CDN stylesheet/font/script requests.
- **Why It Holds**: Every workshop participant must be able to clone the repository, run `npm install && npm run dev`, and complete all three labs on restricted conference Wi-Fi or offline without cloud account provisioning or secret management.
- **How a Violation Would Be Noticed**: Adding database drivers, authentication SDKs, or cloud client libraries to `package.json`, creating credentialed route handlers under `app/api/`, or referencing `https://` stylesheets/scripts in `app/` or `docs/publish/*.html`.

### Tool-Agnostic Student Portability
- **The Rule**: All student-facing documentation (`README.md`, `AGENTS.md`, `docs/context/*`, `docs/knowledge/*`, `docs/decisions/*`, `docs/publish/*`) and application source files (`app/**`, `lib/**`) must rely solely on Git, Node.js (`npm`), a standard IDE, a web browser, and Google Antigravity—never requiring proprietary authoring sidecars, hidden local sidecar config directories, or custom conformance skill scripts.
- **Why It Holds**: Introducing unshipped authoring tooling or custom validation wrappers creates setup failures and distracts students from learning Progressive Context Architecture and plan-driven execution.
- **How a Violation Would Be Noticed**: Any student-facing document, UI badge, or `AGENTS.md` instruction referencing external sidecar tooling or requiring verification commands beyond `npm run typecheck` and `npm run build`.

### Progressive Context Directory & Authority Integrity
- **The Rule**: Repository documents must reside in their canonical Progressive Context Architecture directories (`docs/context/` for `Core` singletons, `docs/knowledge/` for `*-KNOWLEDGE.md`, `docs/design/active/` for `*-DESIGN.md`, `docs/decisions/` for numbered `NNNN-*-ADR.md`, `docs/specs/active/` for `*-SPEC.md`, `docs/plans/active/` for `*-PLAN.md`, and `docs/publish/` for `*-PUB.html`), and `historical` records (`docs/decisions/*` and released sections of `CHANGELOG.md`) must never be edited or deleted after creation.
- **Why It Holds**: Predictable folder placement and strict `prescriptive` / `descriptive` / `historical` authority separation ensure coding agents never overwrite architectural history or weaken safety guardrails to make a build pass.
- **How a Violation Would Be Noticed**: Placing Markdown or HTML artifacts outside their designated directory, omitting required YAML frontmatter on managed Markdown files, adding frontmatter to `AGENTS.md`, or modifying an existing committed ADR or released `CHANGELOG.md` entry in `git diff`.

### Unofficial Identity & Metadata-Only Data Isolation
- **The Rule**: UI views and standalone publications must never display official Google or Google Cloud logos, four-color brand marks, or official product claims, and `Knowledge` / `lib/` datasets must contain only synthetic educational metadata and never real customer records, PII, or secrets.
- **Why It Holds**: The repository is distributed as an unofficial open-source training companion that must be safe to share, fork, and present publicly without brand misrepresentation or data leakage.
- **How a Violation Would Be Noticed**: Rendering corporate brand marks or official console titles in `app/` or `docs/publish/`, or committing `.env` files, API keys, or non-synthetic data rows anywhere in the working tree.

## Open Questions

None.
