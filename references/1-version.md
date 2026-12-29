# Step 1: Version

## Procedure
1. Identify the current commit (`git rev-parse --short HEAD`) and check whether the repo is shallow (`git rev-parse --is-shallow-repository`).
2. **Fast path:** Run `git log -L <start>,<end>:<file>` on the suspect function/lines. If the faulty logic has not changed since the commit that introduced it, use that commit and verify with `git show <commit>` instead of running a full bisect.
3. **Full path:** If multiple commits modified the behavior, run `git bisect start`, mark `bad` and a known `good` commit/tag, and test using the Step 0 repro command (`git bisect run <cmd>` if automatable).
4. Once the introducing commit is found, list affected tags/branches: `git tag --contains <commit>` and `git branch -r --contains <commit>`.
5. Run `git bisect reset` if bisect was started.

## Hard Rules
- Always return the repo to its original branch/HEAD (`git bisect reset`).
- If git history is shallow, note it instead of fabricating a commit hash.

## Failure Modes to Avoid
- Stopping at a merge commit without checking which commit inside the merge introduced the bug.
- Skipping `git bisect reset` and leaving the repo in a detached HEAD state.
- Running a slow full bisect when `git log -L` already confirms the bug existed since creation.

## Evidence Required
- Introducing commit hash and subject line.
- List of affected release tags/branches (or "unreleased / main only").
