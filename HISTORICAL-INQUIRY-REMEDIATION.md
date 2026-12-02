# Historical inquiry record remediation

Two previously tracked inquiry records contain contact information and do not match the repository's test fixture. Treat them as potentially real. Removing the file from the current branch and excluding it from the build does not remove it from Git history.

## Before any cleanup

1. Have the business owner confirm who should handle the records and how long the business needs to keep them. If retention is necessary, use access-restricted business storage. Keep the records outside the repository and shared archives.
2. Identify affected branches, tags, pull request refs, forks, workspace copies, and old deployment artifacts without copying record values into tickets or chats. Review old browser storage on owner-controlled devices and retire obsolete copies after checking retention needs.
3. Rotate any credentials that were exposed in legacy code and reused elsewhere. Check access to the business inbox and old deployment artifacts while assessing exposure.
4. Agree on a maintenance window with collaborators. Obtain explicit approval for the affected repositories, refs, deployments and any temporary access changes before acting.

## After owner approval

1. Prepare the history cleanup in an isolated clone. Remove the inquiry file and any alternate copies from every approved affected ref. Check that the current website tree, open review changes and build can be reconstructed without the affected objects.
2. Follow GitHub's sensitive-data removal process. Coordinate with GitHub Support about pull request refs and cached diffs. Contact fork owners separately where needed. Review whether any old deployments or downloaded archives also need removal.
3. Verify remotes and retained artifacts after cleanup. Have collaborators re-clone or reset approved branches so commits containing the old records are not reintroduced.

No history rewrite or deployment changes are part of this plan. [GitHub guidance](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
