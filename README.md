# Public Data Explorer

An accessible, search-first interface for exploring public datasets and career opportunities. This project focuses on polished frontend engineering, clear provenance, and useful discovery flows.

## Stack
- React + TypeScript + Vite
- Read-only opportunity API from `service-health-dashboard`
- Sample records in `src/data.ts` are illustrative, not live public data

## Run locally
```sh
npm install
npm run dev
```

For the opportunity feed, start `service-health-dashboard` on port `8000`; Vite proxies `/api` requests to it. The main catalog remains available if the API is offline.

## Current features
- Search by title, topic, and publisher
- Filter by topic
- Dataset cards with freshness and source details
- Search source-attributed career opportunities from the shared API
- Clear unavailable/empty feed states instead of implying sample data is live
- Responsive layout

## Next
Replace illustrative catalog content with source-licensed public datasets, add accessible data visualizations, and test feed loading and failure states.
