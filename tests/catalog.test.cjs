const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const catalog = require('../public/games/catalog.json');

test('showcase contains 25 official games and two bundled games', () => {
  assert.equal(catalog.length, 27);
  assert.equal(new Set(catalog.map((game) => game.id)).size, 27);
  assert.deepEqual(catalog.filter((game) => game.local).map((game) => game.id).sort(), ['fruit-gym', 'slacking-evo']);
  for (const game of catalog) {
    assert.match(game.id, /^[a-z0-9-]+$/);
    assert.ok(game.title && game.description && game.controls && game.genre && game.orientation);
    assert.ok(fs.statSync(path.join(root, 'public/games', game.id, 'cover.webp')).size > 0, game.id);
    const entry = path.join(root, 'public/games', game.id, 'index.html');
    assert.ok(fs.existsSync(entry), game.id);
    assert.match(fs.readFileSync(entry, 'utf8'), /<!doctype html>/i, game.id);
    if (game.externalAssets) assert.ok(fs.readFileSync(entry, 'utf8').includes(`https://open-design.ai/game-templates/${game.id}/assets/`), game.id);
  }
});

test('static page catalog matches the Next.js catalog', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'public/games/catalog.js'), 'utf8'), context);
  assert.equal(JSON.stringify(context.window.GAME_CATALOG), JSON.stringify(catalog));
});
