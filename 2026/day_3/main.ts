import { argv } from "node:process";
import path from "node:path";
import { loadLines } from "../load.ts";

const DAY = 3;

const TREE = "#";
const EMPTY = ".";

function getGridBounds(grid: string[]): {
  minRow: number;
  minColumn: number;
  maxRow: number;
  maxColumn: number;
} {
  return {
    minRow: 0,
    minColumn: 0,
    maxRow: grid.length - 1,
    maxColumn: grid[0].length - 1,
  };
}

function isTree(content: string) {
  return content === TREE;
}

interface Position {
  row: number;
  column: number;
}

function makesSquare(
  grid: string[],
  cornerA: Position,
  cornerB: Position,
): boolean {
  // cornerB always follows cornerA in the same row.
  const sideSize = cornerB.column - cornerA.column;

  // Check if grid has enough size for square
  const bottomRow = cornerA.row + sideSize;
  const { maxRow } = getGridBounds(grid);
  if (bottomRow > maxRow) {
    return false;
  }

  return (
    isTree(grid[bottomRow][cornerA.column]) &&
    isTree(grid[bottomRow][cornerB.column])
  );
}

function countSquares(
  grid: string[],
  pivot: { row: number; column: number },
): number {
  let squares: number = 0;
  const { maxColumn } = getGridBounds(grid);
  for (let corner = pivot.column + 1; corner <= maxColumn; corner++) {
    const content = grid[pivot.row][corner];
    if (!isTree(content)) continue;
    if (makesSquare(grid, pivot, { row: pivot.row, column: corner })) {
      squares += 1;
    }
  }

  return squares;
}

function solveOne(grid: string[]) {
  // Dimensions
  const { minRow, minColumn, maxRow, maxColumn } = getGridBounds(grid);

  let squares: number = 0;
  for (let row = minRow; row <= maxRow; row++) {
    for (let column = minColumn; column <= maxColumn; column++) {
      const content = grid[row][column];
      if (isTree(content)) {
        squares += countSquares(grid, { row, column });
      }
    }
  }

  console.log(`Found ${squares} squares`);
}

function solveTwo(grid: string[]) {}

if (argv.length !== 4) {
  throw new Error("Incorrect use. Specify 'one' | 'two' and the input");
}
const PART = argv[2];
console.log(`Now running day ${DAY} part ${PART} for ${argv[3]}`);

const inputFile = path.resolve(`day_${DAY}`, argv[3]);

const grid = loadLines(inputFile);
if (PART === "one") {
  console.log("solving part one");
  solveOne(grid);
} else if (PART === "two") {
  console.log("solving part two");
  solveTwo(grid);
}
