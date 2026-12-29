## Summary
<One-paragraph explanation of the bug and the minimal fix.>

Fixes #<issue-number>

## Reproduction
```sh
<exact command to reproduce before the fix>
```

## Root Cause
<2-3 sentences citing the exact file/function and why it failed.>

## Changes
- <Bullet list of files changed and why>
- Reused `<existing component/helper>` instead of introducing new abstractions.
- Preserved all existing public/shared function signatures.

## Testing
- Added `<test name>` in `<test file>` (verified failing before fix, passing after).
- Ran `<full test/lint command>` — all checks passing.

## Compatibility
- **Breaking changes:** None
- **Backport consideration:** <e.g., Affects `v2.x` release branch / N/A>

## Out of Scope / Not Changed
<!-- Optional — omit this section if empty -->
- <Related issue or adjacent cleanup intentionally left untouched and why>
