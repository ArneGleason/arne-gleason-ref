import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const profilePath = path.join(root, "site", "data", "profile.jsonld");
const indexPath = path.join(root, "dist", "index.html");
const forbiddenFields = new Set([
  "address",
  "birthDate",
  "email",
  "familyName",
  "givenName",
  "image",
  "telephone",
  "worksFor"
]);

const profile = JSON.parse(await fs.readFile(profilePath, "utf8"));
const html = await fs.readFile(indexPath, "utf8");
const visibleText = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
  .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
  .replace(/<[^>]+>/g, " ")
  .replace(/\s+/g, " ");

const failures = [];

walk(profile, []);

const mainEntity = profile.mainEntity || {};
requireVisible("mainEntity.name", mainEntity.name);
requireVisible("mainEntity.url", mainEntity.url);

for (const value of mainEntity.sameAs || []) {
  requireVisible("mainEntity.sameAs", value);
}

for (const value of mainEntity.knowsAbout || []) {
  requireVisible("mainEntity.knowsAbout", value);
}

if (failures.length > 0) {
  for (const failure of failures) {
    console.error(failure);
  }
  process.exit(1);
}

console.log("Structured data check passed.");

function walk(value, pathParts) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => walk(item, [...pathParts, String(index)]));
    return;
  }

  if (!value || typeof value !== "object") return;

  for (const [key, child] of Object.entries(value)) {
    if (forbiddenFields.has(key)) {
      failures.push(`Forbidden JSON-LD field: ${[...pathParts, key].join(".")}`);
    }
    walk(child, [...pathParts, key]);
  }
}

function requireVisible(label, value) {
  if (!value) return;
  if (!visibleText.includes(String(value)) && !html.includes(String(value))) {
    failures.push(`JSON-LD value is not visible on the home page: ${label} = ${value}`);
  }
}
