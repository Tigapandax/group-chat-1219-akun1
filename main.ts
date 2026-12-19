// thinking: a heated chat ends when replying suddenly costs something, not when someone wins.
// thinking: make the next reply a trap — volunteering for organizing, money-collecting, and explaining.
// thinking: escalate the three chores so silence becomes everyone's safest, funniest move.
// thinking_revised: dropped any insult or winner claim — the volunteer trap works on family, work, and friend chats alike.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Whoever replies next volunteers to organize everything, collect the money, and explain this chat to our mothers.";

const words = entry.trim().split(/\s+/).length;
if (words > 25) throw new Error(`gate: ${words} words, max 25`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
console.log(entry);
