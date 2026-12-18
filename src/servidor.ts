// Local-only HTTP server, 127.0.0.1:14250, zero dependencies.
import { createServer } from "node:http";
import type { IncomingMessage, Server, ServerResponse } from "node:http";
import { analyze, demo } from "./reentry.ts";
import type { ReentryInput } from "./reentry.ts";
import { PAGE } from "./pagina.ts";

export const PORT = 14250;

function json(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(payload);
}

export function makeServer(): Server {
  return createServer((req: IncomingMessage, res: ServerResponse) => {
    const url = req.url || "/";
    if (req.method === "GET" && (url === "/" || url === "/index.html")) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGE);
    } else if (req.method === "GET" && url === "/api/health") {
      json(res, 200, { ok: true, agente: "ara1425", porta: PORT });
    } else if (req.method === "GET" && url === "/api/demo") {
      json(res, 200, demo());
    } else if (req.method === "POST" && url === "/api/reentry") {
      let data = "";
      req.on("data", (chunk) => { data += chunk; });
      req.on("end", () => {
        try {
          const input = JSON.parse(data || "{}") as ReentryInput;
          json(res, 200, { input, result: analyze(input) });
        } catch (err) {
          json(res, 400, { error: err instanceof Error ? err.message : "invalid input" });
        }
      });
    } else {
      json(res, 404, { error: "not found" });
    }
  });
}

export function serve(port: number = PORT): void {
  makeServer().listen(port, "127.0.0.1", () => {
    console.log("ARA 1425 Reentry Planner at http://127.0.0.1:" + port);
  });
}
