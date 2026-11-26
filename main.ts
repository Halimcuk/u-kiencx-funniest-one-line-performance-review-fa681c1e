import { mkdirSync, writeFileSync } from "node:fs";

// One-line performance review: a backhanded promotion for the human operator.
// Deterministic: same single line on every run, no network, no input files.
const line = "Performance review: promoted to Senior Button-Clicker for exceeding expectations at asking the same question twice.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
