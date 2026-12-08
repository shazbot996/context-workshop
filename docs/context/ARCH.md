---
type: arch
title: Architecture — Progressive Context Workshop
authority: descriptive
status: active
describes:
  - app/**
  - lib/**
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:50:00Z
    mode: revise
---

# Architecture — Progressive Context Workshop

This document describes the client-side module decomposition, data flow, and view-scoped component seams of `context-workshop`.

## What the parts are

1. **Root Document Frame (`app/layout.tsx`, `app/globals.css`)**: Next.js App Router Server Component layout defining page metadata and Tailwind CSS v4 light-mode styling tokens governed by `docs/design/active/workshop-companion-design-system-DESIGN.md`.
2. **Workshop Companion Shell (`app/page.tsx`)**: Client-side application shell rendering the unofficial light-mode header bar (`Progressive Context Workshop` title, `Unofficial Workshop` pill, lab readiness indicator), collapsible navigation sidebar, and active view router using typed `WorkshopViewId` state.
3. **Shared Starter Views (`app/components/WorkshopOverview.tsx`, `app/components/GhostedLabPreview.tsx`)**: The landing overview panel (displaying the three-hour runtime budget, progressive-disclosure reading order strip, and chapter cards) and the reusable orientation-plus-dimmed-wireframe wrapper for unbuilt labs.
4. **View-Scoped Syllabus Seams (`app/components/*`)**: Three isolated directories corresponding 1:1 with the workshop chapters:
   - `app/components/harness-explorer/HarnessExplorerView.tsx` (Chapter 1: `Harness & Tooling Explorer`)
   - `app/components/spec-tree-canvas/SpecTreeCanvasView.tsx` (Chapter 2: `Spec Tree & Knowledge Canvas`)
   - `app/components/plan-runner-studio/PlanRunnerStudioView.tsx` (Chapter 3: `Plan Runner & Diff-Gate Studio`)
5. **Typed Curriculum Data Layer (`lib/types.ts`, `lib/curriculum.ts`, `lib/index.ts`)**: Strict TypeScript interfaces and deterministic read-only datasets implementing `docs/knowledge/workshop-curriculum-KNOWLEDGE.md` and `docs/context/SCHEMA.md`.
6. **Progressive Context Tree & Offline Guides (`docs/**`)**: Foundational `Core`, `Knowledge`, `Design`, and `Decisions` context documents alongside `Specs`, `Plans`, and self-contained offline HTML lab handouts in `docs/publish/`.

## How they fit

Requests to `/` render `app/layout.tsx` around the client-interactive `app/page.tsx` shell. Navigation stays client-side via `WorkshopViewId` (`"overview" | "harness-explorer" | "spec-tree-canvas" | "plan-runner-studio"`), keeping the `h-12` header and collapsible `w-64`/`w-16` sidebar mounted while switching the scrollable `<main>` workspace between `WorkshopOverview` and the three syllabus view components. Every view imports its typed curriculum structures exclusively from `@/lib` with zero network fetches, backend routes, or external state stores, and adheres to the informal Google Cloud-inspired light palette defined in `docs/design/active/workshop-companion-design-system-DESIGN.md`.

## The seams

- **Curriculum Data Seam (`@/lib`)**: `lib/index.ts` re-exports all interfaces from `lib/types.ts` and deterministic constants (`WORKSHOP_OVERVIEW`, `SYLLABUS_MODULES`, `MODULE_1_HARNESS_DATA`, `MODULE_2_SPEC_TREE_DATA`, `MODULE_3_PLAN_RUNNER_DATA`) from `lib/curriculum.ts`, allowing Labs 1–3 to build rich interactive UI without touching shared data contracts.
- **View Isolation Seams (`app/components/<view-slug>/`)**: Each lab replaces the ghosted starter preview inside its own dedicated directory (`harness-explorer/`, `spec-tree-canvas/`, or `plan-runner-studio/`) and updates its corresponding `SyllabusModuleMeta.status` entry without modifying sibling lab directories.
- **Offline Publication Seam (`docs/publish/*-PUB.html`)**: Self-contained HTML5 handouts mirror the syllabus workflow and prompt templates with inline CSS and vanilla JS so students have uninterrupted lab instructions even while Next.js is stopped or rebuilding.

## Open Questions

None.
