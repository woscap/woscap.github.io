# woscap browser player

This repository deploys [the woscap browser player](https://woscap.github.io/)
from [woscap/woscap](https://github.com/woscap/woscap). The Pages workflow
checks the public source repository every 30 minutes and can also be run
manually after a source change. The player connects directly to a paired TV
on the local network.

The workflow also generates [repo.json](https://woscap.github.io/repo.json) for
Homebrew Channel. It lists woscap only after the source repository has a
published GitHub release containing both the IPK and its manifest.
