# Step 6: Compatibility

## Procedure
1. Re-check every caller from Step 2 to confirm the fix preserves their expected inputs, outputs, and error behavior.
   - If the fix changes silent coercion/fallback into a thrown error, explicitly check whether callers have `try/catch`, cleanup (`finally`), or retry handling around the call.
2. Check supported runtime/language versions (e.g., `engines`, `go.mod`, `python_requires`, `wrangler.jsonc`, CI matrix) for any syntax or APIs not supported on older targets.
3. Check the **exact pinned CI runtime version** against the *test command itself* (not just `tsc`/build)—for example, verify whether CI's Node version supports running `.ts` test files directly with `node --test`.
4. Check whether older active release branches from Step 1 need a backport.
5. **Adversarial edge-case check (try to break your own fix):** List the 2–3 hardest edge cases you tried (e.g., bypassed caller, concurrency, malformed input, adjacent layer) and show whether each breaks or holds. If one breaks, fix it or explicitly scope it out.

## Hard Rules
- Flag any behavioral change for edge-case callers (including new throws), even if tests pass.
- Do not use language features newer than the repo's minimum supported version.

## Failure Modes to Avoid
- Assuming `tsc`/build passing means the test runner command works on the CI's pinned runtime version.
- Assuming the local runtime version matches the repo's minimum supported version in CI.
- Turning a silent fallback into a thrown error without flagging callers that lack `try/catch`.

## Evidence Required
- Caller compatibility check result (including error-handling impact).
- Minimum supported version + CI test-runner compatibility check (citing config/workflow file).
- Backport note ("Needed for `<branch>`" or "Not needed").
- Adversarial edge-case check: 2–3 hardest edge cases tried and whether each holds or was fixed/scoped out.
