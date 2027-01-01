// The only way to the test site and the live site.
//   npm run testsite <commit>     sends a clean copy of exactly that commit to the test site
//   npm run green <commit>        says whether GitHub's sensors are green for it
//   npm run release <address>     puts that test version on the live site, if its commit is green
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const REPO = "marcus-hammarberg/jan27-quizzer";
const PROJECT = "jan27-quizzer";
const SCOPE = "marcushammarberg-1988s-projects";

const stop = (why) => {
  console.error(`Stopped: ${why}`);
  process.exit(1);
};
const run = (command, args) => execFileSync(command, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
const vercel = (...args) => run("npx", ["-y", "vercel@69.12.0", ...args, "--scope", SCOPE]);

function exactCommit(commit) {
  if (!/^[0-9a-f]{7,40}$/.test(commit ?? "")) stop(`"${commit}" is not a commit.`);
  return run("git", ["rev-parse", "--verify", `${commit}^{commit}`]).trim();
}

function requireGreen(commit) {
  const sha = exactCommit(commit);
  const { check_runs } = JSON.parse(run("gh", ["api", `repos/${REPO}/commits/${sha}/check-runs`]));
  const sensors = check_runs.filter((check) => check.name === "sensors" && check.app.slug === "github-actions");
  if (!sensors.length) stop(`GitHub has not checked commit ${commit}.`);
  const bad = sensors.find((check) => check.conclusion !== "success");
  if (bad) stop(`GitHub's sensors are not green for commit ${commit} (${bad.conclusion ?? bad.status}).`);
  console.log(`GitHub's sensors are green for commit ${commit}.`);
}

function sendToTestSite(commit) {
  const sha = exactCommit(commit);
  const dir = mkdtempSync(join(tmpdir(), "quizzer-testsite-"));
  try {
    // From git, not from the working folder, so the label below is always true.
    const files = join(dir, "files");
    mkdirSync(files);
    run("git", ["archive", "-o", join(dir, "files.tar"), sha]);
    run("tar", ["-xf", join(dir, "files.tar"), "-C", files]);
    const sent = JSON.parse(vercel("deploy", files, "--project", PROJECT, "--environment", "preview", "--yes", "--json", "--meta", `commit=${sha}`));
    console.log(`Commit ${sha.slice(0, 7)} is on the test site: ${sent.url ?? sent.deployment?.url}`);
  } finally {
    rmSync(dir, { recursive: true });
  }
}

function release(address) {
  const host = (address ?? "").replace(/^https:\/\//, "").replace(/\/$/, "");
  if (!new RegExp(`^${PROJECT}-[a-z0-9-]+\\.vercel\\.app$`).test(host)) stop("give the address of a test version.");
  const version = JSON.parse(vercel("api", `/v13/deployments/${host}`));
  if (version.name !== PROJECT || version.target === "production") stop(`${host} is not a test version of ${PROJECT}.`);
  requireGreen(version.meta?.commit);
  vercel("promote", `https://${host}`, "--yes");
  console.log("Release started. Vercel rebuilds it for the live site, so check the live site next.");
}

const [action, target] = process.argv.slice(2);
const actions = { test: sendToTestSite, green: requireGreen, live: release };
if (!Object.hasOwn(actions, action)) stop("choose test, green or live.");
try {
  actions[action](target);
} catch (error) {
  stop(error.stderr?.trim() || error.message);
}
