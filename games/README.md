# Imported game catalog

The game HTML and model labels in `catalog.js` were taken from
[Nutlope/ai-browser-games](https://github.com/Nutlope/ai-browser-games), commit
`7dd31c49baa3521de0342de49ede28c7c6f275bd`. They include every entry in
`generated/games.json` and `generated/openrouter-games.json` at that commit:
30 versions of Snake, Tetris, Breakout, Sokoban and Pong. The upstream website
currently displays only the first three game types; Pong and Sokoban are present
in its data files.

The upstream repository did **not** declare a license when imported. Confirm
permission from the rights holder before publicly distributing this material.

One source correction was necessary: in `opus-4-8-sokoban`, the duplicate
`player` variable in the `let walls,targets,boxes,player,W,H;` declaration was
removed; the earlier declaration already defines it. Without the correction the
script cannot parse. The JPEG thumbnails in `thumbs/` are screenshots of the
imported games, captured at 600×450. Game assets and thumbnails remain subject
to the same permission considerations as their source.

The portal runs the HTML in opaque-origin, script-only sandboxed iframes, with
network requests disabled by CSP and temporary in-memory storage. This does not
make third-party code audited or guarantee compatibility: some generated games
are keyboard-oriented and scores are not saved. Hover/focus uses one live
preview; on touch devices at most two visible previews run. Reduced-motion
preferences disable live previews. Close or restart destroys the running frame.
