# Constraints for context-workshop

This document specifies the non-negotiable architectural constraints for the project.

## Front-End Only Scope

- **The Rule**: The application must remain a lightweight front-end console without embedded database daemons, ORMs, or server-side persistence engines.
- **Why It Holds**: Immediate runnability and zero-configuration setup require that any developer can clone and run the application with `npm install && npm run dev` without local database setups.
- **Violation Notice**: Adding Prisma, TypeORM, SQLite, or similar database drivers to `package.json` violates this constraint.

## Canonical CR2 Document Locations

- **The Rule**: Specifications belong exclusively in `docs/specs/`, implementation plans in `docs/plans/`, and architectural decisions in `docs/decisions/`.
- **Why It Holds**: CR2 collection navigation requires strict directory conventions to display healthy board columns without wayward document errors.
- **Violation Notice**: Any documentation file placed outside its designated canonical folder will be flagged as unreviewed or missing by CR2.

## Open Questions

None.
