# Step 3: Impact

## Procedure
1. From the Step 2 caller list, identify which user flows, APIs, or CLI commands hit the broken code.
2. Classify severity: data loss/corruption, crash/downtime, wrong output, or cosmetic/edge case.
3. Check if users have a safe workaround (config flag, alternate input, version pin).
4. Prepare the 4-line Approval Gate checkpoint and STOP for user confirmation.

## Hard Rules
- Base impact strictly on verified callers from Step 2—do not speculate.
- If the bug exposes a security vulnerability, halt and follow `SECURITY.md`.
- Do NOT edit any source files until the user approves the checkpoint.

## Failure Modes to Avoid
- Inflating a rare edge case into a critical outage, or understating silent data corruption.
- Proceeding straight to Step 4 without pausing for approval.

## Evidence Required
- Affected user flows/endpoints.
- Severity level and workaround (or "None").
- The 4-line Approval Gate checkpoint.