# Step 4: Fix

## Procedure
1. Read `CONTRIBUTING.md`, linter/formatter configs, and 2–3 neighboring files in the same module to match naming, folder structure, imports, and error handling.
2. Reuse existing utilities/components identified in Step 2 whenever possible.
3. Implement the smallest diff that fixes the root cause — **small because necessary, not golfed**: never strip validation, guards, or error handling just to shrink line count.
4. Run the repo's formatter and linter.

## Hard Rules
- **Match the repo:** The code must look like it belongs in this codebase.
- **Reuse first:** Create a new file, class, or helper only when nothing suitable exists.
- **Preserve signatures:** Never change an existing function's parameters, return type, or contract if it has callers. If new behavior needs a different signature, create a new function and leave the original untouched.
- **No drive-by edits:** Do not reformat untouched code, invent extra modes/side artifacts, or refactor unrelated logic.

## Failure Modes to Avoid
- Altering a shared function's signature to fix one caller, breaking others.
- Adding a new dependency not already in the repo's manifest.

## Evidence Required
- Raw `git diff --stat <base-branch>...HEAD` (or clean-branch `git diff --stat`) pasted verbatim, including the summary line, showing only this fix's files.
- One-line confirmation of: (a) reused components, (b) signature changes ("None" unless explicitly approved).
