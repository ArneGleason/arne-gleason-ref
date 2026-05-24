import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const sourceDir = path.join(root, "site");
const contentDir = path.join(sourceDir, "content");
const staticDir = path.join(sourceDir, "static");
const templateDir = path.join(sourceDir, "templates");
const distDir = path.join(root, "dist");
const siteUrl = normalizeSiteUrl(process.env.SITE_URL || "https://arnegleason.github.io/arne-gleason-ref/");
const exposedDataFiles = ["approved-claims.yml", "public-accounts.yml"];

await fs.rm(distDir, { recursive: true, force: true });
await fs.mkdir(distDir, { recursive: true });

await copyDir(staticDir, distDir);

const baseTemplate = await fs.readFile(path.join(templateDir, "base.html"), "utf8");
const pageTemplate = await fs.readFile(path.join(templateDir, "page.html"), "utf8");
const jsonld = await readProfileJsonLd();
await copyPublicData(jsonld);

const pages = await readPages();
const navigation = buildNavigation(pages);

for (const page of pages) {
  const renderedPage = pageTemplate.replace("{{content}}", indent(renderMarkdown(page.markdown), 10));
  const stylesheetHref = relativeHref(page.slug, "/assets/site.css", false);
  const html = baseTemplate
    .replaceAll("{{title}}", escapeHtml(page.title))
    .replaceAll("{{description}}", escapeHtml(page.description))
    .replaceAll("{{canonicalUrl}}", escapeHtml(canonicalUrl(page.slug)))
    .replaceAll("{{stylesheetHref}}", escapeHtml(stylesheetHref))
    .replaceAll("{{homeHref}}", escapeHtml(relativeHref(page.slug, "/", true)))
    .replaceAll("{{jsonld}}", indent(jsonld.trim(), 6))
    .replaceAll("{{navigation}}", navigationFor(page, navigation))
    .replaceAll("{{page}}", renderedPage.trimEnd());

  const outDir = page.slug === "/" ? distDir : path.join(distDir, trimSlashes(page.slug));
  await fs.mkdir(outDir, { recursive: true });
  await fs.writeFile(path.join(outDir, "index.html"), html);
}

await fs.writeFile(path.join(distDir, "sitemap.xml"), buildSitemap(pages));
await fs.writeFile(path.join(distDir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${publicFileUrl("sitemap.xml")}\n`);

console.log(`Built ${pages.length} pages in dist/`);

async function readPages() {
  const files = (await fs.readdir(contentDir)).filter((file) => file.endsWith(".md")).sort();
  const pages = [];

  for (const file of files) {
    const raw = await fs.readFile(path.join(contentDir, file), "utf8");
    const { data, body } = parseFrontmatter(raw);
    const slug = data.slug || `/${file.replace(/\.md$/, "")}/`;
    pages.push({
      file,
      slug,
      title: data.title || "Untitled",
      description: data.description || "",
      navOrder: Number(data.navOrder || 999),
      markdown: body.trim()
    });
  }

  return pages.sort((a, b) => a.navOrder - b.navOrder || a.title.localeCompare(b.title));
}

async function readProfileJsonLd() {
  const raw = await fs.readFile(path.join(sourceDir, "data", "profile.jsonld"), "utf8");
  const profile = JSON.parse(raw);
  profile.url = canonicalUrl("/");
  if (profile.mainEntity) {
    profile.mainEntity.url = canonicalUrl("/");
  }
  return `${JSON.stringify(profile, null, 2)}\n`;
}

function parseFrontmatter(raw) {
  if (!raw.startsWith("---\n")) {
    return { data: {}, body: raw };
  }

  const end = raw.indexOf("\n---", 4);
  if (end === -1) {
    return { data: {}, body: raw };
  }

  const frontmatter = raw.slice(4, end).trim();
  const body = raw.slice(end + 4);
  const data = {};

  for (const line of frontmatter.split("\n")) {
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!match) continue;
    const [, key, value] = match;
    data[key] = value.replace(/^["']|["']$/g, "");
  }

  return { data, body };
}

function renderMarkdown(markdown) {
  const lines = markdown.split(/\r?\n/);
  const html = [];
  let inList = false;
  let inFence = false;
  let codeLines = [];

  for (const line of lines) {
    if (line.startsWith("```")) {
      if (inFence) {
        html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
        codeLines = [];
        inFence = false;
      } else {
        closeList();
        inFence = true;
      }
      continue;
    }

    if (inFence) {
      codeLines.push(line);
      continue;
    }

    if (line.trim() === "") {
      closeList();
      continue;
    }

    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      closeList();
      const level = heading[1].length;
      html.push(`<h${level}>${renderInline(heading[2])}</h${level}>`);
      continue;
    }

    const bullet = line.match(/^\s*-\s+(.+)$/);
    if (bullet) {
      if (!inList) {
        html.push("<ul>");
        inList = true;
      }
      html.push(`  <li>${renderInline(bullet[1])}</li>`);
      continue;
    }

    closeList();
    html.push(`<p>${renderInline(line)}</p>`);
  }

  closeList();

  if (inFence) {
    html.push(`<pre><code>${escapeHtml(codeLines.join("\n"))}</code></pre>`);
  }

  return html.join("\n");

  function closeList() {
    if (inList) {
      html.push("</ul>");
      inList = false;
    }
  }
}

function renderInline(text) {
  let rendered = escapeHtml(text);
  rendered = rendered.replace(/`([^`]+)`/g, "<code>$1</code>");
  rendered = rendered.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  rendered = rendered.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label, href) => {
    return `<a href="${escapeAttribute(href)}">${label}</a>`;
  });
  return rendered;
}

function buildNavigation(pages) {
  return pages.map((page) => ({
    slug: page.slug,
    title: page.slug === "/" ? "Home" : page.title
  }));
}

function navigationFor(activePage, navigation) {
  return navigation
    .map((item) => {
      const current = item.slug === activePage.slug ? ' aria-current="page"' : "";
      const href = relativeHref(activePage.slug, item.slug, true);
      return `              <li><a href="${escapeAttribute(href)}"${current}>${escapeHtml(item.title)}</a></li>`;
    })
    .join("\n");
}

function buildSitemap(pages) {
  const urls = pages
    .map((page) => `  <url>\n    <loc>${escapeHtml(canonicalUrl(page.slug))}</loc>\n  </url>`)
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

async function copyPublicData(jsonld) {
  for (const file of exposedDataFiles) {
    await fs.copyFile(path.join(sourceDir, "data", file), path.join(distDir, file));
  }
  await fs.writeFile(path.join(distDir, "profile.jsonld"), jsonld);
}

async function copyDir(from, to) {
  try {
    const entries = await fs.readdir(from, { withFileTypes: true });
    await fs.mkdir(to, { recursive: true });

    for (const entry of entries) {
      const source = path.join(from, entry.name);
      const target = path.join(to, entry.name);
      if (entry.isDirectory()) {
        await copyDir(source, target);
      } else if (entry.isFile()) {
        await fs.copyFile(source, target);
      }
    }
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

function normalizeSiteUrl(value) {
  const url = new URL(value);
  url.pathname = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  return url;
}

function canonicalUrl(slug) {
  const url = new URL(siteUrl);
  url.pathname = joinUrlPath(url.pathname, slug);
  return url.toString();
}

function publicFileUrl(file) {
  const url = new URL(siteUrl);
  const basePath = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;
  url.pathname = `${basePath}${file}`.replace(/\/{2,}/g, "/");
  return url.toString();
}

function joinUrlPath(basePath, slug) {
  const normalizedBase = basePath.endsWith("/") ? basePath.slice(0, -1) : basePath;
  if (slug === "/") {
    return `${normalizedBase || ""}/`;
  }
  return `${normalizedBase || ""}/${trimSlashes(slug)}/`;
}

function relativeHref(fromSlug, toSlug, directoryTarget) {
  const fromDir = trimSlashes(fromSlug);
  const target = directoryTarget && toSlug !== "/"
    ? trimSlashes(toSlug)
    : trimSlashes(toSlug);
  let relative = path.posix.relative(fromDir, target);

  if (!relative) {
    relative = ".";
  }

  if (directoryTarget) {
    return relative === "." ? "./" : `${relative}/`;
  }

  return relative;
}

function trimSlashes(value) {
  return value.replace(/^\/+|\/+$/g, "");
}

function indent(value, spaces) {
  const pad = " ".repeat(spaces);
  return value.split("\n").map((line) => `${pad}${line}`).join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("'", "&#39;");
}
