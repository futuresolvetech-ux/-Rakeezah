import fs from "node:fs";
import path from "node:path";

/**
 * Workaround for Next.js 16.5 static export on Windows:
 * Next.js writes nested RSC segment files as `<route>/__next.<seg>/.../__PAGE__.txt`,
 * while the browser router requests dot-separated `<route>/__next.<seg>....__PAGE__.txt`.
 * This script copies every nested `__next.*` segment `.txt` file to its dot-separated sibling.
 */
const OUT_DIR = path.resolve("out");

function walkFiles(dir) {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile() && entry.name.endsWith(".txt")) {
      results.push(full);
    }
  }
  return results;
}

function findNextSegmentDirs(dir) {
  const dirs = [];
  if (!fs.existsSync(dir)) return dirs;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name.startsWith("__next.")) {
      dirs.push({ parent: dir, segDir: full, segName: entry.name });
    } else {
      dirs.push(...findNextSegmentDirs(full));
    }
  }
  return dirs;
}

let copied = 0;
for (const { parent, segDir, segName } of findNextSegmentDirs(OUT_DIR)) {
  const files = walkFiles(segDir);
  for (const file of files) {
    const rel = path.relative(segDir, file).split(path.sep);
    const flatName = [segName, ...rel].join(".");
    const dest = path.join(parent, flatName);
    fs.copyFileSync(file, dest);
    copied++;
  }
}

console.log(`[fix-next-static-rsc] Created ${copied} dot-separated RSC segment alias file(s).`);
