# Phase 6C — Citation & Academic Compliance Engine (Deterministic, no AI)

## Goal
Build a production-grade Citation & Academic Compliance Engine using the existing Skills Framework and Data Platform integration contracts, deterministic only (no AI, no agents, no workflow automation beyond a rule-based pipeline).

## Cycles

### Cycle 1 — Canonical Reference Model + Compliance Interfaces
- [ ] Review existing citation-related code (`src/services/citationService.ts`) and confirm gap vs required canonical model
- [ ] Add canonical reference model (all required fields) + reference type union:
  - Journal Article, Book, Book Chapter, Conference Paper, Thesis, Dissertation, Website, Government Publication, Dataset, Patent, Preprint, Technical Report, Software, Standard
- [ ] Define deterministic engine interfaces:
  - Citation formatting, bibliography generation, in-text citation generation
  - Identifier validation (DOI/ORCID/ISBN/ISSN) interfaces
  - Manuscript compliance validation interfaces
  - Journal requirement pack interface + registry interface
  - Structured compliance report schema
- [ ] Add unit tests for canonical model + adapter/normalization from existing `CitationMetadata` (no AI, no network)
- [ ] Run lint + build + tests
- [ ] Summarize changes
- [ ] List remaining work
- [ ] Recommend next cycle

### Cycle 2 — Citation Formatting Engine + Bibliography Generation
- [ ] Implement style registry + deterministic formatters
- [ ] Implement supported styles:
  - APA(7), MLA, Chicago, Harvard, IEEE, Vancouver, AMA, ACS
- [ ] Deterministic reference list sorting/formatting
- [ ] Golden tests for exact string outputs
- [ ] Lint/build/tests

### Cycle 3 — Identifier Validation (DOI, ORCID, ISBN, ISSN)
- [ ] DOI syntax validator (deterministic)
- [ ] ORCID checksum + syntax validator
- [ ] ISBN-10/ISBN-13 checksum validator
- [ ] ISSN checksum validator
- [ ] Structured issue output model
- [ ] Lint/build/tests

### Cycle 4 — Reference Consistency + Duplicate/Missing/Unused/Broken
- [ ] Normalize citations + references into keys
- [ ] Detect duplicates (DOI-first fallback keys)
- [ ] Detect missing references / unused references / broken citations
- [ ] Validate ordering (style-dependent rules as first pass)
- [ ] Lint/build/tests

### Cycle 5 — Journal Requirement Packs + Rule Framework
- [ ] Implement JournalRequirementPack and registry (extensible without core changes)
- [ ] Implement rule application framework:
  - required sections
  - abstract rules
  - figure/table numbering + captions
  - citation completeness
  - reference completeness
  - ethical statements (funding, COI, ethics, data availability, acknowledgements, etc.)
- [ ] Lint/build/tests

### Cycle 6 — Manuscript Validation Engine + Validation Pipeline
- [ ] Implement reusable pipeline stages (independently testable)
- [ ] Orchestrate:
  - load manuscript input
  - extract references (from provided structured inputs only)
  - normalize
  - validate identifiers
  - check citation consistency
  - check journal rules
  - generate compliance report
- [ ] Lint/build/tests

### Cycle 7 — Structured Compliance Reporting (authoritative validation layer)
- [ ] Finalize ComplianceReport schema
- [ ] Add stage result traceability + structured issue locations
- [ ] Snapshot tests for report JSON stability
- [ ] Lint/build/tests

## Notes / Constraints
- Deterministic only: no AI calls, no external lookups required.
- No redesign of architecture; integrate via existing Skills Framework contracts.
- UI independent: engine returns structured results.

## Progress Tracker
- [ ] Cycle 1 started
- [ ] Cycle 1 completed
- [ ] Cycle 2 started
- [ ] Cycle 2 completed
