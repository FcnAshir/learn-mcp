import { createMcpHandler } from "agents/mcp/server";
import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

const handler = createMcpHandler((env) => {
  const server = new McpServer({
    name: "learn-mcp-step-01",
    version: "0.0.1",
  });

  server.registerTool(
    "greet",
    {
      title: "Greet",
      description: "Returns a friendly greeting for the given name",
      inputSchema: {
        name: z.string().describe("Name to greet"),
      },
    },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello, ${name}!` }],
    })
  );

  server.registerTool(
    "get_time",
    {
      title: "Get Current Time",
      description: "Returns the current time in ISO 8601 format",
      inputSchema: {},
    },
    async () => ({
      content: [
        {
          type: "text",
          text: new Date().toISOString(),
        },
      ],
    })
  );

  return server;
});

export default handler;