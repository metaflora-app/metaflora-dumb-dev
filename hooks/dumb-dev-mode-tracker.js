#!/usr/bin/env node

const { isDeactivationCommand, normalizeMode, writeDefaultMode } = require('./dumb-dev-config');
const { clearMode, setMode, writeHookOutput } = require('./dumb-dev-runtime');

let payload = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (chunk) => {
  payload += chunk;
});

process.stdin.on('end', () => {
  let text = payload;
  try {
    const parsed = JSON.parse(payload || '{}');
    text = parsed.prompt || parsed.message || parsed.text || payload;
  } catch (error) {}

  if (isDeactivationCommand(text)) {
    clearMode();
    writeDefaultMode('off');
    writeHookOutput('UserPromptSubmit', 'off', '');
    return;
  }

  const match = String(text).match(/(?:\/?dumb-dev|metaflora-dumb-dev)\s+([A-Za-z' -]+)/i);
  if (!match) {
    writeHookOutput('UserPromptSubmit', 'unchanged', '');
    return;
  }

  const mode = normalizeMode(match[1]);
  if (!mode) {
    writeHookOutput('UserPromptSubmit', 'unchanged', '');
    return;
  }

  writeDefaultMode(mode);
  if (mode === 'off') clearMode();
  else setMode(mode);
  writeHookOutput('UserPromptSubmit', mode, '');
});

if (process.stdin.isTTY) process.stdin.emit('end');
