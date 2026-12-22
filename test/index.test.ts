import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

describe('server', () => {
  it('reports the version in package.json', async () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
    const client = new Client({ name: 'test', version: '0.0.0' });
    await client.connect(
      new StdioClientTransport({
        command: process.execPath,
        args: ['--import', 'tsx', 'src/index.ts'],
        env: { DRONE_SERVER: 'https://drone.invalid', DRONE_TOKEN: 'placeholder' },
      }),
    );
    try {
      expect(client.getServerVersion()).toMatchObject({ name: 'drone-mcp', version: pkg.version });
    } finally {
      await client.close();
    }
  }, 20_000);
});
