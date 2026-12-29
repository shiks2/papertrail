# Step 5: Test

## Procedure
1. Add a focused test in the repo's existing test suite (matching its test runner and file naming) that covers the Step 0 reproduction.
2. Verify the new test **fails** without the fix (stash or temporarily revert) and **passes** with the fix.
3. Run the full relevant test suite and linter/typechecker.

## Hard Rules
- A test that wasn't observed failing before the fix does not prove the fix works.
- Never weaken, skip, or delete an existing test to make the suite pass.

## Failure Modes to Avoid
- Testing a mock of the fix instead of the real code path.
- Running only the new unit test and missing failures in integration tests.

## Evidence Required
- New test file path and test name.
- Command + pass/fail output before and after the fix.
- Full test suite command + final pass summary.