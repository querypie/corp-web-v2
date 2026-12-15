import { createServer } from "node:http";

const port = Number(process.env.DESKPIE_STUB_PORT ?? 3100);
const apiKey = "e2e-test-key";
const installationIdPattern =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const certificate =
  "-----BEGIN CERTIFICATE-----\nMIIBe2Rlc2twaWUtc3R1Yg==\n-----END CERTIFICATE-----\n";
const requests = [];

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

async function readBody(request) {
  const chunks = [];

  for await (const chunk of request) {
    chunks.push(chunk);
  }

  return Buffer.concat(chunks).toString("utf8");
}

const server = createServer(async (request, response) => {
  const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`);

  if (request.method === "GET" && url.pathname === "/health") {
    send(response, 200, { ok: true });
    return;
  }

  if (request.method === "GET" && url.pathname === "/requests") {
    send(response, 200, { requests });
    return;
  }

  if (request.method === "POST" && url.pathname === "/reset") {
    requests.length = 0;
    send(response, 200, { ok: true });
    return;
  }

  if (
    request.method !== "POST" ||
    url.pathname !== "/api/v1/public/aig-test-licenses"
  ) {
    send(response, 404, { error: { code: "NOT_FOUND" } });
    return;
  }

  if (request.headers["x-api-key"] !== apiKey) {
    send(response, 401, {
      error: { code: "UNAUTHORIZED", message: "API key is required" },
    });
    return;
  }

  let body;

  try {
    body = JSON.parse(await readBody(request));
  } catch {
    send(response, 400, { error: { code: "INVALID_JSON" } });
    return;
  }

  if (
    typeof body.installationId !== "string" ||
    !installationIdPattern.test(body.installationId)
  ) {
    send(response, 400, { error: { code: "INVALID_INSTALLATION_ID" } });
    return;
  }

  requests.push({ body });
  send(response, 200, { certificate });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`deskpie stub listening on ${port}`);
});

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(() => process.exit(0));
  });
}
