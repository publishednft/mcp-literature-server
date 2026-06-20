/**
 * Published NFT — Literature MCP Server (standalone)
 *
 * A framework-agnostic Node HTTP server exposing the Published NFT literature
 * knowledge base as MCP-style REST tools. This is the open-source, runnable
 * extraction of the server hosted at https://publishednft.io/api/mcp.
 *
 *   GET  /            → health check + tool list
 *   POST /            → { "tool": "<name>", "args": { ... } }  → tool result
 *
 * No app/framework coupling — only `zod` + Node builtins.
 */
import { createServer, IncomingMessage, ServerResponse } from 'node:http'
import { join } from 'node:path'

import { handleSearchDocumentation, searchDocumentationSchema } from './tools/searchDocumentation'
import { handleGetCollectionInfo, getCollectionInfoSchema } from './tools/getCollectionInfo'
import { handleGetFlowBlockchainInfo, getFlowBlockchainInfoSchema } from './tools/getFlowBlockchainInfo'
import { handleGetPricingInfo, getPricingInfoSchema } from './tools/getPricingInfo'
import { handleGetBookmarksInfo, getBookmarksInfoSchema } from './tools/getBookmarksInfo'
import { handleGetDecorationsInfo, getDecorationsInfoSchema } from './tools/getDecorationsInfo'
import { handleGetAppFeaturesInfo, getAppFeaturesInfoSchema } from './tools/getAppFeaturesInfo'
import { handleGetNewspaperInfo, getNewspaperInfoSchema } from './tools/getNewspaperInfo'
import { loadAllDocumentation, MarkdownDocument } from './utils/markdownParser'

const PORT = Number(process.env.PORT) || 8000

let documentationCache: MarkdownDocument[] = []
let isInitialized = false

async function initializeDocumentation() {
  if (isInitialized) return
  const docsPath = join(process.cwd(), 'docs')
  const readmePath = join(process.cwd(), 'README.md')
  documentationCache = await loadAllDocumentation(docsPath, readmePath)
  isInitialized = true
  console.log(`📚 Loaded ${documentationCache.length} documentation files`)
}

const TOOL_REGISTRY: Record<string, { handler: (...args: any[]) => Promise<any>; schema: any; needsDocs?: boolean }> = {
  searchDocumentation: { handler: handleSearchDocumentation, schema: searchDocumentationSchema, needsDocs: true },
  getCollectionInfo: { handler: handleGetCollectionInfo, schema: getCollectionInfoSchema },
  getFlowBlockchainInfo: { handler: handleGetFlowBlockchainInfo, schema: getFlowBlockchainInfoSchema },
  getPricingInfo: { handler: handleGetPricingInfo, schema: getPricingInfoSchema },
  getBookmarksInfo: { handler: handleGetBookmarksInfo, schema: getBookmarksInfoSchema },
  getDecorationsInfo: { handler: handleGetDecorationsInfo, schema: getDecorationsInfoSchema },
  getAppFeaturesInfo: { handler: handleGetAppFeaturesInfo, schema: getAppFeaturesInfoSchema },
  getNewspaperInfo: { handler: handleGetNewspaperInfo, schema: getNewspaperInfoSchema },
}
const TOOL_NAMES = Object.keys(TOOL_REGISTRY)

function send(res: ServerResponse, status: number, body: unknown) {
  const json = JSON.stringify(body)
  res.writeHead(status, { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' })
  res.end(json)
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve) => {
    let data = ''
    req.on('data', (c) => (data += c))
    req.on('end', () => resolve(data))
  })
}

const server = createServer(async (req, res) => {
  await initializeDocumentation()

  if (req.method === 'GET') {
    return send(res, 200, {
      status: 'healthy',
      server: 'published-nft-mcp-literature-server',
      version: '1.1.0',
      transport: 'rest',
      hostedEndpoint: 'https://publishednft.io/api/mcp',
      documentation: {
        filesLoaded: documentationCache.length,
        totalSize: `${(documentationCache.reduce((s, d) => s + d.content.length, 0) / 1024 / 1024).toFixed(2)} MB`,
      },
      tools: TOOL_NAMES,
      usage: { method: 'POST', body: '{ "tool": "<toolName>", "args": { ... } }', example: { tool: 'searchDocumentation', args: { query: 'genesis pass' } } },
    })
  }

  if (req.method === 'POST') {
    let body: { tool?: string; name?: string; args?: any; arguments?: any }
    try {
      body = JSON.parse((await readBody(req)) || '{}')
    } catch {
      return send(res, 400, { error: 'Invalid JSON body. Expected: { "tool": "<name>", "args": { ... } }' })
    }
    const toolName = body.tool || body.name
    const toolArgs = body.args || body.arguments || {}
    if (!toolName) return send(res, 400, { error: 'Missing "tool" field.', availableTools: TOOL_NAMES })
    const entry = TOOL_REGISTRY[toolName]
    if (!entry) return send(res, 400, { error: `Unknown tool: "${toolName}"`, availableTools: TOOL_NAMES })
    try {
      const params = entry.schema.parse(toolArgs)
      const result = entry.needsDocs ? await entry.handler(params, documentationCache) : await entry.handler(params)
      return send(res, 200, { success: true, tool: toolName, result })
    } catch (error) {
      return send(res, 500, { success: false, tool: toolName, error: error instanceof Error ? error.message : 'Unknown error' })
    }
  }

  send(res, 405, { error: 'Method not allowed. Use GET (health) or POST (tool dispatch).' })
})

server.listen(PORT, () => {
  console.log(`🚀 Published NFT Literature MCP server on http://localhost:${PORT}`)
  console.log(`   Tools: ${TOOL_NAMES.join(', ')}`)
})
