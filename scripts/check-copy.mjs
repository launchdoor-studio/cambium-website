// Keeps the site's wording in line with how the Cambium app actually behaves.
// These checks moved here from the app repo's audit_launch_consistency.mjs when
// the website became its own repository.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const failures = [];

function requireText(file, snippets) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  for (const snippet of snippets) {
    if (!text.includes(snippet)) failures.push(`${file} is missing: ${snippet}`);
  }
}

function rejectText(file, snippets) {
  const text = fs.readFileSync(path.join(root, file), "utf8");
  for (const snippet of snippets) {
    if (text.includes(snippet)) failures.push(`${file} still contains: ${snippet}`);
  }
}

requireText("src/routes/+page.svelte", [
  "Re-check",
  "Guest Garden stays local; account Garden syncs",
  "photos saved to a signed-in Garden are stored securely for sync",
]);
requireText("src/routes/privacy/+page.svelte", [
  "Garden is stored locally",
  "sync turns on for your account Garden",
]);

rejectText("src/routes/+page.svelte", [
  "No account, ever",
  "Garden stays on your iPhone",
  "Everything you keep stays on this phone",
  "Early on Android",
  "Scan photos go only",
  "Every scan photo goes only",
]);

for (const file of [
  "src/routes/+page.svelte",
  "src/routes/support/+page.svelte",
  "src/routes/privacy/+page.svelte",
]) {
  rejectText(file, ["Supabase", "Optional private sync", "id6790491406"]);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}
console.log("Website copy check passed.");
