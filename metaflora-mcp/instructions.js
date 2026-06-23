import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const MODES = ['vibe', 'chill', 'idgaf', 'eat-these-tokens'];

export function resolveMode(mode) {
  const normalized = String(mode || 'chill').trim().toLowerCase();
  if (normalized === 'idgaf' || normalized === 'i dont give a fuck' || normalized === "i don't give a fuck") return 'idgaf';
  if (normalized === 'eat these tokens' || normalized === 'eat-tokens') return 'eat-these-tokens';
  return MODES.includes(normalized) ? normalized : 'chill';
}

export function buildInstructions(mode) {
  const resolved = resolveMode(mode);
  const skillPath = path.join(__dirname, '..', 'skills', 'metaflora-dumb-dev', 'SKILL.md');
  const body = fs.readFileSync(skillPath, 'utf8').replace(/^---[\s\S]*?---\s*/, '');
  return `METAFLORA DUMB DEV ACTIVE - mode: ${resolved}\n\n${body}`;
}
