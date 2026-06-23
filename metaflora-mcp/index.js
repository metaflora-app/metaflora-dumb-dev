#!/usr/bin/env node

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { MODES, buildInstructions, resolveMode } from './instructions.js';

const server = new McpServer({ name: 'metaflora-dumb-dev', version: '0.1.0' });

const modeArg = z.enum(MODES).optional().describe('vibe, chill, idgaf, or eat-these-tokens');

server.registerPrompt(
  'metaflora-dumb-dev',
  {
    title: 'Metaflora Dumb Dev',
    description: 'rude anti-overengineering instructions with token reduction rules.',
    argsSchema: { mode: modeArg },
  },
  ({ mode }) => ({
    messages: [{ role: 'user', content: { type: 'text', text: buildInstructions(mode) } }],
  }),
);

server.registerTool(
  'dumb_dev_instructions',
  {
    title: 'Dumb Dev instructions',
    description: 'return Metaflora Dumb Dev instructions for the requested mode.',
    inputSchema: { mode: modeArg },
    outputSchema: { mode: z.string(), instructions: z.string() },
    annotations: { readOnlyHint: true, openWorldHint: false },
  },
  ({ mode }) => {
    const resolved = resolveMode(mode);
    const instructions = buildInstructions(resolved);
    return {
      content: [{ type: 'text', text: instructions }],
      structuredContent: { mode: resolved, instructions },
    };
  },
);

await server.connect(new StdioServerTransport());
