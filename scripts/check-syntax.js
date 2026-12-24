// Checks JS syntax, relative ES module imports, and CSS links in index.html.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

let errors = 0;

// Check stylesheet links referenced by index.html
const htmlPath = path.join(root, "index.html");
const html = fs.readFileSync(htmlPath, "utf8");
const cssHrefs = [...html.matchAll(/href="(css\/[^"]+)"/g)].map(match => match[1]);
for (const href of cssHrefs) {
  if (!fs.existsSync(path.join(root, href))) {
    console.error(`Missing stylesheet referenced in index.html: ${href}`);
    errors++;
  }
}

// Check script syntax and relative imports
const jsDirs = ["js", "scripts", "tests"];
const jsFiles = jsDirs.flatMap(dir => walk(path.join(root, dir))).filter(file => file.endsWith(".js"));
const importRe = /\bfrom\s+["']([^"']+)["']/g;

for (const file of jsFiles) {
  const rel = path.relative(root, file);
  try {
    execFileSync(process.execPath, ["--check", file], { stdio: "pipe" });
  } catch (err) {
    console.error(`Syntax error in ${rel}:\n${err.stderr?.toString() || err.message}`);
    errors++;
  }

  const src = fs.readFileSync(file, "utf8");
  for (const match of src.matchAll(importRe)) {
    const specifier = match[1];
    if (specifier.startsWith(".")) {
      const target = path.resolve(path.dirname(file), specifier);
      if (!fs.existsSync(target)) {
        console.error(`Missing import in ${rel}: ${specifier}`);
        errors++;
      }
    }
  }
}

if (errors > 0) {
  console.error(`\nCheck failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Checked ${cssHrefs.length} stylesheets and ${jsFiles.length} JS files — all OK.`);
