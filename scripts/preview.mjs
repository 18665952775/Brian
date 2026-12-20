import { existsSync } from "node:fs";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import net from "node:net";

const require = createRequire(import.meta.url);
const nextBin = require.resolve("next/dist/bin/next");
const args = process.argv.slice(2);

if (!existsSync(".next/BUILD_ID")) {
  console.error("preview: no production build found. Stop the preview, run npm run build, then start preview again.");
  process.exit(1);
}

function readFlag(names, fallback) {
  for (let i = 0; i < args.length; i += 1) {
    if (names.includes(args[i]) && args[i + 1]) return args[i + 1];
    const prefix = names.find((name) => args[i].startsWith(`${name}=`));
    if (prefix) return args[i].slice(prefix.length + 1);
  }
  return fallback;
}

const port = Number(readFlag(["-p", "--port"], "3000"));
const hostname = readFlag(["-H", "--hostname"], "0.0.0.0");

const child = spawn(process.execPath, [nextBin, "start", ...args], {
  stdio: "inherit",
  env: process.env,
});

function proxyConnection(client) {
  const upstream = net.connect({ host: "127.0.0.1", port });
  const close = () => {
    client.destroy();
    upstream.destroy();
  };
  client.on("error", close);
  upstream.on("error", close);
  client.pipe(upstream);
  upstream.pipe(client);
}

const ipv6 = net.createServer(proxyConnection);
ipv6.on("error", (error) => {
  console.error(`preview: IPv6 listener failed: ${error.message}`);
});
ipv6.listen({ port, host: "::", ipv6Only: true }, () => {
  console.log(`preview: IPv6 listening on [::]:${port}, forwarding to ${hostname}:${port}`);
});

function stop(signal) {
  ipv6.close();
  if (!child.killed) child.kill(signal);
}

process.on("SIGINT", () => stop("SIGINT"));
process.on("SIGTERM", () => stop("SIGTERM"));

child.on("exit", (code, signal) => {
  ipv6.close();
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
