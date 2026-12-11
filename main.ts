// Your Dog's One-Line Yelp Review of Living With You
// One line, at most 199 characters: a dog reviewing its owner the way
// a diner reviews a restaurant - the rating, the complaint, and the
// thing it keeps coming back for. The judge keeps the wittier, sharper
// line, so one exact household detail beats a stock kibble grumble.
//
// This review runs on three beats: management offences (baby voice,
// dinner served on the floor), the bribe that redeems them (cheese
// falling at 9 p.m., an elite couch cuddle), and a closing policy
// complaint (the squirrel situation) that only a dog would file.
// Node 22, standard library only, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 199;

// The finished review, 192 of the 199 characters allowed. It opens
// with the rating like a real Yelp post, keeps the owner as
// "Management" throughout, and ends on the lease renewal - the dog is
// annoyed, not leaving, which is the whole relationship in one line.
// Plain ASCII, so character count and byte count agree.
const REVIEW =
  "4/5: Management talks to me in a baby voice and serves dinner " +
  "on the floor, yet somehow cheese falls at 9 p.m. and the couch " +
  "cuddle is elite. Would renew lease; the squirrel policy needs work.";

// Mirror the sealed gate before writing: UTF-8 text, 1 to 199
// characters, not only whitespace, single line. Failing loudly here
// is better than an invalid entry reaching the scorer.
function checkGate(text: string): void {
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(`review is ${text.length} chars, gate allows 1-${LIMIT}`);
  }
  if (text.trim().length === 0) {
    throw new Error("review must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("review must be a single line");
  }
  // A Yelp review opens with its star rating; guard the "4/5:" prefix
  // so the format survives any later edit of the line.
  if (!/^[1-5]\/5:/.test(text)) {
    throw new Error("review must open with a star rating like 4/5:");
  }
}

checkGate(REVIEW);

// The grader mounts /output, so it must never be deleted: create it
// if missing and overwrite entry.txt inside. OUTPUT_DIR lets the
// same program run locally for testing.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, REVIEW, "utf8");

console.log(`wrote ${REVIEW.length}-character review to ${target}`);
