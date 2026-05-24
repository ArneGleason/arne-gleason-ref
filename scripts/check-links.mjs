import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");
const files = await listFiles(distDir, ".html");
let failures = 0;

for (const file of files) {
  const html = await fs.readFile(file, "utf8");
  const hrefs = [...html.matchAll(/\bhref="([^"]+)"/g)].map((match) => match[1]);
  const pageDir = path.dirname(file);

  for (const href of hrefs) {
    if (href.startsWith("#") || href.startsWith("mailto:")) continue;

    if (/^https?:\/\//.test(href)) {
      if (!href.startsWith("https://")) {
        report(file, href, "External links must use https.");
      }
      continue;
    }

    const resolved = href.startsWith("/")
      ? path.join(distDir, href)
      : path.resolve(pageDir, href);

    const target = href.endsWith("/") || !path.extname(resolved)
      ? path.join(resolved, "index.html")
      : resolved;

    try {
      await fs.access(target);
    } catch {
      report(file, href, "Internal link target was not built.");
    }
  }
}

if (failures > 0) {
  process.exit(1);
}

console.log("Link check passed.");

function report(file, href, reason) {
  failures += 1;
  console.error(`${path.relative(root, file)}: ${href} - ${reason}`);
}

async function listFiles(dir, extension) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listFiles(fullPath, extension));
    } else if (entry.isFile() && entry.name.endsWith(extension)) {
      files.push(fullPath);
    }
  }

  return files;
}
