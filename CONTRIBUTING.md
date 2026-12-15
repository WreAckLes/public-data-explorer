# Contributing

## Workflow

- Use an issue or pull request to describe the user-facing behavior and acceptance criteria.
- Work on a focused branch and use pull requests rather than pushing unreviewed changes to `main`.
- Keep sample content visibly distinct from real data. Document provenance and licensing for any real dataset before integrating it.

## Local checks

```sh
npm install
npm run build
```

The project currently has no automated behavioral, accessibility, or integration tests. Add focused coverage when behavior changes; do not claim that a successful build validates live data behavior.

## Security and dependencies

Do not commit credentials or user data. Review licensing, provenance, privacy, and dependency impact before adding a data source or service.
