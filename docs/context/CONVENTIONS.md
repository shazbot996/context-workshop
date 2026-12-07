# Conventions for context-workshop

This document details the development conventions, coding patterns, and UI standards across the application.

## Front-end Component Architecture

- **React 19 & Next.js App Router**: Prefer standard Server and Client Components using idiomatic hooks.
- **Client Components**: Mark client-interactive components explicitly with `"use client";` at the very top.
- **Styling**: Use Tailwind CSS utility classes. Adhere to Google Cloud console color palettes (`#1a73e8` primary, `#202124` body foreground, `#f8f9fa` surface).

## TypeScript Practices

- **Strict Types**: Always compile with strict mode enabled. Avoid `any` types; prefer strict interfaces and union discriminants.
- **Path Aliases**: Use `@/*` imports resolved to the project root for clarity and consistency across modules.

## Open Questions

None.
