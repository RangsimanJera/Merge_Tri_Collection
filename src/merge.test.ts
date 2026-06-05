// merge.test.ts
import { describe, test, expect } from 'vitest'
import { merge } from './merge.js';

describe('merge function', () => {
  test('should correctly merge three sorted collections into a single ascending array', () => {
    const collection_1 = [3, 5, 8];
    const collection_2 = [9, 6, 2];
    const collection_3 = [1, 4, 7];

    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  })

  test('should handle different sizes collections', () => {
    const collection_1 = [1, 3, 8];
    const collection_2 = [9, 7, 6, 4, 2];
    const collection_3 = [5, 10];

    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  })

  test('should handle empty collections', () => {
    const collection_1: number[] = [];
    const collection_2 = [9, 7, 6, 5, 4, 2];
    const collection_3 = [1, 3, 8];

    const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  })

  test('should handle dulplicate values across collections', () => {
    const collection_1 = [1, 5, 8];
    const collection_2 = [9, 8, 7, 6, 2, 2, 1];
    const collection_3 = [2, 3, 4, 8];

    const expected = [1, 1, 2, 2, 2, 3, 4, 5, 6, 7, 8, 8, 8, 9];
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  })

  test('should handle non-positive value', () => {
    const collection_1 = [-1, 3, 5];
    const collection_2 = [4, 0, -2];
    const collection_3 = [-3, 1, 2];

    const expected = [-3, -2, -1, 0, 1, 2, 3, 4, 5];
    expect(merge(collection_1, collection_2, collection_3)).toEqual(expected);
  })
})