import { Heap } from "heap-js";

async function readIds(): Promise<number[]> {
  const path = "day1/input.txt";
  const file = Bun.file(path);
  const text = await file.text();
  const lines = text.split("\n");
  const ids = lines.map(Number);
  return ids;
}

function getCounts(ids: number[]): Map<number, number> {
  const counts = new Map<number, number>();
  ids.forEach((id) => {
    const count = counts.getOrInsert(id, 0) + 1;
    counts.set(id, count);
  });

  return counts;
}

function heapify(counts: Map<number, number>): Heap<number> {
  const minHeap = new Heap({
    compare: (a: number, b: number) => counts.get(a)! - counts.get(b)!,
  });

  const keys = [...counts.keys()];

  minHeap.init(keys);

  return minHeap;
}

function getProduct(heap: Heap<number>) {
  const bottomThree = [heap.pop()!, heap.pop()!, heap.pop()!];

  return bottomThree.reduce((a, b) => a * b, 1);
}

export default async function part2(): Promise<number> {
  const ids = await readIds();
  const counts = getCounts(ids);
  const heap = heapify(counts);

  return getProduct(heap);
}

if (require.main === module) {
  const result = await part2();

  console.log(result);
}
