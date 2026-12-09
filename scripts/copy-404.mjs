import { copyFileSync, mkdirSync } from "node:fs";

const routes = ["programs", "coaches", "pricing", "reviews", "contact"];
const programs = ["program-1", "program-2", "program-3", "program-4"];
const coaches = ["coach-1", "coach-2", "coach-3"];

for (const route of [...routes, ...programs.map((id) => `programs/${id}`), ...coaches.map((id) => `coaches/${id}`)]) {
  mkdirSync(`docs/${route}`, { recursive: true });
  copyFileSync("docs/index.html", `docs/${route}/index.html`);
}

copyFileSync("docs/index.html", "docs/404.html");
console.log("route entries written");
