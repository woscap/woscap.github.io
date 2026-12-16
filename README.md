# woscap browser player

This repository deploys [the woscap browser player](https://woscap.github.io/)
from [woscap/woscap](https://github.com/woscap/woscap). After publishing a
woscap release, manually run **Publish woscap player** in this repository's
Actions tab. The player connects directly to a paired TV on the local network.

The workflow also generates [repo.json](https://woscap.github.io/repo.json) for
Homebrew Channel. It lists woscap only after the source repository has a
published GitHub release containing both the IPK and its manifest.
