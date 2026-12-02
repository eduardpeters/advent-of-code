import { argv } from "node:process";
import path from "node:path";
import { loadLines, loadFile } from "../load.ts";

const DAY = 2;

const RED = 0;
const ORANGE = 1;
const YELLOW = 2;
const GREEN = 3;
const BLUE = 4;
const VIOLET = 5;
const BASE = 6;

const SYMBOL_MAP = {
  r: RED,
  o: ORANGE,
  y: YELLOW,
  g: GREEN,
  b: BLUE,
  v: VIOLET,
} as const;

function solveOne(instructions: string) {
  console.log("received", instructions);
  let currentPosition: number = SYMBOL_MAP.r;
  let distance = 0;
  for (let i = 0; i < instructions.length; i++) {
    const nextSymbol: keyof typeof SYMBOL_MAP = instructions[
      i
    ] as keyof typeof SYMBOL_MAP;
    const nextPosition = SYMBOL_MAP[nextSymbol];
    console.log(
      `moving from ${currentPosition} to next ${nextSymbol}: ${nextPosition}`,
    );
    if (currentPosition < nextPosition) {
      distance += nextPosition - currentPosition;
    } else {
      distance += BASE - currentPosition + nextPosition;
    }
    currentPosition = nextPosition;
    console.log(`reached ${nextPosition} with total distance ${distance}`);
  }
}

function solveTwo(instructions: string) {}

if (argv.length !== 4) {
  throw new Error("Incorrect use. Specify 'one' | 'two' and the input");
}
const PART = argv[2];
console.log(`Now running day ${DAY} part ${PART} for ${argv[3]}`);

const inputFile = path.resolve(`day_${DAY}`, argv[3]);

const instructions = loadFile(inputFile);
if (PART === "one") {
  console.log("solving part one");
  solveOne(instructions);
} else if (PART === "two") {
  console.log("solving part two");
  solveTwo(instructions);
}
