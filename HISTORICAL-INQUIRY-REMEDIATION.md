# Historical inquiry record remediation

Two previously tracked inquiry records contain contact information. Treat them as potentially real customer data. The release branch and its static build exclude the file. The current main branch and historical Git objects still require remediation.

## Prevent new records from entering Git

- Keep live inquiries in the business inbox or in access-restricted business storage. Do not download exports, backup copies, or customer datasets into any repository workspace. Use fictional values in fixtures and screenshots.
- The repository ignores the former data directory, export directories, and common export formats. The private-data check rejects tracked data and exports by path and detects recognizable inquiry records in JSON without printing filenames or values. The commit-range check detects additions that were subsequently deleted within the same change.
- Enable the tracked hook in each clone with `git config core.hooksPath .githooks`, or integrate `node scripts/check-private-data.mjs` into the existing pre-commit hook. Preserve any unrelated checks when integrating it.
- After GitHub Actions reports **Check for inquiry records**, have a repository administrator require it on protected branches and restrict direct pushes and bypass permissions. A local hook can be bypassed, and a pattern-based check cannot recognize every encoding or arbitrarily named file. The storage rule and restricted write access are part of the prevention control.

## Prepare the cleanup with the owner

1. Assign the business owner and a GitHub administrator. Establish whether retention is required and whether customer or regulatory notification needs review. Keep only the necessary backup in encrypted, access-restricted storage outside Git and shared archives.
2. Inventory affected paths and copies by commit ID and file path only. Cover branches, tags, PR refs and cached diffs, forks, local clones, old browser storage, release attachments, and Vercel deployments. Keep any sensitive identifiers used for verification in the restricted working area.
3. Rotate any exposed legacy credentials that were reused. Confirm a verified Vercel operator can monitor and roll back production before any change that might trigger a deployment.
4. Get explicit written approval for the affected refs, any history rewrite or force-push, and any deployment side effects. Schedule a write freeze, record rollback and verification responsibilities, and coordinate with GitHub Support and collaborators. Keep production deployment permissions separate from cleanup approval.

## Execute only after approval

1. Use an isolated clone and GitHub's sensitive-data-removal workflow with `git filter-repo --sensitive-data-removal`. Target the exact historic record path and any verified copies or renames. Compare the cleaned release tree against the approved release, rerun the build and tests, and reconcile PR #1 with the rewritten commits before publishing.
2. After approval of the cleaned refs, update only the agreed branches and tags. Coordinate with GitHub Support for affected PR refs and cached views. Contact fork owners separately and review retention or deletion of approved old deployments, attached archives, and local copies.
3. Verify the approved remote refs and fresh clones no longer contain the affected objects. Verify hosted artifacts separately. Have collaborators re-clone or reset to the cleaned history, then re-enable normal writes and confirm the required check is enforced. Do not merge commits based on the old history.

This change does not rewrite history, force-push, or change any deployment settings. [GitHub sensitive data guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
