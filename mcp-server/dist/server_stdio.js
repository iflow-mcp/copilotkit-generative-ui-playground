/**
 * MCP Server for UI Protocols Demo - Stdio Mode Entry Point
 */
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { getServer } from "./server.js";
async function main() {
    const server = await getServer();
    const transport = new StdioServerTransport();
    await server.connect(transport);
    console.error("[MCP] Running in stdio mode");
}
main().catch((error) => {
    console.error("[MCP] Fatal error:", error);
    process.exit(1);
});
