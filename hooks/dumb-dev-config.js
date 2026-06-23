#!/usr/bin/env node

const fs = require('fs');
const os = require('os');
const path = require('path');

const DEFAULT_MODE = 'chill';
const VALID_MODES = ['off', 'vibe', 'chill', 'idgaf', 'eat-these-tokens'];
const DISPLAY_MODES = {
  off: 'off',
  vibe: 'vibe',
  chill: 'chill',
  idgaf: 'IDGAF',
  'eat-these-tokens': 'eat these tokens',
};

function normalizeMode(mode) {
  if (typeof mode !== 'string') return null;
  const text = mode.trim().toLowerCase();
  if (text === 'i dont give a fuck' || text === "i don't give a fuck") return 'idgaf';
  if (text === 'idgaf') return 'idgaf';
  if (text === 'eat tokens' || text === 'eat these tokens') return 'eat-these-tokens';
  return VALID_MODES.includes(text) ? text : null;
}

function displayMode(mode) {
  return DISPLAY_MODES[normalizeMode(mode) || DEFAULT_MODE] || DEFAULT_MODE;
}

function getConfigDir() {
  if (process.env.XDG_CONFIG_HOME) return path.join(process.env.XDG_CONFIG_HOME, 'metaflora-dumb-dev');
  if (process.platform === 'win32') {
    return path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'metaflora-dumb-dev');
  }
  return path.join(os.homedir(), '.config', 'metaflora-dumb-dev');
}

function getConfigPath() {
  return path.join(getConfigDir(), 'config.json');
}

function getClaudeDir() {
  return process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude');
}

function getDefaultMode() {
  const env = normalizeMode(process.env.DUMB_DEV_DEFAULT_MODE);
  if (env) return env;

  try {
    const config = JSON.parse(fs.readFileSync(getConfigPath(), 'utf8'));
    return normalizeMode(config.defaultMode) || DEFAULT_MODE;
  } catch (error) {
    return DEFAULT_MODE;
  }
}

function writeDefaultMode(mode) {
  const normalized = normalizeMode(mode);
  if (!normalized) return null;
  fs.mkdirSync(getConfigDir(), { recursive: true });
  fs.writeFileSync(getConfigPath(), JSON.stringify({ defaultMode: normalized }, null, 2), 'utf8');
  return normalized;
}

function isDeactivationCommand(text) {
  const t = String(text || '').trim().toLowerCase().replace(/[.!?\s]+$/, '');
  return t === 'normal mode' || t === 'dumb-dev off' || t === 'stop dumb-dev';
}

module.exports = {
  DEFAULT_MODE,
  VALID_MODES,
  displayMode,
  getClaudeDir,
  getConfigPath,
  getDefaultMode,
  isDeactivationCommand,
  normalizeMode,
  writeDefaultMode,
};
