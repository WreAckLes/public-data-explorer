![PUBLIC DATA EXPLORER](https://capsule-render.vercel.app/api?type=waving&height=190&color=0%3A052e2b%2C100%3A059669&text=PUBLIC%20DATA%20EXPLORER&fontColor=ffffff&fontSize=34&fontAlignY=36&desc=Making%20public%20information%20easier%20to%20discover&descAlignY=58&descSize=15)

<p align="center">
  <img src="https://img.shields.io/badge/Project-Open%2520Source%2520Portfolio-blueviolet?style=for-the-badge" alt="Project" />
  <img src="https://img.shields.io/github/last-commit/WreAckLes/public-data-explorer?style=for-the-badge&color=0ea5e9" alt="Last commit" />
  <img src="https://img.shields.io/github/actions/workflow/status/WreAckLes/public-data-explorer/ci.yml?branch=main&style=for-the-badge&label=CI" alt="CI status" />
</p>

<p align="center"><strong>React · TypeScript · Vite</strong></p>
<p align="center"><img src="https://skillicons.dev/icons?i=react,typescript,vite,html,css,git&theme=dark" alt="Technology stack" /></p>

---
# Public Data Explorer

**Mission:** make public information easier for people to find, understand, and put to use.

**Purpose:** create a clear discovery experience for public datasets, helping students, researchers, community organisations, and entrepreneurs identify relevant information without having to navigate many disconnected portals.

## Who it is for

- Students and researchers looking for credible source material.
- Community organisations exploring evidence about local needs.
- Entrepreneurs and analysts looking for reusable public information.
- Anyone who needs to understand where a dataset came from and how it may be used.

## Problem it addresses

Public data can be difficult to discover and compare. A useful catalogue should explain what a dataset contains, who published it, when it was updated, what licence applies, and where the original source can be accessed.

## Current implementation

- React 19, TypeScript, and Vite.
- Search across dataset title, description, publisher, and topic.
- Filter the collection by topic.
- Open a detail view for each dataset.
- Responsive layout with a sample dataset catalogue.

**Data integrity notice:** all six records in src/data.ts are illustrative examples. They are not fetched from live public-data portals. Publisher names, update labels, and file sizes are sample interface content. The “Submit a dataset”, sort control, and “Explore source” action are not connected to live services.

## Project structure

- src/App.tsx — catalogue interface, search, topic filtering, and detail view.
- src/data.ts — six illustrative dataset records.
- src/styles.css — visual styling and responsive layout.
- package.json and tsconfig.json — frontend scripts and TypeScript configuration.
- .github/workflows/ci.yml — production-build check.

## Delivery roadmap

| Stage | Intended outcome | Completion evidence |
| --- | --- | --- |
| 1. Trustworthy catalogue model | Define the metadata required to describe a dataset. | Documented schema for publisher, source URL, licence, format, geography, and update date. |
| 2. Real source integration | Replace illustrative records with a documented open-data source. | Live records are traceable to their original publisher and refresh process. |
| 3. Useful discovery | Make filtering, sorting, and source navigation work. | Search and filters operate on real metadata; source links resolve correctly. |
| 4. Understanding and accessibility | Help users interpret datasets responsibly. | Accessible charts, clear caveats, keyboard support, and responsive states. |
| 5. Reliability | Handle changes and failures in external data sources. | Loading, empty, error, and stale-data states plus automated tests. |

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

## Contributing

Open an issue describing the discovery or data-quality problem before proposing a substantial change. Dataset integrations must include a traceable publisher/source URL, licence information where available, update/freshness handling, and clear failure states. Keep illustrative records visibly labelled until they are replaced with verified source data.

## Licence

No licence file is currently present. All rights remain with the respective rights holders; do not assume permission to reuse or redistribute this project until a licence is added.

## Project status

**Frontend discovery prototype.** It demonstrates the user experience, not a live public-data aggregation service. Dataset accuracy and licensing must be verified against original publishers before release.

## Project documentation

- [Mission](MISSION.md) — purpose, audience and success criteria.
- [Roadmap](ROADMAP.md) — staged priorities and acceptance criteria.
- [Architecture](ARCHITECTURE.md) — current technical baseline and proposed direction.
- [Changelog](CHANGELOG.md) — verified project changes.
- [Contributing](CONTRIBUTING.md) — contribution and verification guidance.
