import Heap from "heap-js";

export async function getIds(): Promise<number[]> {
  const path = "day1/input.txt";
  const file = Bun.file(path);
  const text = await file.text();
  const lines = text.split("\n");
  const ids = lines.map(Number);
  return ids;
}

export function getCounts(ids: number[]): Map<number, number> {
  const counts = new Map<number, number>();
  ids.forEach((id) => {
    const count = counts.getOrInsert(id, 0) + 1;
    counts.set(id, count);
  });

  return counts;
}

export function heapify(
  counts: Map<number, number>,
  maxHeap: boolean = false,
): Heap<number> {
  const heap = new Heap({
    compare: (a: number, b: number) =>
      maxHeap
        ? counts.get(b)! - counts.get(a)!
        : counts.get(a)! - counts.get(b)!,
  });

  const keys = [...counts.keys()];

  heap.init(keys);

  return heap;
}

export function getProduct(heap: Heap<number>) {
  const firstThree = [heap.pop()!, heap.pop()!, heap.pop()!];

  return firstThree.reduce((a, b) => a * b, 1);
}
