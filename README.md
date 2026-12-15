# Public Data Explorer

A frontend prototype for searching and filtering a small, illustrative collection of public-data catalogue cards. It demonstrates a discovery interface; it does not currently fetch public datasets or connect to a catalogue API.

## Implemented functionality

- Search sample dataset cards by title, description, publisher, and topic.
- Filter the cards by topic.
- Open a detail modal showing the selected sample record's description and metadata.
- Responsive layout rules are present in the stylesheet; verify behavior at target viewports before making accessibility or device-coverage claims.
- An empty-result message appears when the search/filter combination has no matching records.

The six records in `src/data.ts` are illustrative, not sourced live data. The hero graphic and figures are presentation-only. The “Submit a dataset,” sort control, and “Explore source” action do not submit data, sort records, or navigate to a real dataset source in the current implementation.

## Technology

- React 19 and TypeScript.
- Vite 6 and the React Vite plugin.
- Static sample records in `src/data.ts`.

There is no backend, Node.js API, external dataset integration, saved view, chart, or automated test suite in the current repository tree.

## Run locally

Requirements: Node.js and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. For a production build:

```sh
npm run build
npm run preview
```

A lockfile is not currently checked in. No environment variables are required by the current source.

## Data and API

There is no API or live data source to document yet. Do not treat sample publisher names, update labels, formats, figures, or the hero illustration as verified real-world data. Add source URLs, licenses, provenance, and freshness handling before presenting records as live public datasets.

## Checks and limitations

The CI workflow runs the TypeScript/Vite production build. No unit, integration, or accessibility test suite is configured. No deployed site or live demo has been verified.

## Architecture

See [current architecture](docs/architecture/current-state.md) for the frontend-only data flow.

## Roadmap

1. Add tests for search, topic filtering, modal behavior, and no-results states.
2. Select a documented public data source and define provenance, licensing, refresh, and failure behavior.
3. Integrate live records behind clear loading, empty, stale, and error states.
4. Add accessible charts only after real source data and interaction requirements are established.
5. Verify deployment before publishing a demo link.

## Screenshots

No genuine application screenshots are committed. See the [screenshot checklist](docs/screenshots/README.md).

## Contributing, security, and license

See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md). No license file is present; reuse terms are not stated.
