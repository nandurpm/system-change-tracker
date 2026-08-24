# System Change Tracker

**System Change Tracker** is a portable local “Git diff for your computer.” It creates read-only snapshots of selected metadata, stores them in a local SQLite file, compares snapshots, and reports added, removed, changed, and unchanged values.

> **Safety and privacy boundary:** The tool never modifies settings, services, drivers, applications, or network configuration. Values whose keys look like passwords, tokens, credentials, cookies, API keys, or secrets are masked before storage and export. Use ignore rules for any other metadata you do not want to retain.

| Snapshot approach | Best for | Trade-offs |
|---|---|---|
| Run `snapshot` manually | Occasional review before/after a planned change | Lowest footprint; the user chooses every snapshot time. |
| Run `watch` in an open terminal | Temporary periodic comparison during troubleshooting | Produces foreground snapshots at a selected interval; it stops when the terminal closes and never installs a background service. |

## Local Linux and Windows use

Install **Node.js 22+** and pnpm. This is a portable local CLI, not a hosted website or native installer, so it has no Manus domain.

| Task | Linux / macOS shell | Windows PowerShell or Command Prompt |
|---|---|---|
| Snapshot simulated data | `./run-local.sh snapshot --demo --db data/demo.sqlite` | `run-local.cmd snapshot --demo --db data\demo.sqlite` |
| Snapshot selected local categories | `./run-local.sh snapshot --categories environment,network --db data/changes.sqlite` | `run-local.cmd snapshot --categories environment,network --db data\changes.sqlite` |
| Ignore a category/key pattern | `./run-local.sh snapshot --ignore 'environment.*TOKEN*' --db data/changes.sqlite` | `run-local.cmd snapshot --ignore "environment.*TOKEN*" --db data\changes.sqlite` |
| Compare snapshots | `./run-local.sh diff 1 2 --db data/changes.sqlite` | `run-local.cmd diff 1 2 --db data\changes.sqlite` |
| Export latest comparison | `./run-local.sh export --format csv --out reports/changes.csv --db data/changes.sqlite` | `run-local.cmd export --format csv --out reports\changes.csv --db data\changes.sqlite` |
| Export visual diff dashboard | `./run-local.sh export --format html --out reports/changes.html --db data/changes.sqlite` | `run-local.cmd export --format html --out reports\changes.html --db data\changes.sqlite` |
| Temporary periodic snapshots | `./run-local.sh watch --interval 300 --db data/changes.sqlite` | `run-local.cmd watch --interval 300 --db data\changes.sqlite` |

The local collector currently records environment metadata, interface counts (not IP addresses), and selected OS configuration values. The normalized schema supports additional OS-specific categories such as applications, startup items, services, and drivers as safe adapters are added. Unsupported metadata is never guessed.

The self-contained HTML dashboard renders chronological clickable snapshot markers, selected-snapshot detail, two explicit snapshot selectors, visual added/removed/changed/unchanged totals, and status-filtered diff rows. Its **Print / save as PDF** button opens the browser’s native print flow for the currently selected comparison and filter, so you can choose **Save to PDF** without uploading snapshot data. It uses only the selected local SQLite history and never recollects or modifies the computer.

## Optional public demonstration deployment

The core product remains local-first because a hosted server cannot inspect your computer safely or meaningfully. The optional Render target at <https://system-change-tracker.onrender.com> serves **only a fixed synthetic demonstration**: it never runs `snapshot` or `watch`, reads no host environment metadata, accepts no uploads, and has no local-history access.

For the existing Render web service, use `pnpm install --frozen-lockfile` as the build command and **`pnpm start`** as the start command. The latter binds the platform-provided `PORT` and exposes `/health`. For safety and backwards compatibility, if the old `node src/cli.mjs watch ...` start command remains configured while `PORT` is present, it now serves the same synthetic HTTP dashboard instead of collecting host metadata. The `watch` loop continues to run only locally unless `SYSTEM_CHANGE_TRACKER_ALLOW_HOSTED_WATCH=true` is deliberately set.

## Validation

```bash
pnpm install
pnpm test
pnpm check
pnpm demo
```

Tests cover normalization, masking, ignore rules, diff classifications, persistence, and safe export representation. The included fixture is synthetic.

## License

MIT. See [LICENSE](LICENSE).
