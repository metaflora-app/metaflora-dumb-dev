const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');

const requiredSkills = [
  'metaflora-dumb-dev',
  'dumb-review',
  'dumb-score',
  'eat-these-tokens',
  'dumb-audit',
  'dumb-help',
  'no-future-bullshit',
];

const requiredCommands = [
  'dumb-dev',
  'dumb-review',
  'dumb-audit',
  'dumb-score',
  'eat-these-tokens',
  'no-future-bullshit',
];

const requiredAssets = [
  'logo.svg',
  'hero-sketchnote.svg',
  'foundation-comparison.svg',
  'modes-sketchnote.svg',
  'token-burn-sketchnote.svg',
  'dumb-score-sketchnote.svg',
  'brutal-review-sketchnote.svg',
  'shortest-path-sketchnote.svg',
];

test('all required skills exist and include frontmatter names', () => {
  for (const name of requiredSkills) {
    const file = path.join(root, 'skills', name, 'SKILL.md');
    assert.ok(fs.existsSync(file), `${name} skill is missing`);
    const body = fs.readFileSync(file, 'utf8');
    assert.match(body, new RegExp(`name: ${name}`));
  }
});

test('all slash command shims exist', () => {
  for (const name of requiredCommands) {
    const file = path.join(root, 'commands', `${name}.toml`);
    assert.ok(fs.existsSync(file), `${name} command is missing`);
    const body = fs.readFileSync(file, 'utf8');
    assert.match(body, /description = /);
    assert.match(body, /prompt = /);
  }
});

test('all sketchnote assets exist and are svg', () => {
  for (const name of requiredAssets) {
    const file = path.join(root, 'assets', name);
    assert.ok(fs.existsSync(file), `${name} asset is missing`);
    const body = fs.readFileSync(file, 'utf8');
    assert.match(body, /^<svg /);
    assert.match(body, /Metaflora Dumb Dev sketchnote/);
  }
});

test('readme references every sketchnote asset', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const name of requiredAssets.filter((asset) => asset !== 'logo.svg')) {
    assert.match(readme, new RegExp(`assets/${name}`), `${name} is not referenced`);
  }
});

