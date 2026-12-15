# Current architecture

```mermaid
flowchart LR
  USER[User] --> BROWSER[Browser]
  BROWSER --> VITE["Vite-served React app"]
  VITE --> APP["src/App.tsx"]
  APP --> SEARCH["In-memory search and topic filter"]
  APP --> DETAIL["Selected-record detail modal"]
  DATA["src/data.ts<br/>6 illustrative records"] --> SEARCH
  DATA --> DETAIL
  SEARCH --> RESULTS["Rendered sample cards or empty-result message"]
  API["No backend or external data API in current repository"]
```

## Boundaries

- Data is imported locally from `src/data.ts`; no network-backed catalogue is configured.
- Search/filter and selected-record state live in React component state.
- The displayed publisher, freshness, format, and values are illustrative; source provenance is not available.
- The submit and sort controls are presentation-only in the current code, and the modal's “Explore source” button does not open a data source.
- No deployment architecture has been verified.
