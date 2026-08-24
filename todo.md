# Project TODO

- [x] Add normalized read-only snapshot collectors with configured categories, default secret masking, and ignore rules.
- [x] Persist local snapshots and compare added, removed, changed, and unchanged metadata entries.
- [x] Add timeline, diff, JSON/CSV export, manual snapshots, and a foreground-only periodic snapshot mode.
- [x] Add portable Linux and Windows launchers, synthetic cross-platform fixtures, documentation, and automated tests.
- [x] Validate the CLI, create a private GitHub repository, and push the completed project.
- [x] Correct the export command’s diff-expression syntax and reverify the portable demo workflow.
- [x] Keep the SQLite store open until an asynchronous snapshot command completes.
- [x] Add a self-contained visual diff viewer for two selected local snapshots.
- [x] Add an interactive chronological snapshot timeline with clickable markers and selected-event detail.
- [x] Add a browser-side PDF export action for the currently selected visual snapshot comparison.
- [x] Add a platform-compatible HTTP report start command that binds to the supplied port without running the foreground snapshot loop.
