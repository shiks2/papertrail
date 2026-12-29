---
name: papertrail
description: Mandatory workflow for investigating, debugging, fixing, or implementing changes in a codebase. Trigger whenever the user reports broken, wrong, unexpected, or stuck behavior, a crash, regression, failing test, error log, stack trace, issue/audit item, or asks to "investigate and fix", "debug", "fix this", or add a small feature—even if they do not say "bug" or use the slash command. Always invoke BEFORE reading deeply, diagnosing, editing code, or running fixes.
---

# Papertrail: Evidence-First Bug & Contribution Workflow

## Pre-Flight & Triage
Before running any step:
1. **Repo rules:** Read `CONTRIBUTING.md`, `SECURITY.md`, and linter/formatter configs. Check for an AI contribution policy—if the repo bans AI-assisted PRs, stop immediately and inform the user.
2. **Security check:** If the issue is security-sensitive (auth bypass, RCE, data leak), stop public workflow and follow `SECURITY.md` private disclosure.
3. **Duplicate check:** Check if an open PR or recent commit already addresses the issue.
4. **Dirty-tree & repo-health check:** Run `git status --short`. If unrelated uncommitted edits exist, flag them to the user before Step 4 and use a clean branch or `git diff --stat <base-branch>...HEAD` so prior edits never pollute the diff stat. On external repos, note if the repo is archived or inactive.
5. **Classify input:**
   - **Bug / Raw Error:** Run Steps `0 -> 1 -> 2 -> 3 -> [STOP] -> 4 -> 5 -> 6 -> 7`.
   - **Feature:** Skip Steps `0` and `1` (state why in one line). Run `2 -> 3 -> [STOP] -> 4 -> 5 -> 6 -> 7`.

## The Workflow
Open the linked reference file before executing each step. Never mark a step done without its required evidence.

| Step | Goal | Evidence Required | Skip When | Reference |
|---|---|---|---|---|
| **0. Reproduce** | Trigger the bug on demand | Exact command + failing output/stack trace | Feature request | `references/0-reproduce.md` |
| **1. Version** | Find introducing commit and affected releases | Commit hash (`git log -L` / `git bisect`) + affected tags/branches | Brand-new code or feature | `references/1-version.md` |
| **2. Dependencies** | Map callers, callees, and reusable repo components | Caller list + existing helpers/components found | Never | `references/2-dependencies.md` |
| **3. Impact** | Assess blast radius, severity, and workarounds | Affected users/flows + workaround (if any) | Never | `references/3-impact.md` |
| **4. Fix** | Minimal root-cause change matching repo idioms | Raw `git diff --stat` + signature/reuse confirmation | Never | `references/4-fix.md` |
| **5. Test** | Prove fix with failing-then-passing test + suite | Test command + before/after results | Never | `references/5-test.md` |
| **6. Compatibility** | Verify no regressions across callers/versions | Caller error-handling + CI runtime/test-runner check | Never | `references/6-compatibility.md` |
| **7. Submit** | Package PR description and save per-bug repo report | Filled 6-section `pr-description.md` (+ optional `Out of Scope / Not Changed`) + `<repo-root>/papertrail-reports/<YYYY-MM-DD>-<slug>.md` | Local-only dry run | `references/7-submit.md` |

## Host Requirements
| Tool / Environment | Used For | Fallback When Missing |
|---|---|---|
| `git` / `git bisect` | Origin commit & clean base-branch diff | `git log -S` / `git log -L` (or note shallow clone) |
| `rg` (ripgrep) | Fast caller/callee search | `git grep` or PowerShell `Select-String` |
| POSIX shell | Inline repro commands | On Windows PowerShell, pipe a single-quoted here-string or use a temp script |
| Project test runner | Step 5 verification & CI parity | Standalone failing repro script + inspect CI workflow YAML |

## Approval Gate (Mandatory Stop Before Step 4)
After completing Step 3, **STOP** and wait for user approval before editing any source or test files (updating repo-mandated log files like `PROMPTS.md` is allowed if the repo requires it). Present this 4-line checkpoint:
- **Repro:** `<exact command or test>`
- **Origin:** `<commit hash or "N/A">`
- **Callers / Reuse:** `<key callers + existing components to reuse>`
- **Proposed Fix:** `<minimal change; confirm no existing function signatures are altered>`

## Anti-Rationalization
| Excuse | Rule |
|---|---|
| "The bug is obvious." | Still run Step 0 and observe the failure before diagnosing. |
| "No test framework exists." | Write a standalone failing script and confirm it fails before fixing. |
| "Easier to edit the signature." | Preserve existing signatures, or stop at the Approval Gate for explicit sign-off. |
| "Tests pass, done." | Check CI runtime compatibility and re-run checks after report or doc edits. |

## Non-Negotiable Rules
- **Evidence or it didn't happen:** Never claim a step is complete without command output, file paths, or commit hashes.
- **Skip explicitly:** If a step does not apply, state `Skipped Step X: <one-line reason>`.
- **Belong in the repo:** Follow `CONTRIBUTING.md`, local folder structure, naming, and error-handling conventions.
- **Small because necessary, not golfed:** Keep diffs minimal, but never strip validation, guards, or error handling just to shrink line count. Do not invent extra modes, side artifacts, or unrequested refactors.
- **Reuse before creating:** Reuse existing utilities/components. Only create new files or helpers when nothing suitable exists.
- **Preserve signatures:** Never change an existing function's parameters, return type, or contract if it has callers. If new behavior needs a different signature, create a new function instead.
- **Defaults:** Produce a written report by default, pause before Step 4, and save each bug's full write-up (prompt, actions taken, impact, generated PR description, and retrospective) under `<repo-root>/papertrail-reports/<YYYY-MM-DD>-<slug>.md` — never inside the skill folder. Keep it out of external OSS PRs.
