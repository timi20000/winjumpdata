# HorseStats FFE test

Isolated connectivity check for three public first pages at Barbaste and Fontainebleau.
No credentials, database, saved results, or scheduled runs. The job reports row counts,
including non-starters, and stops on a challenge or unexpected page. A changed page size
or changed markup requires review. This does not measure total coverage.

Run the offline checks with `python3 -m unittest`. A push to `ffe-isolated-test` runs the check. The manual GitHub Actions workflow
must be present on the default branch to appear under Actions. Use **FFE public results
check** → **Run workflow**. The browser check requires Google Chrome.
