#!/usr/bin/env node
/**
 * MCP Server for UI Protocols Demo - Stdio Entry Point
 * This is the main entry point for npx/uvx installation
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createMcpServer } from "./src/mcp.js";
async function main() {
    const server = await createMcpServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("[MCP] UI Protocols Server running in stdio mode");
}
main().catch((error) => {
    console.error("[MCP] Fatal error:", error);
    process.exit(1);
});
