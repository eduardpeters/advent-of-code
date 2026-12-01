import { argv } from "node:process";
import fs from "node:fs";
import path from "node:path";

const DAY = 1;

function solveOne(lines: string[]) {
  const counts: Record<string, number> = {};
  for (const id in lines) {
    if (id in counts) {
      counts[id] += 1;
    } else {
      counts[id] = 1;
    }
  }

  console.log(counts);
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
  return loadFile(filePath).split("\n");
}

const inputFile = path.resolve(`day_${DAY}`, argv[3]);

const lines = loadLines(inputFile);
console.log(lines);
if (PART === "one") {
  console.log("solving part one");
  solveOne(lines);
} else if (PART === "two") {
  console.log("nothing here");
}
