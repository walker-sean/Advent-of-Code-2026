export async function getTreeRows(): Promise<string[][]> {
  const path = "./day3/input.txt";
  const file = Bun.file(path);
  const text = await file.text();
  const rowStrings = text.split("\n");
  const treeRows = rowStrings.map((rowString) => rowString.split(""));
  return treeRows;
}
