import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../out", import.meta.url));
const port = Number(process.env.PORT || "4173");
const contentTypes = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".json": "application/json",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml; charset=utf-8",
};

await stat(resolve(root, "index.html")).catch(() => {
  console.error("Execute npm run build antes de abrir a prévia.");
  process.exit(1);
});

createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  let target = resolve(root, "." + pathname);
  if (target !== root && !target.startsWith(root + sep)) {
    response.writeHead(404).end();
    return;
  }

  let status = 200;
  try {
    if ((await stat(target)).isDirectory()) {
      if (!pathname.endsWith("/")) {
        const localPath = pathname.split("/").filter(Boolean).map(encodeURIComponent).join("/");
        response.writeHead(308, { Location: `/${localPath}/` }).end();
        return;
      }
      target = resolve(target, "index.html");
    }
    if (!(await stat(target)).isFile()) throw new Error("Arquivo indisponível");
  } catch {
    target = resolve(root, "404.html");
    status = 404;
  }

  response.writeHead(status, {
    "Content-Type": contentTypes[extname(target)] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "SAMEORIGIN",
  });
  if (request.method === "HEAD") response.end();
  else createReadStream(target).on("error", () => response.destroy()).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`Prévia local · http://127.0.0.1:${port}`));
