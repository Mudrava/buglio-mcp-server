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
 * Install: npx -y @mudravaorg/mcp-server
 *
 * Usage with VS Code (.vscode/mcp.json):
 *   {
 *     "servers": {
 *       "buglio": {
 *         "command": "npx",
 *         "args": ["-y", "@mudravaorg/mcp-server"],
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
 *         "command": "npx",
 *         "args": ["-y", "@mudravaorg/mcp-server"],
 *         "env": {
 *           "BUGLIO_API_URL": "https://buglio.mudrava.com",
 *           "BUGLIO_API_TOKEN": "pf_your_token_here"
 *         }
 *       }
 *     }
 *   }
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { BuglioClient } from "./client.js";
import { registerTools } from "./tools.js";
const API_URL = process.env["BUGLIO_API_URL"] ?? "http://localhost:3000";
const API_TOKEN = process.env["BUGLIO_API_TOKEN"];
if (!API_TOKEN) {
    console.error("Error: BUGLIO_API_TOKEN environment variable is required.\n" +
        "Create a Personal API Token in Buglio Settings > API Tokens.");
    process.exit(1);
}
// Create Buglio API client
const client = new BuglioClient(API_URL, API_TOKEN);
// Create MCP server
const server = new McpServer({
    name: "buglio",
    version: "0.1.0",
});
// Register all tools
registerTools(server, client);
// Connect via stdio transport
const transport = new StdioServerTransport();
await server.connect(transport);
//# sourceMappingURL=index.js.map