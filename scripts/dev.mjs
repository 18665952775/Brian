import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const args = process.argv.slice(2);

function flagValue(name, fallback) {
  const index = args.findIndex((arg) => arg === name || arg.startsWith(`${name}=`));
  if (index === -1) return fallback;
  const arg = args[index];
  if (arg.includes("=")) return arg.slice(arg.indexOf("=") + 1);
  return args[index + 1] ?? fallback;
}

const port = flagValue("--port", flagValue("-p", "3000"));
const hostname = flagValue("--hostname", flagValue("-H", "127.0.0.1"));
const warmHost = hostname === "0.0.0.0" || hostname === "::" ? "127.0.0.1" : hostname;
const origin = `http://${warmHost}:${port}`;

const child = spawn(process.execPath, [nextBin, "dev", ...args], {
  stdio: "inherit",
  env: process.env,
});

const warm = spawn(process.execPath, [new URL("./warm-preview.mjs", import.meta.url).pathname], {
  stdio: "inherit",
  env: { ...process.env, PREVIEW_ORIGIN: origin },
});

warm.on("exit", (code) => {
  if (code && code !== 0) {
    console.error(`preview warm exited with code ${code}`);
  }
});

function stop(signal) {
  if (!warm.killed) warm.kill(signal);
  if (!child.killed) child.kill(signal);
}

process.on("SIGINT", () => stop("SIGINT"));
process.on("SIGTERM", () => stop("SIGTERM"));

child.on("exit", (code, signal) => {
  if (!warm.killed) warm.kill("SIGTERM");
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
