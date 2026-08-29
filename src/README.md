# Src

## Purpose

Contains the production implementation of System Change Tracker: command handling, domain rules, storage, reports, and local serving as applicable.

## Contents

- `adapters.mjs` — Collects supported platform observations for System Change Tracker and provides explicit safe fallbacks where collection is unavailable.
- `cli.mjs` — Implements System Change Tracker's command-line interface and coordinates validation, persistence, report generation, and local serving.
- `dashboard.mjs` — Builds System Change Tracker's dashboard view model, summary presentation, and interactive HTML report.
- `normalize.mjs` — Normalizes platform-specific observations into System Change Tracker's stable records and derives summaries or recommendations.
- `store.mjs` — Loads, validates, and persists System Change Tracker records in local JSON or SQLite storage.
- `web.mjs` — Runs the local HTTP dashboard for browsing System Change Tracker snapshot history and changes.

## Responsibilities

Production behavior belongs here. Generated reports, user data, and repository documentation should remain outside this folder.

## Important Notes

- This folder is part of **System Change Tracker** and should be kept consistent with the commands and architecture documented in the root README.
- Paths and file roles listed above reflect the current repository implementation.

