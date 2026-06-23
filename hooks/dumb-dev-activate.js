#!/usr/bin/env node

const { getDefaultMode } = require('./dumb-dev-config');
const { getDumbDevInstructions } = require('./dumb-dev-instructions');
const { clearMode, setMode, writeHookOutput } = require('./dumb-dev-runtime');

const mode = getDefaultMode();

if (mode === 'off') {
  clearMode();
  writeHookOutput('SessionStart', 'off', '');
  process.exit(0);
}

try {
  setMode(mode);
} catch (error) {}

writeHookOutput('SessionStart', mode, getDumbDevInstructions(mode));
