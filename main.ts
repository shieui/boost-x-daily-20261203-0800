// Entry program for make.fun bounty boost-x-daily-20261203-0800
// ("Boost make.fun's newest posts on X", $100 pool, top 50 share).
//
// What it does, and nothing more: it reads POSTS.json from the repository
// root, checks that it is a {"posts": [...]} object holding 1 to 4 post
// addresses of the form https://x.com/<handle>/status/<id> (twitter.com
// accepted too), and copies it byte for byte to /output/POSTS.json,
// exiting 0 on success. Any malformed input exits non-zero with a message
// on stderr. The entry itself is the X posts POSTS.json names: this
// program writes nothing that is scored, and the house reads POSTS.json
// from the submitted repository, not from what this program writes.
//
// Node 22+, standard library only. No network, no wall clock, no files
// outside the repository. Outside the grader's container, MAKEFUN_BOT_DIR
// and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address as X's Share button gives it: https://x.com/<handle>/status/<id>
// (twitter.com accepted). The id segment is the post's numeric id; the
// placeholder shipped in POSTS.json before the posts exist matches the
// same shape and is copied through unchanged.
const POST_URL = /^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/[^/]+$/;

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');

let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not read POSTS.json from ${BOT_DIR}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(raw!);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || Array.isArray(data)) {
  fail('POSTS.json must be a JSON object with a "posts" list');
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must hold a "posts" list');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must hold 1 to 4 addresses, found ${posts.length}`);
}
for (const post of posts) {
  if (typeof post !== 'string' || !POST_URL.test(post)) {
    fail(`not a post address of the form https://x.com/<handle>/status/<id>: ${String(post)}`);
  }
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POSTS.json');
try {
  copyFileSync(postsPath, outPath);
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Read the copy back and check it is byte for byte the list that was validated.
let copied: string;
try {
  copied = readFileSync(outPath, 'utf8');
} catch (err) {
  fail(`POSTS.json could not be read back from ${OUTPUT_DIR}: ${(err as Error).message}`);
}
if (copied !== raw) {
  fail('POSTS.json copy does not match the validated list');
}
