import { describe, expect, it } from 'vitest'

import { bubbleSort, insertionSort, selectionSort } from '@/sort/select-bubble-insert'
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

const sortCases = [
  { name: 'selectionSort', sort: selectionSort },
  { name: 'bubbleSort', sort: bubbleSort },
  { name: 'insertionSort', sort: insertionSort },
]

const normalCases = [
  { input: [5, 3, 8, 1, 2], expected: [1, 2, 3, 5, 8] },
  { input: [3, 1, 2], expected: [1, 2, 3] },
  { input: [0, -5, 3, -1, 2], expected: [-5, -1, 0, 2, 3] },
  { input: [3, 1, 2, 1, 3], expected: [1, 1, 2, 3, 3] },
  { input: [5, 4, 3, 2, 1], expected: [1, 2, 3, 4, 5] },
  { input: [1, 2, 3, 4, 5], expected: [1, 2, 3, 4, 5] },
]

const boundaryCases = [
  { input: [], expected: [] },
  { input: [1], expected: [1] },
  { input: [1, 1], expected: [1, 1] },
]

describe.each(sortCases)('$name', ({ sort }) => {
  describe('normal cases', () => {
    it.each(normalCases)('should sort $input into $expected', ({ input, expected }) => {
      const arr = [...input]

      sort(arr)

      expect(arr).toEqual(expected)
    })
  })

  describe('boundary cases', () => {
    it.each(boundaryCases)('should handle $input', ({ input, expected }) => {
      const arr = [...input]

      sort(arr)

      expect(arr).toEqual(expected)
    })
  })

  it('should handle null', () => {
    expect(() => sort(null)).not.toThrow()
  })
})
