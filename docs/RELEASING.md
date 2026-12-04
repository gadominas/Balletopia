# Releasing Balletopia

Every change reaches phones through in-app updates (app-blueprints › in-app-updates), so a release is three small steps.

1. **Script:** bump `const VERSION = '…';` in `Balletopia.js`; update the `BLUEPRINTS` block if a blueprint changed, then `node ../app-blueprints/tools/about.js --write Balletopia.js`.
2. **Tests:** `node ../app-blueprints/testkit/bin/run.js` (lint, packs, scenarios) passes, and the iPhone checks in [TESTING.md](TESTING.md) for anything that touches sound.
3. **Release notes:** add the version at the top of `releases.json` with three user-facing highlights, run `node tools/changelog.js`.

Commit the script first and `releases.json` last, so no phone is offered a version whose script isn't there yet. Then tag the last commit (`git tag -a 1.0.1 -m "Balletopia 1.0.1"`) and push the tag: native builds pin to it.

Screenshots: `node ../app-blueprints/repo-site/tools/capture.js .`, then `header.js . --readme` and `gif-wall.js .` if the Studio changed.
