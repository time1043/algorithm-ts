import { describe, expect, it } from 'vitest'

import { swap } from '@/sort/swap'

describe('swap', () => {
  it.each([
    { input: [1, 2, 3], i: 0, j: 2, expected: [3, 2, 1] },
    { input: [1, 2, 3], i: 0, j: 1, expected: [2, 1, 3] },
    { input: [1, 2, 3], i: 1, j: 1, expected: [1, 2, 3] },
  ])('should swap index $i and $j', ({ input, i, j, expected }) => {
    const arr = [...input]

    swap(arr, i, j)

    expect(arr).toEqual(expected)
  })
})
