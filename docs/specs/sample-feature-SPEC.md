---
type: spec
title: Sample Feature — Dashboard Metrics Cards
authority: prescriptive
status: draft
describes:
  - app/page.tsx
---

# Sample Feature — Dashboard Metrics Cards

The Dashboard Metrics Cards provide Google Cloud Customer Engineers with rapid at-a-glance visibility into active project resources, cloud service statuses, and team activity directly from the primary console overview.

## 1. Metrics Display Rules

**1. Metrics cards render in a responsive three-column grid.**
On desktop screens, metrics cards are organized in a three-column horizontal layout, collapsing to a single column on mobile devices.

*Why:* A responsive multi-column grid optimizes dashboard space utilization across varying monitor sizes.

**2. Standard Google Cloud status color indicators.**
Metrics indicators must use Google Cloud status colors: `#34a853` for healthy/active, `#fbbc04` for warnings/in-progress, and `#ea4335` for degraded/error states.

*Why:* Familiar color-coding provides immediate intuitive status assessment consistent with Google Cloud standards.

## Open Questions

None.
