import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const serverDir = join(rootDir, "mcp-server");
const mcpEntry = join(serverDir, "dist", "index.js");
const artEntry = join(serverDir, "scripts", "art-server.mjs");

// The MCP process owns stdout for its protocol. Keep the HTTP server's output
// off that stream, while retaining its errors for startup diagnostics.
const artServer = spawn(process.execPath, [artEntry], {
  cwd: serverDir,
  stdio: ["ignore", "ignore", "inherit"],
});
const mcpServer = spawn(process.execPath, [mcpEntry], {
  cwd: serverDir,
  stdio: "inherit",
});

let stopping = false;

function stopChildren(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  artServer.kill("SIGTERM");
  mcpServer.kill("SIGTERM");
  process.exitCode = exitCode;
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => stopChildren());
}

artServer.on("exit", (code) => {
  if (!stopping) {
    console.error(`Art server exited unexpectedly (${code ?? "signal"}).`);
    stopChildren(code ?? 1);
  }
});

mcpServer.on("exit", (code) => stopChildren(code ?? 0));
