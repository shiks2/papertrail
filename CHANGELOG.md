# Changelog

## v1.3.0
- Renamed skill from `bug-report` to `papertrail` and switched report output folder to `<repo-root>/papertrail-reports/`.
- Added Step 0a premise check and explicit "Cannot Reproduce / Already Fixed" early exit in `references/0-reproduce.md`.
- Added multi-boundary tracing guidance, "small because necessary, not golfed" fix rule, clean base-branch `git diff --stat`, and adversarial 2–3 edge-case check in Step 6.
- Added `## Host Requirements` fallback table and Anti-Rationalization table in `SKILL.md`.
- Added optional `Out of Scope / Not Changed` section to `templates/pr-description.md`.
- De-duplicated `templates/report.md` metadata into YAML frontmatter (`status`, `step_reached`) and added `## 8. Maintainer Outcome`.
- Added zero-dependency validator (`scripts/validate.mjs`), `README.md`, `.gitignore`, and MIT `LICENSE`.

## v1.2.0
- Added HTML-comment PR description boundaries and raw verbatim `git diff --stat` requirement in `templates/report.md`.
- Added CI runtime test-runner verification and caller error-handling checks in `references/6-compatibility.md`.

## v1.1.0
- Added Pre-Flight AI policy/security/duplicate checks and mandatory Approval Gate before Step 4.
- Added per-bug report saving and external OSS PR hygiene rules.
