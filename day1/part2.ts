import { getIds, getCounts, heapify, getProduct } from "./utils";

export default async function part2(): Promise<number> {
  const ids = await getIds();
  const counts = getCounts(ids);
  const heap = heapify(counts);

  return getProduct(heap);
}

if (require.main === module) {
  const result = await part2();

  console.log(result);
}
