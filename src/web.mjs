/*
 * ============================================================
 * FILE: web.mjs
 * PURPOSE: Runs the local HTTP dashboard for browsing System Change Tracker snapshot history and changes.
 * ============================================================
 */

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { changeDashboardHtml } from "./dashboard.mjs";
import { normalizeEntries } from "./normalize.mjs";

export async function demoDashboardHtml() {
  const fixture = JSON.parse(await readFile(new URL("../fixtures/demo-snapshot.json", import.meta.url), "utf8"));
  const first = normalizeEntries(fixture);
  const second = normalizeEntries([
    ...fixture.filter(item => !(item.category === "configuration" && item.key === "release")),
    { category: "configuration", key: "release", value: "2026.2" },
    { category: "configuration", key: "demo_refresh", value: "enabled" }
  ]);
  return changeDashboardHtml({
    timeline: [
      { id: 1, created_at: "2026-08-24T00:00:00.000Z", categories: "synthetic demo" },
      { id: 2, created_at: "2026-08-24T00:05:00.000Z", categories: "synthetic demo" }
    ],
    snapshots: [{ id: 1, entries: first }, { id: 2, entries: second }],
    banner: "Synthetic demonstration dashboard only. It contains no data collected from the host, never starts snapshot collection, and cannot modify a computer."
  });
}

export async function startDemoServer({ port = Number(process.env.PORT ?? 4055), host = "0.0.0.0" } = {}) {
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error("PORT must be an integer from 0 to 65535.");
  const page = await demoDashboardHtml();
  const server = createServer((request, response) => {
    const path = new URL(request.url ?? "/", "http://localhost").pathname;
    if (path === "/health") {
      response.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      response.end(JSON.stringify({ status: "ok", mode: "synthetic-demo" }));
      return;
    }
    if (path !== "/" && path !== "/index.html") {
      response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      response.end("Not found");
      return;
    }
    response.writeHead(200, { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" });
    response.end(page);
  });
  await new Promise((resolve, reject) => { server.once("error", reject); server.listen(port, host, resolve); });
  return server;
}

if (import.meta.url === new URL(process.argv[1], "file:").href) {
  startDemoServer().then(server => {
    const address = server.address();
    process.stdout.write(`Synthetic dashboard listening on http://${typeof address === "object" ? address.address : "0.0.0.0"}:${typeof address === "object" ? address.port : process.env.PORT}\n`);
  }).catch(error => { process.stderr.write(`Error: ${error.message}\n`); process.exitCode = 1; });
}
