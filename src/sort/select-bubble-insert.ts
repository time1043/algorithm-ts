import { swap } from '@/sort/swap'

export function selectionSort(arr: number[] | null) {
  if (arr === null || arr.length < 2) {
    return
  }

  for (let i = 0; i < arr.length - 1; i++) {
    let minIndex = i

    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j
      }
    }

    swap(arr, i, minIndex)
  }
}

export function bubbleSort(arr: number[] | null) {
  if (arr === null || arr.length < 2) {
    return
  }

  for (let end = arr.length - 1; end > 0; end--) {
    for (let i = 0; i < end; i++) {
      if (arr[i] > arr[i + 1]) {
        swap(arr, i, i + 1)
      }
    }
  }
}

export function insertionSort(arr: number[] | null) {
  if (arr === null || arr.length < 2) {
    return
  }

  for (let i = 1; i < arr.length; i++) {
    for (let j = i - 1; j >= 0 && arr[j] > arr[j + 1]; j--) {
      swap(arr, j, j + 1)
    }
  }
}
