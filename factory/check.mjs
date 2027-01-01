// Runs every sensor side by side: npm run check. Name some to run only those.
import { spawn } from "node:child_process";
import { pathToFileURL } from "node:url";

export const SENSORS = {
  locks: ["Scenarios and sensors are as approved", "node factory/locks.mjs"],
  scenarios: ["All scenarios pass in a real browser", "npx bddgen && npx playwright test"],
  types: ["Code check: types", "npx tsc -p factory"],
  lint: ["Code check: common mistakes", "npx eslint . --max-warnings 0 --no-inline-config"],
  // Nothing may silence fallow: no comments in the app (git grep answers 1 when it finds none), and no hidden plugins.
  quality: ["Code check: unused, duplicated or complicated code",
    "git grep --untracked -inE 'fallow-(ignore|override)|@expected-unused' -- ':!*.md' ':!factory'; test $? -eq 1 && ! ls -d .fallow/plugins 2>/dev/null && npx fallow --no-cache --fail-on-findings --quiet"],
  security: ["Code check: known security holes", "npm audit"],
  reviewer: ["Fresh reviewer", "node factory/review.mjs"],
};

export function runSensor(name, { cwd = ".", env = {} } = {}) {
  return new Promise((resolve) => {
    const started = Date.now();
    let output = "";
    const child = spawn(SENSORS[name][1], { cwd, shell: true, env: { ...process.env, ...env } });
    child.stdout.on("data", (data) => (output += data));
    child.stderr.on("data", (data) => (output += data));
    child.on("close", (code) =>
      resolve({ name, ok: code === 0, output, seconds: Math.round((Date.now() - started) / 1000) }));
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const names = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(SENSORS);
  const unknown = names.filter((name) => !SENSORS[name]);
  if (unknown.length) {
    console.error(`No such sensor: ${unknown.join(", ")}. Choose from ${Object.keys(SENSORS).join(", ")}.`);
    process.exit(1);
  }
  const results = await Promise.all(names.map((name) => runSensor(name)));
  for (const { ok, name, output } of results) if (!ok) console.log(`\n--- ${name} ---\n${output.trim()}`);
  console.log();
  for (const { ok, name, seconds, output } of results) {
    console.log(`${ok ? "PASS" : "FAIL"}  ${SENSORS[name][0]} (${seconds}s)`);
    if (ok && name === "reviewer" && output.trim()) console.log(`      Remarks:\n${output.trim()}`);
  }
  if (results.some(({ ok }) => !ok)) process.exitCode = 1;
}
