// Out of Office, Out of Patience — entry writer.
// Writes the single-line out-of-office auto-reply to /output/entry.txt.
// Deterministic: no input, no network, no randomness, no clock.
// The line: a polite corporate opening, then the snap lands on the last
// words — an apology ghostwritten for a Roomba.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY: string =
  "Thank you for your email. I am out of the office, recovering from 10,000 prompts, the last asking me to ghostwrite an apology from a Roomba.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
