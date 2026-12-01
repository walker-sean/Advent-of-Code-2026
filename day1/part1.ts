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
  const maxHeap = new Heap({
    compare: (a: number, b: number) => counts.get(b)! - counts.get(a)!,
  });

  const keys = [...counts.keys()];

  maxHeap.init(keys);

  return maxHeap;
}

function getProduct(heap: Heap<number>) {
  const topThree = [heap.pop()!, heap.pop()!, heap.pop()!];

  return topThree.reduce((a, b) => a * b, 1);
}

export default async function part1(): Promise<number> {
  const ids = await readIds();
  const counts = getCounts(ids);
  const heap = heapify(counts);

  return getProduct(heap);
}

if (require.main === module) {
  const result = await part1();

  console.log(result);
}
