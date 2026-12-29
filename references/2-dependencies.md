# Step 2: Dependencies

## Procedure
1. Find all callers of the failing function/module:
   - Prefer `rg "<symbol>"` or `git grep -n "<symbol>"`.
   - **PowerShell fallback:** Use `Get-ChildItem -Recurse -File | Where-Object { $_.FullName -notmatch 'node_modules|\.git' } | Select-String "<symbol>"` (avoid `Select-String -Path "src\**\*"`, which misses deeply nested subdirectories).
2. Trace what the failing code calls (internal helpers, external packages, I/O, state).
3. Search the repo (`utils/`, `common/`, `shared/`, sibling modules) for existing components or helpers that already handle similar logic.
4. Document expected vs. actual inputs/outputs at the boundary where behavior diverges.

## Hard Rules
- Map both upstream callers and downstream callees before proposing any change.
- Explicitly note existing repo utilities/components that can be reused in Step 4.

## Failure Modes to Avoid
- Checking only the file in the stack trace and missing other callers in the repo.
- Trusting a shallow glob like `src\**\*` in PowerShell and missing nested callers.
- Missing an existing helper and planning to write a duplicate one from scratch.

## Evidence Required
- List of callers (`file:line`).
- List of existing reusable helpers/components found (or "None found after searching `<paths>`").
- Expected vs. actual input/output at the failure boundary.
