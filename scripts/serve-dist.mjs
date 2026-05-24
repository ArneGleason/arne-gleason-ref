import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");
const preferredPort = Number(process.env.PORT || 4173);

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url || "/", `http://127.0.0.1:${port}`);
  const pathname = decodeURIComponent(url.pathname);
  const target = resolveTarget(pathname);

  try {
    const body = await fs.readFile(target);
    response.writeHead(200, { "content-type": contentType(target) });
    response.end(body);
  } catch {
    response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    response.end("Not found\n");
  }
});

let port = preferredPort;
listen(port);

function listen(nextPort) {
  port = nextPort;
  server.listen(port, "127.0.0.1", () => {
    console.log(`Serving dist/ at http://127.0.0.1:${port}/`);
  });
}

server.on("error", (error) => {
  if (error.code === "EADDRINUSE" && port < preferredPort + 20) {
    listen(port + 1);
    return;
  }

  throw error;
});

function resolveTarget(pathname) {
  if (pathname.endsWith("/")) {
    return path.join(distDir, pathname, "index.html");
  }

  if (path.extname(pathname)) {
    return path.join(distDir, pathname);
  }

  return path.join(distDir, pathname, "index.html");
}

function contentType(file) {
  if (file.endsWith(".html")) return "text/html; charset=utf-8";
  if (file.endsWith(".css")) return "text/css; charset=utf-8";
  if (file.endsWith(".jsonld")) return "application/ld+json; charset=utf-8";
  if (file.endsWith(".yml") || file.endsWith(".yaml")) return "text/yaml; charset=utf-8";
  if (file.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (file.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "application/octet-stream";
}
