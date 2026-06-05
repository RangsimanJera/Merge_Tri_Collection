// index.ts
import { merge } from "./merge.js";

const collection_1 = [3, 5, 8];
const collection_2 = [9, 6, 2];
const collection_3 = [1, 4, 7];

const result = merge(
  collection_1,
  collection_2,
  collection_3
);

console.log("Merged Result:");
console.log(result);