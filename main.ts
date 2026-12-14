// The Funniest Excuse You Overslept With
// One line, at most 120 characters: a fresh reason for sleeping
// in, carried by one concrete detail, landing in a single read.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  reason: string;
  detail: string;
  turn: string;
}

const candidates: Candidate[] = [
  {
    line: "I didn't oversleep — my dream had a snooze button, and frankly the plot was better than this meeting.",
    reason: "I didn't oversleep",
    detail: "dream had a snooze button",
    turn: "better than this meeting",
  },
  {
    line: "Sorry I overslept — the cat sat on my alarm, then on my chest, and by then it felt legally binding.",
    reason: "I overslept",
    detail: "cat sat on my alarm",
    turn: "legally binding",
  },
  {
    line: "I overslept because my 6 a.m. self is a liar who sets alarms he has no intention of honouring.",
    reason: "I overslept because",
    detail: "6 a.m. self is a liar",
    turn: "no intention of honouring",
  },
];

// Gate first (1-120 chars, one line), then the oversleeping
// reason, the concrete detail and the turn, all in the line.
function score(c: Candidate): number {
  if (c.line.length < 1 || c.line.length > 120) return -1;
  if (c.line.includes("\n")) return -1;
  let s = 0;
  if (c.line.includes(c.reason)) s += 3;
  if (c.line.includes(c.detail)) s += 3;
  if (c.line.endsWith(c.turn + ".")) s += 3;
  s += Math.max(0, (130 - c.line.length) / 100);
  return Math.floor(s);
}

const ranked = [...candidates].sort((a, b) => score(b) - score(a));
const chosen = ranked[0];
if (score(chosen) < 9) throw new Error("no candidate meets the brief");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen.line + "\n", "utf8");
console.log(chosen.line);
console.log(`(${chosen.line.length} chars)`);
