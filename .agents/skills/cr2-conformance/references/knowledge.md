## About a knowledge document

A knowledge document specifies a domain data asset, discovered enterprise catalog schema, or data contract in the Open Knowledge Format (`format: open-knowledge-format/1.0`).

It is **dual-capable in authority** (`KN-2`):
- **descriptive (default)**: When snapshotted from an upstream system of record (such as Dataplex, BigQuery, or a database explorer) or derived from existing codebase schemas, the external resource or code is the source of truth (`authority: descriptive`, `AC-1`, `AC-2`). Drift checks flag when the knowledge record is out of sync with upstream schema or code.
- **prescriptive (override)**: When authored as a target data contract or domain invariant specification that repository code must implement, the document declares `authority: prescriptive` (`CN-1`). Drift checks and plan verifications flag when repository code violates the declared schema or invariants.

**Document identifier and repository layout (`KN-5`):**
- Knowledge documents live in `docs/knowledge/` with filename suffix `-KNOWLEDGE.md` (e.g. `docs/knowledge/<slug>-KNOWLEDGE.md`).
- For dataset and table snapshots, `<slug>` is `<dataset>-<table>` in lowercase kebab-case (e.g. `docs/knowledge/analytics-orders-KNOWLEDGE.md`).
- Knowledge records are maintained in place as living domain descriptors (`lifecycle: false`).

**Frontmatter Schema (`KN-3`):**

Every knowledge document requires YAML frontmatter:

```markdown
---
type: knowledge
title: Analytics Orders — Open Knowledge Record
authority: descriptive # descriptive (default) | prescriptive
status: active
format: open-knowledge-format/1.0
schemaProfile: https://open-knowledge.format/v1/schemas/table.json
source: dataplex # dataplex | bigquery | explorer | manual
resourceUri: bigquery:cloud-gtm-corp.analytics.orders
dataset: analytics
table: orders
entity: Order
syncedAt: 2026-12-02T19:00:00.000Z
describes:
  - lib/orders/**
  - app/api/orders/**
---
```

**Field Invariants (`KN-3`):**
1. **`type`**: `type: knowledge` is fixed (aliases `data-contract` and `open-knowledge` map to `knowledge`).
2. **`authority`**: `"descriptive"` (default) or `"prescriptive"`. Empty squares on the `Knowledge` row inherit `descriptive` and admit both `Create` and `Derive`.
3. **`status`**: `"active"` for living records.
4. **`format`**: Standard Open Knowledge Format descriptor (default `"open-knowledge-format/1.0"`).
5. **`source`**: Origin of the record (`"dataplex"`, `"bigquery"`, `"explorer"`, or `"manual"`).
6. **Resource bindings**: At least one of `table`, `entity`, or `resourceUri` is required when `source` is `"dataplex"`, `"bigquery"`, or `"explorer"`.
7. **`describes`**: Optional list of repository-relative file paths or globs binding the record to code that reads, writes, or enforces the schema (`CN-10`).
8. **Metadata-only isolation (`DC-1`, `KN-12`)**: Never query, store, or embed live corporate data rows, PII, or credentials in knowledge documents.

**Required Body Sections (`KN-4`):**
1. A one-paragraph summary directly beneath the title (`# <Title>`)
2. `## Open Knowledge Resource and Metadata Descriptor`
3. `## Schema and Field Definitions`
4. `## Access Patterns, Queries, and Domain Invariants`
5. `## Open Questions`

**It belongs here:** discovered data catalog tables and views, field dictionaries, typed column modes and nullability constraints, canonical SQL/API query access templates, domain-level invariants, and target data contracts.

**It does not belong here:** live corporate data rows, query result sets, PII, multi-file code implementation step lists (which belong in `docs/plans/`), or architectural trade-off narratives (which belong in `docs/decisions/`).
