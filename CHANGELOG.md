---
type: changelog
title: Changelog
authority: historical
status: active
provenance:
  - written: charles-schiele/apply-workshop-foundation-plan
    at: 2026-12-07T15:48:00Z
    mode: revise
---

# Changelog — context-workshop

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Added
- Tool-agnostic Progressive Context Architecture `Core` documents (`docs/context/BRIEF.md` and `docs/context/SCHEMA.md`), Open Knowledge Format curriculum contract (`docs/knowledge/workshop-curriculum-KNOWLEDGE.md`), and baseline `historical` ADRs (`0001` zero-backend client architecture and `0002` syllabus-ordered progressive specs).
- Strict TypeScript interfaces and deterministic three-chapter curriculum datasets in `lib/` (`lib/types.ts`, `lib/curriculum.ts`, `lib/index.ts`).
- View-scoped component seams and ghosted preview panels under `app/components/` for `Harness & Tooling Explorer`, `Spec Tree & Knowledge Canvas`, and `Plan Runner & Diff-Gate Studio`, plus `WorkshopOverview` and `GhostedLabPreview`.
- Self-contained offline HTML workshop and lab guides in `docs/publish/` (`workshop-guide-PUB.html`, `lab-01-PUB.html`, `lab-02-PUB.html`, `lab-03-PUB.html`) with one-click copyable Google Antigravity prompts.

### Changed
- Refactored `app/layout.tsx` and `app/page.tsx` into the unofficial light-mode Progressive Context Workshop companion shell, removing authentication toggles and sample document counters.
- Rewrote `README.md`, `AGENTS.md`, and `docs/context/*` (`GLOSSARY.md`, `CONVENTIONS.md`, `CONSTRAINTS.md`, `ARCH.md`) with curated YAML frontmatter, progressive-disclosure reading rules, and standard `npm run typecheck` and `npm run build` verification.

## 0.1.0 - Seeded Release

### Added
- Initial project scaffolding from CR2 Web App template.
- Minimal Next.js front-end application with Google Cloud companion console styling.
- Out-of-the-box CR2 context tree and specification suite.
