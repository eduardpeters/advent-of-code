import { argv } from "node:process";
import fs from "node:fs";
import path from "node:path";

const DAY = 1;

function getCounts(lines: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const id of lines) {
    if (id in counts) {
      counts[id] += 1;
    } else {
      counts[id] = 1;
    }
  }
  return counts;
}

function solveOne(lines: string[]) {
  const counts = getCounts(lines);

  const entries = Object.entries(counts);
  entries.sort((a, b) => {
    return b[1] - a[1];
  });

  console.log("Top 3", entries.slice(0, 3));
  console.log(
    `Product of top 3: ${Number.parseInt(entries[0][0]) * Number.parseInt(entries[1][0]) * Number.parseInt(entries[2][0])}`,
  );
}

function solveTwo(lines: string[]) {
  const counts = getCounts(lines);

  const entries = Object.entries(counts);
  entries.sort((a, b) => {
    return a[1] - b[1];
  });

  console.log("Bottom 3", entries.slice(0, 3));
  console.log(
    `Product of bottom 3: ${Number.parseInt(entries[0][0]) * Number.parseInt(entries[1][0]) * Number.parseInt(entries[2][0])}`,
  );
}

if (argv.length !== 4) {
  throw new Error("Incorrect use. Specify 'one' | 'two' and the input");
}
const PART = argv[2];
console.log(`Now running day ${DAY} part ${PART} for ${argv[3]}`);

function loadFile(filePath: string): string {
  const content = fs.readFileSync(filePath);
  return content.toString();
}

function loadLines(filePath: string): string[] {
  return loadFile(filePath).trim().split("\n");
}

const inputFile = path.resolve(`day_${DAY}`, argv[3]);

const lines = loadLines(inputFile);
if (PART === "one") {
  console.log("solving part one");
  solveOne(lines);
} else if (PART === "two") {
  console.log("solving part two");
  solveTwo(lines);
}
