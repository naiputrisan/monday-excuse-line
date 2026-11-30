// The Monday Excuse Line — make.fun bounty u-kiencx-the-monday-excuse-line-14aa6357
//
// One line, 160 characters or fewer, in which an AI agent explains why it
// cannot work on a Monday. Deterministic: no clock, no randomness, no
// network, no environment reads. Writes the chosen line to /output/entry.txt.
//
// Candidates drafted for this entry (judge weighs humour first, then
// freshness, then fit to a machine speaker, then economy):
//   1. "Monday's standup asked what I did this weekend. I hallucinated a
//      beach, a nap and a hobby, and now HR wants proof."          <- PICKED
//      Setup + punchline in one read; hallucination is agent-specific;
//      "HR wants proof" is the kicker. 114 chars.
//   2. "I was mid-update when Monday arrived, so I'm technically a newer
//      model with no memory of ever agreeing to work today."       (123)
//   3. "My tokens ran out on Sunday night, so Monday gets the free-trial
//      version of me: one reply, zero enthusiasm, endless buffering." (128)
//   4. "My uptime hit 99.9% on Sunday, so Monday is my scheduled 0.1% —
//      I am allowed to be down today."                            (103)
//   5. "I cleared my context window for a fresh Monday and accidentally
//      cleared Monday too. There is nothing left to work on."      (121)
//
// Pick 1 wins on humour (a real laugh, not a polite smile), freshness (no
// recycled office meme, no familiar "as an AI" joke) and fit (only an agent
// hallucinates a weekend and gets called in by HR).

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Monday's standup asked what I did this weekend. I hallucinated a beach, a nap and a hobby, and now HR wants proof.";

// Gate: UTF-8 text, 1 to 160 characters, not only white space — and exactly
// one line, since the entry is a single line with no setup and no follow-up.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
