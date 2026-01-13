#!/usr/bin/env node
/**
 * Buglio MCP Server
 *
 * Exposes kanban tasks, project context, and AI actions to MCP-compatible clients
 * (Claude Desktop, Cursor, Windsurf, etc.) via the Model Context Protocol.
 *
 * Configuration via environment variables:
 *   BUGLIO_API_URL   – Base URL of the Buglio instance (default: http://localhost:3000)
 *   BUGLIO_API_TOKEN – Personal API Token for authentication (required)
 *
 * One-time setup (from Buglio repo root):
 *   cd packages/mcp-server && npm run build && npm link
 *
 * Usage with VS Code (.vscode/mcp.json):
 *   {
 *     "servers": {
 *       "buglio": {
 *         "command": "buglio-mcp",
 *         "env": {
 *           "BUGLIO_API_URL": "https://buglio.mudrava.com",
 *           "BUGLIO_API_TOKEN": "pf_your_token_here"
 *         }
 *       }
 *     }
 *   }
 *
 * Usage with Cursor / Claude Desktop:
 *   {
 *     "mcpServers": {
 *       "buglio": {
 *         "command": "buglio-mcp",
 *         "env": {
 *           "BUGLIO_API_URL": "https://buglio.mudrava.com",
 *           "BUGLIO_API_TOKEN": "pf_your_token_here"
 *         }
 *       }
 *     }
 *   }
 */
export {};
