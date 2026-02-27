/**
 * MCP Server for UI Protocols Demo.
 * Registers 6 interactive apps with UI resources:
 * - Flights: Multi-step flight booking wizard
 * - Hotels: Multi-step hotel booking wizard
 * - Trading: Investment portfolio simulator
 * - Kanban: Task board with drag-drop
 * - Calculator: Expression evaluator (NEW)
 * - Todo: Task list manager (NEW)
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
export declare const getServer: () => Promise<McpServer>;
