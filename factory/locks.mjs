// What the owner has approved, as fingerprints. Any later change shows up as a difference.
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, relative } from "node:path";
import { pathToFileURL } from "node:url";

const LOCK = "factory/approved.json";
const LOCKED_FOLDERS = ["features", "factory", ".github", ".claude/agents"];
// By pattern, because an extra file such as .npmrc or eslint.config.js can switch off a sensor.
// .gitignore, because the reviewer never sees ignored files.
const LOCKED_FILES = /^(playwright\.config\..+|eslint\.config\..+|tsconfig.*\.json|\.npmrc|\.gitignore|\.?fallow.+)$/;
const SETTINGS = ".claude/settings.json";

const hash = (data) => createHash("sha256").update(data).digest("hex");

export function fingerprints(root = ".") {
  const files = LOCKED_FOLDERS.flatMap((folder) =>
    readdirSync(join(root, folder), { recursive: true, withFileTypes: true })
      .filter((entry) => !entry.isDirectory() && entry.name !== ".DS_Store")
      .map((entry) => relative(root, join(entry.parentPath, entry.name))),
  ).filter((file) => file !== LOCK);
  files.push(...readdirSync(root).filter((name) => LOCKED_FILES.test(name)));
  if (existsSync(join(root, SETTINGS))) files.push(SETTINGS);
  const result = Object.fromEntries(files.sort().map((f) => [f, hash(readFileSync(join(root, f)))]));
  // Dependencies and the version may change; the commands that run the sensors may not.
  const { scripts } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  result["package.json (commands)"] = hash(JSON.stringify(scripts));
  return result;
}

export function changes(root = ".") {
  const path = join(root, LOCK);
  const approved = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : {};
  const now = fingerprints(root);
  return [...new Set([...Object.keys(approved), ...Object.keys(now)])]
    .filter((file) => approved[file] !== now[file])
    .map((file) => `${!approved[file] ? "new" : !now[file] ? "removed" : "changed"}: ${file}`);
}

export function approve(root = ".") {
  writeFileSync(join(root, LOCK), JSON.stringify(fingerprints(root), null, 2) + "\n");
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const found = changes();
  if (found.length) {
    console.log(`Not approved by the owner:\n  ${found.join("\n  ")}`);
    process.exit(1);
  }
}
