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

function makesRotatedSquare(
  grid: string[],
  cornerA: Position,
  cornerB: Position,
): boolean {
  // Displacement is always One then Two clockwise
  const displacementOne = cornerB.column - cornerA.column;
  const displacementTwo = cornerB.row - cornerA.row;

  const { minColumn, maxRow } = getGridBounds(grid);

  const candidateCornerC: Position = {
    row: cornerB.row + displacementOne,
    column: cornerB.column - displacementTwo,
  };
  if (candidateCornerC.row > maxRow || candidateCornerC.column < minColumn) {
    return false;
  }

  const candidateCornerD: Position = {
    row: cornerA.row + displacementOne,
    column: cornerA.column - displacementTwo,
  };
  if (candidateCornerD.row > maxRow || candidateCornerD.column < minColumn) {
    return false;
  }

  return (
    isTree(grid[candidateCornerC.row][candidateCornerC.column]) &&
    isTree(grid[candidateCornerD.row][candidateCornerD.column])
  );
}

function countSquares(
  grid: string[],
  pivot: { row: number; column: number },
  countRotated: boolean = false,
): number {
  let squares: number = 0;
  const { maxColumn, maxRow } = getGridBounds(grid);
  for (
    let candidateColumn = pivot.column + 1;
    candidateColumn <= maxColumn;
    candidateColumn++
  ) {
    const content = grid[pivot.row][candidateColumn];
    if (
      isTree(content) &&
      makesSquare(grid, pivot, { row: pivot.row, column: candidateColumn })
    ) {
      squares += 1;
    }
    // Nothing else to do if not looking for rotated
    if (!countRotated) continue;

    // Look for trees along the row toform diagonals
    for (
      let candidateRow = pivot.row + 1;
      candidateRow <= maxRow;
      candidateRow++
    ) {
      const content = grid[candidateRow][candidateColumn];
      if (
        isTree(content) &&
        makesRotatedSquare(grid, pivot, {
          row: candidateRow,
          column: candidateColumn,
        })
      ) {
        squares += 1;
      }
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

function solveTwo(grid: string[]) {
  // Dimensions
  const { minRow, minColumn, maxRow, maxColumn } = getGridBounds(grid);

  let squares: number = 0;
  for (let row = minRow; row <= maxRow; row++) {
    for (let column = minColumn; column <= maxColumn; column++) {
      const content = grid[row][column];
      if (isTree(content)) {
        squares += countSquares(grid, { row, column }, true);
      }
    }
  }

  console.log(`Found ${squares} squares`);
}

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
