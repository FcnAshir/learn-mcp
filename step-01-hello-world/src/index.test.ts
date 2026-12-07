import { describe, it, expect } from "vitest";
import worker from "./index";

describe("MCP server statelessness", () => {
  it("handles 20 concurrent greet calls without mixing responses", async () => {
    const names = Array.from({ length: 20 }, (_, i) => `User${i + 1}`);
    const promises = names.map((name) =>
      worker.fetch("http://localhost/mcp", {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: name,
          method: "tools/call",
          params: {
            name: "greet",
            arguments: { name },
          },
        }),
      })
    );

    const responses = await Promise.all(promises);
    const results = await Promise.all(responses.map((r) => r.json()));

    // Each response should contain its own name in the greeting
    results.forEach((result, index) => {
      const expectedName = names[index];
      expect(result.result).toBeDefined();
      expect(result.result.content).toBeDefined();
      expect(result.result.content[0].text).toContain(`Hello, ${expectedName}!`);
      expect(result.result.content[0].text).not.toContain(
        names.filter((n) => n !== expectedName).join("|")
      );
    });
  });
});