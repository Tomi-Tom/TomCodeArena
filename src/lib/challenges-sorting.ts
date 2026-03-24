import type { Challenge } from "./challenges";

export const sortingChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1-4: BEGINNER
  // ══════════════════════════════════════════════════════════

  // 1 — Linear Search
  {
    id: "sort-linear-search",
    title: "Linear Search",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 1-beginner] Given an array of numbers and a target value, return the index of the first occurrence of the target. If the target is not found, return -1.",
    examples: [
      "linearSearch([4, 2, 7, 1, 9], 7) => 2",
      "linearSearch([4, 2, 7, 1, 9], 5) => -1",
    ],
    constraints: ["0 <= arr.length <= 10000", "Elements are integers"],
    functionName: "linearSearch",
    starterCode: `function linearSearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 7, 1, 9], 7], expected: 2, label: "linearSearch([4,2,7,1,9], 7)" },
      { input: [[4, 2, 7, 1, 9], 5], expected: -1, label: "linearSearch([4,2,7,1,9], 5)" },
      { input: [[], 1], expected: -1, label: "linearSearch([], 1)" },
      { input: [[3, 3, 3], 3], expected: 0, label: "linearSearch([3,3,3], 3)" },
      { input: [[1], 1], expected: 0, label: "linearSearch([1], 1)" },
    ],
  },

  // 2 — Find Minimum
  {
    id: "sort-find-min",
    title: "Find Minimum",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 1-beginner] Given a non-empty array of numbers, return the minimum value.",
    examples: ["findMin([3, 1, 4, 1, 5]) => 1", "findMin([42]) => 42"],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "findMin",
    starterCode: `function findMin(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5]], expected: 1, label: "findMin([3,1,4,1,5])" },
      { input: [[42]], expected: 42, label: "findMin([42])" },
      { input: [[-5, -1, -10]], expected: -10, label: "findMin([-5,-1,-10])" },
      { input: [[0, 0, 0]], expected: 0, label: "findMin([0,0,0])" },
    ],
  },

  // 3 — Find Maximum
  {
    id: "sort-find-max",
    title: "Find Maximum",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 1-beginner] Given a non-empty array of numbers, return the maximum value.",
    examples: ["findMax([3, 1, 4, 1, 5]) => 5", "findMax([-1, -2]) => -1"],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "findMax",
    starterCode: `function findMax(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5]], expected: 5, label: "findMax([3,1,4,1,5])" },
      { input: [[-1, -2]], expected: -1, label: "findMax([-1,-2])" },
      { input: [[7]], expected: 7, label: "findMax([7])" },
      { input: [[0, 0, 0]], expected: 0, label: "findMax([0,0,0])" },
    ],
  },

  // 4 — Is Array Sorted
  {
    id: "sort-is-sorted",
    title: "Is Array Sorted",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 2-beginner] Given an array of numbers, return true if it is sorted in non-decreasing order, false otherwise.",
    examples: [
      "isSorted([1, 2, 3, 4]) => true",
      "isSorted([1, 3, 2, 4]) => false",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "isSorted",
    starterCode: `function isSorted(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: true, label: "isSorted([1,2,3,4])" },
      { input: [[1, 3, 2, 4]], expected: false, label: "isSorted([1,3,2,4])" },
      { input: [[]], expected: true, label: "isSorted([])" },
      { input: [[5]], expected: true, label: "isSorted([5])" },
      { input: [[1, 1, 1]], expected: true, label: "isSorted([1,1,1])" },
    ],
  },

  // 5 — Bubble Sort
  {
    id: "sort-bubble-sort",
    title: "Bubble Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 2-beginner] Implement bubble sort. Given an array of numbers, return a new sorted array in ascending order using the bubble sort algorithm.",
    examples: [
      "bubbleSort([5, 3, 8, 4, 2]) => [2, 3, 4, 5, 8]",
      "bubbleSort([1]) => [1]",
    ],
    constraints: ["0 <= arr.length <= 1000", "Elements are integers"],
    functionName: "bubbleSort",
    starterCode: `function bubbleSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 8, 4, 2]], expected: [2, 3, 4, 5, 8], label: "bubbleSort([5,3,8,4,2])" },
      { input: [[1]], expected: [1], label: "bubbleSort([1])" },
      { input: [[]], expected: [], label: "bubbleSort([])" },
      { input: [[3, 3, 1, 1, 2]], expected: [1, 1, 2, 3, 3], label: "bubbleSort([3,3,1,1,2])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "bubbleSort([1,2,3]) already sorted" },
    ],
  },

  // 6 — Selection Sort
  {
    id: "sort-selection-sort",
    title: "Selection Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 3-beginner] Implement selection sort. Given an array of numbers, return a new sorted array in ascending order using the selection sort algorithm.",
    examples: [
      "selectionSort([29, 10, 14, 37, 13]) => [10, 13, 14, 29, 37]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "selectionSort",
    starterCode: `function selectionSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[29, 10, 14, 37, 13]], expected: [10, 13, 14, 29, 37], label: "selectionSort([29,10,14,37,13])" },
      { input: [[1]], expected: [1], label: "selectionSort([1])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "selectionSort([5,4,3,2,1])" },
      { input: [[-3, -1, -2]], expected: [-3, -2, -1], label: "selectionSort([-3,-1,-2])" },
    ],
  },

  // 7 — Insertion Sort
  {
    id: "sort-insertion-sort",
    title: "Insertion Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 3-beginner] Implement insertion sort. Given an array of numbers, return a new sorted array in ascending order using the insertion sort algorithm.",
    examples: [
      "insertionSort([12, 11, 13, 5, 6]) => [5, 6, 11, 12, 13]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "insertionSort",
    starterCode: `function insertionSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[12, 11, 13, 5, 6]], expected: [5, 6, 11, 12, 13], label: "insertionSort([12,11,13,5,6])" },
      { input: [[]], expected: [], label: "insertionSort([])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "insertionSort([1,2,3]) already sorted" },
      { input: [[2, 1]], expected: [1, 2], label: "insertionSort([2,1])" },
      { input: [[4, 4, 4]], expected: [4, 4, 4], label: "insertionSort([4,4,4])" },
    ],
  },

  // 8 — Binary Search
  {
    id: "sort-binary-search",
    title: "Binary Search (Sorting)",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Implement binary search. Given a sorted array and a target, return the index of the target. Return -1 if not found.",
    examples: [
      "binarySearchSort([1, 3, 5, 7, 9, 11], 7) => 3",
      "binarySearchSort([1, 3, 5, 7, 9, 11], 4) => -1",
    ],
    constraints: ["Array is sorted in ascending order", "All elements are unique"],
    functionName: "binarySearchSort",
    starterCode: `function binarySearchSort(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 7, 9, 11], 7], expected: 3, label: "binarySearchSort([1,3,5,7,9,11], 7)" },
      { input: [[1, 3, 5, 7, 9, 11], 4], expected: -1, label: "binarySearchSort([1,3,5,7,9,11], 4)" },
      { input: [[], 1], expected: -1, label: "binarySearchSort([], 1)" },
      { input: [[5], 5], expected: 0, label: "binarySearchSort([5], 5)" },
      { input: [[2, 4, 6, 8], 2], expected: 0, label: "binarySearchSort([2,4,6,8], 2)" },
    ],
  },

  // 9 — Counting Sort
  {
    id: "sort-counting-sort",
    title: "Counting Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Implement counting sort for non-negative integers. Given an array of non-negative integers, return a new sorted array.",
    examples: [
      "countingSort([4, 2, 2, 8, 3, 3, 1]) => [1, 2, 2, 3, 3, 4, 8]",
    ],
    constraints: ["0 <= arr[i] <= 1000", "0 <= arr.length <= 10000"],
    functionName: "countingSort",
    starterCode: `function countingSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 2, 8, 3, 3, 1]], expected: [1, 2, 2, 3, 3, 4, 8], label: "countingSort([4,2,2,8,3,3,1])" },
      { input: [[]], expected: [], label: "countingSort([])" },
      { input: [[5]], expected: [5], label: "countingSort([5])" },
      { input: [[0, 0, 0]], expected: [0, 0, 0], label: "countingSort([0,0,0])" },
    ],
  },

  // 10 — Find Min and Max
  {
    id: "sort-find-min-max",
    title: "Find Min and Max Simultaneously",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Given a non-empty array of numbers, return an array [min, max] finding both the minimum and maximum values. Try to do it in a single pass.",
    examples: [
      "findMinMax([3, 5, 1, 8, 2]) => [1, 8]",
      "findMinMax([7]) => [7, 7]",
    ],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "findMinMax",
    starterCode: `function findMinMax(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 5, 1, 8, 2]], expected: [1, 8], label: "findMinMax([3,5,1,8,2])" },
      { input: [[7]], expected: [7, 7], label: "findMinMax([7])" },
      { input: [[-3, -1, -7]], expected: [-7, -1], label: "findMinMax([-3,-1,-7])" },
      { input: [[5, 5, 5]], expected: [5, 5], label: "findMinMax([5,5,5])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5-8: INTERMEDIATE
  // ══════════════════════════════════════════════════════════

  // 11 — Merge Sort
  {
    id: "sort-merge-sort",
    title: "Merge Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 5-intermediate] Implement merge sort. Given an array of numbers, return a new sorted array using the divide-and-conquer merge sort algorithm.",
    examples: [
      "mergeSort([38, 27, 43, 3, 9, 82, 10]) => [3, 9, 10, 27, 38, 43, 82]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "mergeSort",
    starterCode: `function mergeSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[38, 27, 43, 3, 9, 82, 10]], expected: [3, 9, 10, 27, 38, 43, 82], label: "mergeSort([38,27,43,3,9,82,10])" },
      { input: [[]], expected: [], label: "mergeSort([])" },
      { input: [[1]], expected: [1], label: "mergeSort([1])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "mergeSort([5,4,3,2,1])" },
      { input: [[1, 1, 1]], expected: [1, 1, 1], label: "mergeSort([1,1,1])" },
    ],
  },

  // 12 — Quick Sort
  {
    id: "sort-quick-sort",
    title: "Quick Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 5-intermediate] Implement quick sort. Given an array of numbers, return a new sorted array using the quick sort algorithm with any pivot strategy.",
    examples: [
      "quickSort([10, 7, 8, 9, 1, 5]) => [1, 5, 7, 8, 9, 10]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "quickSort",
    starterCode: `function quickSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 7, 8, 9, 1, 5]], expected: [1, 5, 7, 8, 9, 10], label: "quickSort([10,7,8,9,1,5])" },
      { input: [[]], expected: [], label: "quickSort([])" },
      { input: [[3, 3, 3]], expected: [3, 3, 3], label: "quickSort([3,3,3])" },
      { input: [[1]], expected: [1], label: "quickSort([1])" },
      { input: [[-2, -5, -1]], expected: [-5, -2, -1], label: "quickSort([-2,-5,-1])" },
    ],
  },

  // 13 — Heap Sort
  {
    id: "sort-heap-sort",
    title: "Heap Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 6-intermediate] Implement heap sort. Given an array of numbers, return a new sorted array using the heap sort algorithm (build a max-heap, then extract elements).",
    examples: [
      "heapSort([12, 11, 13, 5, 6, 7]) => [5, 6, 7, 11, 12, 13]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "heapSort",
    starterCode: `function heapSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[12, 11, 13, 5, 6, 7]], expected: [5, 6, 7, 11, 12, 13], label: "heapSort([12,11,13,5,6,7])" },
      { input: [[]], expected: [], label: "heapSort([])" },
      { input: [[1]], expected: [1], label: "heapSort([1])" },
      { input: [[4, 4, 4, 4]], expected: [4, 4, 4, 4], label: "heapSort([4,4,4,4])" },
      { input: [[9, 1]], expected: [1, 9], label: "heapSort([9,1])" },
    ],
  },

  // 14 — Radix Sort
  {
    id: "sort-radix-sort",
    title: "Radix Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 6-intermediate] Implement radix sort (LSD) for non-negative integers. Given an array, return a new sorted array.",
    examples: [
      "radixSort([170, 45, 75, 90, 802, 24, 2, 66]) => [2, 24, 45, 66, 75, 90, 170, 802]",
    ],
    constraints: ["0 <= arr[i] <= 100000", "0 <= arr.length <= 10000"],
    functionName: "radixSort",
    starterCode: `function radixSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[170, 45, 75, 90, 802, 24, 2, 66]], expected: [2, 24, 45, 66, 75, 90, 170, 802], label: "radixSort([170,45,75,90,802,24,2,66])" },
      { input: [[]], expected: [], label: "radixSort([])" },
      { input: [[5]], expected: [5], label: "radixSort([5])" },
      { input: [[0, 0, 0]], expected: [0, 0, 0], label: "radixSort([0,0,0])" },
    ],
  },

  // 15 — Search in Rotated Sorted Array
  {
    id: "sort-search-rotated",
    title: "Search in Rotated Sorted Array",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] Given a sorted array that has been rotated at some pivot, search for a target value. Return its index or -1 if not found. You must achieve O(log n) time.",
    examples: [
      "searchRotated([4, 5, 6, 7, 0, 1, 2], 0) => 4",
      "searchRotated([4, 5, 6, 7, 0, 1, 2], 3) => -1",
    ],
    constraints: ["All values are unique", "Array was sorted then rotated"],
    functionName: "searchRotated",
    starterCode: `function searchRotated(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 5, 6, 7, 0, 1, 2], 0], expected: 4, label: "searchRotated([4,5,6,7,0,1,2], 0)" },
      { input: [[4, 5, 6, 7, 0, 1, 2], 3], expected: -1, label: "searchRotated([4,5,6,7,0,1,2], 3)" },
      { input: [[1], 1], expected: 0, label: "searchRotated([1], 1)" },
      { input: [[3, 1], 1], expected: 1, label: "searchRotated([3,1], 1)" },
      { input: [[1, 3], 3], expected: 1, label: "searchRotated([1,3], 3)" },
    ],
  },

  // 16 — Find Peak Element
  {
    id: "sort-find-peak",
    title: "Find Peak Element",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] A peak element is an element that is strictly greater than its neighbors. Given an array, find any peak element and return its index. For boundary elements, only one neighbor needs to be considered. The array has no two adjacent equal elements. Use O(log n) time.",
    examples: [
      "findPeak([1, 2, 3, 1]) => 2",
      "findPeak([1, 2, 1, 3, 5, 6, 4]) => 1 or 5",
    ],
    constraints: ["1 <= arr.length <= 10000", "No two adjacent elements are equal", "Boundary elements are treated as negative infinity"],
    functionName: "findPeak",
    starterCode: `function findPeak(arr) {\n  // Return index of any peak element\n}`,
    testCases: [
      { input: [[1, 2, 3, 1]], expected: 2, label: "findPeak([1,2,3,1])" },
      { input: [[5]], expected: 0, label: "findPeak([5])" },
      { input: [[1, 2]], expected: 1, label: "findPeak([1,2])" },
      { input: [[2, 1]], expected: 0, label: "findPeak([2,1])" },
    ],
  },

  // 17 — Kth Smallest Element
  {
    id: "sort-kth-smallest",
    title: "Kth Smallest Element",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] Given an unsorted array of integers and a value k, return the kth smallest element (1-indexed). Try to achieve better than O(n log n) average time.",
    examples: [
      "kthSmallest([7, 10, 4, 3, 20, 15], 3) => 7",
      "kthSmallest([7, 10, 4, 3, 20, 15], 1) => 3",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "kthSmallest",
    starterCode: `function kthSmallest(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 10, 4, 3, 20, 15], 3], expected: 7, label: "kthSmallest([7,10,4,3,20,15], 3)" },
      { input: [[7, 10, 4, 3, 20, 15], 1], expected: 3, label: "kthSmallest([7,10,4,3,20,15], 1)" },
      { input: [[1], 1], expected: 1, label: "kthSmallest([1], 1)" },
      { input: [[3, 1, 2], 2], expected: 2, label: "kthSmallest([3,1,2], 2)" },
      { input: [[5, 5, 5], 2], expected: 5, label: "kthSmallest([5,5,5], 2)" },
    ],
  },

  // 18 — Sort by Frequency
  {
    id: "sort-by-frequency",
    title: "Sort by Frequency",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 8-intermediate] Given an array of integers, sort them by decreasing frequency. If two elements have the same frequency, the smaller element comes first.",
    examples: [
      "sortByFrequency([1, 1, 2, 2, 2, 3]) => [2, 2, 2, 1, 1, 3]",
      "sortByFrequency([2, 3, 1, 3, 2]) => [2, 2, 3, 3, 1]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "sortByFrequency",
    starterCode: `function sortByFrequency(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 2, 2, 3]], expected: [2, 2, 2, 1, 1, 3], label: "sortByFrequency([1,1,2,2,2,3])" },
      { input: [[2, 3, 1, 3, 2]], expected: [2, 2, 3, 3, 1], label: "sortByFrequency([2,3,1,3,2])" },
      { input: [[]], expected: [], label: "sortByFrequency([])" },
      { input: [[5]], expected: [5], label: "sortByFrequency([5])" },
    ],
  },

  // 19 — First and Last Position
  {
    id: "sort-first-last-position",
    title: "First and Last Position in Sorted Array",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 6-intermediate] Given a sorted array of integers and a target value, find the starting and ending position (indices) of the target. Return [-1, -1] if the target is not found. Achieve O(log n) time.",
    examples: [
      "searchRange([5, 7, 7, 8, 8, 10], 8) => [3, 4]",
      "searchRange([5, 7, 7, 8, 8, 10], 6) => [-1, -1]",
    ],
    constraints: ["0 <= arr.length <= 100000", "Array is sorted in non-decreasing order"],
    functionName: "searchRange",
    starterCode: `function searchRange(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 7, 7, 8, 8, 10], 8], expected: [3, 4], label: "searchRange([5,7,7,8,8,10], 8)" },
      { input: [[5, 7, 7, 8, 8, 10], 6], expected: [-1, -1], label: "searchRange([5,7,7,8,8,10], 6)" },
      { input: [[], 0], expected: [-1, -1], label: "searchRange([], 0)" },
      { input: [[1, 1, 1, 1], 1], expected: [0, 3], label: "searchRange([1,1,1,1], 1)" },
    ],
  },

  // 20 — Shell Sort
  {
    id: "sort-shell-sort",
    title: "Shell Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 8-intermediate] Implement Shell sort using the gap sequence n/2, n/4, ..., 1. Given an array of numbers, return a new sorted array.",
    examples: [
      "shellSort([12, 34, 54, 2, 3]) => [2, 3, 12, 34, 54]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "shellSort",
    starterCode: `function shellSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[12, 34, 54, 2, 3]], expected: [2, 3, 12, 34, 54], label: "shellSort([12,34,54,2,3])" },
      { input: [[]], expected: [], label: "shellSort([])" },
      { input: [[1]], expected: [1], label: "shellSort([1])" },
      { input: [[9, 8, 7, 6, 5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9], label: "shellSort([9..1])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9-12: ADVANCED
  // ══════════════════════════════════════════════════════════

  // 21 — Median of Two Sorted Arrays
  {
    id: "sort-median-two-sorted",
    title: "Median of Two Sorted Arrays",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Given two sorted arrays nums1 and nums2, return the median of the combined sorted array. The overall run time complexity should be O(log(m+n)).",
    examples: [
      "findMedianSorted([1, 3], [2]) => 2",
      "findMedianSorted([1, 2], [3, 4]) => 2.5",
    ],
    constraints: ["0 <= nums1.length, nums2.length <= 1000", "At least one array is non-empty"],
    functionName: "findMedianSorted",
    starterCode: `function findMedianSorted(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3], [2]], expected: 2, label: "findMedianSorted([1,3], [2])" },
      { input: [[1, 2], [3, 4]], expected: 2.5, label: "findMedianSorted([1,2], [3,4])" },
      { input: [[], [1]], expected: 1, label: "findMedianSorted([], [1])" },
      { input: [[2], []], expected: 2, label: "findMedianSorted([2], [])" },
      { input: [[1, 1], [1, 1]], expected: 1, label: "findMedianSorted([1,1], [1,1])" },
    ],
  },

  // 22 — Count Inversions
  {
    id: "sort-count-inversions",
    title: "Count Inversions",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Count the number of inversions in an array. An inversion is a pair (i, j) where i < j but arr[i] > arr[j]. Use a modified merge sort for O(n log n) time.",
    examples: [
      "countInversions([2, 4, 1, 3, 5]) => 3",
      "countInversions([1, 2, 3]) => 0",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "countInversions",
    starterCode: `function countInversions(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 1, 3, 5]], expected: 3, label: "countInversions([2,4,1,3,5])" },
      { input: [[1, 2, 3]], expected: 0, label: "countInversions([1,2,3])" },
      { input: [[3, 2, 1]], expected: 3, label: "countInversions([3,2,1])" },
      { input: [[1, 20, 6, 4, 5]], expected: 5, label: "countInversions([1,20,6,4,5])" },
      { input: [[]], expected: 0, label: "countInversions([])" },
    ],
  },

  // 23 — Pancake Sort
  {
    id: "sort-pancake-sort",
    title: "Pancake Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Implement pancake sort. The only allowed operation is to reverse the first k elements of the array for any k. Return the sorted array. (Hint: repeatedly find the max unsorted element, flip it to the front, then flip it to its correct position.)",
    examples: [
      "pancakeSort([3, 2, 4, 1]) => [1, 2, 3, 4]",
    ],
    constraints: ["0 <= arr.length <= 1000", "All elements are unique"],
    functionName: "pancakeSort",
    starterCode: `function pancakeSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 4, 1]], expected: [1, 2, 3, 4], label: "pancakeSort([3,2,4,1])" },
      { input: [[1]], expected: [1], label: "pancakeSort([1])" },
      { input: [[]], expected: [], label: "pancakeSort([])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "pancakeSort([5,4,3,2,1])" },
    ],
  },

  // 24 — Topological Sort
  {
    id: "sort-topological-sort",
    title: "Topological Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Given a number of vertices n and an array of directed edges [from, to], return a valid topological ordering of the vertices. If the graph has a cycle, return an empty array. Use Kahn's algorithm (BFS-based).",
    examples: [
      "topologicalSort(4, [[1,0],[2,0],[3,1],[3,2]]) => [0,1,2,3] or [0,2,1,3]",
    ],
    constraints: ["0 <= n <= 1000", "Edges represent a directed graph"],
    functionName: "topologicalSort",
    starterCode: `function topologicalSort(n, edges) {\n  // Return array of vertex indices in topological order, or [] if cycle exists\n}`,
    testCases: [
      { input: [4, [[1, 0], [2, 0], [3, 1], [3, 2]]], expected: [0, 1, 2, 3], label: "topologicalSort(4, [[1,0],[2,0],[3,1],[3,2]])" },
      { input: [2, [[1, 0]]], expected: [0, 1], label: "topologicalSort(2, [[1,0]])" },
      { input: [2, [[0, 1], [1, 0]]], expected: [], label: "topologicalSort(2, [[0,1],[1,0]]) cycle" },
      { input: [1, []], expected: [0], label: "topologicalSort(1, [])" },
    ],
  },

  // 25 — Bucket Sort for Floats
  {
    id: "sort-bucket-sort",
    title: "Bucket Sort for Floats",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Implement bucket sort for floating point numbers in range [0, 1). Distribute elements into n buckets, sort each bucket, then concatenate. Return the sorted array.",
    examples: [
      "bucketSort([0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]) => [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897]",
    ],
    constraints: ["0 <= arr[i] < 1", "0 <= arr.length <= 10000"],
    functionName: "bucketSort",
    starterCode: `function bucketSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0.897, 0.565, 0.656, 0.1234, 0.665, 0.3434]], expected: [0.1234, 0.3434, 0.565, 0.656, 0.665, 0.897], label: "bucketSort floats" },
      { input: [[]], expected: [], label: "bucketSort([])" },
      { input: [[0.5]], expected: [0.5], label: "bucketSort([0.5])" },
      { input: [[0.9, 0.1, 0.5]], expected: [0.1, 0.5, 0.9], label: "bucketSort([0.9,0.1,0.5])" },
    ],
  },

  // 26 — Patience Sort
  {
    id: "sort-patience-sort",
    title: "Patience Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 11-advanced] Implement patience sort (card game sorting). Create piles where each new element is placed on the leftmost pile whose top is >= the element, or start a new pile. Then merge all piles. Return the sorted array.",
    examples: [
      "patienceSort([6, 4, 5, 1, 8, 7, 2, 3]) => [1, 2, 3, 4, 5, 6, 7, 8]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "patienceSort",
    starterCode: `function patienceSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[6, 4, 5, 1, 8, 7, 2, 3]], expected: [1, 2, 3, 4, 5, 6, 7, 8], label: "patienceSort([6,4,5,1,8,7,2,3])" },
      { input: [[]], expected: [], label: "patienceSort([])" },
      { input: [[1]], expected: [1], label: "patienceSort([1])" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "patienceSort([3,2,1])" },
    ],
  },

  // 27 — External Sort Simulation
  {
    id: "sort-external-sort",
    title: "External Sort Simulation",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 11-advanced] Simulate external sorting: given an array and a memory limit (max chunk size), split the array into sorted chunks of that size, then merge all sorted chunks into a single sorted array. Return the final sorted array.",
    examples: [
      "externalSort([5, 2, 8, 1, 9, 3, 7, 4, 6], 3) => [1, 2, 3, 4, 5, 6, 7, 8, 9]",
    ],
    constraints: ["0 <= arr.length <= 10000", "1 <= chunkSize <= arr.length (if arr.length > 0)"],
    functionName: "externalSort",
    starterCode: `function externalSort(arr, chunkSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 2, 8, 1, 9, 3, 7, 4, 6], 3], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9], label: "externalSort([5,2,8,1,9,3,7,4,6], 3)" },
      { input: [[], 1], expected: [], label: "externalSort([], 1)" },
      { input: [[3, 1, 2], 1], expected: [1, 2, 3], label: "externalSort([3,1,2], 1)" },
      { input: [[3, 1, 2], 10], expected: [1, 2, 3], label: "externalSort([3,1,2], 10)" },
    ],
  },

  // 28 — Median from Data Stream
  {
    id: "sort-median-stream",
    title: "Median from Data Stream",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Given an array of numbers representing a stream, return an array of running medians after each element is added. The median of an even number of elements is the average of the two middle values.",
    examples: [
      "medianStream([2, 1, 5, 7, 2, 0, 5]) => [2, 1.5, 2, 3.5, 2, 2, 2]",
    ],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "medianStream",
    starterCode: `function medianStream(arr) {\n  // Return array of running medians\n}`,
    testCases: [
      { input: [[2, 1, 5, 7, 2, 0, 5]], expected: [2, 1.5, 2, 3.5, 2, 2, 2], label: "medianStream([2,1,5,7,2,0,5])" },
      { input: [[1]], expected: [1], label: "medianStream([1])" },
      { input: [[5, 15]], expected: [5, 10], label: "medianStream([5,15])" },
      { input: [[1, 2, 3, 4]], expected: [1, 1.5, 2, 2.5], label: "medianStream([1,2,3,4])" },
    ],
  },

  // 29 — Search in 2D Matrix
  {
    id: "sort-search-2d-matrix",
    title: "Search in 2D Sorted Matrix",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Given an m x n matrix where each row is sorted left to right and the first integer of each row is greater than the last integer of the previous row, determine if a target value exists in the matrix.",
    examples: [
      "searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3) => true",
      "searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13) => false",
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "searchMatrix",
    starterCode: `function searchMatrix(matrix, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3], expected: true, label: "searchMatrix target=3" },
      { input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13], expected: false, label: "searchMatrix target=13" },
      { input: [[[1]], 1], expected: true, label: "searchMatrix 1x1 found" },
      { input: [[[1]], 2], expected: false, label: "searchMatrix 1x1 not found" },
    ],
  },

  // 30 — Three-way Partition (Dutch National Flag basic)
  {
    id: "sort-three-way-partition",
    title: "Three-Way Partition",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Given an array and a pivot value, rearrange the array so that all elements less than pivot come first, then elements equal to pivot, then elements greater than pivot. Return the rearranged array.",
    examples: [
      "threeWayPartition([4, 9, 4, 2, 1, 9, 4], 4) => [2, 1, 4, 4, 4, 9, 9] (order within groups doesn't matter)",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "threeWayPartition",
    starterCode: `function threeWayPartition(arr, pivot) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 4, 2, 4, 3, 4, 5], 4], expected: [1, 2, 3, 4, 4, 4, 5], label: "threeWayPartition([1,4,2,4,3,4,5], 4)" },
      { input: [[], 3], expected: [], label: "threeWayPartition([], 3)" },
      { input: [[5, 5, 5], 5], expected: [5, 5, 5], label: "threeWayPartition([5,5,5], 5)" },
      { input: [[3, 1, 2], 4], expected: [1, 2, 3], label: "threeWayPartition([3,1,2], 4) all less" },
    ],
  },

  // 31 — Sort Colors (Dutch National Flag)
  {
    id: "sort-sort-colors",
    title: "Sort Colors (Dutch National Flag)",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 11-advanced] Given an array containing only 0s, 1s, and 2s, sort them in-place in one pass. Return the sorted array. This is the classic Dutch National Flag problem.",
    examples: [
      "sortColors([2, 0, 2, 1, 1, 0]) => [0, 0, 1, 1, 2, 2]",
    ],
    constraints: ["Elements are only 0, 1, or 2", "0 <= arr.length <= 10000"],
    functionName: "sortColors",
    starterCode: `function sortColors(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2], label: "sortColors([2,0,2,1,1,0])" },
      { input: [[2, 0, 1]], expected: [0, 1, 2], label: "sortColors([2,0,1])" },
      { input: [[0]], expected: [0], label: "sortColors([0])" },
      { input: [[]], expected: [], label: "sortColors([])" },
      { input: [[1, 1, 1]], expected: [1, 1, 1], label: "sortColors([1,1,1])" },
    ],
  },

  // 32 — Longest Increasing Subsequence Length
  {
    id: "sort-lis-length",
    title: "Longest Increasing Subsequence Length",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 12-advanced] Given an array of integers, find the length of the longest strictly increasing subsequence. Use a patience-sorting-based O(n log n) approach with binary search.",
    examples: [
      "lisLength([10, 9, 2, 5, 3, 7, 101, 18]) => 4",
      "lisLength([0, 1, 0, 3, 2, 3]) => 4",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "lisLength",
    starterCode: `function lisLength(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4, label: "lisLength([10,9,2,5,3,7,101,18])" },
      { input: [[0, 1, 0, 3, 2, 3]], expected: 4, label: "lisLength([0,1,0,3,2,3])" },
      { input: [[7, 7, 7, 7]], expected: 1, label: "lisLength([7,7,7,7])" },
      { input: [[]], expected: 0, label: "lisLength([])" },
      { input: [[1, 2, 3, 4, 5]], expected: 5, label: "lisLength([1,2,3,4,5])" },
    ],
  },

  // 33 — Find Minimum in Rotated Sorted Array
  {
    id: "sort-min-rotated",
    title: "Find Minimum in Rotated Sorted Array",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Given a sorted array that has been rotated, find the minimum element. Assume no duplicates. Use O(log n) time.",
    examples: [
      "findMinRotated([3, 4, 5, 1, 2]) => 1",
      "findMinRotated([4, 5, 6, 7, 0, 1, 2]) => 0",
    ],
    constraints: ["1 <= arr.length <= 10000", "All elements are unique"],
    functionName: "findMinRotated",
    starterCode: `function findMinRotated(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 4, 5, 1, 2]], expected: 1, label: "findMinRotated([3,4,5,1,2])" },
      { input: [[4, 5, 6, 7, 0, 1, 2]], expected: 0, label: "findMinRotated([4,5,6,7,0,1,2])" },
      { input: [[1]], expected: 1, label: "findMinRotated([1])" },
      { input: [[2, 1]], expected: 1, label: "findMinRotated([2,1])" },
      { input: [[1, 2, 3]], expected: 1, label: "findMinRotated([1,2,3]) not rotated" },
    ],
  },

  // 34 — Merge Intervals
  {
    id: "sort-merge-intervals",
    title: "Merge Intervals",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 11-advanced] Given an array of intervals [start, end], merge all overlapping intervals and return the result sorted by start time.",
    examples: [
      "mergeIntervals([[1,3],[2,6],[8,10],[15,18]]) => [[1,6],[8,10],[15,18]]",
    ],
    constraints: ["1 <= intervals.length <= 10000", "start <= end"],
    functionName: "mergeIntervals",
    starterCode: `function mergeIntervals(intervals) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]], label: "mergeIntervals basic" },
      { input: [[[1, 4], [4, 5]]], expected: [[1, 5]], label: "mergeIntervals touching" },
      { input: [[[1, 1]]], expected: [[1, 1]], label: "mergeIntervals single" },
      { input: [[[1, 4], [2, 3]]], expected: [[1, 4]], label: "mergeIntervals contained" },
    ],
  },

  // 35 — Sort Linked List (simulated with array of node objects)
  {
    id: "sort-linked-list",
    title: "Sort Linked List (Merge Sort)",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 12-advanced] Given an array representing a linked list, sort it using merge sort in O(n log n) time. Return the sorted array. Implement the merge sort logic as if operating on a linked list (split in half, sort each, merge).",
    examples: [
      "sortLinkedList([4, 2, 1, 3]) => [1, 2, 3, 4]",
      "sortLinkedList([-1, 5, 3, 4, 0]) => [-1, 0, 3, 4, 5]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "sortLinkedList",
    starterCode: `function sortLinkedList(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 1, 3]], expected: [1, 2, 3, 4], label: "sortLinkedList([4,2,1,3])" },
      { input: [[-1, 5, 3, 4, 0]], expected: [-1, 0, 3, 4, 5], label: "sortLinkedList([-1,5,3,4,0])" },
      { input: [[]], expected: [], label: "sortLinkedList([])" },
      { input: [[1]], expected: [1], label: "sortLinkedList([1])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13-16: HARD
  // ══════════════════════════════════════════════════════════

  // 36 — Merge K Sorted Arrays
  {
    id: "sort-merge-k-sorted",
    title: "Merge K Sorted Arrays",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Given k sorted arrays, merge them into a single sorted array. Implement an efficient solution (e.g., using a min-heap or divide-and-conquer merge).",
    examples: [
      "mergeKSorted([[1,4,5],[1,3,4],[2,6]]) => [1,1,2,3,4,4,5,6]",
    ],
    constraints: ["1 <= k <= 100", "0 <= array[i].length <= 1000", "Arrays are sorted in ascending order"],
    functionName: "mergeKSorted",
    starterCode: `function mergeKSorted(arrays) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 4, 5], [1, 3, 4], [2, 6]]], expected: [1, 1, 2, 3, 4, 4, 5, 6], label: "mergeKSorted 3 arrays" },
      { input: [[[1, 2, 3]]], expected: [1, 2, 3], label: "mergeKSorted single array" },
      { input: [[[], []]], expected: [], label: "mergeKSorted empty arrays" },
      { input: [[[1], [2], [3], [4]]], expected: [1, 2, 3, 4], label: "mergeKSorted singletons" },
      { input: [[[1, 1], [1, 1]]], expected: [1, 1, 1, 1], label: "mergeKSorted duplicates" },
    ],
  },

  // 37 — Quickselect
  {
    id: "sort-quickselect",
    title: "Quickselect Algorithm",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Implement the Quickselect algorithm to find the kth smallest element in an unsorted array (1-indexed). Expected O(n) average time complexity.",
    examples: [
      "quickselect([3, 2, 1, 5, 6, 4], 2) => 2",
      "quickselect([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) => 3",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "quickselect",
    starterCode: `function quickselect(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 1, 5, 6, 4], 2], expected: 2, label: "quickselect([3,2,1,5,6,4], 2)" },
      { input: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 3, label: "quickselect([3,2,3,1,2,4,5,5,6], 4)" },
      { input: [[1], 1], expected: 1, label: "quickselect([1], 1)" },
      { input: [[7, 7, 7], 2], expected: 7, label: "quickselect([7,7,7], 2)" },
    ],
  },

  // 38 — Order Statistics (Kth Largest)
  {
    id: "sort-kth-largest",
    title: "Kth Largest Element",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Given an unsorted array, find the kth largest element (1-indexed). Note that it is the kth largest in sorted order, not the kth distinct element.",
    examples: [
      "kthLargest([3, 2, 1, 5, 6, 4], 2) => 5",
      "kthLargest([3, 2, 3, 1, 2, 4, 5, 5, 6], 4) => 4",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "kthLargest",
    starterCode: `function kthLargest(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 1, 5, 6, 4], 2], expected: 5, label: "kthLargest([3,2,1,5,6,4], 2)" },
      { input: [[3, 2, 3, 1, 2, 4, 5, 5, 6], 4], expected: 4, label: "kthLargest([3,2,3,1,2,4,5,5,6], 4)" },
      { input: [[1], 1], expected: 1, label: "kthLargest([1], 1)" },
      { input: [[5, 5, 5], 1], expected: 5, label: "kthLargest([5,5,5], 1)" },
    ],
  },

  // 39 — Stable Partition
  {
    id: "sort-stable-partition",
    title: "Stable Partition",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an array of integers, partition it such that all even numbers come before odd numbers while preserving relative order within each group. Return the rearranged array.",
    examples: [
      "stablePartition([1, 2, 3, 4, 5, 6]) => [2, 4, 6, 1, 3, 5]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "stablePartition",
    starterCode: `function stablePartition(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6]], expected: [2, 4, 6, 1, 3, 5], label: "stablePartition([1,2,3,4,5,6])" },
      { input: [[]], expected: [], label: "stablePartition([])" },
      { input: [[1, 3, 5]], expected: [1, 3, 5], label: "stablePartition([1,3,5]) all odd" },
      { input: [[2, 4, 6]], expected: [2, 4, 6], label: "stablePartition([2,4,6]) all even" },
      { input: [[5, 2]], expected: [2, 5], label: "stablePartition([5,2])" },
    ],
  },

  // 40 — Dutch National Flag with 4 Colors
  {
    id: "sort-four-way-partition",
    title: "Four-Way Partition",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an array containing only values 0, 1, 2, and 3, sort it in a single pass with O(1) extra space. This extends the Dutch National Flag to 4 colors.",
    examples: [
      "fourWayPartition([3, 0, 2, 1, 3, 0, 1, 2]) => [0, 0, 1, 1, 2, 2, 3, 3]",
    ],
    constraints: ["Elements are only 0, 1, 2, or 3", "0 <= arr.length <= 10000"],
    functionName: "fourWayPartition",
    starterCode: `function fourWayPartition(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 0, 2, 1, 3, 0, 1, 2]], expected: [0, 0, 1, 1, 2, 2, 3, 3], label: "fourWayPartition basic" },
      { input: [[]], expected: [], label: "fourWayPartition([])" },
      { input: [[0]], expected: [0], label: "fourWayPartition([0])" },
      { input: [[3, 2, 1, 0]], expected: [0, 1, 2, 3], label: "fourWayPartition([3,2,1,0])" },
      { input: [[1, 1, 1]], expected: [1, 1, 1], label: "fourWayPartition([1,1,1])" },
    ],
  },

  // 41 — Tim Sort Simulation
  {
    id: "sort-tim-sort",
    title: "Tim Sort Simulation",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Simulate a simplified Tim Sort: (1) divide the array into runs of size minRun=4, (2) sort each run using insertion sort, (3) merge adjacent runs using merge sort's merge procedure. Return the sorted array.",
    examples: [
      "timSort([5, 21, 7, 23, 19, 10, 17, 12, 1, 6]) => [1, 5, 6, 7, 10, 12, 17, 19, 21, 23]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "timSort",
    starterCode: `function timSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 21, 7, 23, 19, 10, 17, 12, 1, 6]], expected: [1, 5, 6, 7, 10, 12, 17, 19, 21, 23], label: "timSort 10 elements" },
      { input: [[]], expected: [], label: "timSort([])" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "timSort([3,2,1])" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5], label: "timSort already sorted" },
    ],
  },

  // 42 — Intro Sort Simulation
  {
    id: "sort-intro-sort",
    title: "Intro Sort Simulation",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Simulate introspective sort: start with quicksort, but if recursion depth exceeds 2*floor(log2(n)), switch to heap sort. For partitions of size <= 16, use insertion sort. Return the sorted array.",
    examples: [
      "introSort([9, 4, 7, 2, 5, 1, 8, 3, 6]) => [1, 2, 3, 4, 5, 6, 7, 8, 9]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "introSort",
    starterCode: `function introSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[9, 4, 7, 2, 5, 1, 8, 3, 6]], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9], label: "introSort([9,4,7,2,5,1,8,3,6])" },
      { input: [[]], expected: [], label: "introSort([])" },
      { input: [[1]], expected: [1], label: "introSort([1])" },
      { input: [[5, 5, 5, 5]], expected: [5, 5, 5, 5], label: "introSort([5,5,5,5])" },
      { input: [[20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20], label: "introSort 20..1" },
    ],
  },

  // 43 — Count Smaller Numbers After Self
  {
    id: "sort-count-smaller-after",
    title: "Count Smaller Numbers After Self",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an integer array nums, return an array counts where counts[i] is the number of smaller elements to the right of nums[i]. Use a merge sort based approach for O(n log n) time.",
    examples: [
      "countSmaller([5, 2, 6, 1]) => [2, 1, 1, 0]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "countSmaller",
    starterCode: `function countSmaller(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 2, 6, 1]], expected: [2, 1, 1, 0], label: "countSmaller([5,2,6,1])" },
      { input: [[-1]], expected: [0], label: "countSmaller([-1])" },
      { input: [[-1, -1]], expected: [0, 0], label: "countSmaller([-1,-1])" },
      { input: [[1, 2, 3]], expected: [0, 0, 0], label: "countSmaller([1,2,3])" },
      { input: [[3, 2, 1]], expected: [2, 1, 0], label: "countSmaller([3,2,1])" },
    ],
  },

  // 44 — Wiggle Sort
  {
    id: "sort-wiggle-sort",
    title: "Wiggle Sort",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an unsorted array, reorder it such that nums[0] <= nums[1] >= nums[2] <= nums[3] >= nums[4]... Return the wiggle-sorted array.",
    examples: [
      "wiggleSort([3, 5, 2, 1, 6, 4]) => [1, 3, 2, 5, 4, 6] (or any valid wiggle)",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "wiggleSort",
    starterCode: `function wiggleSort(arr) {\n  // Your code here - return a valid wiggle-sorted array\n}`,
    testCases: [
      { input: [[3, 5, 2, 1, 6, 4]], expected: [1, 3, 2, 5, 4, 6], label: "wiggleSort([3,5,2,1,6,4])" },
      { input: [[1]], expected: [1], label: "wiggleSort([1])" },
      { input: [[]], expected: [], label: "wiggleSort([])" },
      { input: [[1, 2]], expected: [1, 2], label: "wiggleSort([1,2])" },
    ],
  },

  // 45 — Sort Characters by Frequency
  {
    id: "sort-chars-by-frequency",
    title: "Sort Characters by Frequency",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Given a string, sort its characters in decreasing order of frequency. If two characters have the same frequency, maintain their relative order from the input. Return the resulting string.",
    examples: [
      'sortByCharFreq("tree") => "eert" or "eetr"',
      'sortByCharFreq("cccaaa") => "cccaaa" or "aaaccc"',
    ],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "sortByCharFreq",
    starterCode: `function sortByCharFreq(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["tree"], expected: "eetr", label: 'sortByCharFreq("tree")' },
      { input: ["cccaaa"], expected: "cccaaa", label: 'sortByCharFreq("cccaaa")' },
      { input: ["Aabb"], expected: "bbAa", label: 'sortByCharFreq("Aabb")' },
      { input: [""], expected: "", label: 'sortByCharFreq("")' },
    ],
  },

  // 46 — Smallest Range Covering Elements from K Lists
  {
    id: "sort-smallest-range",
    title: "Smallest Range from K Lists",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Given k sorted lists, find the smallest range [a, b] such that at least one number from each list is included in the range. Return [a, b].",
    examples: [
      "smallestRange([[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]) => [20, 24]",
    ],
    constraints: ["1 <= k <= 100", "1 <= list[i].length <= 100", "Lists are sorted"],
    functionName: "smallestRange",
    starterCode: `function smallestRange(lists) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], expected: [20, 24], label: "smallestRange 3 lists" },
      { input: [[[1, 2, 3], [1, 2, 3], [1, 2, 3]]], expected: [1, 1], label: "smallestRange identical" },
      { input: [[[1], [2], [3]]], expected: [1, 3], label: "smallestRange singletons" },
      { input: [[[10, 10], [11, 11]]], expected: [10, 11], label: "smallestRange two lists" },
    ],
  },

  // 47 — Inversion Count using BIT
  {
    id: "sort-inversions-bit",
    title: "Inversion Count using BIT",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Count inversions in an array using a Binary Indexed Tree (Fenwick Tree). An inversion is a pair (i, j) where i < j and arr[i] > arr[j]. Coordinate-compress the values first.",
    examples: [
      "inversionsBIT([8, 4, 2, 1]) => 6",
      "inversionsBIT([1, 2, 3, 4]) => 0",
    ],
    constraints: ["0 <= arr.length <= 100000"],
    functionName: "inversionsBIT",
    starterCode: `function inversionsBIT(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[8, 4, 2, 1]], expected: 6, label: "inversionsBIT([8,4,2,1])" },
      { input: [[1, 2, 3, 4]], expected: 0, label: "inversionsBIT([1,2,3,4])" },
      { input: [[2, 4, 1, 3, 5]], expected: 3, label: "inversionsBIT([2,4,1,3,5])" },
      { input: [[]], expected: 0, label: "inversionsBIT([])" },
      { input: [[1]], expected: 0, label: "inversionsBIT([1])" },
    ],
  },

  // 48 — Kth Smallest in Sorted Matrix
  {
    id: "sort-kth-sorted-matrix",
    title: "Kth Smallest in Sorted Matrix",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an n x n matrix where each row and column is sorted in ascending order, find the kth smallest element. Use binary search on value range.",
    examples: [
      "kthSmallestMatrix([[1,5,9],[10,11,13],[12,13,15]], 8) => 13",
    ],
    constraints: ["1 <= n <= 100", "1 <= k <= n*n"],
    functionName: "kthSmallestMatrix",
    starterCode: `function kthSmallestMatrix(matrix, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 5, 9], [10, 11, 13], [12, 13, 15]], 8], expected: 13, label: "kthSmallestMatrix 3x3 k=8" },
      { input: [[[1]], 1], expected: 1, label: "kthSmallestMatrix 1x1" },
      { input: [[[1, 2], [3, 4]], 3], expected: 3, label: "kthSmallestMatrix 2x2 k=3" },
      { input: [[[1, 2], [1, 3]], 2], expected: 1, label: "kthSmallestMatrix with dups" },
    ],
  },

  // 49 — Pancake Sort Minimum Flips
  {
    id: "sort-pancake-min-flips",
    title: "Pancake Sort Minimum Flips Count",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Given a permutation of 1..n, return the sequence of k-values for pancake flips that sorts the array. A flip reverses the first k elements. The result should use at most 2n flips.",
    examples: [
      "pancakeFlips([3, 2, 4, 1]) => [3, 4, 2, 3, 1, 2] (or any valid sequence)",
    ],
    constraints: ["1 <= arr.length <= 100", "Array is a permutation of 1..n"],
    functionName: "pancakeFlips",
    starterCode: `function pancakeFlips(arr) {\n  // Return array of k-values for each flip\n}`,
    testCases: [
      { input: [[3, 2, 4, 1]], expected: [3, 4, 2, 3, 1, 2], label: "pancakeFlips([3,2,4,1])" },
      { input: [[1, 2, 3]], expected: [], label: "pancakeFlips([1,2,3]) already sorted" },
      { input: [[2, 1]], expected: [2], label: "pancakeFlips([2,1])" },
      { input: [[1]], expected: [], label: "pancakeFlips([1])" },
    ],
  },

  // 50 — Minimum Window Sort
  {
    id: "sort-min-window",
    title: "Minimum Window Sort",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Given an array, find the length of the shortest subarray that, if sorted, would make the entire array sorted. Return 0 if the array is already sorted.",
    examples: [
      "minWindowSort([2, 6, 4, 8, 10, 9, 15]) => 5",
      "minWindowSort([1, 2, 3]) => 0",
    ],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "minWindowSort",
    starterCode: `function minWindowSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 6, 4, 8, 10, 9, 15]], expected: 5, label: "minWindowSort([2,6,4,8,10,9,15])" },
      { input: [[1, 2, 3]], expected: 0, label: "minWindowSort([1,2,3])" },
      { input: [[1]], expected: 0, label: "minWindowSort([1])" },
      { input: [[2, 1]], expected: 2, label: "minWindowSort([2,1])" },
      { input: [[1, 3, 2, 4, 5]], expected: 2, label: "minWindowSort([1,3,2,4,5])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16+: EXPERT / IMPOSSIBLE
  // ══════════════════════════════════════════════════════════

  // 51 — Suffix Array Construction
  {
    id: "sort-suffix-array",
    title: "Suffix Array Construction",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 17-expert] Given a string, construct its suffix array: an array of indices representing the starting positions of all suffixes sorted in lexicographic order.",
    examples: [
      'suffixArray("banana") => [5, 3, 1, 0, 4, 2]',
    ],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "suffixArray",
    starterCode: `function suffixArray(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: [5, 3, 1, 0, 4, 2], label: 'suffixArray("banana")' },
      { input: ["a"], expected: [0], label: 'suffixArray("a")' },
      { input: ["ab"], expected: [0, 1], label: 'suffixArray("ab")' },
      { input: ["ba"], expected: [1, 0], label: 'suffixArray("ba")' },
      { input: ["aaa"], expected: [2, 1, 0], label: 'suffixArray("aaa")' },
    ],
  },

  // 52 — Suffix Array with LCP Array
  {
    id: "sort-suffix-lcp",
    title: "Suffix Array with LCP",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 17-expert] Given a string, build the suffix array and then compute the LCP (Longest Common Prefix) array using Kasai's algorithm. Return the LCP array where lcp[i] is the length of the longest common prefix between the suffix at position sa[i] and sa[i-1]. lcp[0] = 0.",
    examples: [
      'lcpArray("banana") => [0, 1, 3, 0, 0, 2]',
    ],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "lcpArray",
    starterCode: `function lcpArray(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: [0, 1, 3, 0, 0, 2], label: 'lcpArray("banana")' },
      { input: ["a"], expected: [0], label: 'lcpArray("a")' },
      { input: ["aab"], expected: [0, 1, 0], label: 'lcpArray("aab")' },
      { input: ["abab"], expected: [0, 2, 0, 1], label: 'lcpArray("abab")' },
    ],
  },

  // 53 — Sorting Network (Bitonic Sort)
  {
    id: "sort-bitonic-sort",
    title: "Bitonic Sort (Sorting Network)",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 18-expert] Implement bitonic sort, a parallel-friendly sorting network algorithm. The array size must be padded to the next power of 2 if needed (use positive infinity as padding, then remove). Return the sorted array.",
    examples: [
      "bitonicSort([3, 7, 4, 8, 6, 2, 1, 5]) => [1, 2, 3, 4, 5, 6, 7, 8]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "bitonicSort",
    starterCode: `function bitonicSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 7, 4, 8, 6, 2, 1, 5]], expected: [1, 2, 3, 4, 5, 6, 7, 8], label: "bitonicSort power of 2" },
      { input: [[5, 3, 1]], expected: [1, 3, 5], label: "bitonicSort non-power of 2" },
      { input: [[]], expected: [], label: "bitonicSort([])" },
      { input: [[42]], expected: [42], label: "bitonicSort([42])" },
      { input: [[2, 1]], expected: [1, 2], label: "bitonicSort([2,1])" },
    ],
  },

  // 54 — Parallel Merge Sort Simulation
  {
    id: "sort-parallel-merge",
    title: "Parallel Merge Sort Simulation",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 18-expert] Simulate parallel merge sort: split the array into p equal chunks (given as parameter), sort each chunk independently, then merge all sorted chunks. Return an object { sorted: [...], rounds: number } where rounds is ceil(log2(p)) — the number of merge rounds needed if merging in parallel pairs.",
    examples: [
      "parallelMergeSort([8, 3, 6, 1, 5, 2, 7, 4], 4) => { sorted: [1,2,3,4,5,6,7,8], rounds: 2 }",
    ],
    constraints: ["0 <= arr.length <= 10000", "1 <= p <= arr.length"],
    functionName: "parallelMergeSort",
    starterCode: `function parallelMergeSort(arr, p) {\n  // Return { sorted: [...], rounds: number }\n}`,
    testCases: [
      { input: [[8, 3, 6, 1, 5, 2, 7, 4], 4], expected: { sorted: [1, 2, 3, 4, 5, 6, 7, 8], rounds: 2 }, label: "parallelMergeSort 8 elems, 4 procs" },
      { input: [[3, 1, 2], 1], expected: { sorted: [1, 2, 3], rounds: 0 }, label: "parallelMergeSort 1 proc" },
      { input: [[5, 3, 1, 4, 2, 6], 2], expected: { sorted: [1, 2, 3, 4, 5, 6], rounds: 1 }, label: "parallelMergeSort 2 procs" },
      { input: [[], 1], expected: { sorted: [], rounds: 0 }, label: "parallelMergeSort empty" },
    ],
  },

  // 55 — Cache-Oblivious Funnel Sort Simulation
  {
    id: "sort-funnel-sort",
    title: "Cache-Oblivious Funnel Sort",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 19-impossible] Simulate a simplified funnel sort: recursively split array into sqrt(n) sub-arrays, sort each recursively, then merge using a k-way merge funnel. For this challenge, implement the sorting correctly and return { sorted, levels } where levels is the recursion depth used.",
    examples: [
      "funnelSort([5, 2, 8, 1, 9, 3]) => { sorted: [1, 2, 3, 5, 8, 9], levels: 2 }",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "funnelSort",
    starterCode: `function funnelSort(arr) {\n  // Return { sorted: [...], levels: number }\n}`,
    testCases: [
      { input: [[5, 2, 8, 1, 9, 3]], expected: { sorted: [1, 2, 3, 5, 8, 9], levels: 2 }, label: "funnelSort 6 elements" },
      { input: [[]], expected: { sorted: [], levels: 0 }, label: "funnelSort empty" },
      { input: [[1]], expected: { sorted: [1], levels: 0 }, label: "funnelSort single" },
      { input: [[3, 1]], expected: { sorted: [1, 3], levels: 1 }, label: "funnelSort pair" },
    ],
  },

  // 56 — Wavelet Tree Range Frequency Query
  {
    id: "sort-wavelet-tree",
    title: "Wavelet Tree Simulation",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 19-impossible] Simulate a wavelet tree for range frequency queries. Given an array arr and queries [l, r, k], return how many elements in arr[l..r] (inclusive) are less than or equal to k. Implement buildWaveletTree(arr) that returns a function query(l, r, k).",
    examples: [
      "wt = buildWaveletTree([3, 1, 4, 1, 5, 9]); wt(0, 3, 3) => 3 (elements 3,1,1 are <= 3)",
    ],
    constraints: ["1 <= arr.length <= 10000", "0 <= l <= r < arr.length"],
    functionName: "buildWaveletTree",
    starterCode: `function buildWaveletTree(arr) {\n  // Return a function query(l, r, k) => count of elements in arr[l..r] <= k\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5, 9], [[0, 3, 3]]], expected: [3], label: "wavelet query(0,3,3)" },
      { input: [[3, 1, 4, 1, 5, 9], [[0, 5, 4]]], expected: [4], label: "wavelet query(0,5,4)" },
      { input: [[3, 1, 4, 1, 5, 9], [[2, 4, 5]]], expected: [3], label: "wavelet query(2,4,5)" },
      { input: [[3, 1, 4, 1, 5, 9], [[0, 0, 3]]], expected: [1], label: "wavelet query(0,0,3)" },
    ],
  },

  // 57 — Optimal Binary Search Tree
  {
    id: "sort-optimal-bst",
    title: "Optimal Binary Search Tree",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 16-hard] Given n keys with their search frequencies, compute the minimum cost of an optimal binary search tree. The cost of searching a key at depth d is frequency * (d + 1). Use dynamic programming.",
    examples: [
      "optimalBST([10, 12, 20], [34, 8, 50]) => 142",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "optimalBST",
    starterCode: `function optimalBST(keys, freq) {\n  // Return minimum search cost\n}`,
    testCases: [
      { input: [[10, 12, 20], [34, 8, 50]], expected: 142, label: "optimalBST 3 keys" },
      { input: [[10], [10]], expected: 10, label: "optimalBST single key" },
      { input: [[10, 20], [4, 2]], expected: 8, label: "optimalBST 2 keys" },
      { input: [[1, 2, 3, 4], [2, 4, 6, 8]], expected: 40, label: "optimalBST 4 keys" },
    ],
  },

  // 58 — Minimum Number of Comparisons for Sorting
  {
    id: "sort-min-comparisons",
    title: "Optimal Sorting with Minimum Comparisons",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 20-impossible] Given n, compute the theoretical minimum number of comparisons needed to sort n elements in the worst case. This is ceil(log2(n!)). Return this value.",
    examples: [
      "minComparisons(3) => 3",
      "minComparisons(4) => 5",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "minComparisons",
    starterCode: `function minComparisons(n) {\n  // Return ceil(log2(n!))\n}`,
    testCases: [
      { input: [1], expected: 0, label: "minComparisons(1)" },
      { input: [2], expected: 1, label: "minComparisons(2)" },
      { input: [3], expected: 3, label: "minComparisons(3)" },
      { input: [4], expected: 5, label: "minComparisons(4)" },
      { input: [10], expected: 22, label: "minComparisons(10)" },
    ],
  },

  // 59 — Gravity Sort (Bead Sort) Simulation
  {
    id: "sort-gravity-sort",
    title: "Gravity Sort (Bead Sort)",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 16-hard] Implement bead sort (gravity sort) for positive integers. Simulate beads falling under gravity on an abacus. Return the sorted array.",
    examples: [
      "gravitySort([5, 3, 1, 7, 4, 2]) => [1, 2, 3, 4, 5, 7]",
    ],
    constraints: ["0 <= arr.length <= 1000", "All elements are positive integers"],
    functionName: "gravitySort",
    starterCode: `function gravitySort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 1, 7, 4, 2]], expected: [1, 2, 3, 4, 5, 7], label: "gravitySort([5,3,1,7,4,2])" },
      { input: [[]], expected: [], label: "gravitySort([])" },
      { input: [[1]], expected: [1], label: "gravitySort([1])" },
      { input: [[3, 3, 3]], expected: [3, 3, 3], label: "gravitySort([3,3,3])" },
    ],
  },

  // 60 — Cycle Sort
  {
    id: "sort-cycle-sort",
    title: "Cycle Sort",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Implement cycle sort, which minimizes the number of writes to memory. Return an object { sorted, writes } where writes is the number of write operations performed.",
    examples: [
      "cycleSort([1, 8, 3, 9, 10, 10, 2, 4]) => { sorted: [1, 2, 3, 4, 8, 9, 10, 10], writes: 6 }",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "cycleSort",
    starterCode: `function cycleSort(arr) {\n  // Return { sorted: [...], writes: number }\n}`,
    testCases: [
      { input: [[1, 8, 3, 9, 10, 10, 2, 4]], expected: { sorted: [1, 2, 3, 4, 8, 9, 10, 10], writes: 6 }, label: "cycleSort 8 elements" },
      { input: [[]], expected: { sorted: [], writes: 0 }, label: "cycleSort empty" },
      { input: [[1, 2, 3]], expected: { sorted: [1, 2, 3], writes: 0 }, label: "cycleSort already sorted" },
      { input: [[2, 1]], expected: { sorted: [1, 2], writes: 2 }, label: "cycleSort [2,1]" },
    ],
  },

  // 61 — Tournament Sort
  {
    id: "sort-tournament-sort",
    title: "Tournament Sort",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 16-hard] Implement tournament sort using a tournament tree (binary tree of comparisons). Build a tournament bracket, extract the winner (minimum), replace with positive infinity, replay the tournament. Return the sorted array.",
    examples: [
      "tournamentSort([5, 3, 8, 1, 9, 2]) => [1, 2, 3, 5, 8, 9]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "tournamentSort",
    starterCode: `function tournamentSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 8, 1, 9, 2]], expected: [1, 2, 3, 5, 8, 9], label: "tournamentSort([5,3,8,1,9,2])" },
      { input: [[]], expected: [], label: "tournamentSort([])" },
      { input: [[1]], expected: [1], label: "tournamentSort([1])" },
      { input: [[4, 4, 4]], expected: [4, 4, 4], label: "tournamentSort([4,4,4])" },
    ],
  },

  // 62 — Ternary Search
  {
    id: "sort-ternary-search",
    title: "Ternary Search",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 8-intermediate] Implement ternary search on a sorted array. Divide the search space into three parts instead of two. Return the index of the target, or -1 if not found.",
    examples: [
      "ternarySearch([1, 2, 3, 4, 5, 6, 7, 8, 9], 6) => 5",
    ],
    constraints: ["Array is sorted in ascending order", "All elements are unique"],
    functionName: "ternarySearch",
    starterCode: `function ternarySearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9], 6], expected: 5, label: "ternarySearch find 6" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9], 10], expected: -1, label: "ternarySearch not found" },
      { input: [[], 1], expected: -1, label: "ternarySearch empty" },
      { input: [[5], 5], expected: 0, label: "ternarySearch single" },
    ],
  },

  // 63 — Interpolation Search
  {
    id: "sort-interpolation-search",
    title: "Interpolation Search",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 8-intermediate] Implement interpolation search for uniformly distributed sorted data. Instead of always going to the middle, estimate the position based on the value. Return index or -1.",
    examples: [
      "interpolationSearch([10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 33, 35, 42, 47], 18) => 4",
    ],
    constraints: ["Array is sorted in ascending order"],
    functionName: "interpolationSearch",
    starterCode: `function interpolationSearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 12, 13, 16, 18, 19, 20, 21, 22, 23, 24, 33, 35, 42, 47], 18], expected: 4, label: "interpolationSearch find 18" },
      { input: [[10, 12, 13, 16, 18], 15], expected: -1, label: "interpolationSearch not found" },
      { input: [[], 1], expected: -1, label: "interpolationSearch empty" },
      { input: [[5], 5], expected: 0, label: "interpolationSearch single" },
    ],
  },

  // 64 — Exponential Search
  {
    id: "sort-exponential-search",
    title: "Exponential Search",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] Implement exponential search: find a range by repeated doubling, then binary search within that range. Return the index of the target or -1 if not found.",
    examples: [
      "exponentialSearch([2, 3, 4, 10, 40], 10) => 3",
    ],
    constraints: ["Array is sorted in ascending order"],
    functionName: "exponentialSearch",
    starterCode: `function exponentialSearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 4, 10, 40], 10], expected: 3, label: "exponentialSearch find 10" },
      { input: [[2, 3, 4, 10, 40], 5], expected: -1, label: "exponentialSearch not found" },
      { input: [[], 1], expected: -1, label: "exponentialSearch empty" },
      { input: [[1], 1], expected: 0, label: "exponentialSearch single" },
      { input: [[1, 1, 1, 1, 1], 1], expected: 0, label: "exponentialSearch duplicates" },
    ],
  },

  // 65 — Jump Search
  {
    id: "sort-jump-search",
    title: "Jump Search",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 5-intermediate] Implement jump search on a sorted array. Jump ahead by sqrt(n) steps, then do a linear search in the block. Return the index of the target or -1.",
    examples: [
      "jumpSearch([0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], 55) => 10",
    ],
    constraints: ["Array is sorted in ascending order"],
    functionName: "jumpSearch",
    starterCode: `function jumpSearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], 55], expected: 10, label: "jumpSearch find 55" },
      { input: [[0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144], 100], expected: -1, label: "jumpSearch not found" },
      { input: [[], 1], expected: -1, label: "jumpSearch empty" },
      { input: [[5], 5], expected: 0, label: "jumpSearch single" },
    ],
  },

  // 66 — Two Sum in Sorted Array
  {
    id: "sort-two-sum-sorted",
    title: "Two Sum in Sorted Array",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 5-intermediate] Given a sorted array and a target sum, find two numbers that add up to the target. Return their 1-indexed positions as [i, j]. Use the two-pointer approach for O(n) time.",
    examples: [
      "twoSumSorted([2, 7, 11, 15], 9) => [1, 2]",
    ],
    constraints: ["Array is sorted", "Exactly one solution exists", "1-indexed"],
    functionName: "twoSumSorted",
    starterCode: `function twoSumSorted(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [1, 2], label: "twoSumSorted([2,7,11,15], 9)" },
      { input: [[2, 3, 4], 6], expected: [1, 3], label: "twoSumSorted([2,3,4], 6)" },
      { input: [[-1, 0], -1], expected: [1, 2], label: "twoSumSorted([-1,0], -1)" },
      { input: [[1, 2, 3, 4, 5], 9], expected: [4, 5], label: "twoSumSorted([1,2,3,4,5], 9)" },
    ],
  },

  // 67 — Sort Array By Parity
  {
    id: "sort-by-parity",
    title: "Sort Array By Parity",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 3-beginner] Given an array of integers, move all even integers to the beginning and odd integers to the end. The relative order within even and odd groups does not matter. Return the rearranged array.",
    examples: [
      "sortByParity([3, 1, 2, 4]) => [2, 4, 3, 1] (any valid arrangement)",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "sortByParity",
    starterCode: `function sortByParity(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 2, 4]], expected: [2, 4, 3, 1], label: "sortByParity([3,1,2,4])" },
      { input: [[]], expected: [], label: "sortByParity([])" },
      { input: [[2, 4, 6]], expected: [2, 4, 6], label: "sortByParity all even" },
      { input: [[1, 3, 5]], expected: [1, 3, 5], label: "sortByParity all odd" },
    ],
  },

  // 68 — Relative Sort Array
  {
    id: "sort-relative-sort",
    title: "Relative Sort Array",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 8-intermediate] Given two arrays arr1 and arr2, sort arr1 such that elements in arr2 appear first (in the order they appear in arr2), followed by remaining elements in ascending order. arr2 values are distinct and all are in arr1.",
    examples: [
      "relativeSortArray([2,3,1,3,2,4,6,7,9,2,19], [2,1,4,3,9,6]) => [2,2,2,1,4,3,3,9,6,7,19]",
    ],
    constraints: ["1 <= arr1.length <= 1000", "arr2 values are distinct"],
    functionName: "relativeSortArray",
    starterCode: `function relativeSortArray(arr1, arr2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 1, 3, 2, 4, 6, 7, 9, 2, 19], [2, 1, 4, 3, 9, 6]], expected: [2, 2, 2, 1, 4, 3, 3, 9, 6, 7, 19], label: "relativeSortArray basic" },
      { input: [[28, 6, 22, 8, 44, 17], [22, 28, 8, 6]], expected: [22, 28, 8, 6, 17, 44], label: "relativeSortArray small" },
      { input: [[1, 2, 3], [3, 2, 1]], expected: [3, 2, 1], label: "relativeSortArray all in arr2" },
      { input: [[1, 2, 3], []], expected: [1, 2, 3], label: "relativeSortArray empty arr2" },
    ],
  },

  // 69 — H-Index
  {
    id: "sort-h-index",
    title: "H-Index",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Given an array of citation counts, compute the researcher's h-index. The h-index is the maximum value h such that the researcher has at least h papers with h or more citations.",
    examples: [
      "hIndex([3, 0, 6, 1, 5]) => 3",
      "hIndex([1, 3, 1]) => 1",
    ],
    constraints: ["0 <= citations.length <= 5000", "0 <= citations[i] <= 1000"],
    functionName: "hIndex",
    starterCode: `function hIndex(citations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 0, 6, 1, 5]], expected: 3, label: "hIndex([3,0,6,1,5])" },
      { input: [[1, 3, 1]], expected: 1, label: "hIndex([1,3,1])" },
      { input: [[0]], expected: 0, label: "hIndex([0])" },
      { input: [[100]], expected: 1, label: "hIndex([100])" },
      { input: [[0, 0, 0]], expected: 0, label: "hIndex([0,0,0])" },
    ],
  },

  // 70 — Comb Sort
  {
    id: "sort-comb-sort",
    title: "Comb Sort",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] Implement comb sort, an improvement over bubble sort that uses a shrinking gap. Start with gap = n, shrink by factor 1.3 each iteration, and do bubble-sort-like passes with the current gap. Return the sorted array.",
    examples: [
      "combSort([8, 4, 1, 56, 3, -44, 23, -6, 28, 0]) => [-44, -6, 0, 1, 3, 4, 8, 23, 28, 56]",
    ],
    constraints: ["0 <= arr.length <= 10000"],
    functionName: "combSort",
    starterCode: `function combSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[8, 4, 1, 56, 3, -44, 23, -6, 28, 0]], expected: [-44, -6, 0, 1, 3, 4, 8, 23, 28, 56], label: "combSort mixed" },
      { input: [[]], expected: [], label: "combSort([])" },
      { input: [[1]], expected: [1], label: "combSort([1])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "combSort reverse" },
    ],
  },

  // 71 — Cocktail Shaker Sort
  {
    id: "sort-cocktail-sort",
    title: "Cocktail Shaker Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Implement cocktail shaker sort (bidirectional bubble sort). It traverses the array in both directions alternately. Return the sorted array.",
    examples: [
      "cocktailSort([5, 1, 4, 2, 8, 0, 2]) => [0, 1, 2, 2, 4, 5, 8]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "cocktailSort",
    starterCode: `function cocktailSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 1, 4, 2, 8, 0, 2]], expected: [0, 1, 2, 2, 4, 5, 8], label: "cocktailSort basic" },
      { input: [[]], expected: [], label: "cocktailSort([])" },
      { input: [[1]], expected: [1], label: "cocktailSort([1])" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "cocktailSort([3,2,1])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "cocktailSort already sorted" },
    ],
  },

  // 72 — Gnome Sort
  {
    id: "sort-gnome-sort",
    title: "Gnome Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 3-beginner] Implement gnome sort (stupid sort). It works by moving an element backward until it is in the correct position, similar to how a garden gnome sorts flower pots. Return the sorted array.",
    examples: [
      "gnomeSort([34, 2, 10, -9]) => [-9, 2, 10, 34]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "gnomeSort",
    starterCode: `function gnomeSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[34, 2, 10, -9]], expected: [-9, 2, 10, 34], label: "gnomeSort([34,2,10,-9])" },
      { input: [[]], expected: [], label: "gnomeSort([])" },
      { input: [[1]], expected: [1], label: "gnomeSort([1])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "gnomeSort already sorted" },
    ],
  },

  // 73 — Search Insert Position
  {
    id: "sort-search-insert",
    title: "Search Insert Position",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Given a sorted array and a target value, return the index where the target is found, or the index where it would be inserted to keep the array sorted. Use binary search for O(log n) time.",
    examples: [
      "searchInsert([1, 3, 5, 6], 5) => 2",
      "searchInsert([1, 3, 5, 6], 2) => 1",
    ],
    constraints: ["Array is sorted", "All elements are unique"],
    functionName: "searchInsert",
    starterCode: `function searchInsert(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 6], 5], expected: 2, label: "searchInsert find 5" },
      { input: [[1, 3, 5, 6], 2], expected: 1, label: "searchInsert insert 2" },
      { input: [[1, 3, 5, 6], 7], expected: 4, label: "searchInsert insert 7" },
      { input: [[1, 3, 5, 6], 0], expected: 0, label: "searchInsert insert 0" },
    ],
  },

  // 74 — Closest Pair (1D)
  {
    id: "sort-closest-pair",
    title: "Closest Pair of Points (1D)",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 9-advanced] Given an array of numbers, find the minimum absolute difference between any two elements. Sort the array first, then check adjacent elements.",
    examples: [
      "closestPair([3, -7, 0]) => 3",
      "closestPair([1, 5, 3, 19, 18, 25]) => 1",
    ],
    constraints: ["2 <= arr.length <= 10000"],
    functionName: "closestPair",
    starterCode: `function closestPair(arr) {\n  // Return the minimum absolute difference\n}`,
    testCases: [
      { input: [[3, -7, 0]], expected: 3, label: "closestPair([3,-7,0])" },
      { input: [[1, 5, 3, 19, 18, 25]], expected: 1, label: "closestPair([1,5,3,19,18,25])" },
      { input: [[1, 1]], expected: 0, label: "closestPair([1,1])" },
      { input: [[10, 20, 30]], expected: 10, label: "closestPair([10,20,30])" },
    ],
  },

  // 75 — Count Sort for Strings
  {
    id: "sort-count-sort-strings",
    title: "Count Sort for Strings by Length",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 7-intermediate] Given an array of strings, sort them by length using counting sort. Strings of the same length should maintain their original relative order (stable sort).",
    examples: [
      'countSortStrings(["apple","hi","dog","a","be"]) => ["a","hi","be","dog","apple"]',
    ],
    constraints: ["0 <= arr.length <= 10000", "0 <= s.length <= 100"],
    functionName: "countSortStrings",
    starterCode: `function countSortStrings(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [["apple", "hi", "dog", "a", "be"]], expected: ["a", "hi", "be", "dog", "apple"], label: "countSortStrings basic" },
      { input: [[]], expected: [], label: "countSortStrings empty" },
      { input: [["a", "b", "c"]], expected: ["a", "b", "c"], label: "countSortStrings same length" },
      { input: [["abc", "ab", "a"]], expected: ["a", "ab", "abc"], label: "countSortStrings decreasing" },
    ],
  },

  // 76 — Sliding Window Maximum
  {
    id: "sort-sliding-window-max",
    title: "Sliding Window Maximum",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 14-hard] Given an array and a window size k, return an array of the maximum value in each sliding window of size k as it moves from left to right. Use a deque-based approach for O(n) time.",
    examples: [
      "slidingWindowMax([1, 3, -1, -3, 5, 3, 6, 7], 3) => [3, 3, 5, 5, 6, 7]",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "slidingWindowMax",
    starterCode: `function slidingWindowMax(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7], label: "slidingWindowMax k=3" },
      { input: [[1], 1], expected: [1], label: "slidingWindowMax single" },
      { input: [[1, 2, 3, 4], 4], expected: [4], label: "slidingWindowMax k=n" },
      { input: [[9, 8, 7, 6, 5], 2], expected: [9, 8, 7, 6], label: "slidingWindowMax decreasing" },
    ],
  },

  // 77 — Largest Number from Array
  {
    id: "sort-largest-number",
    title: "Largest Number from Array",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Given a list of non-negative integers, arrange them such that they form the largest number and return it as a string. Custom comparator: compare a+b vs b+a as strings.",
    examples: [
      'largestNumber([10, 2]) => "210"',
      'largestNumber([3, 30, 34, 5, 9]) => "9534330"',
    ],
    constraints: ["1 <= arr.length <= 100", "0 <= arr[i] <= 10^9"],
    functionName: "largestNumber",
    starterCode: `function largestNumber(nums) {\n  // Return string\n}`,
    testCases: [
      { input: [[10, 2]], expected: "210", label: "largestNumber([10,2])" },
      { input: [[3, 30, 34, 5, 9]], expected: "9534330", label: "largestNumber([3,30,34,5,9])" },
      { input: [[0, 0]], expected: "0", label: "largestNumber([0,0])" },
      { input: [[1]], expected: "1", label: "largestNumber([1])" },
    ],
  },

  // 78 — Count of Range Sum
  {
    id: "sort-count-range-sum",
    title: "Count of Range Sum",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 17-expert] Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper]. A range sum S(i, j) is the sum of elements from index i to j. Use merge sort on prefix sums for O(n log n) time.",
    examples: [
      "countRangeSum([-2, 5, -1], -2, 2) => 3",
    ],
    constraints: ["0 <= nums.length <= 10000"],
    functionName: "countRangeSum",
    starterCode: `function countRangeSum(nums, lower, upper) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-2, 5, -1], -2, 2], expected: 3, label: "countRangeSum([-2,5,-1], -2, 2)" },
      { input: [[0], 0, 0], expected: 1, label: "countRangeSum([0], 0, 0)" },
      { input: [[], 0, 0], expected: 0, label: "countRangeSum([], 0, 0)" },
      { input: [[1, 2, 3], 3, 6], expected: 3, label: "countRangeSum([1,2,3], 3, 6)" },
    ],
  },

  // 79 — Odd-Even Sort
  {
    id: "sort-odd-even-sort",
    title: "Odd-Even Sort",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 4-beginner] Implement odd-even sort (brick sort), a parallel-friendly variant of bubble sort. Alternately compare-and-swap elements at (odd, odd+1) and (even, even+1) positions until sorted. Return the sorted array.",
    examples: [
      "oddEvenSort([34, 2, 10, -9]) => [-9, 2, 10, 34]",
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "oddEvenSort",
    starterCode: `function oddEvenSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[34, 2, 10, -9]], expected: [-9, 2, 10, 34], label: "oddEvenSort([34,2,10,-9])" },
      { input: [[]], expected: [], label: "oddEvenSort([])" },
      { input: [[1]], expected: [1], label: "oddEvenSort([1])" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "oddEvenSort([3,2,1])" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "oddEvenSort already sorted" },
    ],
  },

  // 80 — Next Permutation
  {
    id: "sort-next-permutation",
    title: "Next Permutation",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 13-hard] Implement the next permutation algorithm. Given an array of integers, rearrange it to the next lexicographically greater permutation. If no such permutation exists (array is in descending order), rearrange to the lowest possible order (ascending). Return the modified array.",
    examples: [
      "nextPermutation([1, 2, 3]) => [1, 3, 2]",
      "nextPermutation([3, 2, 1]) => [1, 2, 3]",
    ],
    constraints: ["1 <= arr.length <= 100"],
    functionName: "nextPermutation",
    starterCode: `function nextPermutation(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [1, 3, 2], label: "nextPermutation([1,2,3])" },
      { input: [[3, 2, 1]], expected: [1, 2, 3], label: "nextPermutation([3,2,1])" },
      { input: [[1, 1, 5]], expected: [1, 5, 1], label: "nextPermutation([1,1,5])" },
      { input: [[1]], expected: [1], label: "nextPermutation([1])" },
    ],
  },

  // 81 — Sorted Squares
  {
    id: "sort-sorted-squares",
    title: "Squares of a Sorted Array",
    difficulty: "easy",
    category: "Sorting & Searching",
    description:
      "[Level 2-beginner] Given a sorted array of integers (may include negatives), return an array of the squares of each number, sorted in non-decreasing order. Use a two-pointer approach for O(n) time.",
    examples: [
      "sortedSquares([-4, -1, 0, 3, 10]) => [0, 1, 9, 16, 100]",
    ],
    constraints: ["Array is sorted in non-decreasing order"],
    functionName: "sortedSquares",
    starterCode: `function sortedSquares(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-4, -1, 0, 3, 10]], expected: [0, 1, 9, 16, 100], label: "sortedSquares([-4,-1,0,3,10])" },
      { input: [[-7, -3, 2, 3, 11]], expected: [4, 9, 9, 49, 121], label: "sortedSquares([-7,-3,2,3,11])" },
      { input: [[]], expected: [], label: "sortedSquares([])" },
      { input: [[-1]], expected: [1], label: "sortedSquares([-1])" },
    ],
  },

  // 82 — Top K Frequent Elements
  {
    id: "sort-top-k-frequent",
    title: "Top K Frequent Elements",
    difficulty: "medium",
    category: "Sorting & Searching",
    description:
      "[Level 10-advanced] Given an integer array and an integer k, return the k most frequent elements in any order. Use bucket sort or a heap-based approach.",
    examples: [
      "topKFrequent([1, 1, 1, 2, 2, 3], 2) => [1, 2]",
    ],
    constraints: ["1 <= k <= number of unique elements", "1 <= arr.length <= 10000"],
    functionName: "topKFrequent",
    starterCode: `function topKFrequent(arr, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], label: "topKFrequent([1,1,1,2,2,3], 2)" },
      { input: [[1], 1], expected: [1], label: "topKFrequent([1], 1)" },
      { input: [[4, 4, 4, 3, 3, 2], 1], expected: [4], label: "topKFrequent top 1" },
      { input: [[1, 2], 2], expected: [1, 2], label: "topKFrequent all" },
    ],
  },

  // 83 — Reverse Pairs
  {
    id: "sort-reverse-pairs",
    title: "Reverse Pairs",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 16-hard] Given an array, count the number of reverse pairs. A reverse pair is (i, j) where i < j and nums[i] > 2 * nums[j]. Use modified merge sort for O(n log n).",
    examples: [
      "reversePairs([1, 3, 2, 3, 1]) => 2",
      "reversePairs([2, 4, 3, 5, 1]) => 3",
    ],
    constraints: ["0 <= arr.length <= 50000"],
    functionName: "reversePairs",
    starterCode: `function reversePairs(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 2, 3, 1]], expected: 2, label: "reversePairs([1,3,2,3,1])" },
      { input: [[2, 4, 3, 5, 1]], expected: 3, label: "reversePairs([2,4,3,5,1])" },
      { input: [[]], expected: 0, label: "reversePairs([])" },
      { input: [[1, 2, 3]], expected: 0, label: "reversePairs([1,2,3])" },
    ],
  },

  // 84 — Maximum Gap
  {
    id: "sort-maximum-gap",
    title: "Maximum Gap",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 15-hard] Given an unsorted array of non-negative integers, find the maximum difference between successive elements in the sorted form. Use bucket/pigeonhole approach for O(n) time and space. Return 0 if fewer than 2 elements.",
    examples: [
      "maximumGap([3, 6, 9, 1]) => 3",
      "maximumGap([10]) => 0",
    ],
    constraints: ["0 <= arr.length <= 10000", "0 <= arr[i] <= 10^9"],
    functionName: "maximumGap",
    starterCode: `function maximumGap(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 6, 9, 1]], expected: 3, label: "maximumGap([3,6,9,1])" },
      { input: [[10]], expected: 0, label: "maximumGap([10])" },
      { input: [[1, 10000000]], expected: 9999999, label: "maximumGap large" },
      { input: [[1, 1, 1, 1]], expected: 0, label: "maximumGap all same" },
      { input: [[]], expected: 0, label: "maximumGap empty" },
    ],
  },

  // 85 — Median of Medians (Deterministic Select)
  {
    id: "sort-median-of-medians",
    title: "Median of Medians (Deterministic Select)",
    difficulty: "hard",
    category: "Sorting & Searching",
    description:
      "[Level 18-expert] Implement the median-of-medians algorithm to find the kth smallest element in guaranteed O(n) worst-case time. Divide into groups of 5, find median of each group, recursively find median of medians, then partition around it.",
    examples: [
      "medianOfMedians([12, 3, 5, 7, 4, 19, 26], 3) => 5",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "medianOfMedians",
    starterCode: `function medianOfMedians(arr, k) {\n  // Return the kth smallest element (1-indexed)\n}`,
    testCases: [
      { input: [[12, 3, 5, 7, 4, 19, 26], 3], expected: 5, label: "medianOfMedians k=3" },
      { input: [[1], 1], expected: 1, label: "medianOfMedians single" },
      { input: [[7, 3, 1, 5, 9], 1], expected: 1, label: "medianOfMedians k=1" },
      { input: [[7, 3, 1, 5, 9], 5], expected: 9, label: "medianOfMedians k=n" },
      { input: [[5, 5, 5, 5, 5], 3], expected: 5, label: "medianOfMedians all same" },
    ],
  },
];
