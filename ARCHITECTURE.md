# Public Data Explorer — Architecture

## Current verified shape
The current application is a React 19, TypeScript and Vite frontend. The interface supports search, filtering and detail views. Its six records in src/data.ts are illustrative data, not evidence of a live external dataset integration.

## Current data flow
The UI reads the local illustrative records and presents them through the client-side exploration experience. A live ingestion service, external API contract or persistent data store is not established in the current baseline.

## Proposed target architecture
1. A documented public dataset is selected.
2. A data adapter retrieves or imports source records.
3. Validation and normalisation produce a stable application data model.
4. The frontend presents search, filters and record details.
5. Provenance and freshness metadata remain visible to users.

## Decisions to make
- Dataset publisher, licence and source URL.
- API access, download or scheduled ingestion method.
- Refresh frequency and caching policy.
- Data validation and missing-value handling.
- Pagination and performance strategy.

## Quality and trust
Show the source, update timestamp and known limitations. Handle unavailable sources without presenting stale information as current.

## Status
The data integration architecture is proposed. The current illustrative dataset must not be represented as live public data.
