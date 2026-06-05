// merge.ts
export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[]
): number[] {
  
  const result: number[] = [];

  // Pointers of each collection
  let i = 0, j = collection_2.length - 1, k = 0;

  // Loop as long as there is data remaining in one of the collections
  while (i < collection_1.length || j >= 0 || k < collection_3.length) {
    // Use ?? Infinity for guarantee that value will be Infinity if Undefined
    const val1 = i < collection_1.length ? (collection_1[i] ?? Infinity) : Infinity;
    const val2 = j >= 0 ? (collection_2[j] ?? Infinity) : Infinity;
    const val3 = k < collection_3.length ? (collection_3[k] ?? Infinity) : Infinity;

    // Find the smallest value and append to result
    const min = Math.min(val1, val2, val3);

    result.push(min);

    // Move the pointer of the collection that its value is selected
    if (min === val1) {
      i++;
    } else if (min === val2) {
      j--;
    } else {
      k++;
    }
  }

  return result;
}