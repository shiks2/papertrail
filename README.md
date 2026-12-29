# papertrail

An evidence-first, human-in-the-loop coding skill for fixing bugs and preparing clean open-source pull requests. No hooks, daemons, or extra runtimes required.

## Workflow

`Pre-Flight -> 0. Reproduce (0a Premise Check) -> 1. Version -> 2. Dependencies -> 3. Impact -> [Approval Gate] -> 4. Fix -> 5. Test -> 6. Compatibility -> 7. Submit`

- **Pre-Flight:** Checks `CONTRIBUTING.md`, AI contribution policies, `SECURITY.md`, duplicates, and dirty working trees before touching code.
- **Premise check (Step 0a):** Verifies the bug reproduces on the base branch; exits with an evidence-backed "cannot reproduce / already fixed" comment instead of forcing a speculative PR.
- **Approval Gate:** Pauses after Step 3 with repro evidence, introducing commit, callers/reuse plan, and proposed minimal fix.
- **Per-bug report:** Saves the verbatim prompt, root cause, impact, base-branch `git diff --stat`, compatibility & adversarial edge-case notes, PR description, and retrospective to `<repo-root>/papertrail-reports/<YYYY-MM-DD>-<slug>.md` (never inside the skill folder).

## For Maintainers

PRs prepared with `papertrail` follow strict hygiene rules:
- **Minimal, non-golfed diffs:** Only touches code required for the root cause, preserving existing signatures and validation/error handling. No drive-by refactors or unrequested formatting changes.
- **Clean PR diffs:** Local workflow reports (`papertrail-reports/`) and personal logs are kept out of external PRs.
- **AI policy compliance:** Pre-Flight stops immediately if `CONTRIBUTING.md` disallows AI-assisted PRs, and follows disclosure rules when required.

## Install

Clone this repo, then link `papertrail` into your agent skills directory (example path: `~/.agents/skills/`):

**macOS / Linux:**
```sh
ln -s /path/to/papertrail ~/.agents/skills/papertrail
```

**Windows (PowerShell):**
```powershell
New-Item -ItemType Junction -Path "$env:USERPROFILE\.agents\skills\papertrail" -Target "C:\path\to\papertrail"
```

## Usage

Describe broken behavior in plain English, or invoke `/papertrail` directly if your harness skips auto-triggering.

Optional: for more consistent auto-triggering without a session hook, add this line to your global `AGENTS.md`:

> For reported bugs, crashes, regressions, or unexpected behavior in a repository, load `papertrail` before diagnosing or editing code.

## Validate

Run the zero-dependency sanity check (frontmatter, folder-name match, relative links, and zero hardcoded local user paths):

```sh
node scripts/validate.mjs
```
