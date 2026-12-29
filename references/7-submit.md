# Step 7: Submit

## Procedure
1. Review `git status` and `git diff` to ensure no debug logs, temp repro scripts, or unrelated edits remain.
2. **Cold-reviewer diff check:** Re-read the final `git diff` once as a cold reviewer checking for unused code, scope creep, and untouched unrelated files.
3. Check commit message conventions in `CONTRIBUTING.md` or `git log -n 5 --oneline`.
4. Fill out `templates/pr-description.md` using only verified evidence from Steps 0–6; verify all 6 core sections (`Summary`, `Reproduction`, `Root Cause`, `Changes`, `Testing`, `Compatibility`) are present (include `Out of Scope / Not Changed` only if non-empty).
5. Create `<repo-root>/papertrail-reports/` if it does not already exist (always in the **target repository root**, never inside the skill folder or only in a chat artifact folder).
6. Save the full per-bug write-up as `<repo-root>/papertrail-reports/<YYYY-MM-DD>-<short-slug>.md` using `templates/report.md`. Include the verbatim triggering prompt, pre-flight notes, what was done, what it affects, the generated PR description, and the Skill Retrospective. Use a unique slug per bug so previous reports are never overwritten.
7. **External OSS PR hygiene:** Do not stage or commit `papertrail-reports/` or personal logs (e.g., `PROMPTS.md`) in external open-source PRs unless the repo explicitly asks for them. To keep reports locally without touching `.gitignore`, suggest adding `papertrail-reports/` to `.git/info/exclude`.
8. **Final check ordering:** Run the repo's formatter and check command *after* saving the report and updating any tracked doc/log file (in case the formatter scans `.md` files). If the formatter flags the new report, format it (or note that the report is excluded from checks) and re-verify.

## Hard Rules
- Never include unverified claims in the PR description or saved report.
- Always save reports to `<repo-root>/papertrail-reports/`, never inside the skill directory.
- Respect the repo's AI disclosure policy from `CONTRIBUTING.md` if one exists.
- Never bundle `papertrail-reports/` or personal workflow logs into external open-source PR diffs.

## Failure Modes to Avoid
- Saving the report inside the skill folder or overwriting an earlier bug's report.
- Skipping the final cold-reviewer pass and shipping dead code or unrelated edits.
- Leaving out the original prompt, impact details, or generated PR description from the saved report.
- Writing the report or updating a tracked log *after* running checks, leaving formatting failing.
- Dropping sections from `templates/pr-description.md`.

## Evidence Required
- Clean `git status` (noting `papertrail-reports/<YYYY-MM-DD>-<short-slug>.md` as untracked/excluded for external PRs, or tracked only if desired on personal repos) + final `git diff --stat <base-branch>...HEAD` (or clean-branch `git diff --stat`).
- Final formatter/check exit status after writing the report and any tracked doc/log edits.
- Completed 6-section `pr-description.md` text.
- Exact saved path inside `<repo-root>/papertrail-reports/`.
