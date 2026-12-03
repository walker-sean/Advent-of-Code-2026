async function getTreeRows(): Promise<string[][]> {
  const path = "./day3/input.txt";
  const file = Bun.file(path);
  const text = await file.text();
  const rowStrings = text.split("\n");
  const treeRows = rowStrings.map((rowString) => rowString.split(""));
  return treeRows;
}

function countFinishedSquares(treeRows: string[][], rowNum: number): number {
  let finishedSquares = 0;
  let leftIdx = 0;
  let rightIdx = 1;
  const treeRow = treeRows[rowNum];

  if (!treeRow) {
    throw new RangeError("No such row of trees");
  }

  const numberOfPlots = treeRow.length;

  while (leftIdx < numberOfPlots - 1) {
    rightIdx = leftIdx + 1;
    if (treeRow[leftIdx] === ".") {
      leftIdx++;
      continue;
    }
    while (rightIdx < numberOfPlots) {
      if (treeRow[rightIdx] === ".") {
        rightIdx++;
        continue;
      }

      const sideLength = rightIdx - leftIdx;
      const topRowNum = rowNum - sideLength;

      const topRow = treeRows[topRowNum];

      if (!topRow) {
        rightIdx++;
        continue;
      }

      if (topRow[leftIdx] === "#" && topRow[rightIdx] === "#") {
        finishedSquares++;
      }

      rightIdx++;
    }
    leftIdx++;
  }

  return finishedSquares;
}

function countSquares(treeRows: string[][]): number {
  const totalSquares = treeRows.reduce(
    (squaresFound, _currentRow, rowIdx) =>
      squaresFound + countFinishedSquares(treeRows, rowIdx),
    0,
  );

  return totalSquares;
}

export default async function part1(): Promise<number> {
  const treeRows = await getTreeRows();
  const squares = countSquares(treeRows);
  return squares;
}

if (require.main === module) {
  const result = await part1();
  console.log(result);
}
