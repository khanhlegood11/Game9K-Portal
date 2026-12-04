const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'games/catalog.js'), 'utf8'), context);
const games = context.window.GAME_CATALOG;

test('all imported versions have unique IDs, HTML and screenshots', () => {
  assert.equal(games.length, 30);
  assert.equal(new Set(games.map((game) => game.id)).size, games.length);
  assert.deepEqual(Array.from(new Set(games.map((game) => game.name))).sort(),
    ['Breakout', 'Pong', 'Snake', 'Sokoban', 'Tetris']);
  for (const game of games) {
    assert.match(game.id, /^[a-z0-9-]+$/);
    assert.ok(game.model && game.html);
    assert.ok(fs.statSync(path.join(root, 'games/thumbs', `${game.id}.jpg`)).size > 0, game.id);
  }
});

test('inline scripts in the imported versions parse', () => {
  for (const game of games) {
    for (const match of game.html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script\s*>/gi)) {
      assert.doesNotThrow(() => new vm.Script(match[1]), game.id);
    }
  }
});
