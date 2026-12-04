import { getTreeRows } from "./utils";

interface Coord {
  rowNum: number;
  plotNum: number;
}
type Corner = [Coord, Coord, Coord];
class Vector {
  rowsDown: number;
  plotsRight: number;

  constructor(rowsDown: number, plotsRight: number) {
    this.rowsDown = rowsDown;
    this.plotsRight = plotsRight;
  }

  get length(): number {
    return Math.sqrt(this.rowsDown ** 2 + this.plotsRight ** 2);
  }

  private static dotProduct(v1: Vector, v2: Vector): number {
    return v1.plotsRight * v2.plotsRight + v1.rowsDown * v2.rowsDown;
  }

  static angleRads(v1: Vector, v2: Vector): number {
    const dotProduct = this.dotProduct(v1, v2);
    const cos = dotProduct / (v1.length * v2.length);
    return Math.acos(cos);
  }
}
type Angle = [Vector, Vector];

function getTreeCoords(treeRows: string[][]): Coord[] {
  const treeCoords = treeRows.flatMap((row, rowNum) =>
    row.flatMap((plot, plotNum) => (plot === "#" ? { rowNum, plotNum } : [])),
  );

  return treeCoords;
}

function getTreeCorners(treeCoords: Coord[]): Set<Corner> {
  const combos = new Set<Corner>();

  for (let i = 0; i < treeCoords.length; i++) {
    const firstCoords = treeCoords[i]!;
    for (let j = i + 1; j < treeCoords.length; j++) {
      const secondCoords = treeCoords[j]!;
      const firstVector = new Vector(
        secondCoords.rowNum - firstCoords.rowNum,
        secondCoords.plotNum - firstCoords.plotNum,
      );
      for (let k = j + 1; k < treeCoords.length; k++) {
        const thirdCoords = treeCoords[k]!;
        const secondVector = new Vector(
          thirdCoords.rowNum - firstCoords.rowNum,
          thirdCoords.plotNum - firstCoords.plotNum,
        );

        if (firstVector.length !== secondVector.length) {
          continue;
        }

        if (Vector.angleRads(firstVector, secondVector) !== Math.PI / 2) {
          continue;
        }

        combos.add([firstCoords, secondCoords, thirdCoords]);
        break;
      }
    }
  }

  return combos;
}

function getCornerAngle(treeCorner: Corner): Angle {
  const [
    { rowNum: firstRow, plotNum: firstPlot },
    { rowNum: secondRow, plotNum: secondPlot },
    { rowNum: thirdRow, plotNum: thirdPlot },
  ] = treeCorner;

  const firstSide = new Vector(secondRow - firstRow, secondPlot - firstPlot);
  const secondSide = new Vector(thirdRow - firstRow, thirdPlot - firstPlot);

  return [firstSide, secondSide];
}

function getExpectedCoord(corner: Corner): Coord {
  const [{ plotNum: anchorPlot, rowNum: anchorRow }] = corner;
  const [firstVector, secondVector] = getCornerAngle(corner);

  return {
    plotNum: anchorPlot + firstVector.plotsRight + secondVector.plotsRight,
    rowNum: anchorRow + firstVector.rowsDown + secondVector.rowsDown,
  };
}

function countSquares(treeCoords: Coord[]): number {
  const treeCorners = getTreeCorners(treeCoords);
  let count = 0;
  treeCorners.forEach((corner) => {
    const expectedCoord = getExpectedCoord(corner);

    if (
      treeCoords.some(
        (coord) =>
          coord.plotNum === expectedCoord.plotNum &&
          coord.rowNum === expectedCoord.rowNum,
      )
    ) {
      count++;
    }
  });

  return count;
}

export default async function part2(): Promise<number> {
  const treeRows = await getTreeRows();
  const treeCoords = getTreeCoords(treeRows);

  return countSquares(treeCoords);
}

if (require.main === module) {
  const result = await part2();
  console.log(result);
}
