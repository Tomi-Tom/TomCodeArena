import type { Challenge } from "./challenges";

export const recursionChallenges: Challenge[] = [
  // ── LEVEL 1-beginner ───────────────────────────────────
  {
    id: "rec-factorial",
    title: "Factorial (Recursive)",
    difficulty: "1-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that computes the factorial of a non-negative integer n. n! = n * (n-1) * ... * 1, and 0! = 1.",
    examples: ["factorial(5) => 120", "factorial(0) => 1", "factorial(1) => 1"],
    constraints: ["0 <= n <= 20", "Must use recursion"],
    functionName: "factorial",
    starterCode: `function factorial(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "factorial(0)" },
      { input: [1], expected: 1, label: "factorial(1)" },
      { input: [5], expected: 120, label: "factorial(5)" },
      { input: [10], expected: 3628800, label: "factorial(10)" },
      { input: [12], expected: 479001600, label: "factorial(12)" },
    ],
  },
  {
    id: "rec-sum-of-digits",
    title: "Sum of Digits (Recursive)",
    difficulty: "1-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that returns the sum of the digits of a non-negative integer.",
    examples: ["sumDigits(123) => 6", "sumDigits(0) => 0", "sumDigits(999) => 27"],
    constraints: ["0 <= n <= 10^9", "Must use recursion"],
    functionName: "sumDigits",
    starterCode: `function sumDigits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "sumDigits(0)" },
      { input: [123], expected: 6, label: "sumDigits(123)" },
      { input: [999], expected: 27, label: "sumDigits(999)" },
      { input: [10], expected: 1, label: "sumDigits(10)" },
      { input: [5], expected: 5, label: "sumDigits(5)" },
    ],
  },
  {
    id: "rec-count-digits",
    title: "Count Digits (Recursive)",
    difficulty: "1-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that counts the number of digits in a non-negative integer.",
    examples: ["countDigits(123) => 3", "countDigits(0) => 1", "countDigits(99999) => 5"],
    constraints: ["0 <= n <= 10^9", "Must use recursion"],
    functionName: "countDigits",
    starterCode: `function countDigits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "countDigits(0)" },
      { input: [5], expected: 1, label: "countDigits(5)" },
      { input: [123], expected: 3, label: "countDigits(123)" },
      { input: [99999], expected: 5, label: "countDigits(99999)" },
      { input: [1000000], expected: 7, label: "countDigits(1000000)" },
    ],
  },
  {
    id: "rec-sum-array",
    title: "Sum of Array (Recursive)",
    difficulty: "1-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that returns the sum of all elements in an array. Do not use loops.",
    examples: ["sumArray([1,2,3]) => 6", "sumArray([]) => 0"],
    constraints: ["0 <= arr.length <= 1000", "Must use recursion, no loops"],
    functionName: "sumArray",
    starterCode: `function sumArray(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: 0, label: "sumArray([])" },
      { input: [[1, 2, 3]], expected: 6, label: "sumArray([1,2,3])" },
      { input: [[-1, 0, 1]], expected: 0, label: "sumArray([-1,0,1])" },
      { input: [[100]], expected: 100, label: "sumArray([100])" },
      { input: [[10, 20, 30, 40]], expected: 100, label: "sumArray([10,20,30,40])" },
    ],
  },

  // ── LEVEL 2-beginner ───────────────────────────────────
  {
    id: "rec-power",
    title: "Power Function (Recursive)",
    difficulty: "2-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that computes base^exponent. Assume exponent is a non-negative integer.",
    examples: ["power(2, 10) => 1024", "power(3, 0) => 1", "power(5, 3) => 125"],
    constraints: ["0 <= exponent <= 20", "base is an integer", "Must use recursion"],
    functionName: "power",
    starterCode: `function power(base, exponent) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 0], expected: 1, label: "power(2,0)" },
      { input: [2, 10], expected: 1024, label: "power(2,10)" },
      { input: [3, 3], expected: 27, label: "power(3,3)" },
      { input: [5, 3], expected: 125, label: "power(5,3)" },
      { input: [1, 100], expected: 1, label: "power(1,100)" },
    ],
  },
  {
    id: "rec-reverse-string",
    title: "Reverse String (Recursive)",
    difficulty: "2-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that reverses a string. Do not use loops or built-in reverse methods.",
    examples: ['reverseString("hello") => "olleh"', 'reverseString("") => ""'],
    constraints: ["0 <= s.length <= 1000", "Must use recursion"],
    functionName: "reverseString",
    starterCode: `function reverseString(s) {\n  // Your code here\n}`,
    testCases: [
      { input: [""], expected: "", label: 'reverseString("")' },
      { input: ["a"], expected: "a", label: 'reverseString("a")' },
      { input: ["hello"], expected: "olleh", label: 'reverseString("hello")' },
      { input: ["abcdef"], expected: "fedcba", label: 'reverseString("abcdef")' },
      { input: ["racecar"], expected: "racecar", label: 'reverseString("racecar")' },
    ],
  },
  {
    id: "rec-is-palindrome",
    title: "Palindrome Check (Recursive)",
    difficulty: "2-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that checks if a string is a palindrome. Case-sensitive, check exact characters.",
    examples: ['isPalindrome("racecar") => true', 'isPalindrome("hello") => false'],
    constraints: ["0 <= s.length <= 1000", "Must use recursion"],
    functionName: "isPalindrome",
    starterCode: `function isPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: [""], expected: true, label: "empty string" },
      { input: ["a"], expected: true, label: '"a"' },
      { input: ["racecar"], expected: true, label: '"racecar"' },
      { input: ["hello"], expected: false, label: '"hello"' },
      { input: ["abba"], expected: true, label: '"abba"' },
    ],
  },
  {
    id: "rec-fibonacci",
    title: "Fibonacci (Recursive with Memo)",
    difficulty: "2-beginner",
    category: "Recursion",
    description:
      "Write a recursive function with memoization that returns the nth Fibonacci number. F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2).",
    examples: ["fibonacci(0) => 0", "fibonacci(10) => 55", "fibonacci(20) => 6765"],
    constraints: ["0 <= n <= 40", "Must use recursion with memoization"],
    functionName: "fibonacci",
    starterCode: `function fibonacci(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "fibonacci(0)" },
      { input: [1], expected: 1, label: "fibonacci(1)" },
      { input: [10], expected: 55, label: "fibonacci(10)" },
      { input: [20], expected: 6765, label: "fibonacci(20)" },
      { input: [30], expected: 832040, label: "fibonacci(30)" },
    ],
  },

  // ── LEVEL 3-beginner ───────────────────────────────────
  {
    id: "rec-flatten-array",
    title: "Flatten Nested Array (Recursive)",
    difficulty: "3-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that completely flattens a deeply nested array. Do not use built-in flatten methods.",
    examples: ["flatten([1,[2,[3,[4]]]]) => [1,2,3,4]", "flatten([]) => []"],
    constraints: ["Nesting can be arbitrarily deep", "Must use recursion"],
    functionName: "flatten",
    starterCode: `function flatten(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: [], label: "flatten([])" },
      { input: [[[1, [2, [3, [4]]]]]], expected: [1, 2, 3, 4], label: "flatten([1,[2,[3,[4]]]])" },
      { input: [[[1, 2, 3]]], expected: [1, 2, 3], label: "flatten([1,2,3])" },
      { input: [[[[[]]]]], expected: [], label: "flatten([[[[]]]])" },
      { input: [[[1, [2], [[3]]]]], expected: [1, 2, 3], label: "flatten([1,[2],[[3]]])" },
    ],
  },
  {
    id: "rec-range",
    title: "Range (Recursive)",
    difficulty: "3-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that returns an array of numbers from start to end (inclusive). If start > end, return an empty array.",
    examples: ["range(1, 5) => [1,2,3,4,5]", "range(3, 3) => [3]"],
    constraints: ["-1000 <= start, end <= 1000", "Must use recursion"],
    functionName: "range",
    starterCode: `function range(start, end) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 5], expected: [1, 2, 3, 4, 5], label: "range(1,5)" },
      { input: [3, 3], expected: [3], label: "range(3,3)" },
      { input: [5, 3], expected: [], label: "range(5,3)" },
      { input: [-2, 2], expected: [-2, -1, 0, 1, 2], label: "range(-2,2)" },
    ],
  },
  {
    id: "rec-gcd",
    title: "GCD (Euclidean Recursive)",
    difficulty: "3-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that computes the greatest common divisor of two positive integers using the Euclidean algorithm.",
    examples: ["gcd(12, 8) => 4", "gcd(17, 13) => 1"],
    constraints: ["1 <= a, b <= 10^9", "Must use recursion"],
    functionName: "gcd",
    starterCode: `function gcd(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [12, 8], expected: 4, label: "gcd(12,8)" },
      { input: [17, 13], expected: 1, label: "gcd(17,13)" },
      { input: [100, 25], expected: 25, label: "gcd(100,25)" },
      { input: [7, 7], expected: 7, label: "gcd(7,7)" },
      { input: [48, 18], expected: 6, label: "gcd(48,18)" },
    ],
  },
  {
    id: "rec-max-array",
    title: "Find Maximum (Recursive)",
    difficulty: "3-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that finds the maximum element in a non-empty array. Do not use built-in max functions on the whole array or loops.",
    examples: ["findMax([3,1,4,1,5,9]) => 9", "findMax([42]) => 42"],
    constraints: ["1 <= arr.length <= 1000", "Must use recursion"],
    functionName: "findMax",
    starterCode: `function findMax(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[42]], expected: 42, label: "findMax([42])" },
      { input: [[3, 1, 4, 1, 5, 9]], expected: 9, label: "findMax([3,1,4,1,5,9])" },
      { input: [[-3, -1, -4]], expected: -1, label: "findMax([-3,-1,-4])" },
      { input: [[1, 2, 3, 4, 5]], expected: 5, label: "findMax([1,2,3,4,5])" },
    ],
  },

  // ── LEVEL 4-beginner ───────────────────────────────────
  {
    id: "rec-tower-of-hanoi",
    title: "Tower of Hanoi",
    difficulty: "4-beginner",
    category: "Recursion",
    description:
      "Return the sequence of moves to solve the Tower of Hanoi with n disks. Each move is represented as [from, to] where from and to are peg names 'A', 'B', or 'C'. Move all disks from peg A to peg C using B as auxiliary.",
    examples: [
      'hanoi(1) => [["A","C"]]',
      'hanoi(2) => [["A","B"],["A","C"],["B","C"]]',
    ],
    constraints: ["1 <= n <= 10", "Must use recursion"],
    functionName: "hanoi",
    starterCode: `function hanoi(n) {\n  // Return array of [from, to] moves\n}`,
    testCases: [
      { input: [1], expected: [["A", "C"]], label: "hanoi(1)" },
      { input: [2], expected: [["A", "B"], ["A", "C"], ["B", "C"]], label: "hanoi(2)" },
      {
        input: [3],
        expected: [["A", "C"], ["A", "B"], ["C", "B"], ["A", "C"], ["B", "A"], ["B", "C"], ["A", "C"]],
        label: "hanoi(3)",
      },
      { input: [4], expected: (function() {
        const moves: string[][] = [];
        function solve(n: number, from: string, to: string, aux: string) {
          if (n === 0) return;
          solve(n - 1, from, aux, to);
          moves.push([from, to]);
          solve(n - 1, aux, to, from);
        }
        solve(4, "A", "C", "B");
        return moves;
      })(), label: "hanoi(4)" },
    ],
  },
  {
    id: "rec-subsets",
    title: "All Subsets (Power Set)",
    difficulty: "4-beginner",
    category: "Recursion",
    description:
      "Given an array of distinct integers, return all possible subsets (the power set). Return them sorted by length, then lexicographically.",
    examples: [
      "subsets([1,2,3]) => [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]",
    ],
    constraints: ["0 <= arr.length <= 10", "All elements are distinct", "Must use recursion"],
    functionName: "subsets",
    starterCode: `function subsets(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: [[]], label: "subsets([])" },
      { input: [[1]], expected: [[], [1]], label: "subsets([1])" },
      {
        input: [[1, 2]],
        expected: [[], [1], [2], [1, 2]],
        label: "subsets([1,2])",
      },
      {
        input: [[1, 2, 3]],
        expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]],
        label: "subsets([1,2,3])",
      },
    ],
  },
  {
    id: "rec-string-permutations",
    title: "String Permutations",
    difficulty: "4-beginner",
    category: "Recursion",
    description:
      "Given a string with distinct characters, return all permutations of the string, sorted lexicographically.",
    examples: ['permutations("ab") => ["ab","ba"]', 'permutations("abc") => ["abc","acb","bac","bca","cab","cba"]'],
    constraints: ["0 <= s.length <= 8", "All characters are distinct"],
    functionName: "permutations",
    starterCode: `function permutations(s) {\n  // Your code here\n}`,
    testCases: [
      { input: [""], expected: [""], label: 'permutations("")' },
      { input: ["a"], expected: ["a"], label: 'permutations("a")' },
      { input: ["ab"], expected: ["ab", "ba"], label: 'permutations("ab")' },
      {
        input: ["abc"],
        expected: ["abc", "acb", "bac", "bca", "cab", "cba"],
        label: 'permutations("abc")',
      },
    ],
  },
  {
    id: "rec-deep-clone",
    title: "Deep Clone (Recursive)",
    difficulty: "4-beginner",
    category: "Recursion",
    description:
      "Write a recursive function that deep clones a value. Handle primitives, arrays, and plain objects. No need to handle special types like dates or regular expressions.",
    examples: [
      'deepClone({a:1, b:{c:2}}) => {a:1, b:{c:2}} (new reference)',
      "deepClone([1,[2,3]]) => [1,[2,3]] (new reference)",
    ],
    constraints: ["Input is a JSON-serializable value", "Must use recursion"],
    functionName: "deepClone",
    starterCode: `function deepClone(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: 42, label: "deepClone(42)" },
      { input: ["hello"], expected: "hello", label: 'deepClone("hello")' },
      { input: [[1, [2, 3]]], expected: [1, [2, 3]], label: "deepClone([1,[2,3]])" },
      { input: [{ a: 1, b: { c: 2 } }], expected: { a: 1, b: { c: 2 } }, label: "deepClone({a:1,b:{c:2}})" },
    ],
  },

  // ── LEVEL 5-intermediate ───────────────────────────────
  {
    id: "rec-merge-sort",
    title: "Merge Sort",
    difficulty: "5-intermediate",
    category: "Recursion",
    description:
      "Implement the merge sort algorithm recursively. Split the array in half, recursively sort each half, then merge the two sorted halves.",
    examples: ["mergeSort([3,1,4,1,5,9,2,6]) => [1,1,2,3,4,5,6,9]"],
    constraints: ["0 <= arr.length <= 10000", "Must use recursion"],
    functionName: "mergeSort",
    starterCode: `function mergeSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: [], label: "mergeSort([])" },
      { input: [[1]], expected: [1], label: "mergeSort([1])" },
      { input: [[3, 1, 4, 1, 5, 9, 2, 6]], expected: [1, 1, 2, 3, 4, 5, 6, 9], label: "mergeSort([3,1,4,1,5,9,2,6])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "mergeSort([5,4,3,2,1])" },
      { input: [[1, 1, 1]], expected: [1, 1, 1], label: "mergeSort([1,1,1])" },
    ],
  },
  {
    id: "rec-quick-sort",
    title: "Quick Sort",
    difficulty: "5-intermediate",
    category: "Recursion",
    description:
      "Implement the quick sort algorithm recursively. Choose the first element as pivot, partition into less-than and greater-than-or-equal arrays, recursively sort each, then concatenate.",
    examples: ["quickSort([3,6,8,10,1,2,1]) => [1,1,2,3,6,8,10]"],
    constraints: ["0 <= arr.length <= 10000", "Must use recursion"],
    functionName: "quickSort",
    starterCode: `function quickSort(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: [], label: "quickSort([])" },
      { input: [[1]], expected: [1], label: "quickSort([1])" },
      { input: [[3, 6, 8, 10, 1, 2, 1]], expected: [1, 1, 2, 3, 6, 8, 10], label: "quickSort([3,6,8,10,1,2,1])" },
      { input: [[5, 4, 3, 2, 1]], expected: [1, 2, 3, 4, 5], label: "quickSort([5,4,3,2,1])" },
    ],
  },
  {
    id: "rec-binary-search",
    title: "Binary Search (Recursive)",
    difficulty: "5-intermediate",
    category: "Recursion",
    description:
      "Implement binary search recursively on a sorted array. Return the index of the target, or -1 if not found.",
    examples: ["binarySearch([1,3,5,7,9], 5) => 2", "binarySearch([1,3,5,7,9], 4) => -1"],
    constraints: ["Array is sorted in ascending order", "Must use recursion"],
    functionName: "binarySearch",
    starterCode: `function binarySearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 7, 9], 5], expected: 2, label: "binarySearch([1,3,5,7,9], 5)" },
      { input: [[1, 3, 5, 7, 9], 4], expected: -1, label: "binarySearch([1,3,5,7,9], 4)" },
      { input: [[], 1], expected: -1, label: "binarySearch([], 1)" },
      { input: [[2, 5], 2], expected: 0, label: "binarySearch([2,5], 2)" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 10], expected: 9, label: "binarySearch([1..10], 10)" },
    ],
  },
  {
    id: "rec-flood-fill",
    title: "Flood Fill (Recursive)",
    difficulty: "5-intermediate",
    category: "Recursion",
    description:
      "Given a 2D grid of integers, a starting row and column, and a new color, perform a flood fill. Change the starting pixel and all connected same-colored pixels (4-directionally) to the new color. Return the modified grid.",
    examples: [
      "floodFill([[1,1,1],[1,1,0],[1,0,1]], 1, 1, 2) => [[2,2,2],[2,2,0],[2,0,1]]",
    ],
    constraints: ["1 <= grid.length, grid[0].length <= 50", "Must use recursion"],
    functionName: "floodFill",
    starterCode: `function floodFill(image, sr, sc, newColor) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2],
        expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]],
        label: "Basic flood fill",
      },
      {
        input: [[[0, 0, 0], [0, 0, 0]], 0, 0, 2],
        expected: [[2, 2, 2], [2, 2, 2]],
        label: "Fill entire grid",
      },
      {
        input: [[[0, 0, 0], [0, 1, 1]], 1, 1, 1],
        expected: [[0, 0, 0], [0, 1, 1]],
        label: "Same color no-op",
      },
      {
        input: [[[1]], 0, 0, 5],
        expected: [[5]],
        label: "1x1 grid",
      },
    ],
  },

  // ── LEVEL 6-intermediate ───────────────────────────────
  {
    id: "rec-generate-parentheses",
    title: "Generate Parentheses",
    difficulty: "6-intermediate",
    category: "Recursion",
    description:
      "Given n pairs of parentheses, generate all combinations of well-formed parentheses. Return them sorted lexicographically.",
    examples: [
      'generateParentheses(3) => ["((()))","(()())","(())()","()(())","()()()"]',
    ],
    constraints: ["1 <= n <= 8", "Must use recursion"],
    functionName: "generateParentheses",
    starterCode: `function generateParentheses(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: ["()"], label: "generateParentheses(1)" },
      { input: [2], expected: ["(())", "()()"], label: "generateParentheses(2)" },
      {
        input: [3],
        expected: ["((()))", "(()())", "(())()", "()(())", "()()()"],
        label: "generateParentheses(3)",
      },
      {
        input: [4],
        expected: [
          "(((())))", "((()()))", "((())())", "((()))()", "(()(()))",
          "(()()())", "(()())()", "(())(())", "(())()()", "()((()))",
          "()(()())", "()(())()", "()()(())", "()()()()",
        ],
        label: "generateParentheses(4)",
      },
    ],
  },
  {
    id: "rec-letter-combinations",
    title: "Letter Combinations of Phone Number",
    difficulty: "6-intermediate",
    category: "Recursion",
    description:
      "Given a string containing digits from 2-9, return all possible letter combinations that the number could represent (like a phone keypad). 2='abc', 3='def', 4='ghi', 5='jkl', 6='mno', 7='pqrs', 8='tuv', 9='wxyz'. Return sorted results.",
    examples: ['letterCombinations("23") => ["ad","ae","af","bd","be","bf","cd","ce","cf"]'],
    constraints: ["0 <= digits.length <= 4", "digits[i] is in range [2,9]"],
    functionName: "letterCombinations",
    starterCode: `function letterCombinations(digits) {\n  // Your code here\n}`,
    testCases: [
      { input: [""], expected: [], label: 'letterCombinations("")' },
      { input: ["2"], expected: ["a", "b", "c"], label: 'letterCombinations("2")' },
      {
        input: ["23"],
        expected: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"],
        label: 'letterCombinations("23")',
      },
      {
        input: ["7"],
        expected: ["p", "q", "r", "s"],
        label: 'letterCombinations("7")',
      },
    ],
  },
  {
    id: "rec-pow-x-n",
    title: "Pow(x, n) - Fast Exponentiation",
    difficulty: "6-intermediate",
    category: "Recursion",
    description:
      "Implement pow(x, n) which calculates x raised to the power n. Use fast exponentiation (divide exponent by 2 at each step). Handle negative exponents.",
    examples: ["myPow(2, 10) => 1024", "myPow(2, -2) => 0.25"],
    constraints: ["-100 <= x <= 100", "-2^31 <= n <= 2^31 - 1", "Must use O(log n) recursion"],
    functionName: "myPow",
    starterCode: `function myPow(x, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10], expected: 1024, label: "myPow(2,10)" },
      { input: [2, -2], expected: 0.25, label: "myPow(2,-2)" },
      { input: [3, 0], expected: 1, label: "myPow(3,0)" },
      { input: [2, 1], expected: 2, label: "myPow(2,1)" },
      { input: [0.5, 2], expected: 0.25, label: "myPow(0.5,2)" },
    ],
  },
  {
    id: "rec-count-and-say",
    title: "Count and Say",
    difficulty: "6-intermediate",
    category: "Recursion",
    description:
      'The count-and-say sequence starts with "1" and each subsequent term describes the previous. countAndSay(1) = "1", countAndSay(2) = "11" (one 1), countAndSay(3) = "21" (two 1s), countAndSay(4) = "1211" (one 2, one 1). Return the nth term.',
    examples: ['countAndSay(1) => "1"', 'countAndSay(4) => "1211"'],
    constraints: ["1 <= n <= 15", "Must use recursion"],
    functionName: "countAndSay",
    starterCode: `function countAndSay(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: "1", label: "countAndSay(1)" },
      { input: [2], expected: "11", label: "countAndSay(2)" },
      { input: [3], expected: "21", label: "countAndSay(3)" },
      { input: [4], expected: "1211", label: "countAndSay(4)" },
      { input: [5], expected: "111221", label: "countAndSay(5)" },
    ],
  },

  // ── LEVEL 7-intermediate ───────────────────────────────
  {
    id: "rec-n-queens-count",
    title: "N-Queens Count",
    difficulty: "7-intermediate",
    category: "Recursion",
    description:
      "Given an integer n, return the number of distinct solutions to the n-queens puzzle (placing n queens on an n x n board so no two queens attack each other).",
    examples: ["nQueens(4) => 2", "nQueens(8) => 92"],
    constraints: ["1 <= n <= 12", "Must use recursion/backtracking"],
    functionName: "nQueens",
    starterCode: `function nQueens(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "nQueens(1)" },
      { input: [4], expected: 2, label: "nQueens(4)" },
      { input: [5], expected: 10, label: "nQueens(5)" },
      { input: [8], expected: 92, label: "nQueens(8)" },
    ],
  },
  {
    id: "rec-combination-sum",
    title: "Combination Sum",
    difficulty: "7-intermediate",
    category: "Recursion",
    description:
      "Given an array of distinct positive integers (candidates) and a target, return all unique combinations of candidates where the chosen numbers sum to target. The same number may be chosen unlimited times. Return combinations sorted.",
    examples: ["combinationSum([2,3,6,7], 7) => [[2,2,3],[7]]"],
    constraints: ["1 <= candidates.length <= 30", "1 <= target <= 500"],
    functionName: "combinationSum",
    starterCode: `function combinationSum(candidates, target) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[2, 3, 6, 7], 7],
        expected: [[2, 2, 3], [7]],
        label: "combinationSum([2,3,6,7], 7)",
      },
      {
        input: [[2, 3, 5], 8],
        expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]],
        label: "combinationSum([2,3,5], 8)",
      },
      { input: [[2], 1], expected: [], label: "combinationSum([2], 1)" },
      { input: [[1], 3], expected: [[1, 1, 1]], label: "combinationSum([1], 3)" },
    ],
  },
  {
    id: "rec-tree-paths",
    title: "All Root-to-Leaf Paths",
    difficulty: "7-intermediate",
    category: "Recursion",
    description:
      "Given a binary tree represented as a nested array [value, left, right] where left and right are either subtrees or null, return all root-to-leaf paths. Each path is an array of values.",
    examples: [
      "treePaths([1,[2,null,null],[3,null,null]]) => [[1,2],[1,3]]",
    ],
    constraints: ["Tree has at most 100 nodes", "Must use recursion"],
    functionName: "treePaths",
    starterCode: `function treePaths(root) {\n  // Tree node is [value, left, right] or null\n  // Return array of paths (each path is array of values)\n}`,
    testCases: [
      { input: [null], expected: [], label: "treePaths(null)" },
      { input: [[1, null, null]], expected: [[1]], label: "treePaths([1,null,null])" },
      {
        input: [[1, [2, null, null], [3, null, null]]],
        expected: [[1, 2], [1, 3]],
        label: "treePaths([1,[2,null,null],[3,null,null]])",
      },
      {
        input: [[1, [2, [4, null, null], null], [3, null, null]]],
        expected: [[1, 2, 4], [1, 3]],
        label: "treePaths with deeper left",
      },
    ],
  },
  {
    id: "rec-word-break",
    title: "Word Break (Recursive)",
    difficulty: "7-intermediate",
    category: "Recursion",
    description:
      "Given a string s and a dictionary of words (array of strings), determine if s can be segmented into a space-separated sequence of one or more dictionary words. Use recursion with memoization.",
    examples: [
      'wordBreak("leetcode", ["leet","code"]) => true',
      'wordBreak("catsandog", ["cats","dog","sand","and","cat"]) => false',
    ],
    constraints: ["1 <= s.length <= 300", "1 <= dict.length <= 1000"],
    functionName: "wordBreak",
    starterCode: `function wordBreak(s, wordDict) {\n  // Your code here\n}`,
    testCases: [
      { input: ["leetcode", ["leet", "code"]], expected: true, label: '"leetcode"' },
      { input: ["applepenapple", ["apple", "pen"]], expected: true, label: '"applepenapple"' },
      { input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, label: '"catsandog"' },
      { input: ["a", ["a"]], expected: true, label: '"a"' },
    ],
  },

  // ── LEVEL 8-intermediate ───────────────────────────────
  {
    id: "rec-sudoku-validator",
    title: "Sudoku Solver (Recursive Backtracking)",
    difficulty: "8-intermediate",
    category: "Recursion",
    description:
      "Given a partially filled 9x9 Sudoku grid (0 represents empty cells), solve it using recursive backtracking. Return the solved grid. Assume exactly one solution exists.",
    examples: [
      "solveSudoku(grid) => solved 9x9 grid",
    ],
    constraints: ["Grid is 9x9", "0 represents empty cells", "Exactly one solution exists"],
    functionName: "solveSudoku",
    starterCode: `function solveSudoku(board) {\n  // Fill in 0s and return the solved board\n}`,
    testCases: [
      {
        input: [[
          [5, 3, 0, 0, 7, 0, 0, 0, 0],
          [6, 0, 0, 1, 9, 5, 0, 0, 0],
          [0, 9, 8, 0, 0, 0, 0, 6, 0],
          [8, 0, 0, 0, 6, 0, 0, 0, 3],
          [4, 0, 0, 8, 0, 3, 0, 0, 1],
          [7, 0, 0, 0, 2, 0, 0, 0, 6],
          [0, 6, 0, 0, 0, 0, 2, 8, 0],
          [0, 0, 0, 4, 1, 9, 0, 0, 5],
          [0, 0, 0, 0, 8, 0, 0, 7, 9],
        ]],
        expected: [
          [5, 3, 4, 6, 7, 8, 9, 1, 2],
          [6, 7, 2, 1, 9, 5, 3, 4, 8],
          [1, 9, 8, 3, 4, 2, 5, 6, 7],
          [8, 5, 9, 7, 6, 1, 4, 2, 3],
          [4, 2, 6, 8, 5, 3, 7, 9, 1],
          [7, 1, 3, 9, 2, 4, 8, 5, 6],
          [9, 6, 1, 5, 3, 7, 2, 8, 4],
          [2, 8, 7, 4, 1, 9, 6, 3, 5],
          [3, 4, 5, 2, 8, 6, 1, 7, 9],
        ],
        label: "Classic Sudoku",
      },
    ],
  },
  {
    id: "rec-regex-match",
    title: "Regex Matching (Recursive)",
    difficulty: "8-intermediate",
    category: "Recursion",
    description:
      "Implement simple regex matching with '.' and '*'. '.' matches any single character. '*' matches zero or more of the preceding element. The matching should cover the entire input string.",
    examples: [
      'isMatch("aa", "a") => false',
      'isMatch("aa", "a*") => true',
      'isMatch("ab", ".*") => true',
    ],
    constraints: ["1 <= s.length <= 20", "1 <= p.length <= 30"],
    functionName: "isMatch",
    starterCode: `function isMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: 'isMatch("aa","a")' },
      { input: ["aa", "a*"], expected: true, label: 'isMatch("aa","a*")' },
      { input: ["ab", ".*"], expected: true, label: 'isMatch("ab",".*")' },
      { input: ["aab", "c*a*b"], expected: true, label: 'isMatch("aab","c*a*b")' },
      { input: ["mississippi", "mis*is*p*."], expected: false, label: 'isMatch("mississippi","mis*is*p*.")' },
    ],
  },
  {
    id: "rec-json-stringify",
    title: "JSON Stringify (Recursive)",
    difficulty: "8-intermediate",
    category: "Recursion",
    description:
      "Implement a simplified recursive JSON serializer. Handle: null, booleans, numbers, strings (with escaping quotes), arrays, and plain objects. Do not handle special types like dates or functions.",
    examples: [
      'jsonStringify({a:1}) => \'{"a":1}\'',
      'jsonStringify([1,"two",true,null]) => \'[1,"two",true,null]\'',
    ],
    constraints: ["Input is a JSON-serializable value", "Must use recursion"],
    functionName: "jsonStringify",
    starterCode: `function jsonStringify(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [null], expected: "null", label: "jsonStringify(null)" },
      { input: [42], expected: "42", label: "jsonStringify(42)" },
      { input: [true], expected: "true", label: "jsonStringify(true)" },
      { input: ["hello"], expected: '"hello"', label: 'jsonStringify("hello")' },
      { input: [[1, 2, 3]], expected: "[1,2,3]", label: "jsonStringify([1,2,3])" },
      { input: [{ a: 1, b: "c" }], expected: '{"a":1,"b":"c"}', label: 'jsonStringify({a:1,b:"c"})' },
    ],
  },
  {
    id: "rec-nested-sum",
    title: "Nested Object Sum",
    difficulty: "8-intermediate",
    category: "Recursion",
    description:
      "Given a nested object where values can be numbers or other objects, return the sum of all number values at all levels of nesting.",
    examples: [
      'nestedSum({a:1, b:{c:2, d:{e:3}}}) => 6',
      'nestedSum({x:10}) => 10',
    ],
    constraints: ["Values are numbers or nested objects", "No arrays", "Must use recursion"],
    functionName: "nestedSum",
    starterCode: `function nestedSum(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{}], expected: 0, label: "nestedSum({})" },
      { input: [{ a: 1, b: 2 }], expected: 3, label: "nestedSum({a:1,b:2})" },
      { input: [{ a: 1, b: { c: 2, d: { e: 3 } } }], expected: 6, label: "nestedSum({a:1,b:{c:2,d:{e:3}}})" },
      { input: [{ x: 10, y: { z: -5 } }], expected: 5, label: "nestedSum({x:10,y:{z:-5}})" },
    ],
  },

  // ── LEVEL 9-advanced ───────────────────────────────────
  {
    id: "rec-expression-eval",
    title: "Expression Evaluator (Recursive Descent)",
    difficulty: "9-advanced",
    category: "Recursion",
    description:
      "Write a recursive descent parser that evaluates a mathematical expression string containing +, -, *, /, parentheses, and non-negative integers. Respect standard operator precedence. Return the result as a number (integer division).",
    examples: [
      'evaluate("3+2*2") => 7',
      'evaluate("(1+2)*3") => 9',
      'evaluate("10/3") => 3',
    ],
    constraints: ["Expression is valid", "No spaces", "Result fits in 32-bit integer", "Use integer division (truncate toward zero)"],
    functionName: "evaluate",
    starterCode: `function evaluate(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["3+2*2"], expected: 7, label: 'evaluate("3+2*2")' },
      { input: ["3+2"], expected: 5, label: 'evaluate("3+2")' },
      { input: ["(1+2)*3"], expected: 9, label: 'evaluate("(1+2)*3")' },
      { input: ["10/3"], expected: 3, label: 'evaluate("10/3")' },
      { input: ["2*(3+4)"], expected: 14, label: 'evaluate("2*(3+4)")' },
    ],
  },
  {
    id: "rec-count-inversions",
    title: "Count Inversions (Merge Sort)",
    difficulty: "9-advanced",
    category: "Recursion",
    description:
      "Count the number of inversions in an array. An inversion is a pair (i, j) where i < j but arr[i] > arr[j]. Use a modified merge sort for O(n log n) complexity.",
    examples: [
      "countInversions([2,4,1,3,5]) => 3",
      "countInversions([1,2,3]) => 0",
    ],
    constraints: ["0 <= arr.length <= 100000", "Must use divide and conquer (merge sort based)"],
    functionName: "countInversions",
    starterCode: `function countInversions(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: 0, label: "countInversions([])" },
      { input: [[1, 2, 3]], expected: 0, label: "countInversions([1,2,3])" },
      { input: [[2, 4, 1, 3, 5]], expected: 3, label: "countInversions([2,4,1,3,5])" },
      { input: [[5, 4, 3, 2, 1]], expected: 10, label: "countInversions([5,4,3,2,1])" },
      { input: [[1, 3, 2]], expected: 1, label: "countInversions([1,3,2])" },
    ],
  },
  {
    id: "rec-karatsuba",
    title: "Karatsuba Multiplication",
    difficulty: "9-advanced",
    category: "Recursion",
    description:
      "Implement Karatsuba multiplication for two non-negative integers. This divide-and-conquer approach splits each number into two halves and recursively computes the product using only 3 multiplications instead of 4. For numbers with fewer than 2 digits, use direct multiplication.",
    examples: [
      "karatsuba(1234, 5678) => 7006652",
      "karatsuba(12, 34) => 408",
    ],
    constraints: ["0 <= a, b <= 10^12", "Must use Karatsuba algorithm"],
    functionName: "karatsuba",
    starterCode: `function karatsuba(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 1234], expected: 0, label: "karatsuba(0,1234)" },
      { input: [5, 6], expected: 30, label: "karatsuba(5,6)" },
      { input: [12, 34], expected: 408, label: "karatsuba(12,34)" },
      { input: [1234, 5678], expected: 7006652, label: "karatsuba(1234,5678)" },
      { input: [111, 111], expected: 12321, label: "karatsuba(111,111)" },
    ],
  },
  {
    id: "rec-tree-diameter",
    title: "Binary Tree Diameter (Recursive)",
    difficulty: "9-advanced",
    category: "Recursion",
    description:
      "Given a binary tree as [value, left, right] (or null for empty), find the diameter: the length of the longest path between any two nodes (measured in edges). The path may or may not pass through the root.",
    examples: [
      "treeDiameter([1,[2,[4,null,null],[5,null,null]],[3,null,null]]) => 3",
    ],
    constraints: ["0 <= number of nodes <= 10000", "Must use recursion"],
    functionName: "treeDiameter",
    starterCode: `function treeDiameter(root) {\n  // Tree node is [value, left, right] or null\n}`,
    testCases: [
      { input: [null], expected: 0, label: "treeDiameter(null)" },
      { input: [[1, null, null]], expected: 0, label: "treeDiameter(single node)" },
      {
        input: [[1, [2, null, null], [3, null, null]]],
        expected: 2,
        label: "treeDiameter(simple tree)",
      },
      {
        input: [[1, [2, [4, null, null], [5, null, null]], [3, null, null]]],
        expected: 3,
        label: "treeDiameter(deeper tree)",
      },
    ],
  },

  // ── LEVEL 10-advanced ──────────────────────────────────
  {
    id: "rec-closest-pair",
    title: "Closest Pair of Points",
    difficulty: "10-advanced",
    category: "Recursion",
    description:
      "Given n points in a 2D plane as [[x1,y1],[x2,y2],...], find the smallest distance between any two points. Use the divide and conquer approach for optimal performance. Return the distance rounded to 4 decimal places.",
    examples: [
      "closestPair([[0,0],[1,1],[2,2]]) => 1.4142",
    ],
    constraints: ["2 <= points.length <= 10000", "Must use divide and conquer"],
    functionName: "closestPair",
    starterCode: `function closestPair(points) {\n  // Return the minimum distance (rounded to 4 decimal places)\n}`,
    testCases: [
      {
        input: [[[0, 0], [3, 4]]],
        expected: 5,
        label: "closestPair([[0,0],[3,4]])",
      },
      {
        input: [[[0, 0], [1, 0], [2, 0]]],
        expected: 1,
        label: "closestPair(collinear)",
      },
      {
        input: [[[0, 0], [1, 1], [10, 10], [11, 11]]],
        expected: 1.4142,
        label: "closestPair(two clusters)",
      },
      {
        input: [[[1, 2], [3, 4], [5, 6], [7, 8]]],
        expected: 2.8284,
        label: "closestPair(diagonal)",
      },
    ],
  },
  {
    id: "rec-skyline",
    title: "Skyline Problem",
    difficulty: "10-advanced",
    category: "Recursion",
    description:
      "Given an array of buildings [left, right, height], return the skyline as an array of [x, height] key points. Use a divide-and-conquer approach: split buildings in half, compute skylines for each half, then merge. Remove redundant points.",
    examples: [
      "skyline([[2,9,10],[3,7,15],[5,12,12]]) => [[2,10],[3,15],[7,12],[12,0]]",
    ],
    constraints: ["1 <= buildings.length <= 10000", "Must use divide and conquer"],
    functionName: "skyline",
    starterCode: `function skyline(buildings) {\n  // Return array of [x, height] key points\n}`,
    testCases: [
      {
        input: [[[2, 9, 10], [3, 7, 15], [5, 12, 12], [15, 20, 10], [19, 24, 8]]],
        expected: [[2, 10], [3, 15], [7, 12], [12, 0], [15, 10], [20, 8], [24, 0]],
        label: "skyline(5 buildings)",
      },
      {
        input: [[[1, 5, 10]]],
        expected: [[1, 10], [5, 0]],
        label: "skyline(single building)",
      },
      {
        input: [[[1, 3, 5], [2, 4, 5]]],
        expected: [[1, 5], [4, 0]],
        label: "skyline(overlapping same height)",
      },
    ],
  },
  {
    id: "rec-max-subarray-dc",
    title: "Maximum Subarray (Divide & Conquer)",
    difficulty: "10-advanced",
    category: "Recursion",
    description:
      "Find the contiguous subarray with the largest sum using a divide and conquer approach (not Kadane's). Split the array in half, recursively find the max subarray in the left half, right half, and crossing the midpoint.",
    examples: [
      "maxSubarrayDC([-2,1,-3,4,-1,2,1,-5,4]) => 6",
    ],
    constraints: ["1 <= arr.length <= 10000", "Must use divide and conquer"],
    functionName: "maxSubarrayDC",
    starterCode: `function maxSubarrayDC(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1]], expected: 1, label: "maxSubarrayDC([1])" },
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, label: "maxSubarrayDC([-2,1,-3,4,-1,2,1,-5,4])" },
      { input: [[-1, -2, -3]], expected: -1, label: "maxSubarrayDC([-1,-2,-3])" },
      { input: [[5, 4, -1, 7, 8]], expected: 23, label: "maxSubarrayDC([5,4,-1,7,8])" },
      { input: [[-1, 2, 3, -4, 5]], expected: 6, label: "maxSubarrayDC([-1,2,3,-4,5])" },
    ],
  },
  {
    id: "rec-serialize-tree",
    title: "Serialize and Deserialize Binary Tree",
    difficulty: "10-advanced",
    category: "Recursion",
    description:
      "Write two functions: serialize converts a binary tree [value, left, right] to a string, and deserialize converts it back. The combined function takes a tree, serializes it, deserializes it, and returns the result. Both must use recursion.",
    examples: [
      "serializeDeserialize([1,[2,null,null],[3,null,null]]) => [1,[2,null,null],[3,null,null]]",
    ],
    constraints: ["Tree has at most 1000 nodes", "Must use recursion"],
    functionName: "serializeDeserialize",
    starterCode: `function serializeDeserialize(root) {\n  // Serialize the tree to a string, then deserialize back\n  // Return the reconstructed tree\n}`,
    testCases: [
      { input: [null], expected: null, label: "serializeDeserialize(null)" },
      { input: [[1, null, null]], expected: [1, null, null], label: "serializeDeserialize(leaf)" },
      {
        input: [[1, [2, null, null], [3, null, null]]],
        expected: [1, [2, null, null], [3, null, null]],
        label: "serializeDeserialize(simple tree)",
      },
      {
        input: [[1, [2, [4, null, null], null], [3, null, [5, null, null]]]],
        expected: [1, [2, [4, null, null], null], [3, null, [5, null, null]]],
        label: "serializeDeserialize(asymmetric tree)",
      },
    ],
  },

  // ── LEVEL 11-advanced ──────────────────────────────────
  {
    id: "rec-matrix-chain",
    title: "Matrix Chain Multiplication Order",
    difficulty: "11-advanced",
    category: "Recursion",
    description:
      "Given an array of dimensions where matrix i has dimensions dims[i-1] x dims[i], find the minimum number of scalar multiplications needed to compute the product of all matrices. Use recursive divide and conquer with memoization.",
    examples: [
      "matrixChain([10, 20, 30, 40, 30]) => 30000",
      "matrixChain([40, 20, 30, 10, 30]) => 26000",
    ],
    constraints: ["2 <= dims.length <= 100", "Must use recursion with memoization"],
    functionName: "matrixChain",
    starterCode: `function matrixChain(dims) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30]], expected: 6000, label: "matrixChain([10,20,30])" },
      { input: [[10, 20, 30, 40, 30]], expected: 30000, label: "matrixChain([10,20,30,40,30])" },
      { input: [[40, 20, 30, 10, 30]], expected: 26000, label: "matrixChain([40,20,30,10,30])" },
      { input: [[1, 2, 3, 4]], expected: 18, label: "matrixChain([1,2,3,4])" },
    ],
  },
  {
    id: "rec-longest-common-subseq",
    title: "Longest Common Subsequence (Recursive)",
    difficulty: "11-advanced",
    category: "Recursion",
    description:
      "Find the length of the longest common subsequence of two strings using recursion with memoization.",
    examples: [
      'lcs("abcde", "ace") => 3',
      'lcs("abc", "def") => 0',
    ],
    constraints: ["0 <= s1.length, s2.length <= 1000", "Must use recursion with memoization"],
    functionName: "lcs",
    starterCode: `function lcs(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcde", "ace"], expected: 3, label: 'lcs("abcde","ace")' },
      { input: ["abc", "def"], expected: 0, label: 'lcs("abc","def")' },
      { input: ["abc", "abc"], expected: 3, label: 'lcs("abc","abc")' },
      { input: ["", "abc"], expected: 0, label: 'lcs("","abc")' },
      { input: ["abcba", "abcbcba"], expected: 5, label: 'lcs("abcba","abcbcba")' },
    ],
  },
  {
    id: "rec-knapsack",
    title: "0/1 Knapsack (Recursive)",
    difficulty: "11-advanced",
    category: "Recursion",
    description:
      "Given n items with weights and values, and a knapsack capacity W, find the maximum value that can be placed in the knapsack. Each item can be used at most once. Use recursion with memoization.",
    examples: [
      "knapsack([60,100,120], [10,20,30], 50) => 220",
    ],
    constraints: ["1 <= n <= 100", "1 <= W <= 1000", "Must use recursion"],
    functionName: "knapsack",
    starterCode: `function knapsack(values, weights, capacity) {\n  // Your code here\n}`,
    testCases: [
      { input: [[60, 100, 120], [10, 20, 30], 50], expected: 220, label: "knapsack(3 items, W=50)" },
      { input: [[10, 20, 30], [1, 1, 1], 2], expected: 50, label: "knapsack(all fit partially)" },
      { input: [[100], [50], 10], expected: 0, label: "knapsack(nothing fits)" },
      { input: [[1, 2, 3], [4, 5, 1], 4], expected: 3, label: "knapsack(tight capacity)" },
    ],
  },
  {
    id: "rec-edit-distance",
    title: "Edit Distance (Recursive)",
    difficulty: "11-advanced",
    category: "Recursion",
    description:
      "Given two strings, find the minimum number of operations (insert, delete, replace) to convert one string into the other. Use recursion with memoization.",
    examples: [
      'editDistance("horse", "ros") => 3',
      'editDistance("intention", "execution") => 5',
    ],
    constraints: ["0 <= s1.length, s2.length <= 500", "Must use recursion"],
    functionName: "editDistance",
    starterCode: `function editDistance(word1, word2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["horse", "ros"], expected: 3, label: 'editDistance("horse","ros")' },
      { input: ["intention", "execution"], expected: 5, label: 'editDistance("intention","execution")' },
      { input: ["", "abc"], expected: 3, label: 'editDistance("","abc")' },
      { input: ["abc", "abc"], expected: 0, label: 'editDistance("abc","abc")' },
    ],
  },

  // ── LEVEL 12-advanced ──────────────────────────────────
  {
    id: "rec-trie-autocomplete",
    title: "Trie with Autocomplete (Recursive)",
    difficulty: "12-advanced",
    category: "Recursion",
    description:
      "Implement a function that takes an array of words and a prefix, then returns all words starting with that prefix, sorted alphabetically. Build a trie recursively and traverse it to collect matching words.",
    examples: [
      'autocomplete(["apple","app","apricot","banana"], "ap") => ["app","apple","apricot"]',
    ],
    constraints: ["1 <= words.length <= 1000", "Must build a trie structure using recursion"],
    functionName: "autocomplete",
    starterCode: `function autocomplete(words, prefix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["apple", "app", "apricot", "banana"], "ap"],
        expected: ["app", "apple", "apricot"],
        label: 'autocomplete(["apple","app","apricot","banana"], "ap")',
      },
      {
        input: [["car", "card", "care", "careful"], "care"],
        expected: ["care", "careful"],
        label: 'autocomplete prefix "care"',
      },
      {
        input: [["hello", "world"], "z"],
        expected: [],
        label: 'autocomplete no match',
      },
      {
        input: [["a", "ab", "abc"], ""],
        expected: ["a", "ab", "abc"],
        label: 'autocomplete empty prefix',
      },
    ],
  },
  {
    id: "rec-interval-scheduling",
    title: "Optimal BST Cost (Recursive)",
    difficulty: "12-advanced",
    category: "Recursion",
    description:
      "Given sorted keys and their search frequencies, compute the minimum cost of constructing an optimal binary search tree. The cost of accessing a key at depth d is freq[i] * (d + 1). Use recursion with memoization.",
    examples: [
      "optimalBST([10,12,20], [34,8,50]) => 142",
    ],
    constraints: ["1 <= n <= 50", "Must use recursion with memoization"],
    functionName: "optimalBST",
    starterCode: `function optimalBST(keys, freq) {\n  // Return minimum search cost\n}`,
    testCases: [
      { input: [[10, 12], [34, 50]], expected: 118, label: "optimalBST(2 keys)" },
      { input: [[10, 12, 20], [34, 8, 50]], expected: 142, label: "optimalBST(3 keys)" },
      { input: [[1], [10]], expected: 10, label: "optimalBST(1 key)" },
      { input: [[10, 20, 30, 40], [4, 2, 6, 3]], expected: 26, label: "optimalBST(4 keys)" },
    ],
  },
  {
    id: "rec-painter-partition",
    title: "Painter's Partition Problem",
    difficulty: "12-advanced",
    category: "Recursion",
    description:
      "Given n boards of lengths in an array, and k painters where each painter paints contiguous boards, minimize the maximum length any painter has to paint. Use recursive binary search / divide and conquer.",
    examples: [
      "painterPartition([10,20,30,40], 2) => 60",
    ],
    constraints: ["1 <= k <= n <= 50", "1 <= boards[i] <= 10000"],
    functionName: "painterPartition",
    starterCode: `function painterPartition(boards, k) {\n  // Return minimum of maximum partition sum\n}`,
    testCases: [
      { input: [[10, 20, 30, 40], 2], expected: 60, label: "painterPartition([10,20,30,40], 2)" },
      { input: [[10, 20, 30, 40], 1], expected: 100, label: "painterPartition(1 painter)" },
      { input: [[10, 20, 30, 40], 4], expected: 40, label: "painterPartition(4 painters)" },
      { input: [[5, 5, 5, 5], 2], expected: 10, label: "painterPartition(equal boards)" },
    ],
  },
  {
    id: "rec-kth-two-sorted",
    title: "K-th Element of Two Sorted Arrays",
    difficulty: "12-advanced",
    category: "Recursion",
    description:
      "Given two sorted arrays and an integer k, find the k-th smallest element (1-indexed) in the combined sorted order. Use a recursive divide and conquer approach with O(log(min(m,n))) complexity.",
    examples: [
      "kthElement([2,3,6,7,9], [1,4,8,10], 5) => 6",
    ],
    constraints: ["1 <= k <= m + n", "Arrays are sorted in ascending order"],
    functionName: "kthElement",
    starterCode: `function kthElement(arr1, arr2, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 6, 7, 9], [1, 4, 8, 10], 5], expected: 6, label: "kthElement(k=5)" },
      { input: [[1, 2], [3, 4], 1], expected: 1, label: "kthElement(k=1)" },
      { input: [[1, 2], [3, 4], 4], expected: 4, label: "kthElement(k=4)" },
      { input: [[], [1, 2, 3], 2], expected: 2, label: "kthElement(one empty)" },
      { input: [[1, 3, 5], [2, 4, 6], 3], expected: 3, label: "kthElement(interleaved)" },
    ],
  },

  // ── LEVEL 13-expert ────────────────────────────────────
  {
    id: "rec-strassen-multiply",
    title: "Strassen Matrix Multiplication (Simplified)",
    difficulty: "13-expert",
    category: "Recursion",
    description:
      "Implement Strassen's algorithm for matrix multiplication on 2x2 matrices. Given two 2x2 matrices A and B, compute their product using only 7 multiplications (instead of 8) via Strassen's formulas. Return the resulting 2x2 matrix.",
    examples: [
      "strassen([[1,2],[3,4]], [[5,6],[7,8]]) => [[19,22],[43,50]]",
    ],
    constraints: ["Matrices are 2x2", "Must use Strassen's 7-multiplication method"],
    functionName: "strassen",
    starterCode: `function strassen(A, B) {\n  // Implement Strassen's algorithm for 2x2 matrices\n}`,
    testCases: [
      {
        input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]]],
        expected: [[19, 22], [43, 50]],
        label: "strassen(basic)",
      },
      {
        input: [[[1, 0], [0, 1]], [[5, 6], [7, 8]]],
        expected: [[5, 6], [7, 8]],
        label: "strassen(identity)",
      },
      {
        input: [[[2, 0], [0, 2]], [[3, 4], [5, 6]]],
        expected: [[6, 8], [10, 12]],
        label: "strassen(scalar matrix)",
      },
      {
        input: [[[0, 0], [0, 0]], [[1, 2], [3, 4]]],
        expected: [[0, 0], [0, 0]],
        label: "strassen(zero matrix)",
      },
    ],
  },
  {
    id: "rec-convex-hull",
    title: "Convex Hull (Divide & Conquer)",
    difficulty: "13-expert",
    category: "Recursion",
    description:
      "Given a set of 2D points, compute the convex hull using a divide and conquer approach. Return the hull points in counter-clockwise order starting from the leftmost-lowest point.",
    examples: [
      "convexHull([[0,0],[1,1],[2,2],[0,2],[2,0]]) => [[0,0],[2,0],[2,2],[0,2]]",
    ],
    constraints: ["3 <= points.length <= 10000", "Must use divide and conquer"],
    functionName: "convexHull",
    starterCode: `function convexHull(points) {\n  // Return hull points in counter-clockwise order\n}`,
    testCases: [
      {
        input: [[[0, 0], [1, 0], [0, 1]]],
        expected: [[0, 0], [1, 0], [0, 1]],
        label: "convexHull(triangle)",
      },
      {
        input: [[[0, 0], [1, 1], [2, 0], [1, 2]]],
        expected: [[0, 0], [2, 0], [1, 2]],
        label: "convexHull(with interior point)",
      },
      {
        input: [[[0, 0], [4, 0], [4, 4], [0, 4], [2, 2]]],
        expected: [[0, 0], [4, 0], [4, 4], [0, 4]],
        label: "convexHull(square with center)",
      },
    ],
  },
  {
    id: "rec-power-set-with-dups",
    title: "Subsets with Duplicates",
    difficulty: "13-expert",
    category: "Recursion",
    description:
      "Given an array of integers that may contain duplicates, return all possible unique subsets. Each subset should be sorted, and the collection of subsets should contain no duplicates. Sort the output by length, then lexicographically.",
    examples: [
      "subsetsWithDup([1,2,2]) => [[],[1],[2],[1,2],[2,2],[1,2,2]]",
    ],
    constraints: ["0 <= arr.length <= 10", "Must use recursion"],
    functionName: "subsetsWithDup",
    starterCode: `function subsetsWithDup(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: [[]], label: "subsetsWithDup([])" },
      {
        input: [[1, 2, 2]],
        expected: [[], [1], [2], [1, 2], [2, 2], [1, 2, 2]],
        label: "subsetsWithDup([1,2,2])",
      },
      {
        input: [[1, 1]],
        expected: [[], [1], [1, 1]],
        label: "subsetsWithDup([1,1])",
      },
      {
        input: [[3, 1, 2]],
        expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]],
        label: "subsetsWithDup([3,1,2])",
      },
    ],
  },
  {
    id: "rec-wildcard-match",
    title: "Wildcard Pattern Matching",
    difficulty: "13-expert",
    category: "Recursion",
    description:
      "Implement wildcard pattern matching with '?' and '*'. '?' matches exactly one character. '*' matches any sequence of characters (including empty). The matching should cover the entire input string. Use recursion with memoization.",
    examples: [
      'wildcardMatch("aa", "a") => false',
      'wildcardMatch("aa", "*") => true',
      'wildcardMatch("cb", "?a") => false',
    ],
    constraints: ["0 <= s.length <= 200", "0 <= p.length <= 200"],
    functionName: "wildcardMatch",
    starterCode: `function wildcardMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: 'wildcardMatch("aa","a")' },
      { input: ["aa", "*"], expected: true, label: 'wildcardMatch("aa","*")' },
      { input: ["cb", "?a"], expected: false, label: 'wildcardMatch("cb","?a")' },
      { input: ["adceb", "*a*b"], expected: true, label: 'wildcardMatch("adceb","*a*b")' },
      { input: ["", "*"], expected: true, label: 'wildcardMatch("","*")' },
    ],
  },

  // ── LEVEL 14-expert ────────────────────────────────────
  {
    id: "rec-multiply-strings",
    title: "Multiply Large Numbers (Recursive)",
    difficulty: "14-expert",
    category: "Recursion",
    description:
      "Given two non-negative integers represented as strings, multiply them and return the result as a string. Use a recursive divide-and-conquer approach (split each number in half). Do not use built-in big integer types.",
    examples: [
      'multiply("123", "456") => "56088"',
      'multiply("0", "999") => "0"',
    ],
    constraints: ["1 <= num1.length, num2.length <= 200", "No leading zeros except '0' itself"],
    functionName: "multiply",
    starterCode: `function multiply(num1, num2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["0", "0"], expected: "0", label: 'multiply("0","0")' },
      { input: ["2", "3"], expected: "6", label: 'multiply("2","3")' },
      { input: ["123", "456"], expected: "56088", label: 'multiply("123","456")' },
      { input: ["999", "999"], expected: "998001", label: 'multiply("999","999")' },
      { input: ["12345", "6789"], expected: "83810205", label: 'multiply("12345","6789")' },
    ],
  },
  {
    id: "rec-optimal-game",
    title: "Optimal Game Strategy (Recursive)",
    difficulty: "14-expert",
    category: "Recursion",
    description:
      "Given an array of coin values, two players take turns picking a coin from either end. Both play optimally to maximize their own score. Return the maximum score the first player can achieve. Use recursion with memoization.",
    examples: [
      "optimalGame([5, 3, 7, 10]) => 15",
      "optimalGame([8, 15, 3, 7]) => 22",
    ],
    constraints: ["2 <= arr.length <= 100", "arr.length is even"],
    functionName: "optimalGame",
    starterCode: `function optimalGame(coins) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 7, 10]], expected: 15, label: "optimalGame([5,3,7,10])" },
      { input: [[8, 15, 3, 7]], expected: 22, label: "optimalGame([8,15,3,7])" },
      { input: [[1, 2]], expected: 2, label: "optimalGame([1,2])" },
      { input: [[20, 30, 2, 2, 2, 10]], expected: 42, label: "optimalGame(6 coins)" },
    ],
  },
  {
    id: "rec-palindrome-partition",
    title: "Palindrome Partitioning",
    difficulty: "14-expert",
    category: "Recursion",
    description:
      "Given a string, partition it such that every substring in the partition is a palindrome. Return all possible palindrome partitionings. Each partition is an array of strings.",
    examples: [
      'palindromePartition("aab") => [["a","a","b"],["aa","b"]]',
    ],
    constraints: ["1 <= s.length <= 16", "Must use recursion/backtracking"],
    functionName: "palindromePartition",
    starterCode: `function palindromePartition(s) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["aab"],
        expected: [["a", "a", "b"], ["aa", "b"]],
        label: 'palindromePartition("aab")',
      },
      {
        input: ["a"],
        expected: [["a"]],
        label: 'palindromePartition("a")',
      },
      {
        input: ["aba"],
        expected: [["a", "b", "a"], ["aba"]],
        label: 'palindromePartition("aba")',
      },
      {
        input: ["aaa"],
        expected: [["a", "a", "a"], ["a", "aa"], ["aa", "a"], ["aaa"]],
        label: 'palindromePartition("aaa")',
      },
    ],
  },
  {
    id: "rec-interleaving-string",
    title: "Interleaving Strings (Recursive)",
    difficulty: "14-expert",
    category: "Recursion",
    description:
      "Given three strings s1, s2, and s3, determine if s3 is formed by interleaving s1 and s2. An interleaving preserves the relative order of characters from each string. Use recursion with memoization.",
    examples: [
      'isInterleave("aab", "axy", "aaxaby") => true',
      'isInterleave("aab", "axy", "abaaxy") => false',
    ],
    constraints: ["0 <= s1.length, s2.length <= 100", "s3.length == s1.length + s2.length"],
    functionName: "isInterleave",
    starterCode: `function isInterleave(s1, s2, s3) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab", "axy", "aaxaby"], expected: true, label: 'isInterleave("aab","axy","aaxaby")' },
      { input: ["aab", "axy", "abaaxy"], expected: false, label: 'isInterleave("aab","axy","abaaxy")' },
      { input: ["", "", ""], expected: true, label: 'isInterleave("","","")' },
      { input: ["a", "b", "ab"], expected: true, label: 'isInterleave("a","b","ab")' },
      { input: ["a", "b", "ba"], expected: true, label: 'isInterleave("a","b","ba")' },
    ],
  },

  // ── LEVEL 15-expert ────────────────────────────────────
  {
    id: "rec-burst-balloons",
    title: "Burst Balloons (Recursive)",
    difficulty: "15-expert",
    category: "Recursion",
    description:
      "Given n balloons with values, bursting balloon i gives nums[left]*nums[i]*nums[right] coins (where left and right are adjacent un-burst balloons; use 1 if no neighbor). Find the maximum coins you can collect by bursting all balloons. Use recursion with memoization.",
    examples: [
      "burstBalloons([3,1,5,8]) => 167",
    ],
    constraints: ["1 <= n <= 300", "0 <= nums[i] <= 100"],
    functionName: "burstBalloons",
    starterCode: `function burstBalloons(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 5, 8]], expected: 167, label: "burstBalloons([3,1,5,8])" },
      { input: [[1, 5]], expected: 10, label: "burstBalloons([1,5])" },
      { input: [[5]], expected: 5, label: "burstBalloons([5])" },
      { input: [[3, 1, 5]], expected: 35, label: "burstBalloons([3,1,5])" },
    ],
  },
  {
    id: "rec-decode-ways",
    title: "Decode Ways (Recursive)",
    difficulty: "15-expert",
    category: "Recursion",
    description:
      "A message containing letters A-Z is encoded where A=1, B=2, ..., Z=26. Given a string of digits, return the total number of ways to decode it. Use recursion with memoization.",
    examples: [
      'numDecodings("12") => 2',
      'numDecodings("226") => 3',
    ],
    constraints: ["1 <= s.length <= 100", "s contains only digits"],
    functionName: "numDecodings",
    starterCode: `function numDecodings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["12"], expected: 2, label: 'numDecodings("12")' },
      { input: ["226"], expected: 3, label: 'numDecodings("226")' },
      { input: ["0"], expected: 0, label: 'numDecodings("0")' },
      { input: ["06"], expected: 0, label: 'numDecodings("06")' },
      { input: ["11106"], expected: 2, label: 'numDecodings("11106")' },
    ],
  },
  {
    id: "rec-scramble-string",
    title: "Scramble String (Recursive)",
    difficulty: "15-expert",
    category: "Recursion",
    description:
      "A string can be 'scrambled' by splitting it into two non-empty substrings, optionally swapping them, and recursively scrambling each substring. Given two strings s1 and s2 of equal length, determine if s2 is a scrambled version of s1. Use recursion with memoization.",
    examples: [
      'isScramble("great", "rgeat") => true',
      'isScramble("abcde", "caebd") => false',
    ],
    constraints: ["s1.length == s2.length", "1 <= s1.length <= 30"],
    functionName: "isScramble",
    starterCode: `function isScramble(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["great", "rgeat"], expected: true, label: 'isScramble("great","rgeat")' },
      { input: ["abcde", "caebd"], expected: false, label: 'isScramble("abcde","caebd")' },
      { input: ["a", "a"], expected: true, label: 'isScramble("a","a")' },
      { input: ["ab", "ba"], expected: true, label: 'isScramble("ab","ba")' },
    ],
  },
  {
    id: "rec-largest-rectangle",
    title: "Largest Rectangle in Histogram (D&C)",
    difficulty: "15-expert",
    category: "Recursion",
    description:
      "Given an array of bar heights representing a histogram, find the area of the largest rectangle that can be formed. Use a divide and conquer approach: find the minimum height bar, then the answer is max of (min_height * width, recursion on left of min, recursion on right of min).",
    examples: [
      "largestRectangle([2,1,5,6,2,3]) => 10",
    ],
    constraints: ["1 <= heights.length <= 10000", "0 <= heights[i] <= 10000"],
    functionName: "largestRectangle",
    starterCode: `function largestRectangle(heights) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 1, 5, 6, 2, 3]], expected: 10, label: "largestRectangle([2,1,5,6,2,3])" },
      { input: [[2, 4]], expected: 4, label: "largestRectangle([2,4])" },
      { input: [[1]], expected: 1, label: "largestRectangle([1])" },
      { input: [[3, 3, 3, 3]], expected: 12, label: "largestRectangle([3,3,3,3])" },
    ],
  },

  // ── LEVEL 16-expert ────────────────────────────────────
  {
    id: "rec-distinct-subseq",
    title: "Distinct Subsequences (Recursive)",
    difficulty: "16-expert",
    category: "Recursion",
    description:
      "Given strings s and t, return the number of distinct subsequences of s that equal t. Use recursion with memoization.",
    examples: [
      'numDistinct("rabbbit", "rabbit") => 3',
      'numDistinct("babgbag", "bag") => 5',
    ],
    constraints: ["0 <= s.length, t.length <= 1000"],
    functionName: "numDistinct",
    starterCode: `function numDistinct(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["rabbbit", "rabbit"], expected: 3, label: 'numDistinct("rabbbit","rabbit")' },
      { input: ["babgbag", "bag"], expected: 5, label: 'numDistinct("babgbag","bag")' },
      { input: ["", "a"], expected: 0, label: 'numDistinct("","a")' },
      { input: ["a", ""], expected: 1, label: 'numDistinct("a","")' },
    ],
  },
  {
    id: "rec-partition-equal-subset",
    title: "Partition Equal Subset Sum",
    difficulty: "16-expert",
    category: "Recursion",
    description:
      "Given a non-empty array of positive integers, determine if the array can be partitioned into two subsets such that the sum of elements in both subsets is equal. Use recursion with memoization.",
    examples: [
      "canPartition([1,5,11,5]) => true",
      "canPartition([1,2,3,5]) => false",
    ],
    constraints: ["1 <= arr.length <= 200", "1 <= arr[i] <= 100"],
    functionName: "canPartition",
    starterCode: `function canPartition(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 5, 11, 5]], expected: true, label: "canPartition([1,5,11,5])" },
      { input: [[1, 2, 3, 5]], expected: false, label: "canPartition([1,2,3,5])" },
      { input: [[1, 1]], expected: true, label: "canPartition([1,1])" },
      { input: [[2, 2, 1, 1]], expected: true, label: "canPartition([2,2,1,1])" },
    ],
  },
  {
    id: "rec-super-egg-drop",
    title: "Super Egg Drop (Recursive)",
    difficulty: "16-expert",
    category: "Recursion",
    description:
      "You have k eggs and a building with n floors. Find the minimum number of trials needed to determine the critical floor (the highest floor from which an egg can be dropped without breaking). Use recursion with memoization and binary search optimization.",
    examples: [
      "superEggDrop(1, 10) => 10",
      "superEggDrop(2, 6) => 3",
    ],
    constraints: ["1 <= k <= 100", "1 <= n <= 10000"],
    functionName: "superEggDrop",
    starterCode: `function superEggDrop(k, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 10], expected: 10, label: "superEggDrop(1,10)" },
      { input: [2, 6], expected: 3, label: "superEggDrop(2,6)" },
      { input: [2, 10], expected: 4, label: "superEggDrop(2,10)" },
      { input: [3, 14], expected: 4, label: "superEggDrop(3,14)" },
    ],
  },
  {
    id: "rec-min-cost-tree",
    title: "Minimum Cost Tree From Leaf Values",
    difficulty: "16-expert",
    category: "Recursion",
    description:
      "Given an array of positive integers (leaf values in in-order traversal of a tree), each internal node's value is the product of the maximum leaf values of its left and right subtrees. Minimize the sum of all internal node values. Use recursion with memoization.",
    examples: [
      "mctFromLeafValues([6,2,4]) => 32",
    ],
    constraints: ["2 <= arr.length <= 40", "1 <= arr[i] <= 15"],
    functionName: "mctFromLeafValues",
    starterCode: `function mctFromLeafValues(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[6, 2, 4]], expected: 32, label: "mctFromLeafValues([6,2,4])" },
      { input: [[1, 2]], expected: 2, label: "mctFromLeafValues([1,2])" },
      { input: [[4, 11]], expected: 44, label: "mctFromLeafValues([4,11])" },
      { input: [[6, 2, 4, 8]], expected: 100, label: "mctFromLeafValues([6,2,4,8])" },
    ],
  },

  // ── LEVEL 17-master ────────────────────────────────────
  {
    id: "rec-master-theorem",
    title: "Master Theorem Solver",
    difficulty: "17-master",
    category: "Recursion",
    description:
      "Implement a function that applies the Master Theorem to determine the asymptotic complexity of a recurrence T(n) = a*T(n/b) + O(n^d). Given a, b, and d, return the complexity class as a string: 'O(n^d)' if d > log_b(a), 'O(n^d * log(n))' if d == log_b(a), or 'O(n^log_b(a))' if d < log_b(a). Round log_b(a) to 4 decimal places for comparison.",
    examples: [
      'masterTheorem(2, 2, 1) => "O(n^d * log(n))"',
      'masterTheorem(4, 2, 1) => "O(n^log_b(a))"',
    ],
    constraints: ["a >= 1", "b > 1", "d >= 0"],
    functionName: "masterTheorem",
    starterCode: `function masterTheorem(a, b, d) {\n  // Return complexity string\n}`,
    testCases: [
      { input: [2, 2, 1], expected: "O(n^d * log(n))", label: "masterTheorem(2,2,1) - merge sort" },
      { input: [4, 2, 1], expected: "O(n^log_b(a))", label: "masterTheorem(4,2,1)" },
      { input: [2, 2, 2], expected: "O(n^d)", label: "masterTheorem(2,2,2)" },
      { input: [1, 2, 0], expected: "O(n^d * log(n))", label: "masterTheorem(1,2,0) - binary search" },
      { input: [8, 2, 2], expected: "O(n^log_b(a))", label: "masterTheorem(8,2,2)" },
    ],
  },
  {
    id: "rec-trampoline",
    title: "Trampolining (Stack-safe Recursion)",
    difficulty: "17-master",
    category: "Recursion",
    description:
      "Implement a trampoline function that makes recursive functions stack-safe. The trampoline takes a function that may return a 'thunk' (a zero-argument function for the next step) or a final value. It keeps calling the result until a non-function value is returned. Then implement a trampolined factorial that works for very large n without stack overflow. Return [trampolinedFactorial(n)] where the factorial is computed mod 10^9+7 to avoid huge numbers.",
    examples: [
      "trampolinedFactorial(5) => 120",
      "trampolinedFactorial(10000) => 531950728",
    ],
    constraints: ["0 <= n <= 100000", "Return result mod 10^9+7"],
    functionName: "trampolinedFactorial",
    starterCode: `function trampolinedFactorial(n) {\n  // Implement trampoline + trampolined factorial\n  // Return factorial(n) mod 1000000007\n}`,
    testCases: [
      { input: [0], expected: 1, label: "trampolinedFactorial(0)" },
      { input: [5], expected: 120, label: "trampolinedFactorial(5)" },
      { input: [10], expected: 3628800, label: "trampolinedFactorial(10)" },
      { input: [10000], expected: 531950728, label: "trampolinedFactorial(10000)" },
      { input: [100000], expected: 457992974, label: "trampolinedFactorial(100000)" },
    ],
  },
  {
    id: "rec-church-numerals",
    title: "Church Numerals",
    difficulty: "17-master",
    category: "Recursion",
    description:
      "Implement Church numerals using functions. A Church numeral n is a function that takes a function f and returns f composed n times. Implement: toChurch(n) converts an integer to a Church numeral, fromChurch(cn) converts back, churchAdd(a,b) adds two Church numerals, churchMul(a,b) multiplies them. Return fromChurch(churchMul(churchAdd(toChurch(a), toChurch(b)), toChurch(c))).",
    examples: [
      "churchCalc(2, 3, 4) => 20",
      "churchCalc(0, 1, 5) => 5",
    ],
    constraints: ["0 <= a, b, c <= 10", "Must use function composition"],
    functionName: "churchCalc",
    starterCode: `function churchCalc(a, b, c) {\n  // Implement Church numerals: toChurch, fromChurch, churchAdd, churchMul\n  // Return fromChurch(churchMul(churchAdd(toChurch(a), toChurch(b)), toChurch(c)))\n}`,
    testCases: [
      { input: [2, 3, 4], expected: 20, label: "churchCalc(2,3,4) = (2+3)*4" },
      { input: [0, 1, 5], expected: 5, label: "churchCalc(0,1,5) = (0+1)*5" },
      { input: [1, 1, 1], expected: 2, label: "churchCalc(1,1,1) = (1+1)*1" },
      { input: [0, 0, 5], expected: 0, label: "churchCalc(0,0,5) = (0+0)*5" },
      { input: [3, 2, 3], expected: 15, label: "churchCalc(3,2,3) = (3+2)*3" },
    ],
  },
  {
    id: "rec-mutual-recursion",
    title: "Mutual Recursion: Hofstadter",
    difficulty: "17-master",
    category: "Recursion",
    description:
      "Implement Hofstadter's Female (F) and Male (M) sequences using mutual recursion with memoization. F(0) = 1, M(0) = 0, F(n) = n - M(F(n-1)), M(n) = n - F(M(n-1)). Return [F(n), M(n)] for a given n.",
    examples: [
      "hofstadter(0) => [1, 0]",
      "hofstadter(5) => [3, 3]",
    ],
    constraints: ["0 <= n <= 1000", "Must use mutual recursion"],
    functionName: "hofstadter",
    starterCode: `function hofstadter(n) {\n  // Return [F(n), M(n)]\n}`,
    testCases: [
      { input: [0], expected: [1, 0], label: "hofstadter(0)" },
      { input: [1], expected: [1, 0], label: "hofstadter(1)" },
      { input: [5], expected: [3, 3], label: "hofstadter(5)" },
      { input: [10], expected: [6, 6], label: "hofstadter(10)" },
      { input: [20], expected: [12, 13], label: "hofstadter(20)" },
    ],
  },

  // ── LEVEL 18-master ────────────────────────────────────
  {
    id: "rec-y-combinator",
    title: "Y-Combinator Implementation",
    difficulty: "18-master",
    category: "Recursion",
    description:
      "Implement the Y-combinator (fixed-point combinator) that enables recursion for anonymous functions. The Y-combinator takes a function of shape f => n => ... and returns a recursive version. Use it to compute factorial. Y(f => n => n <= 1 ? 1 : n * f(n-1))(n) should return n!.",
    examples: [
      "yFactorial(5) => 120",
      "yFactorial(0) => 1",
    ],
    constraints: ["0 <= n <= 20", "Must implement a Y-combinator"],
    functionName: "yFactorial",
    starterCode: `function yFactorial(n) {\n  // Implement Y combinator, use it to compute factorial\n}`,
    testCases: [
      { input: [0], expected: 1, label: "yFactorial(0)" },
      { input: [1], expected: 1, label: "yFactorial(1)" },
      { input: [5], expected: 120, label: "yFactorial(5)" },
      { input: [10], expected: 3628800, label: "yFactorial(10)" },
      { input: [12], expected: 479001600, label: "yFactorial(12)" },
    ],
  },
  {
    id: "rec-cps-transform",
    title: "CPS Transform (Continuation-Passing Style)",
    difficulty: "18-master",
    category: "Recursion",
    description:
      "Implement a CPS (Continuation-Passing Style) version of Fibonacci. Instead of returning a value, each recursive call takes a continuation (callback). The function cpsFib(n, k) calls k with the nth Fibonacci number. Wrap it as fibCPS(n) that returns the result. This style enables tail-call optimization to avoid stack overflow.",
    examples: [
      "fibCPS(0) => 0",
      "fibCPS(10) => 55",
    ],
    constraints: ["0 <= n <= 30", "Must use CPS"],
    functionName: "fibCPS",
    starterCode: `function fibCPS(n) {\n  // Implement CPS-style Fibonacci\n}`,
    testCases: [
      { input: [0], expected: 0, label: "fibCPS(0)" },
      { input: [1], expected: 1, label: "fibCPS(1)" },
      { input: [10], expected: 55, label: "fibCPS(10)" },
      { input: [20], expected: 6765, label: "fibCPS(20)" },
      { input: [25], expected: 75025, label: "fibCPS(25)" },
    ],
  },
  {
    id: "rec-unfold",
    title: "Recursive Unfold (Anamorphism)",
    difficulty: "18-master",
    category: "Recursion",
    description:
      "Implement 'unfold', the dual of reduce. unfold(fn, seed) repeatedly applies fn to a seed value. fn returns null to stop, or [value, nextSeed] to emit a value and continue. Use this to implement: (1) range(start, end) using unfold, (2) fibonacci sequence of length n using unfold. Return the result of generating the first n Fibonacci numbers.",
    examples: [
      "unfoldFib(5) => [0,1,1,2,3]",
      "unfoldFib(8) => [0,1,1,2,3,5,8,13]",
    ],
    constraints: ["0 <= n <= 40", "Must implement and use unfold"],
    functionName: "unfoldFib",
    starterCode: `function unfoldFib(n) {\n  // Implement unfold, then use it to generate Fibonacci sequence\n}`,
    testCases: [
      { input: [0], expected: [], label: "unfoldFib(0)" },
      { input: [1], expected: [0], label: "unfoldFib(1)" },
      { input: [5], expected: [0, 1, 1, 2, 3], label: "unfoldFib(5)" },
      { input: [8], expected: [0, 1, 1, 2, 3, 5, 8, 13], label: "unfoldFib(8)" },
      { input: [10], expected: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34], label: "unfoldFib(10)" },
    ],
  },
  {
    id: "rec-memoize-recursive",
    title: "Generic Recursive Memoizer",
    difficulty: "18-master",
    category: "Recursion",
    description:
      "Implement a generic memoize function that can memoize any recursive function. The trick: the recursive function must call through the memoized version, not itself. Implement memoize(fn) where fn receives itself as first argument: fn(self, ...args). Use it to compute the nth Fibonacci and return the result. The function should be: memoizedFib(n).",
    examples: [
      "memoizedFib(10) => 55",
      "memoizedFib(30) => 832040",
    ],
    constraints: ["0 <= n <= 40", "Must implement a generic memoizer"],
    functionName: "memoizedFib",
    starterCode: `function memoizedFib(n) {\n  // Implement generic memoize, use it for Fibonacci\n}`,
    testCases: [
      { input: [0], expected: 0, label: "memoizedFib(0)" },
      { input: [1], expected: 1, label: "memoizedFib(1)" },
      { input: [10], expected: 55, label: "memoizedFib(10)" },
      { input: [30], expected: 832040, label: "memoizedFib(30)" },
      { input: [40], expected: 102334155, label: "memoizedFib(40)" },
    ],
  },

  // ── LEVEL 19-extreme ───────────────────────────────────
  {
    id: "rec-lambda-calculus",
    title: "Lambda Calculus Evaluator",
    difficulty: "19-extreme",
    category: "Recursion",
    description:
      "Implement a simple lambda calculus evaluator. Expressions are represented as: ['var', name] for variables, ['abs', param, body] for lambda abstractions, ['app', func, arg] for application. Implement substitute(expr, varName, value) and evaluate(expr) using recursive beta reduction. Evaluate the given expression and return it in the same format. If the result is a number encoding (Church numeral applied to an increment function and 0), return the number.",
    examples: [
      'evalLambda(["app", ["abs", "x", ["var", "x"]], ["var", "y"]]) => ["var", "y"]',
    ],
    constraints: ["Expression depth <= 100", "Must use recursive evaluation"],
    functionName: "evalLambda",
    starterCode: `function evalLambda(expr) {\n  // Implement lambda calculus evaluator\n}`,
    testCases: [
      {
        input: [["app", ["abs", "x", ["var", "x"]], ["var", "y"]]],
        expected: ["var", "y"],
        label: "identity application",
      },
      {
        input: [["abs", "x", ["var", "x"]]],
        expected: ["abs", "x", ["var", "x"]],
        label: "identity function unchanged",
      },
      {
        input: [["app", ["abs", "x", ["abs", "y", ["var", "x"]]], ["var", "z"]]],
        expected: ["abs", "y", ["var", "z"]],
        label: "K combinator applied",
      },
      {
        input: [["var", "a"]],
        expected: ["var", "a"],
        label: "free variable unchanged",
      },
    ],
  },
  {
    id: "rec-parser-combinator",
    title: "Parser Combinator (Recursive)",
    difficulty: "19-extreme",
    category: "Recursion",
    description:
      "Implement a recursive descent parser for a simple arithmetic language. Support: integers, +, *, and parentheses. Return an AST represented as nested arrays: ['num', n], ['add', left, right], ['mul', left, right]. Standard precedence: * binds tighter than +. Parse the given string and return the AST.",
    examples: [
      'parseExpr("3+2*4") => ["add", ["num", 3], ["mul", ["num", 2], ["num", 4]]]',
    ],
    constraints: ["Valid expression with no spaces", "Must use recursive descent parsing"],
    functionName: "parseExpr",
    starterCode: `function parseExpr(input) {\n  // Implement recursive descent parser\n}`,
    testCases: [
      {
        input: ["42"],
        expected: ["num", 42],
        label: 'parseExpr("42")',
      },
      {
        input: ["3+2"],
        expected: ["add", ["num", 3], ["num", 2]],
        label: 'parseExpr("3+2")',
      },
      {
        input: ["3+2*4"],
        expected: ["add", ["num", 3], ["mul", ["num", 2], ["num", 4]]],
        label: 'parseExpr("3+2*4")',
      },
      {
        input: ["(3+2)*4"],
        expected: ["mul", ["add", ["num", 3], ["num", 2]], ["num", 4]],
        label: 'parseExpr("(3+2)*4")',
      },
    ],
  },
  {
    id: "rec-catamorphism",
    title: "Catamorphism (Generalized Fold)",
    difficulty: "19-extreme",
    category: "Recursion",
    description:
      "Implement a catamorphism (generalized fold) for a recursive tree data structure. A tree is either ['leaf', value] or ['node', left, right]. Implement cata(tree, leafFn, nodeFn) that recursively processes the tree: for a leaf it applies leafFn(value), for a node it applies nodeFn(leftResult, rightResult). Use it to: (1) sum all leaves, (2) find the depth. Return [sum, depth].",
    examples: [
      'treeCata(["node", ["leaf", 1], ["leaf", 2]]) => [3, 2]',
    ],
    constraints: ["Tree depth <= 20", "Must implement catamorphism pattern"],
    functionName: "treeCata",
    starterCode: `function treeCata(tree) {\n  // Implement cata(tree, leafFn, nodeFn)\n  // Return [sum of leaves, depth of tree]\n}`,
    testCases: [
      {
        input: [["leaf", 5]],
        expected: [5, 1],
        label: "treeCata(leaf)",
      },
      {
        input: [["node", ["leaf", 1], ["leaf", 2]]],
        expected: [3, 2],
        label: "treeCata(simple node)",
      },
      {
        input: [["node", ["node", ["leaf", 1], ["leaf", 2]], ["leaf", 3]]],
        expected: [6, 3],
        label: "treeCata(nested)",
      },
      {
        input: [["node", ["leaf", 10], ["node", ["leaf", 20], ["leaf", 30]]]],
        expected: [60, 3],
        label: "treeCata(right-heavy)",
      },
    ],
  },
  {
    id: "rec-ski-combinator",
    title: "SKI Combinator Calculus",
    difficulty: "19-extreme",
    category: "Recursion",
    description:
      "Implement an evaluator for the SKI combinator calculus. S, K, I are combinators: I(x) = x, K(x)(y) = x, S(x)(y)(z) = x(z)(y(z)). Expressions are: 'S', 'K', 'I' (atoms), or ['app', left, right] for application. Reduce the expression until no more reductions are possible. Return the normal form.",
    examples: [
      'skiEval(["app", "I", "K"]) => "K"',
    ],
    constraints: ["Expression depth <= 50", "Must reduce using SKI rules recursively"],
    functionName: "skiEval",
    starterCode: `function skiEval(expr) {\n  // Implement SKI combinator evaluator\n}`,
    testCases: [
      {
        input: [["app", "I", "K"]],
        expected: "K",
        label: "I(K) = K",
      },
      {
        input: ["S"],
        expected: "S",
        label: "S alone",
      },
      {
        input: [["app", ["app", "K", "S"], "I"]],
        expected: "S",
        label: "K(S)(I) = S",
      },
      {
        input: [["app", "I", ["app", "I", "K"]]],
        expected: "K",
        label: "I(I(K)) = K",
      },
    ],
  },

  // ── LEVEL 20-impossible ────────────────────────────────
  {
    id: "rec-metacircular",
    title: "Metacircular Evaluator",
    difficulty: "20-impossible",
    category: "Recursion",
    description:
      "Implement a metacircular evaluator: a minimal Lisp interpreter. Support: numbers, symbols, (quote x), (if cond then else), (lambda (params) body), and function application. Expressions are nested arrays. Environment is a chain of {bindings, parent}. Evaluate the given expression with a base environment containing +, -, *, <, and =.",
    examples: [
      'lispEval(["*", 3, 4]) => 12',
      'lispEval([["lambda", ["x"], ["+", "x", 1]], 5]) => 6',
    ],
    constraints: ["Expression depth <= 50", "Must implement recursive eval/apply"],
    functionName: "lispEval",
    starterCode: `function lispEval(expr) {\n  // Implement a metacircular Lisp evaluator\n}`,
    testCases: [
      { input: [42], expected: 42, label: "lispEval(42) - number" },
      { input: [["+", 1, 2]], expected: 3, label: "lispEval((+ 1 2))" },
      { input: [["*", 3, 4]], expected: 12, label: "lispEval((* 3 4))" },
      {
        input: [["if", ["<", 1, 2], 10, 20]],
        expected: 10,
        label: "lispEval((if (< 1 2) 10 20))",
      },
      {
        input: [[["lambda", ["x"], ["+", "x", 1]], 5]],
        expected: 6,
        label: "lispEval(((lambda (x) (+ x 1)) 5))",
      },
    ],
  },
  {
    id: "rec-type-checker",
    title: "Simple Type Checker (Recursive)",
    difficulty: "20-impossible",
    category: "Recursion",
    description:
      "Implement a Hindley-Milner-style type checker for a simple expression language. Expressions: ['num', n], ['bool', b], ['var', name], ['if', cond, then, else], ['abs', param, body], ['app', func, arg], ['let', name, expr, body]. Infer the type of the expression. Return a string like 'number', 'boolean', 'a -> b', etc. Assume a simple type environment.",
    examples: [
      'typeCheck(["num", 42]) => "number"',
      'typeCheck(["abs", "x", ["var", "x"]]) => "a -> a"',
    ],
    constraints: ["Expression depth <= 20", "Must implement recursive type inference"],
    functionName: "typeCheck",
    starterCode: `function typeCheck(expr) {\n  // Implement recursive type inference\n}`,
    testCases: [
      { input: [["num", 42]], expected: "number", label: 'typeCheck(num)' },
      { input: [["bool", true]], expected: "boolean", label: 'typeCheck(bool)' },
      { input: [["abs", "x", ["var", "x"]]], expected: "a -> a", label: 'typeCheck(identity)' },
      {
        input: [["if", ["bool", true], ["num", 1], ["num", 2]]],
        expected: "number",
        label: 'typeCheck(if-then-else)',
      },
    ],
  },
  {
    id: "rec-lazy-eval",
    title: "Lazy Evaluation Engine",
    difficulty: "20-impossible",
    category: "Recursion",
    description:
      "Implement a lazy evaluation engine. Support thunks (delayed computations), lazy lists, and force (evaluation of thunks). Implement lazyRange(start, end) that creates a lazy list, lazyMap(fn, lazyList) that lazily maps, and lazyTake(n, lazyList) that forces n elements. Return the result of lazyTake(n, lazyMap(x => x*x, lazyRange(1, Infinity))).",
    examples: [
      "lazySquares(5) => [1,4,9,16,25]",
      "lazySquares(3) => [1,4,9]",
    ],
    constraints: ["1 <= n <= 10000", "Must use lazy evaluation (thunks)"],
    functionName: "lazySquares",
    starterCode: `function lazySquares(n) {\n  // Implement lazy evaluation with thunks\n}`,
    testCases: [
      { input: [1], expected: [1], label: "lazySquares(1)" },
      { input: [3], expected: [1, 4, 9], label: "lazySquares(3)" },
      { input: [5], expected: [1, 4, 9, 16, 25], label: "lazySquares(5)" },
      { input: [10], expected: [1, 4, 9, 16, 25, 36, 49, 64, 81, 100], label: "lazySquares(10)" },
    ],
  },
  {
    id: "rec-zipper",
    title: "Zipper Data Structure (Recursive)",
    difficulty: "20-impossible",
    category: "Recursion",
    description:
      "Implement a zipper for a binary tree. A zipper allows efficient navigation and modification of a tree. Implement: fromTree(tree) creates a zipper at root, goLeft(z)/goRight(z) navigates, goUp(z) goes to parent, modify(z, fn) modifies current node, toTree(z) converts back. Tree is [value, left, right] or null. Execute a sequence of operations and return the final tree.",
    examples: [
      'zipperOps([1,[2,null,null],[3,null,null]], [["goLeft"],["modify",10],["goUp"],["toTree"]]) => [1,[10,null,null],[3,null,null]]',
    ],
    constraints: ["Tree has at most 100 nodes", "Must implement zipper pattern recursively"],
    functionName: "zipperOps",
    starterCode: `function zipperOps(tree, operations) {\n  // Implement zipper and execute operations\n  // Operations: ["goLeft"], ["goRight"], ["goUp"], ["modify", newValue], ["toTree"]\n  // Return final tree after all operations\n}`,
    testCases: [
      {
        input: [
          [1, [2, null, null], [3, null, null]],
          [["goLeft"], ["modify", 10], ["goUp"], ["toTree"]],
        ],
        expected: [1, [10, null, null], [3, null, null]],
        label: "zipperOps(modify left child)",
      },
      {
        input: [
          [1, [2, null, null], [3, null, null]],
          [["goRight"], ["modify", 99], ["goUp"], ["toTree"]],
        ],
        expected: [1, [2, null, null], [99, null, null]],
        label: "zipperOps(modify right child)",
      },
      {
        input: [
          [1, null, null],
          [["modify", 42], ["toTree"]],
        ],
        expected: [42, null, null],
        label: "zipperOps(modify root)",
      },
      {
        input: [
          [1, [2, [4, null, null], null], [3, null, null]],
          [["goLeft"], ["goLeft"], ["modify", 100], ["goUp"], ["goUp"], ["toTree"]],
        ],
        expected: [1, [2, [100, null, null], null], [3, null, null]],
        label: "zipperOps(deep modify)",
      },
    ],
  },
];
