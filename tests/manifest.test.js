const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
}

test('codex manifest describes the real plugin surfaces', () => {
  const manifest = readJson('.codex-plugin/plugin.json');
  assert.equal(manifest.name, 'metaflora-dumb-dev');
  assert.equal(manifest.skills, './skills/');
  assert.equal(manifest.mcpServers, './.mcp.json');
  assert.equal(Object.hasOwn(manifest, 'hooks'), false);
  assert.match(manifest.description, /token/i);
  assert.ok(manifest.interface.capabilities.includes('Token reduction'));
});

test('claude manifest points at the same hook file', () => {
  const manifest = readJson('.claude-plugin/plugin.json');
  assert.equal(manifest.name, 'metaflora-dumb-dev');
  assert.equal(manifest.hooks, './hooks/metaflora-dumb-dev-hooks.json');
});

test('mcp config points at the bundled server', () => {
  const config = readJson('.mcp.json');
  assert.deepEqual(config.mcpServers['metaflora-dumb-dev'], {
    command: 'node',
    args: ['./metaflora-mcp/index.js'],
  });
});
