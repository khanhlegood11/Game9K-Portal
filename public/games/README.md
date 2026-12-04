# OpenGame showcase catalog

The catalog and cover art come from
[khanhlegood11/opengame](https://github.com/khanhlegood11/opengame) at commit
`a5e5b2b37dfa6183779d9e14e74b8ed8e32ab5c7`. The project declares the Apache
License 2.0; its license is included in this directory. Confirm any separate
rights for artwork, media and third-party assets before redistribution.

All 27 game entry points are bundled and run in opaque-origin, script-only
sandboxed iframes. The 25 showcase games were copied from the same commit and
some were changed: references to default `./assets/` were redirected to the
corresponding path on `https://open-design.ai/game-templates/` when the source
assets were Git LFS pointers rather than actual assets. Those games require
internet access to load artwork. Sky Runner also reads its tuning JSON via an
embedded data URL, so it can load within the opaque-origin sandbox. The
portal does not link to the original hosted pages. The `fruit-gym` and
`slacking-evo` directories are bundled without
modifications. Their storage falls back to memory and is not persistent. Game
compatibility and the availability of external artwork can vary.

The source repository also lists 351 more downloadable game bundles. They are
not part of this 27-game showcase: hosting them requires a separate asset
storage and delivery plan. The browser games may require touch, keyboard,
WebGL, audio, or device-specific capabilities; consult each game's controls.
