---
repo: <owner/repo>
branch: <branch>
base_commit: <short-hash>
date: <YYYY-MM-DD>
type: Bug # Bug | Error | Feature
status: draft # draft | ready-for-pr | submitted | merged | not-reproducible
step_reached: 7 # 0..7
---

# Bug Report: <Short Title>

## Prompt
> <Verbatim prompt that triggered this workflow>

## Pre-Flight & Triage
- **Repo rules & AI policy:** `<CONTRIBUTING.md / SECURITY.md / linter configs / none found>`
- **Security check:** `<Not security-sensitive / Escalated to SECURITY.md>`
- **Duplicate check:** `<Existing PR/commit check result>`
- **Dirty-tree & repo-health check:** `<Clean / Unrelated uncommitted edits noted; repo active/archived>`
- **Path taken:** `<0 -> 1 -> 2 -> 3 -> [STOP] -> 4 -> 5 -> 6 -> 7, or skipped/exited steps + reason>`

## 0. Reproduction
- **Premise check (Step 0a):** `<Confirmed on base branch / Already fixed / Not reproducible>`
- **Command:** `<exact command>`
- **Observed:** `<error or wrong output>`
- **Expected:** `<expected behavior>`

## 1. Version & Origin
- **Introducing commit:** `<hash>` (`<commit message>`)
- **Affected versions/tags/branches:** `<list or "unreleased / main only">`

## 2. Dependencies & Codebase Context
- **Callers:** `<file:line>`
- **Callees:** `<file:line>`
- **Reused components / conventions:** `<existing helpers/modules reused>`
- **Boundary mismatch (expected vs. actual):** `<summary>`

## 3. What It Affects (Impact)
- **Affected users / flows / endpoints:** `<scope>`
- **Severity:** `<Critical / High / Medium / Low + reason>`
- **Workaround:** `<workaround or None>`

## 4. What Was Done (Root Cause & Fix)
- **Root cause:** `<2-3 sentences>`
- **Approval Gate notes:** `<any adjustments requested before Step 4, or "Approved as proposed">`
- **Changes made (`git diff --stat <base-branch>...HEAD`):**

```text
<Paste raw verbatim git diff --stat output here>
```

- **Signature changes:** None (or explain if explicitly approved)

## 5. Verification & Compatibility
- **New test:** `<test file path + test name>` (failed before fix, passed after)
- **Full suite / checks:** `<command + pass/fail output summary>`
- **Caller & error-handling compatibility:** `<callers checked; note any new throws or behavior changes>`
- **CI runtime / test-runner check:** `<pinned runtime version + config/workflow file>`
- **Adversarial edge cases tried (2–3):** `<edge case -> holds / fixed / scoped out>`
- **Backport needed:** `<Yes: branch / Not needed>`

## 6. Generated PR Description

<!-- PR description start -->

<Paste exact PR description generated from templates/pr-description.md>

<!-- PR description end -->

## 7. Skill Retrospective (For Iterating on This Skill)
- **Where the workflow helped:** `<note>`
- **Where the agent got stuck or went vague:** `<note>`
- **Suggested skill tweak:** `<note or None>`

## 8. Maintainer Outcome
- **PR URL:** `<url or N/A>`
- **Outcome:** `<Pending / Merged / Closed / Changes Requested>`
- **Maintainer feedback:** `<note>`
