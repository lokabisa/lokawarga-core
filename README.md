# Lokawarga Core

Lokawarga Core is the core domain logic and data schema layer for community
(RT/RW) management in Indonesia, designed with a **local-first** and
**PII-safe by design** architecture.

This repository focuses on **data models, domain rules, and storage abstractions**.
User interfaces, hosting, and operational services are intentionally excluded.

---

## Scope

This repository contains:

- **Core domain logic**  
  (community, household, resident, fee, ledger)
- **JSON Schemas** (draft 2020-12)
- **Storage abstractions** (browser-first, IndexedDB-ready)
- **Deterministic use cases** (e.g. fee → ledger integration)

This repository does **NOT** include:

- UI / frontend applications
- Backend servers or APIs
- Hosting, deployment, or infrastructure configuration
- Authentication or user-facing identity systems

---

## Design Principles

Lokawarga Core is built with the following principles:

- **Schema-first**  
  Data contracts are defined and validated via JSON Schema.
- **Local-first**  
  Data is designed to live primarily on user-controlled devices.
- **Privacy by design**  
  No Personally Identifiable Information (PII) is required by default.
- **Deterministic domain logic**  
  Business rules are explicit, testable, and idempotent.
- **Auditability over convenience**  
  Tests and schemas act as verifiable claims, not documentation only.

---

## Data & Privacy Model

Lokawarga Core does **not** store personal data such as:

- Full names
- Phone numbers
- National ID numbers
- Precise personal addresses

Identifiers used in the domain are **opaque and contextual**
(e.g. householdId, residentId) and are not inherently identifying.

Detailed explanations are available in:

- [`docs/pii-claim.md`](docs/pii-claim.md) — explicit PII claims and guarantees
- [`docs/threat-model.md`](docs/threat-model.md) — threat analysis and assumptions
- [`docs/data-flow.md`](docs/data-flow.md) — data movement and boundaries

---

## Architecture Overview

High-level structure:

```text
packages/
  core/          Domain logic & use cases
  schemas/       JSON Schema definitions
  storage-idb/   IndexedDB storage adapter (browser-first)
docs/            Security & data documentation
```

### Storage Model

- Domain logic depends on a `StoragePort` interface.
- Concrete storage implementations are swappable:
  - In-memory (for tests)
  - IndexedDB (for browsers / PWA)
- No storage implementation embeds domain assumptions.

---

## Fee → Ledger Integration

Financial flows follow explicit domain rules:

- Fee payments emit domain events.
- Ledger entries are derived deterministically from events.
- Ledger is append-only.
- Duplicate processing is prevented via idempotent keys.

This ensures:

- No double-booking
- Clear audit trail
- Predictable financial state

---

## Development & Testing

This repository uses browser-compatible tooling only.
Node.js is used **for development tooling and testing**, not as a runtime target.

### Run tests

```bash
pnpm install
pnpm test
```

Tests cover:

- JSON Schema validation (Ajv, draft 2020-12)
- Core domain logic
- Fee → Ledger integration
- Storage adapters (including IndexedDB via fake-indexeddb)

---

### What This Repository Is NOT

To avoid confusion, this repository is not:

- A complete application
- A hosted service
- A drop-in RT/RW management system
- An official government product

It is a reference core and schema layer intended for reuse, extension, or independent deployment.

---

### Status

This repository is an open-core mirror of an internally hosted system. The public version exists to provide transparency, auditability, and reusable domain foundations.

The API surface may evolve, but changes aim to preserve schema stability and privacy guarantees.

---

### License

Apache License 2.0
Copyright © Lokabisa
