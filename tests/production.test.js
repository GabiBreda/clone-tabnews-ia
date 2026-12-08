import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { afterAll, beforeAll, expect, test } from "vitest";

const require = createRequire(import.meta.url);
let server;
let serverClosed;
let baseUrl;

beforeAll(async () => {
  server = spawn(
    process.execPath,
    [
      require.resolve("next/dist/bin/next"),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      "0",
    ],
    {
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  serverClosed = new Promise((resolve) => server.once("close", resolve));
  baseUrl = await new Promise((resolve, reject) => {
    let output = "";
    server.once("error", reject);
    server.once("close", (code, signal) => {
      reject(
        new Error(
          `O servidor Next.js encerrou (${code ?? signal}).\n${output}`,
        ),
      );
    });
    server.stderr.setEncoding("utf8");
    server.stderr.on("data", (chunk) => {
      output += chunk;
    });
    server.stdout.setEncoding("utf8");
    server.stdout.on("data", (chunk) => {
      output += chunk;
      const url = output.match(/(http:\/\/127\.0\.0\.1:\d+)\s/);
      if (url) resolve(url[1]);
    });
  });
}, 15_000);

afterAll(async () => {
  if (!server) return;

  server.kill();
  const forceStop = setTimeout(() => server.kill("SIGKILL"), 2_000);
  try {
    await serverClosed;
  } finally {
    clearTimeout(forceStop);
  }
});

test("a home retorna 200 e exibe Em Construção", async () => {
  const response = await fetch(baseUrl, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/<h1\b[^>]*>Em Construção<\/h1>/);
}, 20_000);

test("uma rota inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/rota-que-nao-existe`, {
    redirect: "manual",
    signal: AbortSignal.timeout(5_000),
  });

  expect(response.status).toBe(404);
  await response.body?.cancel();
});
