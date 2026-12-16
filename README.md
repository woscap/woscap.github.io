# woscap browser player

This repository deploys [the woscap browser player](https://woscap.github.io/)
from [woscap/woscap](https://github.com/woscap/woscap). The source repository's
release workflow triggers **Publish woscap player** after publishing the
GitHub Release. The player connects directly to a paired TV on the local network.

The workflow also generates [repo.json](https://woscap.github.io/repo.json) for
Homebrew Channel. The player and catalog both use the supplied release tag.
The release must be public and contain the matching IPK and manifest. To
retry a deployment, rerun the failed job or dispatch the Pages workflow with
the same release tag.

For the one-time setup, register a [private GitHub App](https://github.com/organizations/woscap/settings/apps/new)
with webhooks disabled and repository **Actions: Read and write** permission.
Install it on `woscap.github.io`. In the source repository's
[Actions settings](https://github.com/woscap/woscap/settings/secrets/actions),
store its App ID as the variable `PAGES_APP_ID` and its private key as the
secret `PAGES_APP_PRIVATE_KEY`.

The Chromium smoke test uses Node 24 and installs Playwright from
`package-lock.json`. Playwright selects the matching Chromium revision.
See the [source dependency inventory](https://github.com/woscap/woscap/blob/main/docs/production-dependencies.md)
for the dependency review and test process.
