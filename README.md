# SAS Personal OS (preview build)

New app, lives in its own folder `sas/` next to the existing SUDANEX app. It does not touch `os.html`, `sw.js`, `manifest.json` or any existing file.

## Deploy (only after approval)
SAS Personal OS. Static site, served from the root of this repo with GitHub Pages.

## Rollback
Delete the `sas/` folder from the repo. The old app is untouched. A backup of every old file is in `sudanex-live-backup-2026-12-08.tgz`.

## Data
- Same Supabase project and same table `entries` (kind, title, data, day). Same sign-in.
- Existing kinds are read and written with the same shape: task, project, client, income, habit, note, content, setting (courses `fcourse:`, lessons `lesson:`, paths `learn:`, AI requests `agentreq:`).
- New rows only (never changes the table structure): goal, routine, meeting, doc, skill, book, study, workflow, prompt, plus settings `habitdef:` and `profile:name`. Notes get optional `type`, `tag`, `url` fields inside `data`.
- Browser keys: reuses `theme2`, `lang2`, `sbc` with the same meaning. New cache key `sas:cache:v1`.
- No private keys in the frontend. Only the public publishable key the current app already uses.

## Structure
css/ (tokens, base, layout, components), js/ (config, data, i18n, ui, forms, router/shell in main.js, pages/*), sw.js, manifest.webmanifest, icons/.
