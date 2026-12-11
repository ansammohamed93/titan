// Pages serves 404.html for any path it does not have a folder for, so every
// real route gets a folder with its own index.html and answers 200.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const routes = ["programs", "coaches", "pricing", "schedule", "visit"];
const data = readFileSync("src/content/data.js", "utf8");
const ids = [...data.matchAll(/id: "([a-z0-9-]+)"/g)].map((m) => m[1]);

const programIds = ["strength", "hypertrophy", "conditioning", "mobility", "one-to-one", "groups"];
const coachIds = ["karim", "mariam", "salma"];

for (const route of [...routes, ...programIds.map((id) => `programs/${id}`), ...coachIds.map((id) => `coaches/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}
copyFileSync("docs/index.html", "docs/404.html");
console.log(`docs/404.html plus ${routes.length + programIds.length + coachIds.length} route entries`);
