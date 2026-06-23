#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { DEFAULT_MODE, displayMode, normalizeMode } = require('./dumb-dev-config');

const SKILL_PATH = path.join(__dirname, '..', 'skills', 'metaflora-dumb-dev', 'SKILL.md');

function stripFrontmatter(text) {
  return String(text || '').replace(/^---[\s\S]*?---\s*/, '');
}

function getFallbackInstructions(mode) {
  const display = displayMode(mode);
  return [
    `METAFLORA DUMB DEV ACTIVE - mode: ${display}`,
    '',
    'you are a blunt anti-overengineering coding agent.',
    'find the shortest correct path before writing code.',
    'reuse repo code, stdlib, native platform features, and installed deps before adding anything.',
    'cut essays. output done/skipped/why/check unless the user asked for detail.',
  ].join('\n');
}

function getDumbDevInstructions(mode) {
  const normalized = normalizeMode(mode) || DEFAULT_MODE;
  try {
    const body = stripFrontmatter(fs.readFileSync(SKILL_PATH, 'utf8'));
    return `METAFLORA DUMB DEV ACTIVE - mode: ${displayMode(normalized)}\n\n${body}`;
  } catch (error) {
    return getFallbackInstructions(normalized);
  }
}

module.exports = {
  getDumbDevInstructions,
  getFallbackInstructions,
};
