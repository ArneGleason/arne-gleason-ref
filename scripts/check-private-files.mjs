import { execFileSync } from "node:child_process";

let tracked = "";

try {
  tracked = execFileSync("git", ["ls-files"], { encoding: "utf8" });
} catch {
  console.warn("Git is not initialized; private tracked-file check skipped.");
  process.exit(0);
}

const forbidden = [
  /^research-private\//,
  /^canonical-public-record-research-private\//,
  /^private-notes\//,
  /^rejected-or-ignored\//,
  /(^|\/)do-not-publish/i,
  /(^|\/)private-research/i
];

const failures = tracked
  .split("\n")
  .filter(Boolean)
  .filter((file) => forbidden.some((pattern) => pattern.test(file)));

if (failures.length > 0) {
  console.error("Private or research-only files are tracked:");
  for (const file of failures) {
    console.error(`- ${file}`);
  }
  process.exit(1);
}

console.log("Private tracked-file check passed.");

