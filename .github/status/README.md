# Docuvate status check

Public status page for Docuvate Cloud: **https://docuvate.de/status/**

- `.github/workflows/status-check.yml` probes the endpoints in `checks.json` every 5 minutes from GitHub Actions,
  outside the Docuvate cluster, and stores the result on the branch `status-data` (one commit, overwritten).
- Two failures in a row open an issue labelled `störung` (assigned, so GitHub notifies by mail); the issue
  closes when the check passes again.
- If the stored data cannot be loaded or read, the run fails and saves nothing; the next run tries again. To start
  with an empty history on purpose, push a branch `status-data` whose `status.json` and `days.json` both contain `{}`.
- Only the `save` job may write to the repository. It runs no third-party action.
- The page is `apps/site/public/status/index.html` in Docuvate/docuvate, published with the site; it reads `status-data` and the issues of this repo.
- `scripts/landing/publish-pages.sh` keeps `.github/` when it replaces the site.
- `monitoring` is a dead man's switch: the API answers 503 when the in-cluster monitoring has not scraped it
  for 5 minutes, so a silent alerting stack shows up here too.

No secrets, no dependencies, only the built-in `GITHUB_TOKEN`.
