// Boost X entry for make.fun: hand in the list of quote posts.
// The house reads POSTS.json from this repository and the posts from X;
// this program only copies the list to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "POSTS.json");
const parsed = JSON.parse(readFileSync(source, "utf8"));

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0) {
  throw new Error("POSTS.json must name at least one post");
}
for (const url of parsed.posts) {
  if (!/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post address: ${url}`);
  }
}

if (new Set(parsed.posts).size !== parsed.posts.length) {
  throw new Error("POSTS.json names the same post twice");
}
if (parsed.posts.length > 4) {
  throw new Error("at most four posts may be handed in");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, "POSTS.json"));
console.log(`handed in ${parsed.posts.length} post(s)`);
