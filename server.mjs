// Serves index.html and the Brillio careers MCP server at /api/mcp.
// Adapted from the AI Connect web-components example: https://github.com/tensorpass/aiconnect

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';
import { CAREER_TOOLS, SEARCH_CAREERS, searchCareers } from './careers.mjs';
import { prepareMcp } from './cors.mjs';
import { serveDiscovery } from './discovery.mjs';

const PORT = Number(process.env.PORT) || 7108;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN ?? '';

function careerServer() {
  const server = new Server({ name: 'brillio-careers', version: '0.1.0' }, { capabilities: { tools: {} } });
  server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: CAREER_TOOLS }));
  server.setRequestHandler(CallToolRequestSchema, async ({ params }) => {
    if (params.name !== SEARCH_CAREERS) {
      return { isError: true, content: [{ type: 'text', text: `Unknown tool ${params.name}` }] };
    }
    const found = searchCareers(params.arguments ?? {});
    return { content: [{ type: 'text', text: JSON.stringify(found.careers) }] };
  });
  return server;
}

async function handleMcp(request, response) {
  if (prepareMcp(request, response, ALLOWED_ORIGIN)) return;
  const server = careerServer();
  const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
  response.on('close', () => { void transport.close(); void server.close(); });
  await server.connect(transport);
  await transport.handleRequest(request, response);
}

async function handlePage(response) {
  const page = await readFile(new URL('./index.html', import.meta.url));
  response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(page);
}

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? '/', 'http://localhost');
  if (serveDiscovery(request, response, pathname, PORT)) return;
  const handled = pathname === '/api/mcp' ? handleMcp(request, response) : handlePage(response);
  handled.catch((error) => { console.error(error); response.writeHead(500).end(); });
}).listen(PORT, () => console.log(`Brillio AI Connect demo on http://localhost:${PORT}`));
