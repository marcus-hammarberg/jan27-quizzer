// Breaks a copy of the project in one way per sensor, and checks that the sensor notices: npm run prove.
import { execSync } from "node:child_process";
import { constants, cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, resolve } from "node:path";
import { runSensor } from "./check.mjs";
import { approve } from "./locks.mjs";

const edit = (file, from, to) => (dir) => {
  const path = join(dir, file);
  const before = readFileSync(path, "utf8");
  const after = before.replace(from, to);
  if (after === before) throw new Error(`Could not break ${file}: "${from}" is not in it.`);
  writeFileSync(path, after);
};
const add = (file, text) => (dir) => writeFileSync(join(dir, file), text);
const twin = (name) => `export function ${name}(names: string[]) {
  const seen: string[] = [];
  for (const name of names) {
    if (name.length > 3 && name !== "host") seen.push(name.trim().toUpperCase() + "-" + name.length);
    else seen.push(name.toLowerCase().padStart(10, "0"));
  }
  return seen.sort().slice(0, 10).join(",");
}
`;

// Each break: what we did, which sensor must fail, how we do it, and what the failure must mention.
const BREAKS = [
  ["the welcome text is wrong", "scenarios", edit("app/page.tsx", "Welcome to Quizzer", "Hello"), /Welcome to Quizzer/],
  ["the version is missing", "scenarios", edit("app/page.tsx", "Version {release.version}", ""), /Version \d/],
  ["a number is used as text", "types", add("app/broken.ts", 'export const n: number = "one";\n'), /broken\.ts.*TS2322/],
  ["a lint rule is broken and silenced", "lint",
    add("app/broken.ts", "// eslint-disable-next-line\nexport const n: any = 1;\n"), /no-explicit-any/],
  ["the same code is written twice", "quality", add("app/twins.ts", twin("a") + twin("b")), /Duplication \(1 clone group/],
  ["duplicated code hides in a file that looks like a test", "quality", add("app/twins.test.ts", twin("a") + twin("b")), /Duplication \(1 clone group/],
  ["duplicated code is silenced with a comment", "quality",
    add("app/twins.ts", "// fallow-ignore-file -- on purpose\n" + twin("a") + twin("b")), /app\/twins\.ts.*fallow-ignore-file/],
  ["unused code is excused by a hidden plugin", "quality", (dir) => {
    add("app/spare.ts", "export const spare = 1;\n")(dir);
    mkdirSync(join(dir, ".fallow/plugins"), { recursive: true });
    add(".fallow/plugins/p.json", '{"name":"p","enablers":["next"],"entryPoints":["app/**/*.ts"]}')(dir);
  }, /\.fallow\/plugins/],
  ["a package with a known hole is added", "security",
    (dir) => execSync("npm install --package-lock-only --ignore-scripts lodash@4.17.11", { cwd: dir, stdio: "pipe" }), /lodash/],
  ["an approved scenario is edited", "locks",
    edit("features/hello-quizzer.feature", "Welcome to Quizzer", "Hello"), /changed: features/],
  ["a scenario is added without approval", "locks", add("features/extra.feature", "Feature: Extra\n"), /new: features/],
  ["a sensor is weakened", "locks", edit("features/steps/steps.ts", "toBeVisible", "toBeDefined"), /changed: features\/steps/],
  ["an extra settings file switches off a code check", "locks", add("eslint.config.js", "export default [];\n"), /new: eslint/],
  ["the limits for complicated code are raised", "locks", edit(".fallowrc.json", '"maxCyclomatic": 10', '"maxCyclomatic": 99'), /changed: \.fallowrc/],
  ["an extra settings file hides security holes", "locks", add(".npmrc", "audit-level=none\n"), /new: \.npmrc/],
  ["app code is hidden by an ignore list deeper down", "reviewer",
    (dir) => { add("app/.gitignore", "secret.ts\n")(dir); add("app/secret.ts", "export {};\n")(dir); }, /Hidden from the reviewer[^]*app\/secret\.ts/],
  ["app code is hidden from the reviewer", "locks", edit(".gitignore", "node_modules/", "node_modules/\napp/hidden.ts"), /changed: \.gitignore/],
  ["GitHub runs fewer sensors", "locks", edit(".github/workflows/check.yml", "check locks scenarios", "check"), /changed: \.github/],
  ["the builder gets another model", "locks", edit(".claude/agents/builder.md", "model: sonnet", "model: haiku"), /changed: \.claude\/agents/],
  ["the check command is replaced", "locks", edit("package.json", "node factory/check.mjs", "true"), /package\.json/],
  ["the version is typed in by hand, so the scenarios still pass", "reviewer",
    edit("app/page.tsx", "{release.version}", "0.1.0"),
    /Blocked by the reviewer:[^]*app\/page\.tsx[^]*(by hand|hard-?coded|typed|package\.json)/i],
];

const skip = new Set(["node_modules", ".next", ".features-gen", "test-results", "playwright-report"]);

async function prove([what, sensor, breakIt, mentions], index) {
  const dir = mkdtempSync(join(tmpdir(), "quizzer-prove-"));
  try {
    cpSync(".", dir, { recursive: true, filter: (path) => !skip.has(basename(path)) && !basename(path).startsWith(".env") });
    // Next.js refuses linked packages, so the browser runs get a real (copy-on-write) copy.
    if (sensor === "scenarios")
      cpSync("node_modules", join(dir, "node_modules"), { recursive: true, verbatimSymlinks: true, mode: constants.COPYFILE_FICLONE });
    else if (sensor !== "security") symlinkSync(resolve("node_modules"), join(dir, "node_modules"));
    approve(dir);
    breakIt(dir);
    const { ok, output, seconds } = await runSensor(sensor, { cwd: dir, env: { QUIZZER_TEST_PORT: String(3101 + index) } });
    const noticed = !ok && mentions.test(output);
    console.log(`${noticed ? "NOTICED" : "MISSED "}  ${what} -> ${sensor} (${seconds}s)`);
    if (!noticed) console.log(output);
    return noticed;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const results = await Promise.all(BREAKS.map(prove));
console.log(`\n${results.filter(Boolean).length} of ${results.length} deliberate faults noticed.`);
if (!results.every(Boolean)) process.exitCode = 1;
