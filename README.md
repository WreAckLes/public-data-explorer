# Public Data Explorer

A React and TypeScript interface prototype for discovering public datasets. The current experience includes keyword search, topic filters, dataset cards, and a detail modal.

## Current implementation

- React 19, TypeScript and Vite.
- Search across dataset title, description, publisher, and topic.
- Filter the collection by topic.
- Open a detail view for each dataset.
- Responsive layout with a sample dataset catalogue.

**Data notice:** all six records in `src/data.ts` are illustrative examples. They are not fetched from live public-data portals, and their publisher names, update labels, and file sizes are sample interface content.

The “Submit a dataset”, sort control, and “Explore source” action are visual prototype elements and are not connected to submission, sorting, or external dataset URLs yet.

## Run locally

```sh
npm install
npm run dev
```

Create a production build:

```sh
npm run build
npm run preview
```

## Quality checks

GitHub Actions runs the TypeScript/Vite production build on pushes and pull requests.

## Roadmap

1. Replace illustrative records with a documented public API or downloadable open-data catalogue.
2. Store real source URLs, licence details, update dates, and dataset formats.
3. Implement functional sorting and source navigation.
4. Add loading, empty, and error states for remote data.
5. Add accessible charts and automated tests.

## Project status

**Frontend prototype / active development.** The current repository demonstrates the discovery interface; it does not yet provide live public-data integration.
