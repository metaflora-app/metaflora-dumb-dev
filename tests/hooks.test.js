const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const test = require('node:test');

const root = path.join(__dirname, '..');

test('hook config points at scripts that exist', () => {
  const hookConfig = JSON.parse(fs.readFileSync(path.join(root, 'hooks', 'metaflora-dumb-dev-hooks.json'), 'utf8'));
  const commands = [];
  for (const entries of Object.values(hookConfig.hooks)) {
    for (const entry of entries) {
      for (const hook of entry.hooks) commands.push(hook.command);
    }
  }

  assert.ok(commands.some((command) => command.includes('dumb-dev-activate.js')));
  assert.ok(commands.some((command) => command.includes('dumb-dev-mode-tracker.js')));

  for (const script of ['dumb-dev-activate.js', 'dumb-dev-mode-tracker.js']) {
    assert.ok(fs.existsSync(path.join(root, 'hooks', script)), `${script} is missing`);
  }
});

test('activation hook emits Codex-compatible context', () => {
  const pluginData = fs.mkdtempSync(path.join(os.tmpdir(), 'dumb-dev-plugin-'));
  const result = spawnSync(process.execPath, ['hooks/dumb-dev-activate.js'], {
    cwd: root,
    env: {
      ...process.env,
      PLUGIN_DATA: pluginData,
      DUMB_DEV_DEFAULT_MODE: 'idgaf',
    },
    encoding: 'utf8',
  });

  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.equal(output.systemMessage, 'DUMB-DEV:IDGAF');
  assert.match(output.hookSpecificOutput.additionalContext, /METAFLORA DUMB DEV ACTIVE/);
  assert.match(output.hookSpecificOutput.additionalContext, /IDGAF/);
});

test('mode tracker persists requested mode', () => {
  const pluginData = fs.mkdtempSync(path.join(os.tmpdir(), 'dumb-dev-mode-'));
  const configHome = fs.mkdtempSync(path.join(os.tmpdir(), 'dumb-dev-config-'));
  const result = spawnSync(process.execPath, ['hooks/dumb-dev-mode-tracker.js'], {
    cwd: root,
    input: JSON.stringify({ prompt: '/dumb-dev vibe' }),
    env: {
      ...process.env,
      PLUGIN_DATA: pluginData,
      XDG_CONFIG_HOME: configHome,
    },
    encoding: 'utf8',
  });

  assert.equal(result.status, 0, result.stderr);
  const output = JSON.parse(result.stdout);
  assert.equal(output.systemMessage, 'DUMB-DEV:VIBE');
  assert.equal(fs.readFileSync(path.join(pluginData, '.metaflora-dumb-dev-active'), 'utf8'), 'vibe');
});

