/**
 * MCP Server factory - extracts the MCP server setup from server.ts
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export declare const createMcpServer: () => Promise<McpServer>;
