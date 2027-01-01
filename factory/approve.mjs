// Moves drafts into the locked folder and seals everything. Claude Code asks the owner before this runs.
// With --list it only shows what would be sealed.
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { approve, changes } from "./locks.mjs";

const drafts = existsSync("drafts")
  ? readdirSync("drafts", { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && entry.name !== ".DS_Store")
  : [];
const found = [...drafts.map((entry) => `draft: ${entry.parentPath}/${entry.name}`), ...changes()];
console.log(found.length ? `Waiting for the owner's approval:\n  ${found.join("\n  ")}` : "Nothing to approve.");

if (found.length && !process.argv.includes("--list")) {
  if (drafts.length) {
    cpSync("drafts", "features", { recursive: true, filter: (path) => !path.endsWith(".DS_Store") });
    rmSync("drafts", { recursive: true });
  }
  approve();
  console.log("Approved and locked.");
}
