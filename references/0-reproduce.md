# Step 0: Reproduce

## Procedure
1. **Step 0a — Premise check:** Before chasing a fix, verify that the issue still applies on the target base branch (not already fixed on `main`, invalid, or purely environment-specific).
2. Read the issue, error log, or stack trace and isolate the minimal trigger (input, env, config, command).
3. Run the exact command or a minimal throwaway reproduction script/test against the unmodified repo.
   - **Windows / PowerShell tip:** Avoid complex inline `node -e` quoting (PowerShell strips quotes). Pipe a single-quoted here-string to `node --input-type=module` (or write a temp script and delete it before Step 7).
4. **Multi-boundary tracing:** For cross-layer bugs (e.g., UI -> library -> server -> storage), inspect or log state entering and exiting each boundary to pinpoint where behavior diverges before proposing a fix.
5. Confirm the failure happens consistently and matches the reported symptom.

## Explicit "Not Reproducible" Exit
If the premise does not hold or the bug cannot be reproduced after verifying environment, versions, and inputs:
- **Stop the fix workflow** — do not force a speculative PR.
- Draft an evidence-backed **"Cannot Reproduce / Already Fixed"** comment containing: target commit/branch, environment/runtime versions, exact command run, and observed output.

## Hard Rules
- Never guess the root cause before seeing the failure with your own eyes.
- Do not modify production code during reproduction.
- If the bug cannot be reproduced, exit via the "Not Reproducible" path above and list what was tried and what is missing.

## Failure Modes to Avoid
- Mocking the failing component instead of exercising the real code path.
- Treating a different error (e.g., missing dependency, env var, or shell quote-stripping syntax error) as the reported bug.

## Evidence Required
- Exact command run.
- Raw failing output or stack trace (trimmed to relevant lines) — or the drafted "Cannot Reproduce / Already Fixed" evidence if exiting early.
