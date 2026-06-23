const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const root = path.join(__dirname, '..');

test('readme explains origin, features, usage, and token reduction in russian', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  assert.match(readme, /DietrichGebert\/ponytail/);
  assert.match(readme, /Семь фичей/);
  assert.match(readme, /eat these tokens/);
  assert.match(readme, /Экономия токенов/);
  assert.match(readme, /context tokens/);
  assert.match(readme, /code tokens/);
  assert.match(readme, /review tokens/);
  assert.match(readme, /debugging tokens/);
  assert.match(readme, /\/dumb-dev IDGAF/);
  assert.match(readme, /хотят выглядеть полезными/);
});
