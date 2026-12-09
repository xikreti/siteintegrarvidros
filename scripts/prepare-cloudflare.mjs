import { readdir, readFile, rename, unlink } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const output = fileURLToPath(new URL("../out/", import.meta.url));
await readFile(join(output, "404.html"));

const gallery = join(output, "projetos", "index.html");
const galleryHtml = await readFile(gallery, "utf8").catch((error) => {
  if (error.code !== "ENOENT") throw error;
  return "";
});

// An inactive gallery can export a Next.js error document as an HTTP 200 asset.
if (galleryHtml.includes('<html id="__next_error__"') && galleryHtml.includes("NEXT_HTTP_ERROR_FALLBACK;404")) {
  await unlink(gallery);
}

if (process.platform === "win32") {
  // The browser requests flat segment filenames. Next.js can emit nested paths on Windows.
  for (const file of await readdir(output, { recursive: true, withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(".txt")) continue;

    const original = join(file.parentPath, file.name);
    const parts = relative(output, original).split(sep);
    const segment = parts.findIndex((part) => part.startsWith("__next."));
    if (segment === -1 || segment === parts.length - 1) continue;

    const route = join(output, ...parts.slice(0, segment));
    const target = join(route, parts.slice(segment).join("."));
    await rename(original, target);
  }
}
