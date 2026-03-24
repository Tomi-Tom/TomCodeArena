import type { Challenge } from "./challenges";

export const linkedListChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════════
  // LEVEL 1 - BEGINNER
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-count-nodes",
    title: "Count Linked List Nodes",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 1-beginner. Given an array representing a linked list, return the number of nodes. The array represents the values in order from head to tail.",
    examples: [
      "countNodes([1,2,3,4]) => 4",
      "countNodes([]) => 0",
    ],
    constraints: ["0 <= list length <= 10000", "Node values are integers"],
    functionName: "countNodes",
    starterCode: `function countNodes(arr) {\n  // arr represents a linked list: [1,2,3] means 1->2->3->null\n  // Return the number of nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: 4, label: "[1,2,3,4]" },
      { input: [[]], expected: 0, label: "[]" },
      { input: [[5]], expected: 1, label: "[5]" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]], expected: 10, label: "[1..10]" },
    ],
  },
  {
    id: "ll-reverse-list",
    title: "Reverse Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 1-beginner. Given an array representing a linked list, reverse it and return the reversed array. Internally, convert to a linked list, reverse it, then convert back.",
    examples: [
      "reverseList([1,2,3,4,5]) => [5,4,3,2,1]",
      "reverseList([1,2]) => [2,1]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "reverseList",
    starterCode: `function reverseList(arr) {\n  // Convert arr to linked list, reverse, convert back\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [5, 4, 3, 2, 1], label: "[1,2,3,4,5]" },
      { input: [[1, 2]], expected: [2, 1], label: "[1,2]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[]], expected: [], label: "[]" },
    ],
  },
  {
    id: "ll-find-tail",
    title: "Find Tail of Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 1-beginner. Given an array representing a linked list, return the value of the last node (tail). Return -1 if the list is empty.",
    examples: [
      "findTail([1,2,3]) => 3",
      "findTail([]) => -1",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "findTail",
    starterCode: `function findTail(arr) {\n  // Return the last element, or -1 if empty\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 3, label: "[1,2,3]" },
      { input: [[]], expected: -1, label: "[]" },
      { input: [[42]], expected: 42, label: "[42]" },
      { input: [[7, 14, 21, 28]], expected: 28, label: "[7,14,21,28]" },
    ],
  },
  {
    id: "ll-search-value",
    title: "Search in Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 1-beginner. Given an array representing a linked list and a target value, return true if the value exists in the list, false otherwise.",
    examples: [
      "searchList([1,2,3,4], 3) => true",
      "searchList([1,2,3,4], 5) => false",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "searchList",
    starterCode: `function searchList(arr, target) {\n  // Return true if target is in the linked list\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 3], expected: true, label: "[1,2,3,4], target=3" },
      { input: [[1, 2, 3, 4], 5], expected: false, label: "[1,2,3,4], target=5" },
      { input: [[], 1], expected: false, label: "[], target=1" },
      { input: [[10], 10], expected: true, label: "[10], target=10" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 2 - ELEMENTARY
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-find-middle",
    title: "Find Middle Node",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 2-elementary. Given an array representing a linked list, return the value of the middle node. Use the slow/fast pointer technique internally. If the list has an even number of nodes, return the second middle node.",
    examples: [
      "findMiddle([1,2,3,4,5]) => 3",
      "findMiddle([1,2,3,4]) => 3",
    ],
    constraints: ["1 <= list length <= 5000"],
    functionName: "findMiddle",
    starterCode: `function findMiddle(arr) {\n  // Use slow/fast pointer technique to find middle\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3, label: "[1,2,3,4,5]" },
      { input: [[1, 2, 3, 4]], expected: 3, label: "[1,2,3,4]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 2]], expected: 2, label: "[1,2]" },
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: 4, label: "[1,2,3,4,5,6,7]" },
    ],
  },
  {
    id: "ll-remove-duplicates-sorted",
    title: "Remove Duplicates from Sorted List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 2-elementary. Given a sorted array representing a linked list, remove all duplicate values so each value appears only once. Return the resulting array.",
    examples: [
      "removeDupsSorted([1,1,2]) => [1,2]",
      "removeDupsSorted([1,1,2,3,3]) => [1,2,3]",
    ],
    constraints: ["0 <= list length <= 5000", "List is sorted in non-decreasing order"],
    functionName: "removeDupsSorted",
    starterCode: `function removeDupsSorted(arr) {\n  // Remove duplicates from sorted linked list\n}`,
    testCases: [
      { input: [[1, 1, 2]], expected: [1, 2], label: "[1,1,2]" },
      { input: [[1, 1, 2, 3, 3]], expected: [1, 2, 3], label: "[1,1,2,3,3]" },
      { input: [[]], expected: [], label: "[]" },
      { input: [[1, 1, 1, 1]], expected: [1], label: "[1,1,1,1]" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "[1,2,3] no dups" },
    ],
  },
  {
    id: "ll-nth-from-end",
    title: "Nth Node From End",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 2-elementary. Given an array representing a linked list and an integer n, return the value of the nth node from the end of the list. Use two-pointer technique. n=1 means the last node.",
    examples: [
      "nthFromEnd([1,2,3,4,5], 2) => 4",
      "nthFromEnd([1,2,3], 3) => 1",
    ],
    constraints: ["1 <= n <= list length", "1 <= list length <= 5000"],
    functionName: "nthFromEnd",
    starterCode: `function nthFromEnd(arr, n) {\n  // Return value of nth node from end\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: 4, label: "[1,2,3,4,5], n=2" },
      { input: [[1, 2, 3], 3], expected: 1, label: "[1,2,3], n=3" },
      { input: [[1, 2, 3], 1], expected: 3, label: "[1,2,3], n=1" },
      { input: [[7], 1], expected: 7, label: "[7], n=1" },
    ],
  },
  {
    id: "ll-append-node",
    title: "Append Node to List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 2-elementary. Given an array representing a linked list and a value, append the value to the end of the list and return the resulting array.",
    examples: [
      "appendNode([1,2,3], 4) => [1,2,3,4]",
      "appendNode([], 1) => [1]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "appendNode",
    starterCode: `function appendNode(arr, val) {\n  // Append val to the end of the linked list\n}`,
    testCases: [
      { input: [[1, 2, 3], 4], expected: [1, 2, 3, 4], label: "[1,2,3], val=4" },
      { input: [[], 1], expected: [1], label: "[], val=1" },
      { input: [[5], 10], expected: [5, 10], label: "[5], val=10" },
      { input: [[1, 2], 3], expected: [1, 2, 3], label: "[1,2], val=3" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 3 - BASIC
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-detect-cycle",
    title: "Detect Cycle in Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 3-basic. Given an array and a cycleIndex (the index in the array where the tail connects back to, or -1 for no cycle), return true if there is a cycle. Simulate Floyd's cycle detection internally.",
    examples: [
      "hasCycle([3,2,0,-4], 1) => true  // tail connects to index 1",
      "hasCycle([1,2], -1) => false",
    ],
    constraints: ["0 <= list length <= 10000", "-1 <= cycleIndex < list length"],
    functionName: "hasCycle",
    starterCode: `function hasCycle(arr, cycleIndex) {\n  // Build linked list, connect tail to node at cycleIndex if >= 0\n  // Use Floyd's algorithm to detect cycle\n}`,
    testCases: [
      { input: [[3, 2, 0, -4], 1], expected: true, label: "[3,2,0,-4] cycle at 1" },
      { input: [[1, 2], -1], expected: false, label: "[1,2] no cycle" },
      { input: [[1], -1], expected: false, label: "[1] no cycle" },
      { input: [[1], 0], expected: true, label: "[1] self-cycle" },
      { input: [[1, 2, 3, 4], 0], expected: true, label: "[1,2,3,4] cycle at 0" },
    ],
  },
  {
    id: "ll-is-palindrome",
    title: "Palindrome Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 3-basic. Given an array representing a linked list, determine if it is a palindrome. A palindrome reads the same forwards and backwards.",
    examples: [
      "isPalindromeList([1,2,2,1]) => true",
      "isPalindromeList([1,2]) => false",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "isPalindromeList",
    starterCode: `function isPalindromeList(arr) {\n  // Check if the linked list is a palindrome\n}`,
    testCases: [
      { input: [[1, 2, 2, 1]], expected: true, label: "[1,2,2,1]" },
      { input: [[1, 2]], expected: false, label: "[1,2]" },
      { input: [[1]], expected: true, label: "[1]" },
      { input: [[]], expected: true, label: "[]" },
      { input: [[1, 2, 3, 2, 1]], expected: true, label: "[1,2,3,2,1]" },
    ],
  },
  {
    id: "ll-delete-node-by-value",
    title: "Delete Node by Value",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 3-basic. Given an array representing a linked list and a target value, remove the first occurrence of that value from the list. Return the resulting array. If the value is not found, return the original list.",
    examples: [
      "deleteByValue([1,2,3,4], 3) => [1,2,4]",
      "deleteByValue([1,2,3], 5) => [1,2,3]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "deleteByValue",
    starterCode: `function deleteByValue(arr, target) {\n  // Remove first occurrence of target\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 3], expected: [1, 2, 4], label: "[1,2,3,4], del 3" },
      { input: [[1, 2, 3], 5], expected: [1, 2, 3], label: "[1,2,3], del 5" },
      { input: [[1], 1], expected: [], label: "[1], del 1" },
      { input: [[], 1], expected: [], label: "[], del 1" },
      { input: [[1, 1, 1], 1], expected: [1, 1], label: "[1,1,1], del 1 (first only)" },
    ],
  },
  {
    id: "ll-insert-at-position",
    title: "Insert at Position",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 3-basic. Given an array representing a linked list, a value, and a position (0-indexed), insert the value at that position. Return the resulting array.",
    examples: [
      "insertAt([1,2,4], 3, 2) => [1,2,3,4]",
      "insertAt([1,2,3], 0, 0) => [0,1,2,3]",
    ],
    constraints: ["0 <= position <= list length"],
    functionName: "insertAt",
    starterCode: `function insertAt(arr, val, pos) {\n  // Insert val at position pos\n}`,
    testCases: [
      { input: [[1, 2, 4], 3, 2], expected: [1, 2, 3, 4], label: "insert 3 at pos 2" },
      { input: [[1, 2, 3], 0, 0], expected: [0, 1, 2, 3], label: "insert 0 at head" },
      { input: [[], 1, 0], expected: [1], label: "insert into empty" },
      { input: [[1, 2], 3, 2], expected: [1, 2, 3], label: "insert at end" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 4 - NOVICE
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-merge-two-sorted",
    title: "Merge Two Sorted Linked Lists",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 4-novice. Given two sorted arrays representing linked lists, merge them into one sorted array. Simulate merging two sorted linked lists node by node.",
    examples: [
      "mergeTwoSorted([1,2,4], [1,3,4]) => [1,1,2,3,4,4]",
      "mergeTwoSorted([], [0]) => [0]",
    ],
    constraints: ["0 <= list lengths <= 5000", "Lists are sorted in non-decreasing order"],
    functionName: "mergeTwoSorted",
    starterCode: `function mergeTwoSorted(arr1, arr2) {\n  // Merge two sorted linked lists\n}`,
    testCases: [
      { input: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4], label: "[1,2,4]+[1,3,4]" },
      { input: [[], [0]], expected: [0], label: "[]+[0]" },
      { input: [[], []], expected: [], label: "[]+[]" },
      { input: [[1], [2]], expected: [1, 2], label: "[1]+[2]" },
      { input: [[5, 10, 15], [3, 8, 20]], expected: [3, 5, 8, 10, 15, 20], label: "[5,10,15]+[3,8,20]" },
    ],
  },
  {
    id: "ll-remove-all-duplicates",
    title: "Remove All Occurrences of Duplicates",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 4-novice. Given a sorted array representing a linked list, remove all nodes that have duplicate numbers, leaving only distinct numbers. Return the resulting array.",
    examples: [
      "removeAllDups([1,2,3,3,4,4,5]) => [1,2,5]",
      "removeAllDups([1,1,1,2,3]) => [2,3]",
    ],
    constraints: ["0 <= list length <= 5000", "List is sorted"],
    functionName: "removeAllDups",
    starterCode: `function removeAllDups(arr) {\n  // Remove all nodes with duplicate values\n}`,
    testCases: [
      { input: [[1, 2, 3, 3, 4, 4, 5]], expected: [1, 2, 5], label: "[1,2,3,3,4,4,5]" },
      { input: [[1, 1, 1, 2, 3]], expected: [2, 3], label: "[1,1,1,2,3]" },
      { input: [[1, 1]], expected: [], label: "[1,1]" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "[1,2,3] no dups" },
      { input: [[]], expected: [], label: "[]" },
    ],
  },
  {
    id: "ll-intersection",
    title: "Intersection Value of Two Lists",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 4-novice. Given two arrays and an index indicating where the second list joins the first, return the value at the intersection point. If no intersection (index = -1), return -1. The intersection means from that index onward, both lists share the same nodes.",
    examples: [
      "intersectionValue([4,1,8,4,5], [5,6,1,8,4,5], 2) => 8",
      "intersectionValue([1,2,3], [4,5,6], -1) => -1",
    ],
    constraints: ["Lists have at most 5000 nodes"],
    functionName: "intersectionValue",
    starterCode: `function intersectionValue(arr1, arr2, intersectIdx) {\n  // Return value at intersection point, or -1\n}`,
    testCases: [
      { input: [[4, 1, 8, 4, 5], [5, 6, 1, 8, 4, 5], 2], expected: 8, label: "intersect at index 2" },
      { input: [[1, 2, 3], [4, 5, 6], -1], expected: -1, label: "no intersection" },
      { input: [[1], [2, 1], 0], expected: 1, label: "intersect at head" },
      { input: [[1, 2, 3, 4], [9, 3, 4], 2], expected: 3, label: "intersect at index 2" },
    ],
  },
  {
    id: "ll-get-decimal-value",
    title: "Binary Linked List to Decimal",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 4-novice. Given an array representing a linked list of binary digits (0 or 1), return the decimal value of the binary number formed by the list. The head is the most significant bit.",
    examples: [
      "getDecimalValue([1,0,1]) => 5",
      "getDecimalValue([0]) => 0",
    ],
    constraints: ["1 <= list length <= 30", "Values are 0 or 1"],
    functionName: "getDecimalValue",
    starterCode: `function getDecimalValue(arr) {\n  // Convert binary linked list to decimal\n}`,
    testCases: [
      { input: [[1, 0, 1]], expected: 5, label: "[1,0,1] = 101 binary" },
      { input: [[0]], expected: 0, label: "[0]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0]], expected: 18880, label: "large binary" },
      { input: [[1, 1, 1]], expected: 7, label: "[1,1,1] = 111 binary" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 5 - INTERMEDIATE
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-add-two-numbers",
    title: "Add Two Numbers",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 5-intermediate. Two non-negative integers are represented as linked lists (arrays) in reverse order, where each node contains a single digit. Add the two numbers and return the sum as a linked list in reverse order.",
    examples: [
      "addTwoNumbers([2,4,3], [5,6,4]) => [7,0,8]  // 342 + 465 = 807",
      "addTwoNumbers([0], [0]) => [0]",
    ],
    constraints: ["1 <= list length <= 100", "Digits are 0-9", "No leading zeros except 0 itself"],
    functionName: "addTwoNumbers",
    starterCode: `function addTwoNumbers(l1, l2) {\n  // Add two numbers represented as reversed linked lists\n}`,
    testCases: [
      { input: [[2, 4, 3], [5, 6, 4]], expected: [7, 0, 8], label: "342+465=807" },
      { input: [[0], [0]], expected: [0], label: "0+0=0" },
      { input: [[9, 9, 9], [1]], expected: [0, 0, 0, 1], label: "999+1=1000" },
      { input: [[9, 9], [1]], expected: [0, 0, 1], label: "99+1=100" },
      { input: [[5], [5]], expected: [0, 1], label: "5+5=10" },
    ],
  },
  {
    id: "ll-remove-nth-from-end",
    title: "Remove Nth Node From End",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 5-intermediate. Given an array representing a linked list, remove the nth node from the end and return the resulting array. Use a one-pass algorithm with two pointers.",
    examples: [
      "removeNthFromEnd([1,2,3,4,5], 2) => [1,2,3,5]",
      "removeNthFromEnd([1], 1) => []",
    ],
    constraints: ["1 <= n <= list length", "1 <= list length <= 5000"],
    functionName: "removeNthFromEnd",
    starterCode: `function removeNthFromEnd(arr, n) {\n  // Remove nth node from end in one pass\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 5], label: "remove 2nd from end" },
      { input: [[1], 1], expected: [], label: "remove only node" },
      { input: [[1, 2], 1], expected: [1], label: "remove last" },
      { input: [[1, 2], 2], expected: [2], label: "remove first" },
    ],
  },
  {
    id: "ll-swap-pairs",
    title: "Swap Nodes in Pairs",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 5-intermediate. Given an array representing a linked list, swap every two adjacent nodes and return the result. You may not modify the values, only the nodes themselves can be changed (simulate by swapping positions).",
    examples: [
      "swapPairs([1,2,3,4]) => [2,1,4,3]",
      "swapPairs([1,2,3]) => [2,1,3]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "swapPairs",
    starterCode: `function swapPairs(arr) {\n  // Swap every two adjacent nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [2, 1, 4, 3], label: "[1,2,3,4]" },
      { input: [[1, 2, 3]], expected: [2, 1, 3], label: "[1,2,3]" },
      { input: [[]], expected: [], label: "[]" },
      { input: [[1]], expected: [1], label: "[1]" },
    ],
  },
  {
    id: "ll-odd-even-list",
    title: "Odd Even Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 5-intermediate. Given an array representing a linked list, group all odd-indexed nodes together followed by even-indexed nodes. The first node is considered odd (index 1), the second even (index 2), etc.",
    examples: [
      "oddEvenList([1,2,3,4,5]) => [1,3,5,2,4]",
      "oddEvenList([2,1,3,5,6,4,7]) => [2,3,6,7,1,5,4]",
    ],
    constraints: ["0 <= list length <= 10000"],
    functionName: "oddEvenList",
    starterCode: `function oddEvenList(arr) {\n  // Group odd-indexed nodes then even-indexed nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [1, 3, 5, 2, 4], label: "[1,2,3,4,5]" },
      { input: [[2, 1, 3, 5, 6, 4, 7]], expected: [2, 3, 6, 7, 1, 5, 4], label: "[2,1,3,5,6,4,7]" },
      { input: [[]], expected: [], label: "[]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[1, 2]], expected: [1, 2], label: "[1,2]" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 6 - LOWER-INTERMEDIATE
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-rotate-list",
    title: "Rotate Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 6-lower-intermediate. Given an array representing a linked list and k, rotate the list to the right by k places.",
    examples: [
      "rotateList([1,2,3,4,5], 2) => [4,5,1,2,3]",
      "rotateList([0,1,2], 4) => [2,0,1]",
    ],
    constraints: ["0 <= list length <= 500", "0 <= k <= 2 * 10^9"],
    functionName: "rotateList",
    starterCode: `function rotateList(arr, k) {\n  // Rotate the list right by k places\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [4, 5, 1, 2, 3], label: "rotate right by 2" },
      { input: [[0, 1, 2], 4], expected: [2, 0, 1], label: "rotate right by 4" },
      { input: [[], 1], expected: [], label: "empty list" },
      { input: [[1], 99], expected: [1], label: "single node" },
      { input: [[1, 2, 3], 3], expected: [1, 2, 3], label: "rotate by length" },
    ],
  },
  {
    id: "ll-partition-list",
    title: "Partition Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 6-lower-intermediate. Given an array representing a linked list and a value x, partition it such that all nodes less than x come before nodes greater than or equal to x. Preserve the original relative order of nodes in each partition.",
    examples: [
      "partitionList([1,4,3,2,5,2], 3) => [1,2,2,4,3,5]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "partitionList",
    starterCode: `function partitionList(arr, x) {\n  // Partition list around x\n}`,
    testCases: [
      { input: [[1, 4, 3, 2, 5, 2], 3], expected: [1, 2, 2, 4, 3, 5], label: "partition around 3" },
      { input: [[2, 1], 2], expected: [1, 2], label: "[2,1] partition around 2" },
      { input: [[], 5], expected: [], label: "empty" },
      { input: [[3, 1, 2], 4], expected: [3, 1, 2], label: "all less than x" },
    ],
  },
  {
    id: "ll-reorder-list",
    title: "Reorder Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 6-lower-intermediate. Given an array L0 -> L1 -> ... -> Ln, reorder it to L0 -> Ln -> L1 -> Ln-1 -> L2 -> Ln-2 -> ... Interleave from front and back.",
    examples: [
      "reorderList([1,2,3,4]) => [1,4,2,3]",
      "reorderList([1,2,3,4,5]) => [1,5,2,4,3]",
    ],
    constraints: ["1 <= list length <= 5000"],
    functionName: "reorderList",
    starterCode: `function reorderList(arr) {\n  // Reorder: first, last, second, second-last, ...\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [1, 4, 2, 3], label: "[1,2,3,4]" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 5, 2, 4, 3], label: "[1,2,3,4,5]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[1, 2]], expected: [1, 2], label: "[1,2]" },
    ],
  },
  {
    id: "ll-delete-middle",
    title: "Delete Middle Node",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 6-lower-intermediate. Given an array representing a linked list, delete the middle node (if even length, delete the second middle). Return the resulting array.",
    examples: [
      "deleteMiddle([1,3,4,7,1,2,6]) => [1,3,4,1,2,6]",
      "deleteMiddle([1,2,3,4]) => [1,2,4]",
    ],
    constraints: ["1 <= list length <= 5000"],
    functionName: "deleteMiddle",
    starterCode: `function deleteMiddle(arr) {\n  // Delete the middle node\n}`,
    testCases: [
      { input: [[1, 3, 4, 7, 1, 2, 6]], expected: [1, 3, 4, 1, 2, 6], label: "7 nodes" },
      { input: [[1, 2, 3, 4]], expected: [1, 2, 4], label: "4 nodes" },
      { input: [[2, 1]], expected: [2], label: "2 nodes" },
      { input: [[1]], expected: [], label: "1 node" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 7 - UPPER-BEGINNER
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-add-two-numbers-ii",
    title: "Add Two Numbers II (Forward Order)",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 7-upper-beginner. Two non-negative integers are represented as linked lists in forward (normal) order. Add them and return the sum as an array in forward order. Do not reverse the input lists.",
    examples: [
      "addTwoNumbersII([7,2,4,3], [5,6,4]) => [7,8,0,7]  // 7243 + 564 = 7807",
    ],
    constraints: ["1 <= list length <= 100", "Digits 0-9", "No leading zeros except 0 itself"],
    functionName: "addTwoNumbersII",
    starterCode: `function addTwoNumbersII(l1, l2) {\n  // Add two numbers in forward order\n}`,
    testCases: [
      { input: [[7, 2, 4, 3], [5, 6, 4]], expected: [7, 8, 0, 7], label: "7243+564=7807" },
      { input: [[0], [0]], expected: [0], label: "0+0=0" },
      { input: [[5], [5]], expected: [1, 0], label: "5+5=10" },
      { input: [[9, 9, 9], [1]], expected: [1, 0, 0, 0], label: "999+1=1000" },
    ],
  },
  {
    id: "ll-remove-zero-sum",
    title: "Remove Zero Sum Consecutive Nodes",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 7-upper-beginner. Given an array representing a linked list, repeatedly remove consecutive sequences of nodes that sum to 0 until no such sequences remain. Return the resulting array.",
    examples: [
      "removeZeroSum([1,2,-3,3,1]) => [3,1]",
      "removeZeroSum([1,2,3,-3,-2]) => [1]",
    ],
    constraints: ["1 <= list length <= 1000", "-1000 <= node value <= 1000"],
    functionName: "removeZeroSum",
    starterCode: `function removeZeroSum(arr) {\n  // Remove consecutive nodes that sum to 0\n}`,
    testCases: [
      { input: [[1, 2, -3, 3, 1]], expected: [3, 1], label: "[1,2,-3,3,1]" },
      { input: [[1, 2, 3, -3, -2]], expected: [1], label: "[1,2,3,-3,-2]" },
      { input: [[1, 2, 3, -3, 4]], expected: [1, 2, 4], label: "[1,2,3,-3,4]" },
      { input: [[0]], expected: [], label: "[0]" },
    ],
  },
  {
    id: "ll-next-greater-node",
    title: "Next Greater Node In Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 7-upper-beginner. Given an array representing a linked list, for each node find the value of the next node that is strictly greater. If no such node exists, use 0. Return an array of these values.",
    examples: [
      "nextGreaterNode([2,1,5]) => [5,5,0]",
      "nextGreaterNode([2,7,4,3,5]) => [7,0,5,5,0]",
    ],
    constraints: ["1 <= list length <= 10000", "1 <= node value <= 10^9"],
    functionName: "nextGreaterNode",
    starterCode: `function nextGreaterNode(arr) {\n  // Find next greater element for each node\n}`,
    testCases: [
      { input: [[2, 1, 5]], expected: [5, 5, 0], label: "[2,1,5]" },
      { input: [[2, 7, 4, 3, 5]], expected: [7, 0, 5, 5, 0], label: "[2,7,4,3,5]" },
      { input: [[1, 7, 5, 1, 9, 2, 5, 1]], expected: [7, 9, 9, 9, 0, 5, 0, 0], label: "longer list" },
      { input: [[3]], expected: [0], label: "[3]" },
    ],
  },
  {
    id: "ll-double-value",
    title: "Double a Number in Linked List",
    difficulty: "easy",
    category: "Linked Lists",
    description:
      "Level 7-upper-beginner. Given an array representing digits of a number (head = most significant digit), double the number and return the result as an array. Handle carry properly.",
    examples: [
      "doubleNumber([1,8,9]) => [3,7,8]",
      "doubleNumber([9,9,9]) => [1,9,9,8]",
    ],
    constraints: ["1 <= list length <= 100", "Digits 0-9", "No leading zeros except 0 itself"],
    functionName: "doubleNumber",
    starterCode: `function doubleNumber(arr) {\n  // Double the number represented by the linked list\n}`,
    testCases: [
      { input: [[1, 8, 9]], expected: [3, 7, 8], label: "189*2=378" },
      { input: [[9, 9, 9]], expected: [1, 9, 9, 8], label: "999*2=1998" },
      { input: [[0]], expected: [0], label: "0*2=0" },
      { input: [[3, 4, 5, 6]], expected: [6, 9, 1, 2], label: "3456*2=6912" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 8 - PRE-INTERMEDIATE
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-cycle-start",
    title: "Find Cycle Start Node",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 8-pre-intermediate. Given an array and a cycleIndex where the tail connects back, return the value at the start of the cycle. Use Floyd's algorithm to detect and find the cycle start. Return -1 if no cycle.",
    examples: [
      "cycleStart([3,2,0,-4], 1) => 2  // cycle starts at index 1, value 2",
      "cycleStart([1,2], -1) => -1",
    ],
    constraints: ["0 <= list length <= 10000"],
    functionName: "cycleStart",
    starterCode: `function cycleStart(arr, cycleIndex) {\n  // Find value at start of cycle using Floyd's\n}`,
    testCases: [
      { input: [[3, 2, 0, -4], 1], expected: 2, label: "cycle at index 1" },
      { input: [[1, 2], -1], expected: -1, label: "no cycle" },
      { input: [[1], 0], expected: 1, label: "self cycle" },
      { input: [[1, 2, 3, 4, 5], 2], expected: 3, label: "cycle at index 2" },
    ],
  },
  {
    id: "ll-copy-list-random",
    title: "Copy List with Random Pointer",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 8-pre-intermediate. Given an array of [value, randomIndex] pairs representing a linked list where each node has a random pointer, return a deep copy as the same format. randomIndex is the index of the node the random pointer points to, or -1 for null.",
    examples: [
      "copyRandomList([[7,-1],[13,0],[11,4],[10,2],[1,0]]) => [[7,-1],[13,0],[11,4],[10,2],[1,0]]",
    ],
    constraints: ["0 <= list length <= 1000", "-1 <= randomIndex < list length"],
    functionName: "copyRandomList",
    starterCode: `function copyRandomList(nodes) {\n  // Deep copy linked list with random pointers\n  // Input: array of [value, randomIndex] pairs\n}`,
    testCases: [
      {
        input: [[[7, -1], [13, 0], [11, 4], [10, 2], [1, 0]]],
        expected: [[7, -1], [13, 0], [11, 4], [10, 2], [1, 0]],
        label: "5 nodes with random pointers",
      },
      { input: [[[1, 1], [2, 0]]], expected: [[1, 1], [2, 0]], label: "2 nodes mutual random" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[[3, -1]]], expected: [[3, -1]], label: "single node" },
    ],
  },
  {
    id: "ll-flatten-multilevel",
    title: "Flatten Multilevel Doubly Linked List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 8-pre-intermediate. Given a nested array representing a multilevel linked list (sub-arrays represent child lists), flatten it into a single-level array. When a node has a child, the child list is inserted between the node and its next.",
    examples: [
      "flattenMultilevel([1,2,[3,4,[5,6],7],8]) => [1,2,3,4,5,6,7,8]",
    ],
    constraints: ["Total nodes <= 1000"],
    functionName: "flattenMultilevel",
    starterCode: `function flattenMultilevel(arr) {\n  // Flatten nested array representing multilevel list\n}`,
    testCases: [
      { input: [[1, 2, [3, 4, [5, 6], 7], 8]], expected: [1, 2, 3, 4, 5, 6, 7, 8], label: "3 levels" },
      { input: [[1, [2, [3]]]], expected: [1, 2, 3], label: "chain of children" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "no children" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-insertion-sort",
    title: "Insertion Sort List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 8-pre-intermediate. Sort a linked list using insertion sort. Given an array, simulate linked list insertion sort and return the sorted array.",
    examples: [
      "insertionSortList([4,2,1,3]) => [1,2,3,4]",
      "insertionSortList([-1,5,3,4,0]) => [-1,0,3,4,5]",
    ],
    constraints: ["0 <= list length <= 5000"],
    functionName: "insertionSortList",
    starterCode: `function insertionSortList(arr) {\n  // Sort using insertion sort on linked list\n}`,
    testCases: [
      { input: [[4, 2, 1, 3]], expected: [1, 2, 3, 4], label: "[4,2,1,3]" },
      { input: [[-1, 5, 3, 4, 0]], expected: [-1, 0, 3, 4, 5], label: "[-1,5,3,4,0]" },
      { input: [[]], expected: [], label: "[]" },
      { input: [[1]], expected: [1], label: "[1]" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 9 - INTERMEDIATE-PLUS
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-sort-list-mergesort",
    title: "Sort List (Merge Sort)",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 9-intermediate-plus. Sort a linked list in O(n log n) time using merge sort. Given an array, implement merge sort as if operating on a linked list (find middle, split, merge). Return the sorted array.",
    examples: [
      "sortList([4,2,1,3]) => [1,2,3,4]",
      "sortList([-1,5,3,4,0]) => [-1,0,3,4,5]",
    ],
    constraints: ["0 <= list length <= 50000"],
    functionName: "sortList",
    starterCode: `function sortList(arr) {\n  // Sort using merge sort on linked list\n}`,
    testCases: [
      { input: [[4, 2, 1, 3]], expected: [1, 2, 3, 4], label: "[4,2,1,3]" },
      { input: [[-1, 5, 3, 4, 0]], expected: [-1, 0, 3, 4, 5], label: "[-1,5,3,4,0]" },
      { input: [[]], expected: [], label: "[]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[3, 1, 2, 3, 1]], expected: [1, 1, 2, 3, 3], label: "with duplicates" },
    ],
  },
  {
    id: "ll-split-into-parts",
    title: "Split Linked List in Parts",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 9-intermediate-plus. Given an array representing a linked list and k, split it into k consecutive parts. The size of each part should be as equal as possible. Earlier parts should be at most 1 node larger. Return an array of arrays.",
    examples: [
      "splitListParts([1,2,3], 5) => [[1],[2],[3],[],[]]",
      "splitListParts([1,2,3,4,5,6,7,8,9,10], 3) => [[1,2,3,4],[5,6,7],[8,9,10]]",
    ],
    constraints: ["0 <= list length <= 1000", "1 <= k <= 50"],
    functionName: "splitListParts",
    starterCode: `function splitListParts(arr, k) {\n  // Split into k parts as evenly as possible\n}`,
    testCases: [
      { input: [[1, 2, 3], 5], expected: [[1], [2], [3], [], []], label: "3 nodes, 5 parts" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3], expected: [[1, 2, 3, 4], [5, 6, 7], [8, 9, 10]], label: "10 nodes, 3 parts" },
      { input: [[], 3], expected: [[], [], []], label: "empty, 3 parts" },
      { input: [[1, 2, 3, 4], 2], expected: [[1, 2], [3, 4]], label: "even split" },
    ],
  },
  {
    id: "ll-reverse-between",
    title: "Reverse Linked List Between Positions",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 9-intermediate-plus. Given an array representing a linked list and two positions left and right (1-indexed), reverse the nodes between those positions inclusive. Return the resulting array.",
    examples: [
      "reverseBetween([1,2,3,4,5], 2, 4) => [1,4,3,2,5]",
    ],
    constraints: ["1 <= left <= right <= list length"],
    functionName: "reverseBetween",
    starterCode: `function reverseBetween(arr, left, right) {\n  // Reverse nodes from position left to right\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2, 4], expected: [1, 4, 3, 2, 5], label: "reverse 2-4" },
      { input: [[5], 1, 1], expected: [5], label: "single element" },
      { input: [[1, 2, 3, 4, 5], 1, 5], expected: [5, 4, 3, 2, 1], label: "reverse all" },
      { input: [[1, 2, 3], 1, 2], expected: [2, 1, 3], label: "reverse first two" },
    ],
  },
  {
    id: "ll-swap-nodes-at-k",
    title: "Swap Nodes at kth Positions",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 9-intermediate-plus. Given an array representing a linked list and k, swap the values of the kth node from the beginning and the kth node from the end (1-indexed). Return the resulting array.",
    examples: [
      "swapNodes([1,2,3,4,5], 2) => [1,4,3,2,5]",
    ],
    constraints: ["1 <= k <= list length"],
    functionName: "swapNodes",
    starterCode: `function swapNodes(arr, k) {\n  // Swap kth from start with kth from end\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [1, 4, 3, 2, 5], label: "k=2" },
      { input: [[7, 9, 6, 6, 7, 8, 3, 0, 9, 5], 5], expected: [7, 9, 6, 6, 8, 7, 3, 0, 9, 5], label: "k=5" },
      { input: [[1], 1], expected: [1], label: "single node k=1" },
      { input: [[1, 2], 1], expected: [2, 1], label: "swap first and last" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 10 - COMPETENT
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-reverse-k-group",
    title: "Reverse Nodes in k-Group",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 10-competent. Given an array representing a linked list and an integer k, reverse every k nodes. If the number of remaining nodes is less than k, leave them as is.",
    examples: [
      "reverseKGroup([1,2,3,4,5], 2) => [2,1,4,3,5]",
      "reverseKGroup([1,2,3,4,5], 3) => [3,2,1,4,5]",
    ],
    constraints: ["1 <= k <= list length", "1 <= list length <= 5000"],
    functionName: "reverseKGroup",
    starterCode: `function reverseKGroup(arr, k) {\n  // Reverse every k nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [2, 1, 4, 3, 5], label: "k=2" },
      { input: [[1, 2, 3, 4, 5], 3], expected: [3, 2, 1, 4, 5], label: "k=3" },
      { input: [[1, 2, 3, 4, 5], 1], expected: [1, 2, 3, 4, 5], label: "k=1" },
      { input: [[1, 2, 3, 4], 4], expected: [4, 3, 2, 1], label: "k=length" },
      { input: [[1, 2, 3, 4, 5, 6], 3], expected: [3, 2, 1, 6, 5, 4], label: "k=3, exact" },
    ],
  },
  {
    id: "ll-lru-cache",
    title: "LRU Cache with Linked List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 10-competent. Implement an LRU cache using a doubly linked list and hash map. Given a capacity and an array of operations [op, key, value?], execute them. 'put' inserts/updates. 'get' returns value or -1. Return an array of results (null for put, value for get).",
    examples: [
      "lruCache(2, [['put',1,1],['put',2,2],['get',1],['put',3,3],['get',2]]) => [null,null,1,null,-1]",
    ],
    constraints: ["1 <= capacity <= 100"],
    functionName: "lruCache",
    starterCode: `function lruCache(capacity, ops) {\n  // Implement LRU cache, return results array\n}`,
    testCases: [
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, 1, null, -1, 3],
        label: "basic LRU",
      },
      {
        input: [1, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["get", 2]]],
        expected: [null, null, -1, 2],
        label: "capacity 1",
      },
      {
        input: [2, [["put", 1, 1], ["get", 1], ["put", 2, 2], ["put", 3, 3], ["get", 1]]],
        expected: [null, 1, null, null, -1],
        label: "access refreshes",
      },
      {
        input: [2, [["put", 1, 10], ["put", 1, 20], ["get", 1]]],
        expected: [null, null, 20],
        label: "update value",
      },
    ],
  },
  {
    id: "ll-merge-in-between",
    title: "Merge In Between Linked Lists",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 10-competent. Given two arrays (list1 and list2) and integers a and b, remove nodes from index a to b (inclusive, 0-indexed) in list1 and insert list2 in their place. Return the resulting array.",
    examples: [
      "mergeInBetween([0,1,2,3,4,5], 3, 4, [100,101,102]) => [0,1,2,100,101,102,5]",
    ],
    constraints: ["3 <= list1 length <= 10000", "1 <= list2 length <= 10000"],
    functionName: "mergeInBetween",
    starterCode: `function mergeInBetween(list1, a, b, list2) {\n  // Remove list1[a..b], insert list2 there\n}`,
    testCases: [
      {
        input: [[0, 1, 2, 3, 4, 5], 3, 4, [100, 101, 102]],
        expected: [0, 1, 2, 100, 101, 102, 5],
        label: "remove indices 3-4",
      },
      {
        input: [[0, 1, 2, 3, 4, 5, 6], 2, 5, [100, 101]],
        expected: [0, 1, 100, 101, 6],
        label: "remove indices 2-5",
      },
      {
        input: [[0, 1, 2], 1, 1, [10, 20, 30]],
        expected: [0, 10, 20, 30, 2],
        label: "remove single node",
      },
    ],
  },
  {
    id: "ll-remove-nodes-greater-right",
    title: "Remove Nodes With Greater Right",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 10-competent. Given an array representing a linked list, remove every node that has a node with a strictly greater value to its right. Return the resulting array.",
    examples: [
      "removeGreaterRight([5,2,13,3,8]) => [13,8]",
      "removeGreaterRight([1,1,1,1]) => [1,1,1,1]",
    ],
    constraints: ["1 <= list length <= 10000"],
    functionName: "removeGreaterRight",
    starterCode: `function removeGreaterRight(arr) {\n  // Remove nodes that have a greater node to their right\n}`,
    testCases: [
      { input: [[5, 2, 13, 3, 8]], expected: [13, 8], label: "[5,2,13,3,8]" },
      { input: [[1, 1, 1, 1]], expected: [1, 1, 1, 1], label: "all equal" },
      { input: [[5, 4, 3, 2, 1]], expected: [5, 4, 3, 2, 1], label: "descending" },
      { input: [[1, 2, 3, 4, 5]], expected: [5], label: "ascending" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 11 - PROFICIENT
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-sort-0-1-2",
    title: "Sort Linked List of 0s, 1s, 2s",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 11-proficient. Given an array representing a linked list containing only 0s, 1s, and 2s, sort it in a single pass. Do not simply count occurrences; simulate three separate lists and merge them.",
    examples: [
      "sort012([1,2,0,1,0,2,1]) => [0,0,1,1,1,2,2]",
    ],
    constraints: ["1 <= list length <= 10000", "Values are 0, 1, or 2"],
    functionName: "sort012",
    starterCode: `function sort012(arr) {\n  // Sort list containing only 0, 1, 2 using three-way partition\n}`,
    testCases: [
      { input: [[1, 2, 0, 1, 0, 2, 1]], expected: [0, 0, 1, 1, 1, 2, 2], label: "mixed" },
      { input: [[2, 2, 1, 1, 0, 0]], expected: [0, 0, 1, 1, 2, 2], label: "reverse sorted" },
      { input: [[0, 0, 0]], expected: [0, 0, 0], label: "all zeros" },
      { input: [[2, 1, 0]], expected: [0, 1, 2], label: "[2,1,0]" },
    ],
  },
  {
    id: "ll-flatten-sorted",
    title: "Flatten a Sorted Multi-Level List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 11-proficient. Given an array of sorted arrays (each representing a linked list with a 'down' pointer), flatten them into a single sorted array. Each sub-array is sorted. Merge all into one sorted result.",
    examples: [
      "flattenSorted([[5,7,8,30],[10,20],[19,22,50],[28,35,40,45]]) => [5,7,8,10,19,20,22,28,30,35,40,45,50]",
    ],
    constraints: ["Total nodes <= 10000", "Each sub-list is sorted"],
    functionName: "flattenSorted",
    starterCode: `function flattenSorted(lists) {\n  // Flatten multiple sorted lists into one sorted list\n}`,
    testCases: [
      {
        input: [[[5, 7, 8, 30], [10, 20], [19, 22, 50], [28, 35, 40, 45]]],
        expected: [5, 7, 8, 10, 19, 20, 22, 28, 30, 35, 40, 45, 50],
        label: "4 sorted lists",
      },
      { input: [[[1, 2], [3, 4]]], expected: [1, 2, 3, 4], label: "2 lists" },
      { input: [[[1]]], expected: [1], label: "single element" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-add-one",
    title: "Add One to Linked List Number",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 11-proficient. Given an array where each element is a digit (0-9) representing a number (head = most significant digit), add 1 to it. Handle carries. Return the result as an array.",
    examples: [
      "addOne([1,2,3]) => [1,2,4]",
      "addOne([9,9,9]) => [1,0,0,0]",
    ],
    constraints: ["1 <= list length <= 100", "Digits 0-9"],
    functionName: "addOne",
    starterCode: `function addOne(arr) {\n  // Add 1 to the number represented by linked list\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [1, 2, 4], label: "123+1=124" },
      { input: [[9, 9, 9]], expected: [1, 0, 0, 0], label: "999+1=1000" },
      { input: [[0]], expected: [1], label: "0+1=1" },
      { input: [[1, 9, 9]], expected: [2, 0, 0], label: "199+1=200" },
      { input: [[9]], expected: [1, 0], label: "9+1=10" },
    ],
  },
  {
    id: "ll-pairwise-swap",
    title: "Pairwise Swap Elements",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 11-proficient. Given an array representing a linked list, swap values of every two adjacent nodes (swap the data, not the nodes). If the list has odd length, the last element stays.",
    examples: [
      "pairwiseSwap([1,2,3,4,5,6]) => [2,1,4,3,6,5]",
    ],
    constraints: ["0 <= list length <= 10000"],
    functionName: "pairwiseSwap",
    starterCode: `function pairwiseSwap(arr) {\n  // Swap values of every two adjacent nodes\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6]], expected: [2, 1, 4, 3, 6, 5], label: "even length" },
      { input: [[1, 2, 3, 4, 5]], expected: [2, 1, 4, 3, 5], label: "odd length" },
      { input: [[1]], expected: [1], label: "single" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 12 - SKILLED
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-circular-josephus",
    title: "Josephus Problem (Circular List)",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 12-skilled. N people stand in a circle. Starting from person 1, every kth person is eliminated until one remains. Use a circular linked list simulation. Return the position (1-indexed) of the survivor.",
    examples: [
      "josephus(7, 3) => 4",
      "josephus(5, 2) => 3",
    ],
    constraints: ["1 <= n <= 5000", "1 <= k <= 5000"],
    functionName: "josephus",
    starterCode: `function josephus(n, k) {\n  // Simulate Josephus problem with circular linked list\n}`,
    testCases: [
      { input: [7, 3], expected: 4, label: "n=7, k=3" },
      { input: [5, 2], expected: 3, label: "n=5, k=2" },
      { input: [1, 1], expected: 1, label: "n=1, k=1" },
      { input: [6, 1], expected: 6, label: "n=6, k=1" },
      { input: [10, 3], expected: 4, label: "n=10, k=3" },
    ],
  },
  {
    id: "ll-polynomial-addition",
    title: "Polynomial Addition using Linked Lists",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 12-skilled. Two polynomials are represented as arrays of [coefficient, exponent] pairs sorted by exponent in descending order. Add them and return the resulting polynomial (also sorted by exponent descending, no zero coefficients).",
    examples: [
      "addPolynomials([[5,2],[4,1],[2,0]], [[5,1],[5,0]]) => [[5,2],[9,1],[7,0]]",
    ],
    constraints: ["Exponents >= 0", "Polynomials sorted by exponent descending"],
    functionName: "addPolynomials",
    starterCode: `function addPolynomials(p1, p2) {\n  // Add two polynomials represented as linked lists\n}`,
    testCases: [
      {
        input: [[[5, 2], [4, 1], [2, 0]], [[5, 1], [5, 0]]],
        expected: [[5, 2], [9, 1], [7, 0]],
        label: "5x^2+4x+2 + 5x+5",
      },
      {
        input: [[[3, 3], [2, 1]], [[4, 3], [-2, 1], [1, 0]]],
        expected: [[7, 3], [1, 0]],
        label: "cancellation of x term",
      },
      { input: [[], [[1, 0]]], expected: [[1, 0]], label: "empty + constant" },
      { input: [[[1, 2]], [[-1, 2]]], expected: [], label: "cancel out" },
    ],
  },
  {
    id: "ll-clone-with-next-random",
    title: "Clone List with Next and Arbitrary Pointer",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 12-skilled. Given an array of [value, arbitraryIndex] pairs where arbitraryIndex points to any node in the list (or -1 for null), create a deep clone. Use the interleaving technique: insert cloned nodes between originals, set arbitrary pointers, then separate. Return the cloned list.",
    examples: [
      "cloneArbitraryList([[1,2],[2,0],[3,-1]]) => [[1,2],[2,0],[3,-1]]",
    ],
    constraints: ["0 <= list length <= 1000"],
    functionName: "cloneArbitraryList",
    starterCode: `function cloneArbitraryList(nodes) {\n  // Clone using interleaving technique\n}`,
    testCases: [
      {
        input: [[[1, 2], [2, 0], [3, -1]]],
        expected: [[1, 2], [2, 0], [3, -1]],
        label: "3 nodes",
      },
      { input: [[]], expected: [], label: "empty" },
      { input: [[[5, 0]]], expected: [[5, 0]], label: "self-referencing" },
      {
        input: [[[1, 3], [2, -1], [3, 0], [4, 1]]],
        expected: [[1, 3], [2, -1], [3, 0], [4, 1]],
        label: "4 nodes",
      },
    ],
  },
  {
    id: "ll-reverse-alternate-k",
    title: "Reverse Alternate K Nodes",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 12-skilled. Given an array representing a linked list and k, reverse the first k nodes, then skip the next k nodes, then reverse the next k, and so on. Return the resulting array.",
    examples: [
      "reverseAlternateK([1,2,3,4,5,6,7,8], 3) => [3,2,1,4,5,6,8,7]",
    ],
    constraints: ["1 <= k <= list length"],
    functionName: "reverseAlternateK",
    starterCode: `function reverseAlternateK(arr, k) {\n  // Reverse first k, skip next k, repeat\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7, 8], 3], expected: [3, 2, 1, 4, 5, 6, 8, 7], label: "k=3, 8 nodes" },
      { input: [[1, 2, 3, 4, 5, 6], 2], expected: [2, 1, 3, 4, 6, 5], label: "k=2, 6 nodes" },
      { input: [[1, 2, 3], 1], expected: [1, 2, 3], label: "k=1" },
      { input: [[1, 2, 3, 4], 4], expected: [4, 3, 2, 1], label: "k=length" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 13 - ADVANCED-BEGINNER
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-merge-k-sorted",
    title: "Merge K Sorted Lists",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 13-advanced-beginner. Given an array of k sorted arrays (each representing a sorted linked list), merge them into one sorted array. Use a divide-and-conquer approach or priority queue simulation.",
    examples: [
      "mergeKSorted([[1,4,5],[1,3,4],[2,6]]) => [1,1,2,3,4,4,5,6]",
    ],
    constraints: ["0 <= k <= 10000", "Total nodes <= 10000"],
    functionName: "mergeKSorted",
    starterCode: `function mergeKSorted(lists) {\n  // Merge k sorted linked lists\n}`,
    testCases: [
      {
        input: [[[1, 4, 5], [1, 3, 4], [2, 6]]],
        expected: [1, 1, 2, 3, 4, 4, 5, 6],
        label: "3 sorted lists",
      },
      { input: [[]], expected: [], label: "empty array of lists" },
      { input: [[[1]]], expected: [1], label: "single list" },
      {
        input: [[[1, 2], [3, 4], [5, 6], [7, 8]]],
        expected: [1, 2, 3, 4, 5, 6, 7, 8],
        label: "4 non-overlapping lists",
      },
      { input: [[[], []]], expected: [], label: "two empty lists" },
    ],
  },
  {
    id: "ll-multiply-two-numbers",
    title: "Multiply Two Numbers as Linked Lists",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 13-advanced-beginner. Two numbers are represented as arrays of digits (head = most significant). Multiply them and return the product as an array of digits. Handle large numbers that exceed JS number precision.",
    examples: [
      "multiplyLists([1,2,3], [4,5,6]) => [5,6,0,8,8]  // 123 * 456 = 56088",
    ],
    constraints: ["1 <= list length <= 50", "Digits 0-9"],
    functionName: "multiplyLists",
    starterCode: `function multiplyLists(l1, l2) {\n  // Multiply two numbers represented as linked lists\n}`,
    testCases: [
      { input: [[1, 2, 3], [4, 5, 6]], expected: [5, 6, 0, 8, 8], label: "123*456=56088" },
      { input: [[0], [9, 9, 9]], expected: [0], label: "0*999=0" },
      { input: [[2], [3]], expected: [6], label: "2*3=6" },
      { input: [[9, 9], [9, 9]], expected: [9, 8, 0, 1], label: "99*99=9801" },
    ],
  },
  {
    id: "ll-subtract-two-numbers",
    title: "Subtract Two Numbers as Linked Lists",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 13-advanced-beginner. Two non-negative numbers are represented as arrays of digits (head = most significant). Subtract the smaller from the larger. Return the result as an array with no leading zeros.",
    examples: [
      "subtractLists([7,8,9], [4,5,6]) => [3,3,3]  // 789 - 456 = 333",
      "subtractLists([1,0,0,0], [1]) => [9,9,9]  // 1000 - 1 = 999",
    ],
    constraints: ["1 <= list length <= 100", "Digits 0-9"],
    functionName: "subtractLists",
    starterCode: `function subtractLists(l1, l2) {\n  // Subtract smaller from larger\n}`,
    testCases: [
      { input: [[7, 8, 9], [4, 5, 6]], expected: [3, 3, 3], label: "789-456=333" },
      { input: [[1, 0, 0, 0], [1]], expected: [9, 9, 9], label: "1000-1=999" },
      { input: [[5], [5]], expected: [0], label: "5-5=0" },
      { input: [[1, 0, 0], [9, 9]], expected: [1], label: "100-99=1" },
    ],
  },
  {
    id: "ll-rearrange-even-odd-values",
    title: "Rearrange Even and Odd Values",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 13-advanced-beginner. Given an array representing a linked list of integers, rearrange it so all even values come before all odd values. Maintain relative order within even and odd groups.",
    examples: [
      "rearrangeEvenOdd([17,15,8,12,10,5,4,1,7,6]) => [8,12,10,4,6,17,15,5,1,7]",
    ],
    constraints: ["0 <= list length <= 10000"],
    functionName: "rearrangeEvenOdd",
    starterCode: `function rearrangeEvenOdd(arr) {\n  // Even values first, then odd values, preserving order\n}`,
    testCases: [
      {
        input: [[17, 15, 8, 12, 10, 5, 4, 1, 7, 6]],
        expected: [8, 12, 10, 4, 6, 17, 15, 5, 1, 7],
        label: "mixed even/odd",
      },
      { input: [[1, 3, 5]], expected: [1, 3, 5], label: "all odd" },
      { input: [[2, 4, 6]], expected: [2, 4, 6], label: "all even" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 14 - ADVANCED
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-flatten-bst-to-list",
    title: "Flatten BST to Sorted Linked List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 14-advanced. Given an array representing a BST in level-order (null for missing nodes), flatten it into a sorted linked list (array) using in-order traversal.",
    examples: [
      "flattenBST([5,3,7,2,4,6,8]) => [2,3,4,5,6,7,8]",
    ],
    constraints: ["0 <= nodes <= 5000", "null represents missing nodes"],
    functionName: "flattenBST",
    starterCode: `function flattenBST(levelOrder) {\n  // Convert level-order BST to sorted linked list\n}`,
    testCases: [
      { input: [[5, 3, 7, 2, 4, 6, 8]], expected: [2, 3, 4, 5, 6, 7, 8], label: "complete BST" },
      { input: [[1]], expected: [1], label: "single node" },
      { input: [[2, 1, 3]], expected: [1, 2, 3], label: "3 nodes" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-detect-and-remove-cycle",
    title: "Detect and Remove Cycle",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 14-advanced. Given an array and a cycleIndex, build a linked list with a cycle. Detect the cycle, remove it (make the tail point to null), and return the resulting list as an array. If no cycle, return the array as is.",
    examples: [
      "detectAndRemoveCycle([1,2,3,4,5], 2) => [1,2,3,4,5]",
      "detectAndRemoveCycle([1,2,3], -1) => [1,2,3]",
    ],
    constraints: ["0 <= list length <= 10000"],
    functionName: "detectAndRemoveCycle",
    starterCode: `function detectAndRemoveCycle(arr, cycleIndex) {\n  // Detect cycle, remove it, return clean list\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 4, 5], label: "cycle at 2" },
      { input: [[1, 2, 3], -1], expected: [1, 2, 3], label: "no cycle" },
      { input: [[1], 0], expected: [1], label: "self cycle" },
      { input: [[1, 2, 3, 4], 0], expected: [1, 2, 3, 4], label: "cycle at head" },
    ],
  },
  {
    id: "ll-zigzag-list",
    title: "Zigzag Linked List",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 14-advanced. Given an array representing a linked list, rearrange it in zigzag fashion: a < b > c < d > e < f ... The first element should be less than the second, second greater than third, and so on alternating. Only swap adjacent elements.",
    examples: [
      "zigzagList([4,3,7,8,6,2,1]) => [3,7,4,8,2,6,1]",
    ],
    constraints: ["1 <= list length <= 10000"],
    functionName: "zigzagList",
    starterCode: `function zigzagList(arr) {\n  // Rearrange so arr[0] < arr[1] > arr[2] < arr[3] ...\n}`,
    testCases: [
      {
        input: [[4, 3, 7, 8, 6, 2, 1]],
        expected: [3, 7, 4, 8, 2, 6, 1],
        label: "[4,3,7,8,6,2,1]",
      },
      { input: [[1, 2, 3, 4]], expected: [1, 3, 2, 4], label: "[1,2,3,4]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[2, 1]], expected: [1, 2], label: "[2,1]" },
    ],
  },
  {
    id: "ll-rotate-block",
    title: "Rotate Linked List in Blocks",
    difficulty: "medium",
    category: "Linked Lists",
    description:
      "Level 14-advanced. Given an array representing a linked list, an integer k (block size), and d (rotation amount), divide into blocks of size k and rotate each block left by d positions. Last incomplete block is rotated by d % block_length.",
    examples: [
      "rotateBlocks([1,2,3,4,5,6,7,8], 3, 1) => [2,3,1,5,6,4,8,7]",
    ],
    constraints: ["1 <= k, d <= list length"],
    functionName: "rotateBlocks",
    starterCode: `function rotateBlocks(arr, k, d) {\n  // Rotate each block of k elements left by d\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7, 8], 3, 1], expected: [2, 3, 1, 5, 6, 4, 8, 7], label: "k=3, d=1" },
      { input: [[1, 2, 3, 4, 5, 6], 3, 2], expected: [3, 1, 2, 6, 4, 5], label: "k=3, d=2" },
      { input: [[1, 2, 3, 4], 2, 1], expected: [2, 1, 4, 3], label: "k=2, d=1" },
      { input: [[1, 2, 3], 3, 0], expected: [1, 2, 3], label: "d=0, no rotation" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 15 - HARD
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-skip-list-search",
    title: "Skip List Search Simulation",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 15-hard. Simulate a simplified skip list. Given a sorted array of values and an array of queries, for each query return the number of comparisons needed to find the value using a skip list with express lanes at every 2nd element. Return an array of comparison counts. If value not found, return the comparisons made until determining absence.",
    examples: [
      "skipListSearch([1,3,5,7,9,11,13,15], [7,4]) => [4,4]",
    ],
    constraints: ["Array is sorted", "1 <= array length <= 10000"],
    functionName: "skipListSearch",
    starterCode: `function skipListSearch(sorted, queries) {\n  // Simulate skip list search, return comparison counts\n}`,
    testCases: [
      {
        input: [[1, 3, 5, 7, 9, 11, 13, 15], [7, 4]],
        expected: [4, 4],
        label: "basic skip list",
      },
      {
        input: [[1, 2, 3, 4, 5, 6, 7, 8], [1]],
        expected: [1],
        label: "find first element",
      },
      {
        input: [[1, 2, 3, 4, 5, 6, 7, 8], [8]],
        expected: [5],
        label: "find last element",
      },
      {
        input: [[2, 4, 6, 8], [1, 5, 9]],
        expected: [1, 2, 3],
        label: "missing elements",
      },
    ],
  },
  {
    id: "ll-flatten-list-iterator",
    title: "Flatten Nested List Iterator",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 15-hard. Given a nested list structure (arrays within arrays), implement an iterator that returns elements one by one in order. Return all elements as a flat array. The nesting can be arbitrarily deep.",
    examples: [
      "flattenIterator([[1,[4,[6]]],2,[3]]) => [1,4,6,2,3]",
    ],
    constraints: ["Total elements <= 10000", "Nesting depth <= 50"],
    functionName: "flattenIterator",
    starterCode: `function flattenIterator(nestedList) {\n  // Implement iterator over nested list using linked list of iterators\n}`,
    testCases: [
      { input: [[[1, [4, [6]]], 2, [3]]], expected: [1, 4, 6, 2, 3], label: "nested" },
      { input: [[[1, 2, 3]]], expected: [1, 2, 3], label: "flat" },
      { input: [[[[[[1]]]]]], expected: [1], label: "deeply nested" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-sort-biotonic",
    title: "Sort Biotonic Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 15-hard. A biotonic linked list first increases then decreases. Given such an array, sort it in O(n) time by splitting at the peak, reversing the decreasing part, and merging the two sorted halves.",
    examples: [
      "sortBiotonic([1,3,5,7,6,4,2]) => [1,2,3,4,5,6,7]",
    ],
    constraints: ["1 <= list length <= 10000", "List is biotonic (increases then decreases)"],
    functionName: "sortBiotonic",
    starterCode: `function sortBiotonic(arr) {\n  // Sort biotonic list: split, reverse decreasing, merge\n}`,
    testCases: [
      { input: [[1, 3, 5, 7, 6, 4, 2]], expected: [1, 2, 3, 4, 5, 6, 7], label: "peak at 7" },
      { input: [[1, 5, 3]], expected: [1, 3, 5], label: "small biotonic" },
      { input: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5], label: "only increasing" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "only decreasing" },
    ],
  },
  {
    id: "ll-merge-sort-doubly",
    title: "Merge Sort Doubly Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 15-hard. Implement merge sort for a doubly linked list. Given an array, sort it using merge sort while maintaining the doubly linked list structure (simulated). Return the sorted array.",
    examples: [
      "mergeSortDoubly([10,1,5,3,8,7,2]) => [1,2,3,5,7,8,10]",
    ],
    constraints: ["0 <= list length <= 50000"],
    functionName: "mergeSortDoubly",
    starterCode: `function mergeSortDoubly(arr) {\n  // Merge sort on doubly linked list\n}`,
    testCases: [
      { input: [[10, 1, 5, 3, 8, 7, 2]], expected: [1, 2, 3, 5, 7, 8, 10], label: "7 elements" },
      { input: [[3, 1, 2]], expected: [1, 2, 3], label: "3 elements" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1]], expected: [1], label: "single" },
      { input: [[5, 5, 3, 3, 1, 1]], expected: [1, 1, 3, 3, 5, 5], label: "duplicates" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 16 - EXPERT
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-polynomial-multiply",
    title: "Polynomial Multiplication via Linked Lists",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 16-expert. Two polynomials are represented as arrays of [coefficient, exponent] pairs sorted by exponent descending. Multiply them and return the product polynomial (sorted by exponent descending, no zero coefficients).",
    examples: [
      "multiplyPolynomials([[3,2],[5,1],[6,0]], [[6,1],[8,0]]) => [[18,3],[54,2],[38,1],[48,0]]",
    ],
    constraints: ["Exponents >= 0", "Result combined and sorted"],
    functionName: "multiplyPolynomials",
    starterCode: `function multiplyPolynomials(p1, p2) {\n  // Multiply two polynomials represented as linked lists\n}`,
    testCases: [
      {
        input: [[[3, 2], [5, 1], [6, 0]], [[6, 1], [8, 0]]],
        expected: [[18, 3], [54, 2], [38, 1], [48, 0]],
        label: "(3x^2+5x+6)*(6x+8)",
      },
      {
        input: [[[1, 1]], [[1, 1]]],
        expected: [[1, 2]],
        label: "x * x = x^2",
      },
      {
        input: [[[2, 1], [3, 0]], [[4, 1], [-3, 0]]],
        expected: [[8, 2], [6, 1], [-9, 0]],
        label: "(2x+3)(4x-3)=8x^2+6x-9",
      },
      { input: [[], [[1, 0]]], expected: [], label: "empty * constant" },
    ],
  },
  {
    id: "ll-reverse-k-alternate-recursive",
    title: "Reverse K Nodes Alternately (Recursive)",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 16-expert. Given an array and k, reverse the first k nodes, skip the next k, reverse the next k, etc. Implement this recursively. Return the resulting array.",
    examples: [
      "reverseKAltRecursive([1,2,3,4,5,6,7,8,9,10], 3) => [3,2,1,4,5,6,9,8,7,10]",
    ],
    constraints: ["1 <= k <= list length"],
    functionName: "reverseKAltRecursive",
    starterCode: `function reverseKAltRecursive(arr, k) {\n  // Recursively reverse k, skip k, reverse k, ...\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3],
        expected: [3, 2, 1, 4, 5, 6, 9, 8, 7, 10],
        label: "k=3, 10 nodes",
      },
      { input: [[1, 2, 3, 4], 2], expected: [2, 1, 3, 4], label: "k=2, 4 nodes" },
      { input: [[1, 2, 3, 4, 5, 6], 1], expected: [1, 2, 3, 4, 5, 6], label: "k=1" },
      { input: [[1, 2], 2], expected: [2, 1], label: "k=length" },
    ],
  },
  {
    id: "ll-multilevel-sort",
    title: "Sort Multilevel Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 16-expert. Given a nested array representing a multilevel linked list (sub-arrays represent child lists), flatten it and sort the result. Each sub-array may contain further sub-arrays.",
    examples: [
      "sortMultilevel([5,[3,1],4,[2,6]]) => [1,2,3,4,5,6]",
    ],
    constraints: ["Total elements <= 10000"],
    functionName: "sortMultilevel",
    starterCode: `function sortMultilevel(arr) {\n  // Flatten multilevel list and sort\n}`,
    testCases: [
      { input: [[5, [3, 1], 4, [2, 6]]], expected: [1, 2, 3, 4, 5, 6], label: "mixed levels" },
      { input: [[[3, [2, [1]]]]], expected: [1, 2, 3], label: "deeply nested" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "already sorted flat" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-k-reverse-with-fill",
    title: "Reverse K-Groups with Zero Fill",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 16-expert. Given an array representing a linked list and k, reverse every k nodes. Unlike the standard problem, if the last group has fewer than k nodes, pad it with 0s to make it k nodes, then reverse. Return the result.",
    examples: [
      "reverseKFill([1,2,3,4,5], 3) => [3,2,1,0,5,4]",
    ],
    constraints: ["1 <= k", "1 <= list length <= 5000"],
    functionName: "reverseKFill",
    starterCode: `function reverseKFill(arr, k) {\n  // Reverse k-groups, pad last group with 0s if needed\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 3], expected: [3, 2, 1, 0, 5, 4], label: "k=3, 5 nodes" },
      { input: [[1, 2, 3, 4], 2], expected: [2, 1, 4, 3], label: "k=2, even" },
      { input: [[1, 2, 3], 4], expected: [0, 3, 2, 1], label: "k>length" },
      { input: [[1], 1], expected: [1], label: "k=1" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 17 - MASTER
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-xor-list-simulation",
    title: "XOR Linked List Simulation",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 17-master. Simulate an XOR linked list where each node stores XOR of previous and next addresses. Given an array of operations: ['insert', val] to insert at head, ['getAll'] to traverse and return all values, ['reverse'] to traverse in reverse. Return an array of results (null for insert, array for getAll/reverse).",
    examples: [
      "xorList([['insert',1],['insert',2],['insert',3],['getAll'],['reverse']]) => [null,null,null,[3,2,1],[1,2,3]]",
    ],
    constraints: ["Operations <= 10000"],
    functionName: "xorList",
    starterCode: `function xorList(ops) {\n  // Simulate XOR linked list operations\n}`,
    testCases: [
      {
        input: [[["insert", 1], ["insert", 2], ["insert", 3], ["getAll"], ["reverse"]]],
        expected: [null, null, null, [3, 2, 1], [1, 2, 3]],
        label: "insert and traverse",
      },
      {
        input: [[["getAll"]]],
        expected: [[]],
        label: "empty list",
      },
      {
        input: [[["insert", 5], ["getAll"]]],
        expected: [null, [5]],
        label: "single insert",
      },
      {
        input: [[["insert", 1], ["insert", 2], ["insert", 3], ["insert", 4], ["getAll"]]],
        expected: [null, null, null, null, [4, 3, 2, 1]],
        label: "4 inserts",
      },
    ],
  },
  {
    id: "ll-unrolled-list",
    title: "Unrolled Linked List Simulation",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 17-master. Simulate an unrolled linked list with a block size of k. Support insert(index, val) and getAll(). Each block holds up to k elements; when a block exceeds k, split it. Return results array (null for inserts, array for getAll).",
    examples: [
      "unrolledList(3, [['insert',0,1],['insert',1,2],['insert',2,3],['insert',3,4],['getAll']]) => [null,null,null,null,[1,2,3,4]]",
    ],
    constraints: ["1 <= k <= 100", "Operations <= 5000"],
    functionName: "unrolledList",
    starterCode: `function unrolledList(k, ops) {\n  // Simulate unrolled linked list with block size k\n}`,
    testCases: [
      {
        input: [3, [["insert", 0, 1], ["insert", 1, 2], ["insert", 2, 3], ["insert", 3, 4], ["getAll"]]],
        expected: [null, null, null, null, [1, 2, 3, 4]],
        label: "basic inserts",
      },
      {
        input: [2, [["insert", 0, 10], ["insert", 0, 20], ["insert", 0, 30], ["getAll"]]],
        expected: [null, null, null, [30, 20, 10]],
        label: "insert at head",
      },
      {
        input: [2, [["insert", 0, 1], ["insert", 1, 3], ["insert", 1, 2], ["getAll"]]],
        expected: [null, null, null, [1, 2, 3]],
        label: "insert in middle",
      },
      {
        input: [4, [["getAll"]]],
        expected: [[]],
        label: "empty list",
      },
    ],
  },
  {
    id: "ll-k-way-merge-with-removal",
    title: "K-Way Merge with Duplicate Removal",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 17-master. Given k sorted arrays, merge them into a single sorted array with all duplicates removed. Simulate using linked list merge with a priority-queue-style approach.",
    examples: [
      "kWayMergeUnique([[1,3,5,7],[2,3,6,8],[1,4,5,9]]) => [1,2,3,4,5,6,7,8,9]",
    ],
    constraints: ["1 <= k <= 100", "Total elements <= 50000"],
    functionName: "kWayMergeUnique",
    starterCode: `function kWayMergeUnique(lists) {\n  // Merge k sorted lists, remove duplicates\n}`,
    testCases: [
      {
        input: [[[1, 3, 5, 7], [2, 3, 6, 8], [1, 4, 5, 9]]],
        expected: [1, 2, 3, 4, 5, 6, 7, 8, 9],
        label: "3 lists with dups",
      },
      {
        input: [[[1, 1, 1], [1, 1, 1]]],
        expected: [1],
        label: "all same",
      },
      {
        input: [[[1, 2], [3, 4], [5, 6]]],
        expected: [1, 2, 3, 4, 5, 6],
        label: "no duplicates",
      },
      { input: [[]], expected: [], label: "empty" },
    ],
  },
  {
    id: "ll-functional-list",
    title: "Functional Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 17-master. Implement a functional (immutable) linked list. Given an array of operations: ['cons', val] prepends, ['head'] returns head value, ['tail'] returns tail as array, ['map', fn] applies function string (e.g., 'x*2') to all elements and returns array, ['filter', fn] filters using predicate string. Return results.",
    examples: [
      "functionalList([['cons',1],['cons',2],['cons',3],['head'],['tail'],['map','x*2']]) => [null,null,null,3,[2,1],[6,4,2]]",
    ],
    constraints: ["Operations <= 1000"],
    functionName: "functionalList",
    starterCode: `function functionalList(ops) {\n  // Implement immutable functional linked list\n}`,
    testCases: [
      {
        input: [[["cons", 1], ["cons", 2], ["cons", 3], ["head"], ["tail"], ["map", "x*2"]]],
        expected: [null, null, null, 3, [2, 1], [6, 4, 2]],
        label: "cons, head, tail, map",
      },
      {
        input: [[["cons", 1], ["cons", 2], ["cons", 3], ["filter", "x>1"]]],
        expected: [null, null, null, [3, 2]],
        label: "filter",
      },
      {
        input: [[["head"]]],
        expected: [null],
        label: "head of empty",
      },
      {
        input: [[["cons", 5], ["map", "x+10"]]],
        expected: [null, [15]],
        label: "single element map",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 18 - GRANDMASTER
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-persistent-list",
    title: "Persistent Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 18-grandmaster. Implement a persistent (versioned) linked list. Operations: ['push', val] prepends and creates new version, ['pop'] removes head and creates new version, ['getVersion', v] returns version v as array. Version 0 is empty. Return results array.",
    examples: [
      "persistentList([['push',1],['push',2],['push',3],['getVersion',0],['getVersion',1],['getVersion',3],['pop'],['getVersion',4]]) => [null,null,null,[],[1],[3,2,1],null,[2,1]]",
    ],
    constraints: ["Operations <= 5000"],
    functionName: "persistentList",
    starterCode: `function persistentList(ops) {\n  // Implement persistent linked list with versioning\n}`,
    testCases: [
      {
        input: [[["push", 1], ["push", 2], ["push", 3], ["getVersion", 0], ["getVersion", 1], ["getVersion", 3], ["pop"], ["getVersion", 4]]],
        expected: [null, null, null, [], [1], [3, 2, 1], null, [2, 1]],
        label: "push, pop, versions",
      },
      {
        input: [[["getVersion", 0]]],
        expected: [[]],
        label: "empty version",
      },
      {
        input: [[["push", 10], ["push", 20], ["getVersion", 1], ["getVersion", 2]]],
        expected: [null, null, [10], [20, 10]],
        label: "two pushes",
      },
      {
        input: [[["push", 1], ["pop"], ["getVersion", 1], ["getVersion", 2]]],
        expected: [null, null, [1], []],
        label: "push then pop",
      },
    ],
  },
  {
    id: "ll-self-organizing-mtf",
    title: "Self-Organizing List (Move to Front)",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 18-grandmaster. Implement a self-organizing linked list using the Move-to-Front heuristic. Given an initial array and a sequence of accesses (values), after each access move the accessed element to the front. Return the final list state and the total number of comparisons (position of each accessed element, 1-indexed). Return [finalList, totalComparisons].",
    examples: [
      "selfOrganizingMTF([1,2,3,4], [4,1,4]) => [[4,1,2,3], 9]  // 4+3+2=9",
    ],
    constraints: ["All accesses are values present in the list"],
    functionName: "selfOrganizingMTF",
    starterCode: `function selfOrganizingMTF(initial, accesses) {\n  // Move-to-front self-organizing list\n  // Return [finalList, totalComparisons]\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4], [4, 1, 4]],
        expected: [[4, 1, 2, 3], 9],
        label: "basic MTF",
      },
      {
        input: [[1, 2, 3], [1, 1, 1]],
        expected: [[1, 2, 3], 3],
        label: "access head repeatedly",
      },
      {
        input: [[1, 2, 3, 4, 5], [5, 4, 3, 2, 1]],
        expected: [[1, 2, 3, 4, 5], 15],
        label: "reverse access",
      },
      {
        input: [[1, 2], [2, 2, 1, 1]],
        expected: [[1, 2], 5],
        label: "alternating access",
      },
    ],
  },
  {
    id: "ll-self-organizing-transpose",
    title: "Self-Organizing List (Transpose)",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 18-grandmaster. Implement a self-organizing linked list using the Transpose heuristic. On each access, swap the accessed element with the one preceding it (if it's not already at the front). Return [finalList, totalComparisons].",
    examples: [
      "selfOrganizingTranspose([1,2,3,4], [3,3,3]) => [[3,1,2,4], 8]",
    ],
    constraints: ["All accesses are values present in the list"],
    functionName: "selfOrganizingTranspose",
    starterCode: `function selfOrganizingTranspose(initial, accesses) {\n  // Transpose heuristic self-organizing list\n  // Return [finalList, totalComparisons]\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4], [3, 3, 3]],
        expected: [[3, 1, 2, 4], 8],
        label: "access 3 three times",
      },
      {
        input: [[1, 2, 3], [1, 1]],
        expected: [[1, 2, 3], 2],
        label: "access head",
      },
      {
        input: [[1, 2, 3, 4], [4]],
        expected: [[1, 2, 4, 3], 4],
        label: "access tail once",
      },
      {
        input: [[1, 2], [2, 2]],
        expected: [[2, 1], 3],
        label: "swap and access",
      },
    ],
  },
  {
    id: "ll-lfu-cache",
    title: "LFU Cache with Linked Lists",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 18-grandmaster. Implement an LFU (Least Frequently Used) cache using linked lists. Given capacity and operations array of ['put',key,val] or ['get',key], return results. get returns -1 if not found. When at capacity, evict the least frequently used (ties broken by LRU).",
    examples: [
      "lfuCache(2, [['put',1,1],['put',2,2],['get',1],['put',3,3],['get',2],['get',3]]) => [null,null,1,null,-1,3]",
    ],
    constraints: ["1 <= capacity <= 100"],
    functionName: "lfuCache",
    starterCode: `function lfuCache(capacity, ops) {\n  // Implement LFU cache\n}`,
    testCases: [
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, 1, null, -1, 3],
        label: "basic LFU",
      },
      {
        input: [1, [["put", 1, 1], ["get", 1], ["put", 2, 2], ["get", 1], ["get", 2]]],
        expected: [null, 1, null, -1, 2],
        label: "capacity 1",
      },
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 2], ["put", 3, 3], ["get", 1], ["get", 3]]],
        expected: [null, null, 2, null, -1, 3],
        label: "evict LFU (key 1)",
      },
      {
        input: [2, [["put", 1, 10], ["put", 1, 20], ["get", 1]]],
        expected: [null, null, 20],
        label: "update value",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 19 - LEGENDARY
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-lock-free-simulation",
    title: "Lock-Free List Simulation",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 19-legendary. Simulate a lock-free concurrent linked list. Given an array of concurrent operations (each is [threadId, op, val]), simulate CAS (compare-and-swap) insertions into a sorted list. Operations from different threads may conflict. If a CAS fails (another thread modified the same position), retry. Return the final sorted list and the total number of CAS retries.",
    examples: [
      "lockFreeList([[1,'insert',5],[2,'insert',3],[1,'insert',7],[2,'insert',1]]) => [[1,3,5,7], 0]",
    ],
    constraints: ["Operations <= 1000", "Values are integers"],
    functionName: "lockFreeList",
    starterCode: `function lockFreeList(ops) {\n  // Simulate lock-free sorted list with CAS\n  // Return [sortedList, casRetries]\n}`,
    testCases: [
      {
        input: [[[1, "insert", 5], [2, "insert", 3], [1, "insert", 7], [2, "insert", 1]]],
        expected: [[1, 3, 5, 7], 0],
        label: "no conflicts",
      },
      {
        input: [[[1, "insert", 5], [2, "insert", 5], [1, "insert", 3]]],
        expected: [[3, 5, 5], 0],
        label: "duplicate values",
      },
      {
        input: [[]],
        expected: [[], 0],
        label: "no operations",
      },
      {
        input: [[[1, "insert", 1], [1, "insert", 2], [1, "insert", 3]]],
        expected: [[1, 2, 3], 0],
        label: "single thread",
      },
    ],
  },
  {
    id: "ll-serialize-deserialize",
    title: "Serialize/Deserialize Complex Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 19-legendary. Given a linked list with next, random, and child pointers represented as an array of [value, randomIndex, childListOrNull], serialize it to a string and deserialize back. Return the deserialized structure. childList is itself an array of such triples, or null.",
    examples: [
      "serDeser([[1,2,null],[2,-1,[[5,-1,null]]],[3,0,null]]) => [[1,2,null],[2,-1,[[5,-1,null]]],[3,0,null]]",
    ],
    constraints: ["Total nodes <= 1000"],
    functionName: "serDeser",
    starterCode: `function serDeser(nodes) {\n  // Serialize to string, deserialize back\n  // Return the deserialized structure\n}`,
    testCases: [
      {
        input: [[[1, 2, null], [2, -1, [[5, -1, null]]], [3, 0, null]]],
        expected: [[1, 2, null], [2, -1, [[5, -1, null]]], [3, 0, null]],
        label: "3 nodes with child",
      },
      {
        input: [[[1, -1, null]]],
        expected: [[1, -1, null]],
        label: "single node",
      },
      {
        input: [[]],
        expected: [],
        label: "empty",
      },
      {
        input: [[[1, -1, [[2, -1, [[3, -1, null]]]]]]],
        expected: [[1, -1, [[2, -1, [[3, -1, null]]]]]],
        label: "deeply nested children",
      },
    ],
  },
  {
    id: "ll-sparse-matrix-list",
    title: "Sparse Matrix as Linked Lists",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 19-legendary. Represent two sparse matrices using linked lists of non-zero entries. Each entry is [row, col, value]. Given two sparse matrix representations and an operation ('add' or 'multiply') and dimensions [m, n, p], perform the operation and return the result as a sorted list of [row, col, value] entries.",
    examples: [
      "sparseMatrixOp([[0,0,1],[0,1,2]], [[0,0,3],[1,0,4]], 'add', [2,2]) => [[0,0,4],[0,1,2],[1,0,4]]",
    ],
    constraints: ["Dimensions <= 100", "Entries sorted by row then col"],
    functionName: "sparseMatrixOp",
    starterCode: `function sparseMatrixOp(m1, m2, op, dims) {\n  // Sparse matrix operation using linked lists\n}`,
    testCases: [
      {
        input: [[[0, 0, 1], [0, 1, 2]], [[0, 0, 3], [1, 0, 4]], "add", [2, 2]],
        expected: [[0, 0, 4], [0, 1, 2], [1, 0, 4]],
        label: "add 2x2",
      },
      {
        input: [[[0, 0, 1], [1, 1, 1]], [[0, 0, 1], [1, 1, 1]], "multiply", [2, 2, 2]],
        expected: [[0, 0, 1], [1, 1, 1]],
        label: "multiply identity-like",
      },
      {
        input: [[], [[0, 0, 5]], "add", [1, 1]],
        expected: [[0, 0, 5]],
        label: "add empty + non-empty",
      },
      {
        input: [[[0, 0, 2]], [[0, 0, 3]], "multiply", [1, 1, 1]],
        expected: [[0, 0, 6]],
        label: "multiply 1x1",
      },
    ],
  },
  {
    id: "ll-expression-list",
    title: "Expression Evaluation with Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 19-legendary. Given a mathematical expression as a linked list of tokens (numbers and operators as strings), evaluate it respecting operator precedence (* and / before + and -). Division is integer division (truncate toward zero). Return the result.",
    examples: [
      "evalExpression(['3','+','2','*','4','-','1']) => 10",
    ],
    constraints: ["Valid expression", "No parentheses", "1 <= tokens <= 100", "No division by zero"],
    functionName: "evalExpression",
    starterCode: `function evalExpression(tokens) {\n  // Evaluate expression using linked list traversal\n}`,
    testCases: [
      { input: [["3", "+", "2", "*", "4", "-", "1"]], expected: 10, label: "3+2*4-1=10" },
      { input: [["10", "/", "3"]], expected: 3, label: "10/3=3" },
      { input: [["2", "*", "3", "+", "4", "*", "5"]], expected: 26, label: "2*3+4*5=26" },
      { input: [["100"]], expected: 100, label: "single number" },
      { input: [["5", "-", "3", "-", "1"]], expected: 1, label: "5-3-1=1" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 20 - IMPOSSIBLE
  // ══════════════════════════════════════════════════════════════
  {
    id: "ll-blockchain-simulation",
    title: "Blockchain as Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 20-impossible. Simulate a simplified blockchain using a linked list. Each block has: index, timestamp, data, previousHash, and hash. Given an array of operations: ['addBlock', data] adds a block, ['validate'] returns true if chain is valid (each block's previousHash matches prior block's hash), ['tamper', index, newData] modifies a block's data (invalidating the chain). Use a simple hash: sum of all char codes mod 1000000007. Return results array.",
    examples: [
      "blockchain([['addBlock','tx1'],['addBlock','tx2'],['validate'],['tamper',1,'hacked'],['validate']]) => [null,null,true,null,false]",
    ],
    constraints: ["Operations <= 1000"],
    functionName: "blockchain",
    starterCode: `function blockchain(ops) {\n  // Simulate blockchain with linked list\n  // Hash = sum of charCodes of (index+timestamp+data+prevHash) mod 1000000007\n}`,
    testCases: [
      {
        input: [[["addBlock", "tx1"], ["addBlock", "tx2"], ["validate"], ["tamper", 1, "hacked"], ["validate"]]],
        expected: [null, null, true, null, false],
        label: "basic blockchain",
      },
      {
        input: [[["validate"]]],
        expected: [true],
        label: "only genesis block",
      },
      {
        input: [[["addBlock", "a"], ["addBlock", "b"], ["addBlock", "c"], ["validate"]]],
        expected: [null, null, null, true],
        label: "3 blocks valid",
      },
      {
        input: [[["addBlock", "data"], ["validate"]]],
        expected: [null, true],
        label: "single block valid",
      },
    ],
  },
  {
    id: "ll-dancing-links",
    title: "Dancing Links (DLX) - Exact Cover",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 20-impossible. Implement Knuth's Dancing Links (DLX) algorithm for the exact cover problem. Given a binary matrix (array of arrays of 0s and 1s), find a subset of rows such that each column has exactly one 1. Return the row indices of the solution (sorted), or [] if no solution exists.",
    examples: [
      "dancingLinks([[1,0,0,1,0,0,1],[1,0,0,1,0,0,0],[0,0,0,1,1,0,1],[0,0,1,0,1,1,0],[0,1,1,0,0,1,1],[0,1,0,0,0,0,1]]) => [1,3,5]",
    ],
    constraints: ["Matrix dimensions <= 50x50"],
    functionName: "dancingLinks",
    starterCode: `function dancingLinks(matrix) {\n  // Implement DLX exact cover algorithm\n  // Return sorted row indices of solution, or []\n}`,
    testCases: [
      {
        input: [[[1, 0, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1, 1], [0, 1, 0, 0, 0, 0, 1]]],
        expected: [1, 3, 5],
        label: "Knuth's example",
      },
      {
        input: [[[1, 0], [0, 1]]],
        expected: [0, 1],
        label: "identity matrix",
      },
      {
        input: [[[1, 1], [1, 0], [0, 1]]],
        expected: [0],
        label: "single row covers all",
      },
      {
        input: [[[1, 0], [1, 0]]],
        expected: [],
        label: "no solution",
      },
    ],
  },
  {
    id: "ll-undo-redo-system",
    title: "Undo/Redo System with Linked List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 20-impossible. Implement a full undo/redo system using a doubly linked list of states. Operations: ['execute', command] executes and pushes state, ['undo'] undoes last action, ['redo'] redoes last undone action, ['getState'] returns current state. Commands are: ['set', key, val], ['delete', key]. State is a key-value store (return as sorted array of [key, val] pairs). New executions after undo discard the redo history.",
    examples: [
      "undoRedo([['execute',['set','a',1]],['execute',['set','b',2]],['getState'],['undo'],['getState'],['redo'],['getState']]) => [null,null,[['a',1],['b',2]],null,[['a',1]],null,[['a',1],['b',2]]]",
    ],
    constraints: ["Operations <= 5000"],
    functionName: "undoRedo",
    starterCode: `function undoRedo(ops) {\n  // Implement undo/redo using doubly linked list of states\n}`,
    testCases: [
      {
        input: [[["execute", ["set", "a", 1]], ["execute", ["set", "b", 2]], ["getState"], ["undo"], ["getState"], ["redo"], ["getState"]]],
        expected: [null, null, [["a", 1], ["b", 2]], null, [["a", 1]], null, [["a", 1], ["b", 2]]],
        label: "set, undo, redo",
      },
      {
        input: [[["execute", ["set", "x", 10]], ["execute", ["delete", "x"]], ["getState"], ["undo"], ["getState"]]],
        expected: [null, null, [], null, [["x", 10]]],
        label: "delete and undo",
      },
      {
        input: [[["getState"]]],
        expected: [[]],
        label: "empty state",
      },
      {
        input: [[["execute", ["set", "a", 1]], ["undo"], ["execute", ["set", "b", 2]], ["redo"], ["getState"]]],
        expected: [null, null, null, null, [["b", 2]]],
        label: "redo after new execute does nothing",
      },
    ],
  },
  {
    id: "ll-memory-allocator",
    title: "Memory Allocator with Free List",
    difficulty: "hard",
    category: "Linked Lists",
    description:
      "Level 20-impossible. Simulate a memory allocator using a free list (linked list of free memory blocks). Given total memory size and operations: ['alloc', size] allocates and returns start address (or -1 if no fit), ['free', addr] frees previously allocated block, ['compact'] merges adjacent free blocks, ['state'] returns array of [addr, size, 'free'|'used'] blocks in order. Use first-fit strategy.",
    examples: [
      "memoryAllocator(100, [['alloc',30],['alloc',20],['free',0],['state']]) => [0,30,null,[[0,30,'free'],[30,20,'used'],[50,50,'free']]]",
    ],
    constraints: ["1 <= totalMemory <= 100000", "Operations <= 5000"],
    functionName: "memoryAllocator",
    starterCode: `function memoryAllocator(totalMem, ops) {\n  // Simulate memory allocator with free list\n}`,
    testCases: [
      {
        input: [100, [["alloc", 30], ["alloc", 20], ["free", 0], ["state"]]],
        expected: [0, 30, null, [[0, 30, "free"], [30, 20, "used"], [50, 50, "free"]]],
        label: "alloc, alloc, free",
      },
      {
        input: [50, [["alloc", 60]]],
        expected: [-1],
        label: "alloc too large",
      },
      {
        input: [100, [["alloc", 50], ["alloc", 50], ["free", 0], ["free", 50], ["compact"], ["state"]]],
        expected: [0, 50, null, null, null, [[0, 100, "free"]]],
        label: "compact adjacent free blocks",
      },
      {
        input: [20, [["alloc", 10], ["alloc", 10], ["free", 0], ["alloc", 5], ["state"]]],
        expected: [0, 10, null, 0, [[0, 5, "used"], [5, 5, "free"], [10, 10, "used"]]],
        label: "reuse freed space",
      },
    ],
  },
];
