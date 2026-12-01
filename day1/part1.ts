import { getIds, getCounts, heapify, getProduct } from "./utils";

export default async function part1(): Promise<number> {
  const ids = await getIds();
  const counts = getCounts(ids);
  const heap = heapify(counts, true);

  return getProduct(heap);
}

if (require.main === module) {
  const result = await part1();

  console.log(result);
}
