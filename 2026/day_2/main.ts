import { argv } from "node:process";
import path from "node:path";
import { loadFile } from "../load.ts";

const DAY = 2;

const RED = 0;
const ORANGE = 1;
const YELLOW = 2;
const GREEN = 3;
const BLUE = 4;
const VIOLET = 5;
const BASE = 6;

const SYMBOL_MAP: Record<string, number> = {
  r: RED,
  o: ORANGE,
  y: YELLOW,
  g: GREEN,
  b: BLUE,
  v: VIOLET,
} as const;

const POSITION_MAP: Record<number, string> = {
  0: "r",
  1: "o",
  2: "y",
  3: "g",
  4: "b",
  5: "v",
};

function getDistance(from: number, to: number): number {
  if (from < to) {
    return to - from;
  }
  return BASE - from + to;
}

class Bag {
  #total: number = 0;
  #counts: Record<string, number> = {
    r: 0,
    o: 0,
    y: 0,
    g: 0,
    b: 0,
    v: 0,
  };
  constructor(instructions: string) {
    for (let i = 0; i < instructions.length; i++) {
      const symbol = instructions[i];
      this.#counts[symbol] += 1;
      this.#total += 1;
    }
  }

  has(symbol: string): boolean {
    return this.#counts && this.#counts[symbol] > 0;
  }

  take(symbol: string) {
    if (!this.has(symbol)) {
      throw new Error(`Bag has no '${symbol}' left`);
    }
    this.#counts[symbol] -= 1;
    this.#total -= 1;
  }

  takeAll(symbol: string): number {
    if (!this.has(symbol)) {
      throw new Error(`Bag has no '${symbol}' left`);
    }
    const all = this.#counts[symbol];
    this.#counts[symbol] = 0;
    this.#total -= all;
    return all;
  }

  getTotal(): number {
    return this.#total;
  }
}

function solveOne(instructions: string) {
  console.log("received", instructions);
  let currentPosition: number = SYMBOL_MAP.r;
  let distance: number = 0;
  for (let i = 0; i < instructions.length; i++) {
    const nextSymbol = instructions[i];
    const nextPosition = SYMBOL_MAP[nextSymbol];
    console.log(
      `moving from ${currentPosition} to next ${nextSymbol}: ${nextPosition}`,
    );
    distance += getDistance(currentPosition, nextPosition);
    currentPosition = nextPosition;
    console.log(`reached ${nextPosition} with total distance ${distance}`);
  }
}

function solveTwo(instructions: string) {
  console.log("received", instructions);
  const bag = new Bag(instructions);
  let currentPosition: number = SYMBOL_MAP.r;
  let candidatePosition: number = currentPosition;
  let distance: number = 0;
  while (bag.getTotal() > 0) {
    const candidateSymbol = POSITION_MAP[candidatePosition];
    if (!bag.has(candidateSymbol)) {
      candidatePosition =
        candidatePosition === 0 ? BASE - 1 : candidatePosition - 1;
      continue;
    }
    if (currentPosition !== candidatePosition) {
      distance += getDistance(currentPosition, candidatePosition);
      currentPosition = candidatePosition;
      bag.take(candidateSymbol);
    }
    const count = bag.takeAll(candidateSymbol);
    distance += count * getDistance(currentPosition, candidatePosition);
  }
  console.log(`can reach total distance: ${distance}`);
}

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
