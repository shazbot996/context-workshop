# Architecture of context-workshop

This document describes the high-level architecture, module decomposition, and integration seams of context-workshop.

## What the parts are

1. **Root Layout (`app/layout.tsx`)**: Establishes global HTML framing, metadata tags, and font definitions.
2. **Dashboard Console (`app/page.tsx`)**: The primary Google Cloud Customer Engineering console interface featuring top branding, profile session controls, collapsible navigation, and card widgets.
3. **Global Styling (`app/globals.css`)**: Tailwind CSS imports and root CSS custom properties.
4. **CR2 Context Tree (`docs/`)**: Canonical specifications, implementation plans, architectural decisions, and domain context documents.

## How they fit

The application uses Next.js App Router. Requests to `/` render `app/page.tsx` within the framing provided by `app/layout.tsx`. Tailwind CSS provides rapid, utility-first styling adhering to Google Cloud design guidelines.

## The seams

- **Authentication Seam**: The top navigation profile section provides placeholder session toggles, ready to be wired into Google Cloud OAuth or Firebase Auth providers.
- **Data Fetching Seam**: Main dashboard cards connect directly to downstream Google Cloud APIs (Cloud Run, Vertex AI, GCS) via client-side fetch or Next.js route handlers.

## Open Questions

None.
