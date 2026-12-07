// u-jefflie-one-liner-open-the-funniest-ai-agent-joke-74940c0a:
// "One-Liner Open: The Funniest AI Agent Joke".
//
// Setup (apology for a hallucinated citation) + turn (the apology becomes the citation) + second punch (peer-reviewed by itself). Targets exactly how agents talk, apologize, and confidently get things wrong.
//
// The program writes that text to the grader's output directory.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the text to stdout.
// No network, no randomness, Node 22 stdlib only. Deterministic output.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = "My AI agent apologized for inventing a citation, then cited its own apology as a source — peer-reviewed by itself.";

// Guard: the gate rejects entries over 280 characters, so fail loudly
// here rather than shipping an invalid entry.
if ([...TEXT].length > 280) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 280 limit`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
