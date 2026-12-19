import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const args = process.argv.slice(2);

if (!existsSync(".next/BUILD_ID")) {
  console.error("preview: no production build found. Stop the preview, run npm run build, then start preview again.");
  process.exit(1);
}

const child = spawn(process.execPath, [nextBin, "start", ...args], {
  stdio: "inherit",
  env: process.env,
});

function stop(signal) {
  if (!child.killed) child.kill(signal);
}

process.on("SIGINT", () => stop("SIGINT"));
process.on("SIGTERM", () => stop("SIGTERM"));

child.on("exit", (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
