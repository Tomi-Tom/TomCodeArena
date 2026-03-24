import type { Challenge } from "./challenges";

export const backtrackingChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1-beginner
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-generate-parentheses-small",
    title: "Generate Parentheses (n=2)",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n = 2, generate all combinations of well-formed parentheses. Return the result sorted lexicographically.",
    examples: [
      'generateParentheses(2) => ["(())", "()()"]',
    ],
    constraints: ["n = 2", "Return results in sorted order"],
    functionName: "generateParentheses",
    starterCode: `function generateParentheses(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: ["(())", "()()"], label: "n=2" },
      { input: [1], expected: ["()"], label: "n=1" },
      { input: [0], expected: [""], label: "n=0" },
      { input: [3], expected: ["((()))", "(()())", "(())()", "()(())", "()()()"], label: "n=3" },
    ],
  },
  {
    id: "bt-subsets-basic",
    title: "Subsets",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer array of unique elements, return all possible subsets (the power set). The solution must not contain duplicate subsets. Return subsets sorted by length, then lexicographically.",
    examples: [
      "subsets([1,2,3]) => [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]",
    ],
    constraints: ["1 <= nums.length <= 10", "All elements are unique", "-10 <= nums[i] <= 10"],
    functionName: "subsets",
    starterCode: `function subsets(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]], label: "[1,2,3]" },
      { input: [[0]], expected: [[], [0]], label: "[0]" },
      { input: [[1, 2]], expected: [[], [1], [2], [1, 2]], label: "[1,2]" },
      { input: [[]], expected: [[]], label: "[]" },
    ],
  },
  {
    id: "bt-permutations-basic",
    title: "Permutations",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of distinct integers, return all possible permutations in any order.",
    examples: [
      "permutations([1,2,3]) => [[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]",
    ],
    constraints: ["1 <= nums.length <= 6", "All elements are distinct"],
    functionName: "permutations",
    starterCode: `function permutations(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], label: "[1,2,3]" },
      { input: [[0, 1]], expected: [[0, 1], [1, 0]], label: "[0,1]" },
      { input: [[1]], expected: [[1]], label: "[1]" },
      { input: [[1, 2]], expected: [[1, 2], [2, 1]], label: "[1,2]" },
    ],
  },
  {
    id: "bt-binary-strings",
    title: "Generate Binary Strings",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, generate all binary strings of length n. Return them sorted lexicographically.",
    examples: [
      'binaryStrings(2) => ["00","01","10","11"]',
    ],
    constraints: ["0 <= n <= 10"],
    functionName: "binaryStrings",
    starterCode: `function binaryStrings(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: ["00", "01", "10", "11"], label: "n=2" },
      { input: [1], expected: ["0", "1"], label: "n=1" },
      { input: [3], expected: ["000", "001", "010", "011", "100", "101", "110", "111"], label: "n=3" },
      { input: [0], expected: [""], label: "n=0" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 2-beginner
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-combinations",
    title: "Combinations",
    difficulty: "2-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given two integers n and k, return all possible combinations of k numbers chosen from the range [1, n]. Return combinations sorted lexicographically.",
    examples: [
      "combinations(4, 2) => [[1,2],[1,3],[1,4],[2,3],[2,4],[3,4]]",
    ],
    constraints: ["1 <= n <= 20", "1 <= k <= n"],
    functionName: "combinations",
    starterCode: `function combinations(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 2], expected: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]], label: "n=4, k=2" },
      { input: [1, 1], expected: [[1]], label: "n=1, k=1" },
      { input: [3, 3], expected: [[1, 2, 3]], label: "n=3, k=3" },
      { input: [3, 1], expected: [[1], [2], [3]], label: "n=3, k=1" },
    ],
  },
  {
    id: "bt-letter-case-permutation",
    title: "Letter Case Permutation",
    difficulty: "2-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string s, transform every letter to lowercase or uppercase to create another string. Return a list of all possible strings sorted lexicographically.",
    examples: [
      'letterCasePermutation("a1b2") => ["A1B2","A1b2","a1B2","a1b2"]',
    ],
    constraints: ["1 <= s.length <= 12", "s consists of letters and digits"],
    functionName: "letterCasePermutation",
    starterCode: `function letterCasePermutation(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a1b2"], expected: ["A1B2", "A1b2", "a1B2", "a1b2"], label: '"a1b2"' },
      { input: ["3z4"], expected: ["3Z4", "3z4"], label: '"3z4"' },
      { input: ["12"], expected: ["12"], label: '"12"' },
      { input: ["a"], expected: ["A", "a"], label: '"a"' },
    ],
  },
  {
    id: "bt-phone-letter-combinations",
    title: "Phone Letter Combinations",
    difficulty: "2-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string containing digits from 2-9, return all possible letter combinations that the number could represent (like on a phone keypad). Mapping: 2-abc, 3-def, 4-ghi, 5-jkl, 6-mno, 7-pqrs, 8-tuv, 9-wxyz.",
    examples: [
      'phoneCombinations("23") => ["ad","ae","af","bd","be","bf","cd","ce","cf"]',
    ],
    constraints: ["0 <= digits.length <= 4", "digits[i] is a digit in range [2, 9]"],
    functionName: "phoneCombinations",
    starterCode: `function phoneCombinations(digits) {\n  // Your code here\n}`,
    testCases: [
      { input: ["23"], expected: ["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"], label: '"23"' },
      { input: [""], expected: [], label: '""' },
      { input: ["2"], expected: ["a", "b", "c"], label: '"2"' },
      { input: ["79"], expected: ["pw", "px", "py", "pz", "qw", "qx", "qy", "qz", "rw", "rx", "ry", "rz", "sw", "sx", "sy", "sz"], label: '"79"' },
    ],
  },
  {
    id: "bt-count-subsets-sum",
    title: "Count Subsets with Sum",
    difficulty: "2-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of positive integers and a target sum, count the number of subsets whose elements sum to the target.",
    examples: [
      "countSubsetsWithSum([1,2,3,4,5], 5) => 3 (subsets: [5], [2,3], [1,4])",
    ],
    constraints: ["1 <= nums.length <= 20", "All elements are positive", "1 <= target <= 1000"],
    functionName: "countSubsetsWithSum",
    starterCode: `function countSubsetsWithSum(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 5], expected: 3, label: "[1,2,3,4,5], target=5" },
      { input: [[1, 1, 1, 1], 2], expected: 6, label: "[1,1,1,1], target=2" },
      { input: [[3, 3, 3], 9], expected: 1, label: "[3,3,3], target=9" },
      { input: [[1, 2], 10], expected: 0, label: "[1,2], target=10" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 3-beginner
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-subsets-with-duplicates",
    title: "Subsets II (with Duplicates)",
    difficulty: "3-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer array that may contain duplicates, return all possible subsets (power set). The solution set must not contain duplicate subsets. Return sorted.",
    examples: [
      "subsetsWithDup([1,2,2]) => [[],[1],[1,2],[1,2,2],[2],[2,2]]",
    ],
    constraints: ["1 <= nums.length <= 10", "-10 <= nums[i] <= 10"],
    functionName: "subsetsWithDup",
    starterCode: `function subsetsWithDup(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 2]], expected: [[], [1], [1, 2], [1, 2, 2], [2], [2, 2]], label: "[1,2,2]" },
      { input: [[0]], expected: [[], [0]], label: "[0]" },
      { input: [[1, 1]], expected: [[], [1], [1, 1]], label: "[1,1]" },
      { input: [[4, 4, 4, 1, 4]], expected: [[], [1], [1, 4], [1, 4, 4], [1, 4, 4, 4], [1, 4, 4, 4, 4], [4], [4, 4], [4, 4, 4], [4, 4, 4, 4]], label: "[4,4,4,1,4]" },
    ],
  },
  {
    id: "bt-permutations-duplicates",
    title: "Permutations II (with Duplicates)",
    difficulty: "3-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a collection of numbers that might contain duplicates, return all possible unique permutations in any order.",
    examples: [
      "permuteUnique([1,1,2]) => [[1,1,2],[1,2,1],[2,1,1]]",
    ],
    constraints: ["1 <= nums.length <= 8"],
    functionName: "permuteUnique",
    starterCode: `function permuteUnique(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2]], expected: [[1, 1, 2], [1, 2, 1], [2, 1, 1]], label: "[1,1,2]" },
      { input: [[1, 2, 3]], expected: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]], label: "[1,2,3]" },
      { input: [[1]], expected: [[1]], label: "[1]" },
      { input: [[2, 2]], expected: [[2, 2]], label: "[2,2]" },
    ],
  },
  {
    id: "bt-string-permutations",
    title: "String Permutations",
    difficulty: "3-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string with possible duplicate characters, return all unique permutations of the string sorted lexicographically.",
    examples: [
      'stringPermutations("aba") => ["aab","aba","baa"]',
    ],
    constraints: ["1 <= s.length <= 8"],
    functionName: "stringPermutations",
    starterCode: `function stringPermutations(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aba"], expected: ["aab", "aba", "baa"], label: '"aba"' },
      { input: ["abc"], expected: ["abc", "acb", "bac", "bca", "cab", "cba"], label: '"abc"' },
      { input: ["aa"], expected: ["aa"], label: '"aa"' },
      { input: ["a"], expected: ["a"], label: '"a"' },
    ],
  },
  {
    id: "bt-path-sum-binary-tree",
    title: "Path Sum in Array Tree",
    difficulty: "3-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a binary tree represented as an array (1-indexed, where children of node i are at 2i and 2i+1, null for missing nodes) and a target sum, determine if the tree has a root-to-leaf path where values sum to the target.",
    examples: [
      "pathSum([5,4,8,11,null,13,4,7,2,null,null,null,1], 22) => true (5->4->11->2)",
    ],
    constraints: ["Tree has at most 100 nodes", "Node values are integers"],
    functionName: "pathSum",
    starterCode: `function pathSum(tree, target) {\n  // tree is array representation, 1-indexed (index 0 unused)\n  // Your code here\n}`,
    testCases: [
      { input: [[null, 5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, null, 1], 22], expected: true, label: "path 5->4->11->2=22" },
      { input: [[null, 1, 2, 3], 3], expected: true, label: "path 1->2=3" },
      { input: [[null, 1, 2, 3], 4], expected: true, label: "path 1->3=4" },
      { input: [[null, 1, 2, 3], 5], expected: false, label: "no path sums to 5" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 4-beginner
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-generate-parentheses-full",
    title: "Generate Parentheses (General)",
    difficulty: "4-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n pairs of parentheses, write a function to generate all combinations of well-formed parentheses.",
    examples: [
      'generateParens(3) => ["((()))","(()())","(())()","()(())","()()()"]',
    ],
    constraints: ["1 <= n <= 8"],
    functionName: "generateParens",
    starterCode: `function generateParens(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: ["((()))", "(()())", "(())()", "()(())", "()()()"], label: "n=3" },
      { input: [1], expected: ["()"], label: "n=1" },
      { input: [2], expected: ["(())", "()()"], label: "n=2" },
      { input: [4], expected: ["(((())))", "((()()))", "((())())", "((()))()", "(()(()))", "(()()())", "(()())()", "(())(())", "(())()()", "()((()))", "()(()())", "()(())()", "()()(())", "()()()()"], label: "n=4" },
    ],
  },
  {
    id: "bt-combination-iterator",
    title: "Combination Iterator",
    difficulty: "4-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string of sorted distinct lowercase English letters and a number combinationLength, return all combinations of that length from the characters, in lexicographic order.",
    examples: [
      'combinationIterator("abc", 2) => ["ab","ac","bc"]',
    ],
    constraints: ["1 <= combinationLength <= characters.length <= 15", "All characters are unique lowercase"],
    functionName: "combinationIterator",
    starterCode: `function combinationIterator(characters, combinationLength) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", 2], expected: ["ab", "ac", "bc"], label: '"abc", len=2' },
      { input: ["abc", 1], expected: ["a", "b", "c"], label: '"abc", len=1' },
      { input: ["abc", 3], expected: ["abc"], label: '"abc", len=3' },
      { input: ["abcd", 2], expected: ["ab", "ac", "ad", "bc", "bd", "cd"], label: '"abcd", len=2' },
    ],
  },
  {
    id: "bt-k-sum-paths",
    title: "K-Length Subset Sum",
    difficulty: "4-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of distinct positive integers, a target sum, and a number k, find all unique combinations of exactly k numbers that sum to the target. Numbers can only be used once.",
    examples: [
      "kSubsetSum([1,2,3,4,5,6,7,8,9], 9, 3) => [[1,2,6],[1,3,5],[2,3,4]]",
    ],
    constraints: ["1 <= nums.length <= 15", "1 <= k <= nums.length"],
    functionName: "kSubsetSum",
    starterCode: `function kSubsetSum(nums, target, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9], 9, 3], expected: [[1, 2, 6], [1, 3, 5], [2, 3, 4]], label: "sum=9, k=3" },
      { input: [[1, 2, 3, 4], 5, 2], expected: [[1, 4], [2, 3]], label: "sum=5, k=2" },
      { input: [[1, 2, 3], 10, 2], expected: [], label: "no solution" },
      { input: [[1, 2, 3, 4, 5], 15, 5], expected: [[1, 2, 3, 4, 5]], label: "all elements" },
    ],
  },
  {
    id: "bt-power-set-sum",
    title: "Subset Sum Exists",
    difficulty: "4-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a set of non-negative integers and a target value, determine if there is a subset that sums exactly to the target using backtracking.",
    examples: [
      "subsetSumExists([3, 34, 4, 12, 5, 2], 9) => true (4+5=9)",
    ],
    constraints: ["1 <= nums.length <= 20", "0 <= nums[i] <= 100", "0 <= target <= 1000"],
    functionName: "subsetSumExists",
    starterCode: `function subsetSumExists(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 34, 4, 12, 5, 2], 9], expected: true, label: "target=9" },
      { input: [[3, 34, 4, 12, 5, 2], 30], expected: false, label: "target=30" },
      { input: [[1, 2, 3], 6], expected: true, label: "target=6" },
      { input: [[1, 2, 3], 0], expected: true, label: "target=0 (empty set)" },
      { input: [[5], 5], expected: true, label: "single element match" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5-elementary
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-combination-sum",
    title: "Combination Sum",
    difficulty: "5-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of distinct integers candidates and a target integer, return all unique combinations where the chosen numbers sum to target. The same number may be chosen unlimited times. Return combinations sorted.",
    examples: [
      "combinationSum([2,3,6,7], 7) => [[2,2,3],[7]]",
    ],
    constraints: ["1 <= candidates.length <= 30", "2 <= candidates[i] <= 40", "1 <= target <= 40"],
    functionName: "combinationSum",
    starterCode: `function combinationSum(candidates, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 6, 7], 7], expected: [[2, 2, 3], [7]], label: "candidates=[2,3,6,7], target=7" },
      { input: [[2, 3, 5], 8], expected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]], label: "candidates=[2,3,5], target=8" },
      { input: [[2], 1], expected: [], label: "no solution" },
      { input: [[1], 3], expected: [[1, 1, 1]], label: "candidates=[1], target=3" },
    ],
  },
  {
    id: "bt-combination-sum-ii",
    title: "Combination Sum II",
    difficulty: "5-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a collection of candidate numbers and a target, find all unique combinations where candidates sum to the target. Each number may only be used once. No duplicate combinations allowed.",
    examples: [
      "combinationSum2([10,1,2,7,6,1,5], 8) => [[1,1,6],[1,2,5],[1,7],[2,6]]",
    ],
    constraints: ["1 <= candidates.length <= 30", "1 <= candidates[i] <= 50", "1 <= target <= 30"],
    functionName: "combinationSum2",
    starterCode: `function combinationSum2(candidates, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 1, 2, 7, 6, 1, 5], 8], expected: [[1, 1, 6], [1, 2, 5], [1, 7], [2, 6]], label: "target=8" },
      { input: [[2, 5, 2, 1, 2], 5], expected: [[1, 2, 2], [5]], label: "target=5" },
      { input: [[1, 1, 1, 1], 2], expected: [[1, 1]], label: "target=2, dupes" },
      { input: [[3], 3], expected: [[3]], label: "single match" },
    ],
  },
  {
    id: "bt-combination-sum-iii",
    title: "Combination Sum III",
    difficulty: "5-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Find all valid combinations of k numbers that sum up to n such that only numbers 1 through 9 are used, and each number is used at most once. Return sorted combinations.",
    examples: [
      "combinationSum3(3, 7) => [[1,2,4]]",
      "combinationSum3(3, 9) => [[1,2,6],[1,3,5],[2,3,4]]",
    ],
    constraints: ["2 <= k <= 9", "1 <= n <= 60"],
    functionName: "combinationSum3",
    starterCode: `function combinationSum3(k, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 7], expected: [[1, 2, 4]], label: "k=3, n=7" },
      { input: [3, 9], expected: [[1, 2, 6], [1, 3, 5], [2, 3, 4]], label: "k=3, n=9" },
      { input: [2, 18], expected: [], label: "k=2, n=18 (impossible)" },
      { input: [4, 10], expected: [[1, 2, 3, 4]], label: "k=4, n=10" },
      { input: [2, 5], expected: [[1, 4], [2, 3]], label: "k=2, n=5" },
    ],
  },
  {
    id: "bt-increasing-subsequences",
    title: "Increasing Subsequences",
    difficulty: "5-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer array, return all different possible non-decreasing subsequences of length >= 2. The result should not contain duplicate subsequences.",
    examples: [
      "findSubsequences([4,6,7,7]) => [[4,6],[4,6,7],[4,6,7,7],[4,7],[4,7,7],[6,7],[6,7,7],[7,7]]",
    ],
    constraints: ["1 <= nums.length <= 15", "-100 <= nums[i] <= 100"],
    functionName: "findSubsequences",
    starterCode: `function findSubsequences(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 6, 7, 7]], expected: [[4, 6], [4, 6, 7], [4, 6, 7, 7], [4, 7], [4, 7, 7], [6, 7], [6, 7, 7], [7, 7]], label: "[4,6,7,7]" },
      { input: [[4, 4, 3, 2, 1]], expected: [[4, 4]], label: "[4,4,3,2,1]" },
      { input: [[1, 2, 3]], expected: [[1, 2], [1, 2, 3], [1, 3], [2, 3]], label: "[1,2,3]" },
      { input: [[1, 1, 1]], expected: [[1, 1], [1, 1, 1]], label: "[1,1,1]" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 6-elementary
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-palindrome-partitioning",
    title: "Palindrome Partitioning",
    difficulty: "6-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string s, partition s such that every substring of the partition is a palindrome. Return all possible palindrome partitionings.",
    examples: [
      'palindromePartition("aab") => [["a","a","b"],["aa","b"]]',
    ],
    constraints: ["1 <= s.length <= 16", "s contains only lowercase English letters"],
    functionName: "palindromePartition",
    starterCode: `function palindromePartition(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: [["a", "a", "b"], ["aa", "b"]], label: '"aab"' },
      { input: ["a"], expected: [["a"]], label: '"a"' },
      { input: ["aba"], expected: [["a", "b", "a"], ["aba"]], label: '"aba"' },
      { input: ["aaa"], expected: [["a", "a", "a"], ["a", "aa"], ["aa", "a"], ["aaa"]], label: '"aaa"' },
    ],
  },
  {
    id: "bt-restore-ip-addresses",
    title: "Restore IP Addresses",
    difficulty: "6-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string containing only digits, return all possible valid IP addresses that can be formed by inserting dots. A valid IP address has 4 integers (0-255), no leading zeros.",
    examples: [
      'restoreIpAddresses("25525511135") => ["255.255.11.135","255.255.111.35"]',
    ],
    constraints: ["1 <= s.length <= 20", "s consists of digits only"],
    functionName: "restoreIpAddresses",
    starterCode: `function restoreIpAddresses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["25525511135"], expected: ["255.255.11.135", "255.255.111.35"], label: '"25525511135"' },
      { input: ["0000"], expected: ["0.0.0.0"], label: '"0000"' },
      { input: ["101023"], expected: ["1.0.10.23", "1.0.102.3", "10.1.0.23", "10.10.2.3", "101.0.2.3"], label: '"101023"' },
      { input: ["1111"], expected: ["1.1.1.1"], label: '"1111"' },
    ],
  },
  {
    id: "bt-word-search-basic",
    title: "Word Search",
    difficulty: "6-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an m x n grid of characters and a word, return true if the word exists in the grid. The word can be constructed from sequentially adjacent cells (horizontal or vertical). Each cell used at most once.",
    examples: [
      'wordSearch([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED") => true',
    ],
    constraints: ["1 <= m, n <= 6", "1 <= word.length <= 15"],
    functionName: "wordSearchGrid",
    starterCode: `function wordSearchGrid(board, word) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCCED"], expected: true, label: '"ABCCED"' },
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "SEE"], expected: true, label: '"SEE"' },
      { input: [[["A", "B", "C", "E"], ["S", "F", "C", "S"], ["A", "D", "E", "E"]], "ABCB"], expected: false, label: '"ABCB"' },
      { input: [[["a"]], "a"], expected: true, label: "single cell" },
    ],
  },
  {
    id: "bt-beautiful-arrangement",
    title: "Beautiful Arrangement",
    difficulty: "6-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, return the number of beautiful arrangements. A permutation perm of [1..n] is beautiful if for every i (1 <= i <= n): perm[i] is divisible by i, or i is divisible by perm[i].",
    examples: [
      "countArrangement(2) => 2",
    ],
    constraints: ["1 <= n <= 15"],
    functionName: "countArrangement",
    starterCode: `function countArrangement(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: 2, label: "n=2" },
      { input: [1], expected: 1, label: "n=1" },
      { input: [3], expected: 3, label: "n=3" },
      { input: [6], expected: 36, label: "n=6" },
      { input: [8], expected: 200, label: "n=8" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 7-intermediate
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-n-queens-count-small",
    title: "N-Queens Count (Small)",
    difficulty: "7-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n (1 <= n <= 8), return the number of distinct solutions to the n-queens puzzle.",
    examples: [
      "nQueensCount(4) => 2",
      "nQueensCount(1) => 1",
    ],
    constraints: ["1 <= n <= 8"],
    functionName: "nQueensCount",
    starterCode: `function nQueensCount(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [4], expected: 2, label: "n=4" },
      { input: [1], expected: 1, label: "n=1" },
      { input: [5], expected: 10, label: "n=5" },
      { input: [6], expected: 4, label: "n=6" },
      { input: [8], expected: 92, label: "n=8" },
    ],
  },
  {
    id: "bt-sudoku-validator",
    title: "Sudoku Validator",
    difficulty: "7-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Determine if a 9x9 Sudoku board is valid. Only filled cells need to be validated: each row, each column, and each 3x3 sub-box must contain digits 1-9 without repetition. Use '.' for empty cells.",
    examples: [
      "isValidSudoku(board) => true/false",
    ],
    constraints: ["board is 9x9", "Each cell is '.' or '1'-'9'"],
    functionName: "isValidSudoku",
    starterCode: `function isValidSudoku(board) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          ["5", "3", ".", ".", "7", ".", ".", ".", "."],
          ["6", ".", ".", "1", "9", "5", ".", ".", "."],
          [".", "9", "8", ".", ".", ".", ".", "6", "."],
          ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
          ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
          ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
          [".", "6", ".", ".", ".", ".", "2", "8", "."],
          [".", ".", ".", "4", "1", "9", ".", ".", "5"],
          [".", ".", ".", ".", "8", ".", ".", "7", "9"],
        ]],
        expected: true,
        label: "valid board",
      },
      {
        input: [[
          ["8", "3", ".", ".", "7", ".", ".", ".", "."],
          ["6", ".", ".", "1", "9", "5", ".", ".", "."],
          [".", "9", "8", ".", ".", ".", ".", "6", "."],
          ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
          ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
          ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
          [".", "6", ".", ".", ".", ".", "2", "8", "."],
          [".", ".", ".", "4", "1", "9", ".", ".", "5"],
          [".", ".", ".", ".", "8", ".", ".", "7", "9"],
        ]],
        expected: false,
        label: "invalid: duplicate 8 in column",
      },
      {
        input: [[
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
        ]],
        expected: true,
        label: "empty board is valid",
      },
      {
        input: [[
          ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
          [".", ".", ".", ".", ".", ".", ".", ".", "."],
        ]],
        expected: true,
        label: "one filled row",
      },
    ],
  },
  {
    id: "bt-letter-tile-possibilities",
    title: "Letter Tile Possibilities",
    difficulty: "7-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "You have n tiles, each with a letter printed on it. Return the number of possible non-empty sequences of letters you can make using the tiles.",
    examples: [
      'numTilePossibilities("AAB") => 8',
      'numTilePossibilities("AAABBC") => 188',
    ],
    constraints: ["1 <= tiles.length <= 7", "tiles consists of uppercase English letters"],
    functionName: "numTilePossibilities",
    starterCode: `function numTilePossibilities(tiles) {\n  // Your code here\n}`,
    testCases: [
      { input: ["AAB"], expected: 8, label: '"AAB"' },
      { input: ["AAABBC"], expected: 188, label: '"AAABBC"' },
      { input: ["V"], expected: 1, label: '"V"' },
      { input: ["AB"], expected: 4, label: '"AB"' },
    ],
  },
  {
    id: "bt-split-string-fib",
    title: "Split Array into Fibonacci",
    difficulty: "7-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string num of digits, determine if you can split it into a Fibonacci-like sequence where: the sequence has at least 3 numbers, and each number after the first two is the sum of the two preceding ones. Return the sequence, or an empty array if not possible. Numbers cannot have leading zeros (except the number 0 itself).",
    examples: [
      'splitIntoFibonacci("1101111") => [11,0,11,11]',
    ],
    constraints: ["1 <= num.length <= 200", "num consists only of digits"],
    functionName: "splitIntoFibonacci",
    starterCode: `function splitIntoFibonacci(num) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1101111"], expected: [11, 0, 11, 11], label: '"1101111"' },
      { input: ["112358130"], expected: [], label: '"112358130" (no valid split)' },
      { input: ["0123"], expected: [], label: '"0123" (leading zero)' },
      { input: ["112358"], expected: [1, 1, 2, 3, 5, 8], label: '"112358"' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 8-intermediate
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-word-break-backtrack",
    title: "Word Break (Backtracking)",
    difficulty: "8-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string s and a dictionary of words, determine if s can be segmented into a space-separated sequence of one or more dictionary words. Use backtracking approach.",
    examples: [
      'wordBreak("leetcode", ["leet","code"]) => true',
      'wordBreak("catsandog", ["cats","dog","sand","and","cat"]) => false',
    ],
    constraints: ["1 <= s.length <= 300", "1 <= wordDict.length <= 1000"],
    functionName: "wordBreak",
    starterCode: `function wordBreak(s, wordDict) {\n  // Your code here\n}`,
    testCases: [
      { input: ["leetcode", ["leet", "code"]], expected: true, label: '"leetcode"' },
      { input: ["applepenapple", ["apple", "pen"]], expected: true, label: '"applepenapple"' },
      { input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, label: '"catsandog"' },
      { input: ["a", ["a"]], expected: true, label: '"a"' },
    ],
  },
  {
    id: "bt-factor-combinations",
    title: "Factor Combinations",
    difficulty: "8-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Write a function to return all possible combinations of factors of a number n (factors > 1). Each combination should be a sorted list, and the result should not contain duplicate combinations.",
    examples: [
      "factorCombinations(12) => [[2,2,3],[2,6],[3,4]]",
    ],
    constraints: ["2 <= n <= 10000000"],
    functionName: "factorCombinations",
    starterCode: `function factorCombinations(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [12], expected: [[2, 2, 3], [2, 6], [3, 4]], label: "12" },
      { input: [1], expected: [], label: "1" },
      { input: [8], expected: [[2, 2, 2], [2, 4]], label: "8" },
      { input: [32], expected: [[2, 2, 2, 2, 2], [2, 2, 2, 4], [2, 2, 8], [2, 4, 4], [2, 16], [4, 8]], label: "32" },
    ],
  },
  {
    id: "bt-generalized-abbreviation",
    title: "Generalized Abbreviation",
    difficulty: "8-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Write a function to generate the generalized abbreviations of a word. For each character, you can either keep it or replace a contiguous group of characters with the count. Return sorted results.",
    examples: [
      'generateAbbreviations("word") includes "word", "1ord", "w1rd", "wo1d", "wor1", "2rd", "w2d", etc.',
    ],
    constraints: ["1 <= word.length <= 10"],
    functionName: "generateAbbreviations",
    starterCode: `function generateAbbreviations(word) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a"], expected: ["1", "a"], label: '"a"' },
      { input: ["ab"], expected: ["2", "1b", "a1", "ab"], label: '"ab"' },
      { input: [""], expected: [""], label: '""' },
      { input: ["go"], expected: ["2", "1o", "g1", "go"], label: '"go"' },
    ],
  },
  {
    id: "bt-additive-number",
    title: "Additive Number",
    difficulty: "8-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "An additive number is a string whose digits can form an additive sequence. An additive sequence has at least three numbers where each subsequent number is the sum of the previous two. Return true if the string is an additive number. Numbers cannot have leading zeros except 0 itself.",
    examples: [
      'isAdditiveNumber("112358") => true (1+1=2, 1+2=3, 2+3=5, 3+5=8)',
    ],
    constraints: ["1 <= num.length <= 35", "num consists only of digits"],
    functionName: "isAdditiveNumber",
    starterCode: `function isAdditiveNumber(num) {\n  // Your code here\n}`,
    testCases: [
      { input: ["112358"], expected: true, label: '"112358"' },
      { input: ["199100199"], expected: true, label: '"199100199"' },
      { input: ["1023"], expected: false, label: '"1023"' },
      { input: ["101"], expected: true, label: '"101" (1+0=1)' },
      { input: ["0235813"], expected: false, label: '"0235813"' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9-intermediate
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-n-queens-solutions",
    title: "N-Queens (Full Solutions)",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, return all distinct solutions to the n-queens puzzle. Each solution is a list of strings where 'Q' indicates a queen and '.' indicates an empty square.",
    examples: [
      'solveNQueens(4) => [[".Q..","...Q","Q...","..Q."],["..Q.","Q...","...Q",".Q.."]]',
    ],
    constraints: ["1 <= n <= 9"],
    functionName: "solveNQueens",
    starterCode: `function solveNQueens(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [4], expected: [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]], label: "n=4" },
      { input: [1], expected: [["Q"]], label: "n=1" },
      { input: [2], expected: [], label: "n=2 (no solution)" },
      { input: [3], expected: [], label: "n=3 (no solution)" },
    ],
  },
  {
    id: "bt-sudoku-solver",
    title: "Sudoku Solver",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Write a program to solve a Sudoku puzzle by filling the empty cells (represented as '.'). The solution must satisfy: each row, column, and 3x3 box contains digits 1-9 with no repetition.",
    examples: [
      "solveSudoku(board) => solved 9x9 board",
    ],
    constraints: ["board is 9x9", "Exactly one solution exists"],
    functionName: "solveSudoku",
    starterCode: `function solveSudoku(board) {\n  // Modify board in-place and return it\n}`,
    testCases: [
      {
        input: [[
          ["5", "3", ".", ".", "7", ".", ".", ".", "."],
          ["6", ".", ".", "1", "9", "5", ".", ".", "."],
          [".", "9", "8", ".", ".", ".", ".", "6", "."],
          ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
          ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
          ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
          [".", "6", ".", ".", ".", ".", "2", "8", "."],
          [".", ".", ".", "4", "1", "9", ".", ".", "5"],
          [".", ".", ".", ".", "8", ".", ".", "7", "9"],
        ]],
        expected: [
          ["5", "3", "4", "6", "7", "8", "9", "1", "2"],
          ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
          ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
          ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
          ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
          ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
          ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
          ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
          ["3", "4", "5", "2", "8", "6", "1", "7", "9"],
        ],
        label: "standard sudoku",
      },
    ],
  },
  {
    id: "bt-target-sum-operations",
    title: "Target Sum with +/- Operations",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of non-negative integers nums and an integer target, assign + or - to each number to make them sum to the target. Return the number of different ways.",
    examples: [
      "findTargetSumWays([1,1,1,1,1], 3) => 5",
    ],
    constraints: ["1 <= nums.length <= 20", "0 <= nums[i] <= 1000", "Sum of nums <= 1000"],
    functionName: "findTargetSumWays",
    starterCode: `function findTargetSumWays(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 1, 1, 1], 3], expected: 5, label: "[1,1,1,1,1], target=3" },
      { input: [[1], 1], expected: 1, label: "[1], target=1" },
      { input: [[1, 0], 1], expected: 2, label: "[1,0], target=1" },
      { input: [[1, 2, 3], 6], expected: 1, label: "[1,2,3], target=6" },
      { input: [[1, 2, 3], 0], expected: 2, label: "[1,2,3], target=0" },
    ],
  },
  {
    id: "bt-max-length-concat",
    title: "Maximum Length of Concatenated Unique Chars",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of strings arr, return the maximum possible length of a string formed by concatenating a subsequence of arr where all characters are unique.",
    examples: [
      'maxLength(["un","iq","ue"]) => 4 ("uniq" or "ique")',
    ],
    constraints: ["1 <= arr.length <= 16", "1 <= arr[i].length <= 26"],
    functionName: "maxLength",
    starterCode: `function maxLength(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [["un", "iq", "ue"]], expected: 4, label: '["un","iq","ue"]' },
      { input: [["cha", "r", "act", "ers"]], expected: 6, label: '["cha","r","act","ers"]' },
      { input: [["abcdefghijklmnopqrstuvwxyz"]], expected: 26, label: "full alphabet" },
      { input: [["aa", "bb"]], expected: 0, label: "all have duplicates" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 10-intermediate
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-word-search-ii",
    title: "Word Search II",
    difficulty: "10-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an m x n board of characters and a list of words, return all words found on the board. Each word must be constructed from sequentially adjacent cells. A cell may not be used more than once per word. Return sorted results.",
    examples: [
      'findWords([["o","a","a","n"],["e","t","a","e"],["i","h","k","r"],["i","f","l","v"]], ["oath","pea","eat","rain"]) => ["eat","oath"]',
    ],
    constraints: ["1 <= m, n <= 12", "1 <= words.length <= 30000"],
    functionName: "findWords",
    starterCode: `function findWords(board, words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["o", "a", "a", "n"], ["e", "t", "a", "e"], ["i", "h", "k", "r"], ["i", "f", "l", "v"]], ["oath", "pea", "eat", "rain"]],
        expected: ["eat", "oath"],
        label: "standard example",
      },
      {
        input: [[["a", "b"], ["c", "d"]], ["abcb"]],
        expected: [],
        label: "no word found",
      },
      {
        input: [[["a"]], ["a"]],
        expected: ["a"],
        label: "single cell",
      },
      {
        input: [[["a", "b"], ["c", "d"]], ["ab", "cd", "ac", "bd"]],
        expected: ["ab", "ac", "bd", "cd"],
        label: "multiple words found",
      },
    ],
  },
  {
    id: "bt-partition-k-equal-sum",
    title: "Partition to K Equal Sum Subsets",
    difficulty: "10-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer array nums and an integer k, return true if it is possible to divide the array into k non-empty subsets whose sums are all equal.",
    examples: [
      "canPartitionKSubsets([4,3,2,3,5,2,1], 4) => true (5, 1+4, 2+3, 2+3)",
    ],
    constraints: ["1 <= k <= nums.length <= 16", "1 <= nums[i] <= 10000"],
    functionName: "canPartitionKSubsets",
    starterCode: `function canPartitionKSubsets(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 3, 2, 3, 5, 2, 1], 4], expected: true, label: "k=4, sum=20" },
      { input: [[1, 2, 3, 4], 3], expected: false, label: "k=3, cannot partition" },
      { input: [[1, 1, 1, 1], 4], expected: true, label: "k=4, all equal" },
      { input: [[2, 2, 2, 2, 3, 4, 5], 4], expected: false, label: "k=4, odd total" },
      { input: [[10, 10, 10, 7, 7, 7, 7, 7, 7, 6, 6, 6], 3], expected: true, label: "k=3" },
    ],
  },
  {
    id: "bt-unique-paths-iii",
    title: "Unique Paths III",
    difficulty: "10-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "On a 2D grid, there are 4 types of squares: 1 = starting square, 2 = ending square, 0 = empty square walkable, -1 = obstacle. Return the number of 4-directional walks from start to end that visit every non-obstacle square exactly once.",
    examples: [
      "uniquePathsIII([[1,0,0,0],[0,0,0,0],[0,0,2,-1]]) => 2",
    ],
    constraints: ["1 <= grid.length * grid[0].length <= 20"],
    functionName: "uniquePathsIII",
    starterCode: `function uniquePathsIII(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 2, -1]]], expected: 2, label: "3x4 grid" },
      { input: [[[1, 0, 0, 0], [0, 0, 0, 0], [0, 0, 0, 2]]], expected: 4, label: "3x4 no obstacles" },
      { input: [[[0, 1], [2, 0]]], expected: 0, label: "2x2 no path" },
      { input: [[[1, 2]]], expected: 1, label: "1x2 adjacent" },
    ],
  },
  {
    id: "bt-matchsticks-to-square",
    title: "Matchsticks to Square",
    difficulty: "10-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer array matchsticks where matchsticks[i] is the length of the ith matchstick, return true if you can make a square using all matchsticks. Each matchstick must be used exactly once.",
    examples: [
      "makesquare([1,1,2,2,2]) => true",
      "makesquare([3,3,3,3,4]) => false",
    ],
    constraints: ["1 <= matchsticks.length <= 15", "1 <= matchsticks[i] <= 10^8"],
    functionName: "makesquare",
    starterCode: `function makesquare(matchsticks) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 2, 2]], expected: true, label: "[1,1,2,2,2]" },
      { input: [[3, 3, 3, 3, 4]], expected: false, label: "[3,3,3,3,4]" },
      { input: [[5, 5, 5, 5, 4, 4, 4, 4, 3, 3, 3, 3]], expected: true, label: "12 matchsticks" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]], expected: true, label: "1..15" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 11-advanced
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-combination-sum-iv",
    title: "Combination Sum IV (Ordered)",
    difficulty: "11-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of distinct integers nums and a target integer, return the number of possible combinations (order matters) that add up to target. Use backtracking with memoization.",
    examples: [
      "combinationSum4([1,2,3], 4) => 7",
    ],
    constraints: ["1 <= nums.length <= 200", "1 <= nums[i] <= 1000", "1 <= target <= 1000"],
    functionName: "combinationSum4",
    starterCode: `function combinationSum4(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 4], expected: 7, label: "[1,2,3], target=4" },
      { input: [[9], 3], expected: 0, label: "[9], target=3" },
      { input: [[1, 2], 4], expected: 5, label: "[1,2], target=4" },
      { input: [[3, 4, 5, 6, 7, 8, 9], 10], expected: 9, label: "[3..9], target=10" },
    ],
  },
  {
    id: "bt-all-paths-source-target",
    title: "All Paths from Source to Target",
    difficulty: "11-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a directed acyclic graph (DAG) of n nodes labeled 0 to n-1, find all possible paths from node 0 to node n-1. graph[i] is a list of nodes you can visit from node i.",
    examples: [
      "allPathsSourceTarget([[1,2],[3],[3],[]]) => [[0,1,3],[0,2,3]]",
    ],
    constraints: ["2 <= n <= 15", "0 <= graph[i].length < n"],
    functionName: "allPathsSourceTarget",
    starterCode: `function allPathsSourceTarget(graph) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3], [3], []]], expected: [[0, 1, 3], [0, 2, 3]], label: "4 nodes" },
      { input: [[[4, 3, 1], [3, 2, 4], [3], [4], []]], expected: [[0, 4], [0, 3, 4], [0, 1, 3, 4], [0, 1, 2, 3, 4], [0, 1, 4]], label: "5 nodes" },
      { input: [[[1], []]], expected: [[0, 1]], label: "2 nodes" },
      { input: [[[1, 2, 3], [2], [3], []]], expected: [[0, 1, 2, 3], [0, 2, 3], [0, 3]], label: "3 edges from source" },
    ],
  },
  {
    id: "bt-gray-code",
    title: "Gray Code",
    difficulty: "11-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, return any valid n-bit Gray code sequence. A Gray code sequence starts with 0, each subsequent number differs from the previous by exactly one bit, all 2^n numbers are covered, and no number repeats.",
    examples: [
      "grayCode(2) => [0,1,3,2]",
    ],
    constraints: ["1 <= n <= 16"],
    functionName: "grayCode",
    starterCode: `function grayCode(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: [0, 1], label: "n=1" },
      { input: [2], expected: [0, 1, 3, 2], label: "n=2" },
      { input: [3], expected: [0, 1, 3, 2, 6, 7, 5, 4], label: "n=3" },
      { input: [0], expected: [0], label: "n=0" },
    ],
  },
  {
    id: "bt-sticker-spelling",
    title: "Minimum Stickers to Spell Word",
    difficulty: "11-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n stickers (each a lowercase string), you can use each sticker unlimited times. Return the minimum number of stickers needed to spell the target string. If impossible, return -1. Use backtracking with memoization.",
    examples: [
      'minStickers(["with","example","science"], "thehat") => 3',
    ],
    constraints: ["1 <= stickers.length <= 50", "1 <= target.length <= 15"],
    functionName: "minStickers",
    starterCode: `function minStickers(stickers, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [["with", "example", "science"], "thehat"], expected: 3, label: '"thehat"' },
      { input: [["notice", "possible"], "basicbasic"], expected: -1, label: "impossible" },
      { input: [["a", "b", "c"], "abc"], expected: 3, label: '"abc"' },
      { input: [["ab", "bc"], "abc"], expected: 2, label: '"abc" with overlapping stickers' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 12-advanced
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-word-ladder-paths",
    title: "Word Ladder II (All Shortest Paths)",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given beginWord, endWord, and a wordList, find all shortest transformation sequences from beginWord to endWord where each transformed word must exist in the wordList, and only one letter can be changed at a time. Return sorted list of paths.",
    examples: [
      'wordLadderPaths("hit","cog",["hot","dot","dog","lot","log","cog"]) => [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]]',
    ],
    constraints: ["1 <= beginWord.length <= 5", "All words same length", "1 <= wordList.length <= 500"],
    functionName: "wordLadderPaths",
    starterCode: `function wordLadderPaths(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]],
        expected: [["hit", "hot", "dot", "dog", "cog"], ["hit", "hot", "lot", "log", "cog"]],
        label: "hit -> cog",
      },
      {
        input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]],
        expected: [],
        label: "endWord not in list",
      },
      {
        input: ["a", "c", ["a", "b", "c"]],
        expected: [["a", "c"]],
        label: "direct transform",
      },
    ],
  },
  {
    id: "bt-island-perimeter-max",
    title: "Maximum Island Area via Backtracking",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a 2D grid of 0s and 1s, return the area of the largest island (connected component of 1s connected 4-directionally). Use backtracking/DFS to explore.",
    examples: [
      "maxAreaOfIsland([[0,0,1,0],[0,1,1,0],[0,0,0,0]]) => 3",
    ],
    constraints: ["1 <= m, n <= 50"],
    functionName: "maxAreaOfIsland",
    starterCode: `function maxAreaOfIsland(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 1, 0, 0], [0, 1, 1, 0, 0], [0, 0, 0, 0, 0], [1, 1, 0, 0, 0]]], expected: 3, label: "area=3" },
      { input: [[[0, 0, 0], [0, 0, 0]]], expected: 0, label: "no island" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "full grid" },
      { input: [[[1, 0, 1, 0], [0, 1, 0, 1]]], expected: 1, label: "isolated cells" },
    ],
  },
  {
    id: "bt-distribute-coins",
    title: "Distribute Repeating Integers",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of integers nums and an array quantity where quantity[i] is the number of items the ith customer wants, return true if it is possible to distribute nums such that the ith customer gets exactly quantity[i] items of the same value.",
    examples: [
      "canDistribute([1,1,2,2], [2,2]) => true",
    ],
    constraints: ["1 <= nums.length <= 10^5", "1 <= quantity.length <= 10"],
    functionName: "canDistribute",
    starterCode: `function canDistribute(nums, quantity) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 2], [2, 2]], expected: true, label: "basic distribution" },
      { input: [[1, 1, 2, 3], [2, 2]], expected: false, label: "not enough of any value" },
      { input: [[1, 1, 1, 1, 1], [2, 3]], expected: true, label: "split 5 into 2+3" },
      { input: [[1, 1, 2, 2, 3, 3], [2, 2, 2]], expected: true, label: "three pairs" },
    ],
  },
  {
    id: "bt-tiling-domino",
    title: "Domino Tiling of 2xN Board",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, return the number of ways to tile a 2 x n board with 1x2 dominoes (each domino covers exactly two squares). A domino can be placed horizontally or vertically.",
    examples: [
      "dominoTiling(3) => 3",
      "dominoTiling(4) => 5",
    ],
    constraints: ["1 <= n <= 30"],
    functionName: "dominoTiling",
    starterCode: `function dominoTiling(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "n=1" },
      { input: [2], expected: 2, label: "n=2" },
      { input: [3], expected: 3, label: "n=3" },
      { input: [4], expected: 5, label: "n=4" },
      { input: [8], expected: 34, label: "n=8" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13-hard
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-expression-add-operators",
    title: "Expression Add Operators",
    difficulty: "13-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string of digits num and an integer target, add binary operators (+, -, *) between the digits so that the expression evaluates to the target. Return all valid expressions sorted. No operand should have leading zeros.",
    examples: [
      'addOperators("123", 6) => ["1*2*3","1+2+3"]',
    ],
    constraints: ["1 <= num.length <= 10", "-2^31 <= target <= 2^31 - 1"],
    functionName: "addOperators",
    starterCode: `function addOperators(num, target) {\n  // Your code here\n}`,
    testCases: [
      { input: ["123", 6], expected: ["1*2*3", "1+2+3"], label: '"123", target=6' },
      { input: ["232", 8], expected: ["2*3+2", "2+3*2"], label: '"232", target=8' },
      { input: ["105", 5], expected: ["1*0+5", "10-5"], label: '"105", target=5' },
      { input: ["00", 0], expected: ["0*0", "0+0", "0-0"], label: '"00", target=0' },
      { input: ["3456237490", 9191], expected: [], label: "no solution" },
    ],
  },
  {
    id: "bt-remove-invalid-parentheses",
    title: "Remove Invalid Parentheses",
    difficulty: "13-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string s that contains parentheses and letters, remove the minimum number of invalid parentheses to make the input string valid. Return all possible results sorted. An empty string is also valid.",
    examples: [
      'removeInvalidParentheses("()())()") => ["(())()","()()()"]',
    ],
    constraints: ["1 <= s.length <= 25", "s consists of '(', ')' and lowercase letters"],
    functionName: "removeInvalidParentheses",
    starterCode: `function removeInvalidParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["()())()"], expected: ["(())()", "()()()"], label: '"()())()"' },
      { input: ["(a)())()"], expected: ["(a())()", "(a)()()"], label: '"(a)())()"' },
      { input: [")("], expected: [""], label: '")("' },
      { input: ["()"], expected: ["()"], label: '"()" already valid' },
    ],
  },
  {
    id: "bt-word-break-ii",
    title: "Word Break II",
    difficulty: "13-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a string s and a dictionary wordDict, add spaces in s to construct sentences where each word is a valid dictionary word. Return all such possible sentences sorted lexicographically.",
    examples: [
      'wordBreakII("catsanddog", ["cat","cats","and","sand","dog"]) => ["cat sand dog","cats and dog"]',
    ],
    constraints: ["1 <= s.length <= 20", "1 <= wordDict.length <= 1000"],
    functionName: "wordBreakII",
    starterCode: `function wordBreakII(s, wordDict) {\n  // Your code here\n}`,
    testCases: [
      { input: ["catsanddog", ["cat", "cats", "and", "sand", "dog"]], expected: ["cat sand dog", "cats and dog"], label: '"catsanddog"' },
      { input: ["pineapplepenapple", ["apple", "pen", "applepen", "pine", "pineapple"]], expected: ["pine apple pen apple", "pine applepen apple", "pineapple pen apple"], label: '"pineapplepenapple"' },
      { input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: [], label: '"catsandog" no solution' },
      { input: ["a", ["a"]], expected: ["a"], label: '"a"' },
    ],
  },
  {
    id: "bt-24-game",
    title: "24 Game",
    difficulty: "13-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of 4 integers, determine whether you can get the value 24 by using +, -, *, / and parentheses. Each number must be used exactly once. Return true if possible.",
    examples: [
      "judgePoint24([4,1,8,7]) => true (8*(7-4)/1=24 or (8-4)*(7-1)=24 etc.)",
    ],
    constraints: ["The input array has exactly 4 elements", "1 <= nums[i] <= 9"],
    functionName: "judgePoint24",
    starterCode: `function judgePoint24(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 1, 8, 7]], expected: true, label: "[4,1,8,7]" },
      { input: [[1, 2, 1, 2]], expected: false, label: "[1,2,1,2]" },
      { input: [[1, 5, 5, 5]], expected: true, label: "[1,5,5,5] (5*(5-1/5))" },
      { input: [[3, 3, 8, 8]], expected: true, label: "[3,3,8,8] (8/(3-8/3))" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 14-hard
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-number-of-atoms",
    title: "Parse Chemical Formula",
    difficulty: "14-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a chemical formula as a string, return the count of each atom sorted alphabetically. For example, 'Mg(OH)2' means MgO2H2. Return a mapping of atom names to their counts.",
    examples: [
      'countOfAtoms("H2O") => {H:2, O:1}',
      'countOfAtoms("Mg(OH)2") => {H:2, Mg:1, O:2}',
    ],
    constraints: ["1 <= formula.length <= 1000", "Valid chemical formula"],
    functionName: "countOfAtoms",
    starterCode: `function countOfAtoms(formula) {\n  // Return object {atom: count}\n}`,
    testCases: [
      { input: ["H2O"], expected: { H: 2, O: 1 }, label: '"H2O"' },
      { input: ["Mg(OH)2"], expected: { H: 2, Mg: 1, O: 2 }, label: '"Mg(OH)2"' },
      { input: ["K4(ON(SO3)2)2"], expected: { K: 4, N: 2, O: 14, S: 4 }, label: '"K4(ON(SO3)2)2"' },
      { input: ["Be32"], expected: { Be: 32 }, label: '"Be32"' },
    ],
  },
  {
    id: "bt-ambiguous-coordinates",
    title: "Ambiguous Coordinates",
    difficulty: "14-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      'Given a string that represents coordinates "(x, y)" with digits only (no spaces, no decimal, no comma), return all valid coordinate representations. A number is valid if it has no leading zeros (except "0" or "0.xxx") and no trailing zeros after decimal.',
    examples: [
      'ambiguousCoordinates("(123)") => ["(1, 2.3)","(1, 23)","(1.2, 3)","(12, 3)"]',
    ],
    constraints: ["4 <= s.length <= 12"],
    functionName: "ambiguousCoordinates",
    starterCode: `function ambiguousCoordinates(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(123)"], expected: ["(1, 2.3)", "(1, 23)", "(1.2, 3)", "(12, 3)"], label: '"(123)"' },
      { input: ["(00011)"], expected: ["(0, 0.011)", "(0.001, 1)"], label: '"(00011)"' },
      { input: ["(0123)"], expected: ["(0, 1.23)", "(0, 12.3)", "(0, 123)", "(0.1, 2.3)", "(0.1, 23)", "(0.12, 3)"], label: '"(0123)"' },
      { input: ["(100)"], expected: ["(10, 0)"], label: '"(100)"' },
    ],
  },
  {
    id: "bt-tiling-triomino",
    title: "Tiling with L-Triominoes",
    difficulty: "14-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a 2^n x 2^n board with one cell removed (marked as -1), determine the number of L-shaped triominoes needed to tile the remaining board. Each L-triomino covers exactly 3 cells. Return the count of triominoes needed.",
    examples: [
      "triominoTiling(2) => 1 (a 2x2 board with one cell removed needs 1 L-triomino)",
    ],
    constraints: ["1 <= n <= 6 (board is 2^n x 2^n)"],
    functionName: "triominoTiling",
    starterCode: `function triominoTiling(n) {\n  // Return number of L-triominoes for a 2^n x 2^n board\n}`,
    testCases: [
      { input: [1], expected: 1, label: "2x2 board" },
      { input: [2], expected: 5, label: "4x4 board" },
      { input: [3], expected: 21, label: "8x8 board" },
      { input: [4], expected: 85, label: "16x16 board" },
    ],
  },
  {
    id: "bt-hamiltonian-path-exists",
    title: "Hamiltonian Path Exists",
    difficulty: "14-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given the number of vertices n and an adjacency list, determine if a Hamiltonian path exists (a path that visits every vertex exactly once).",
    examples: [
      "hamiltonianPath(4, [[1,2],[0,2,3],[0,1,3],[1,2]]) => true",
    ],
    constraints: ["1 <= n <= 12"],
    functionName: "hamiltonianPath",
    starterCode: `function hamiltonianPath(n, adj) {\n  // adj[i] is list of neighbors of vertex i\n  // Your code here\n}`,
    testCases: [
      { input: [4, [[1, 2], [0, 2, 3], [0, 1, 3], [1, 2]]], expected: true, label: "4 vertices, connected" },
      { input: [3, [[1], [0], []]], expected: false, label: "3 vertices, disconnected" },
      { input: [5, [[1], [0, 2], [1, 3], [2, 4], [3]]], expected: true, label: "linear chain" },
      { input: [1, [[]]], expected: true, label: "single vertex" },
      { input: [4, [[1], [0], [3], [2]]], expected: false, label: "two components" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 15-hard
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-graph-coloring",
    title: "Graph Coloring (Chromatic Check)",
    difficulty: "15-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an undirected graph represented by an adjacency list and a number of colors m, determine if the graph can be colored with at most m colors such that no two adjacent vertices share the same color.",
    examples: [
      "graphColoring(4, [[1,2],[0,2,3],[0,1,3],[1,2]], 3) => true",
    ],
    constraints: ["1 <= n <= 15", "1 <= m <= n"],
    functionName: "graphColoring",
    starterCode: `function graphColoring(n, adj, m) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, [[1, 2], [0, 2, 3], [0, 1, 3], [1, 2]], 3], expected: true, label: "4 nodes, 3 colors" },
      { input: [4, [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]], 3], expected: false, label: "K4 needs 4 colors" },
      { input: [4, [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]], 4], expected: true, label: "K4 with 4 colors" },
      { input: [3, [[1], [0, 2], [1]], 2], expected: true, label: "path graph, 2 colors" },
      { input: [5, [[1, 4], [0, 2], [1, 3], [2, 4], [3, 0]], 2], expected: false, label: "odd cycle needs 3" },
    ],
  },
  {
    id: "bt-knight-tour",
    title: "Knight's Tour (Small Board)",
    difficulty: "15-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an n x n chessboard, determine if a knight starting at position (0,0) can visit every square exactly once. Return true if a knight's tour exists.",
    examples: [
      "knightTour(5) => true",
      "knightTour(3) => false",
    ],
    constraints: ["1 <= n <= 8"],
    functionName: "knightTour",
    starterCode: `function knightTour(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: true, label: "1x1 trivial" },
      { input: [3], expected: false, label: "3x3 no tour" },
      { input: [5], expected: true, label: "5x5 tour exists" },
      { input: [4], expected: false, label: "4x4 no tour from (0,0)" },
    ],
  },
  {
    id: "bt-word-pattern-ii",
    title: "Word Pattern II",
    difficulty: "15-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a pattern and a string s, determine if s follows the same pattern. Each letter in pattern maps to a non-empty substring of s, and the mapping is bijective (one-to-one).",
    examples: [
      'wordPatternMatch("abab", "redblueredblue") => true',
      'wordPatternMatch("aaaa", "asdasdasdasd") => true',
    ],
    constraints: ["1 <= pattern.length <= 20", "1 <= s.length <= 50"],
    functionName: "wordPatternMatch",
    starterCode: `function wordPatternMatch(pattern, s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abab", "redblueredblue"], expected: true, label: "abab -> red/blue" },
      { input: ["aaaa", "asdasdasdasd"], expected: true, label: "aaaa -> asd" },
      { input: ["aabb", "xyzxyzxyzxyz"], expected: false, label: "aabb cannot match" },
      { input: ["ab", "aa"], expected: false, label: "ab with aa (same mapping)" },
      { input: ["abc", "xyz"], expected: true, label: "abc -> x/y/z" },
    ],
  },
  {
    id: "bt-optimal-account-balancing",
    title: "Optimal Account Balancing",
    difficulty: "15-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a list of transactions [from, to, amount], return the minimum number of transactions required to settle the debt.",
    examples: [
      "minTransfers([[0,1,10],[2,0,5]]) => 2",
      "minTransfers([[0,1,10],[1,0,1],[1,2,5],[2,0,5]]) => 1",
    ],
    constraints: ["1 <= transactions.length <= 8", "0 <= from, to <= 20", "1 <= amount <= 100"],
    functionName: "minTransfers",
    starterCode: `function minTransfers(transactions) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, 10], [2, 0, 5]]], expected: 2, label: "basic" },
      { input: [[[0, 1, 10], [1, 0, 1], [1, 2, 5], [2, 0, 5]]], expected: 1, label: "near balanced" },
      { input: [[[0, 1, 5], [0, 2, 5], [1, 3, 5], [2, 3, 5]]], expected: 2, label: "symmetric" },
      { input: [[[0, 1, 1], [1, 2, 1], [2, 0, 1]]], expected: 0, label: "already balanced" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 16-hard
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-hamiltonian-cycle",
    title: "Hamiltonian Cycle",
    difficulty: "16-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an undirected graph as adjacency list, determine if a Hamiltonian cycle exists (visits every vertex exactly once and returns to start).",
    examples: [
      "hamiltonianCycle(5, [[1,3],[0,2,3],[1,3,4],[0,1,2,4],[2,3]]) => true",
    ],
    constraints: ["3 <= n <= 12"],
    functionName: "hamiltonianCycle",
    starterCode: `function hamiltonianCycle(n, adj) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, [[1, 3], [0, 2, 3], [1, 3, 4], [0, 1, 2, 4], [2, 3]]], expected: true, label: "5 vertices, cycle exists" },
      { input: [4, [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]]], expected: true, label: "K4" },
      { input: [4, [[1], [0, 2], [1, 3], [2]]], expected: false, label: "path graph, no cycle" },
      { input: [3, [[1, 2], [0, 2], [0, 1]]], expected: true, label: "K3 triangle" },
    ],
  },
  {
    id: "bt-zuma-game",
    title: "Zuma Game",
    difficulty: "16-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "You have a row of colored balls on a table (string board) and a few balls in your hand (string hand). Insert balls from hand into the board to clear consecutive groups of 3+ same-color balls. Return the minimum balls to insert, or -1 if impossible.",
    examples: [
      'findMinStep("WRRBBW", "RB") => -1',
      'findMinStep("WWRRBBWW", "WRBRW") => 2',
    ],
    constraints: ["1 <= board.length <= 16", "1 <= hand.length <= 5", "Only R,Y,B,G,W colors"],
    functionName: "findMinStep",
    starterCode: `function findMinStep(board, hand) {\n  // Your code here\n}`,
    testCases: [
      { input: ["WRRBBW", "RB"], expected: -1, label: "impossible" },
      { input: ["WWRRBBWW", "WRBRW"], expected: 2, label: "min 2 balls" },
      { input: ["G", "GGGGG"], expected: 2, label: "need 2 G" },
      { input: ["RBYYBBRRB", "YRBGB"], expected: 3, label: "complex case" },
    ],
  },
  {
    id: "bt-concatenated-words",
    title: "Concatenated Words via Backtracking",
    difficulty: "16-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of strings words, return all concatenated words. A concatenated word is a string that is comprised entirely of at least two shorter words from the given array.",
    examples: [
      'findAllConcatenated(["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]) => ["catsdogcats","dogcatsdog","ratcatdogcat"]',
    ],
    constraints: ["1 <= words.length <= 10000", "0 <= words[i].length <= 30"],
    functionName: "findAllConcatenated",
    starterCode: `function findAllConcatenated(words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["cat", "cats", "catsdogcats", "dog", "dogcatsdog", "hippopotamuses", "rat", "ratcatdogcat"]],
        expected: ["catsdogcats", "dogcatsdog", "ratcatdogcat"],
        label: "standard example",
      },
      { input: [["cat", "dog", "catdog"]], expected: ["catdog"], label: "simple concat" },
      { input: [["a", "b", "ab", "abc"]], expected: ["ab"], label: "with short words" },
      { input: [["cat", "dog"]], expected: [], label: "no concatenation" },
    ],
  },
  {
    id: "bt-verbal-arithmetic",
    title: "Verbal Arithmetic Puzzle",
    difficulty: "16-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a list of words and a result string, determine if each letter can be mapped to a unique digit (0-9) such that the sum of the numbers formed by the words equals the number formed by result. Leading zeros are not allowed.",
    examples: [
      'isSolvable(["SEND","MORE"], "MONEY") => true (9567+1085=10652)',
    ],
    constraints: ["2 <= words.length <= 5", "1 <= words[i].length, result.length <= 7"],
    functionName: "isSolvable",
    starterCode: `function isSolvable(words, result) {\n  // Your code here\n}`,
    testCases: [
      { input: [["SEND", "MORE"], "MONEY"], expected: true, label: "SEND+MORE=MONEY" },
      { input: [["SIX", "SEVEN", "SEVEN"], "TWENTY"], expected: true, label: "SIX+SEVEN+SEVEN=TWENTY" },
      { input: [["THIS", "IS", "TOO"], "FUNNY"], expected: true, label: "THIS+IS+TOO=FUNNY" },
      { input: [["LEET", "CODE"], "POINT"], expected: false, label: "no solution" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17-expert
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-crossword-solver",
    title: "Crossword Solver",
    difficulty: "17-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a crossword grid (2D array where '#' is blocked and '.' is empty) and a list of words, fill in the grid so that all words are placed horizontally (left-to-right) or vertically (top-to-bottom) in the empty slots. Return the filled grid. Assume exactly one valid solution exists.",
    examples: [
      "solveCrossword(grid, words) => filled grid",
    ],
    constraints: ["Grid max 10x10", "1 <= words.length <= 20", "Each word used exactly once"],
    functionName: "solveCrossword",
    starterCode: `function solveCrossword(grid, words) {\n  // grid: 2D array of '#' and '.'\n  // Return filled grid\n}`,
    testCases: [
      {
        input: [
          [[".", ".", ".", "#"], [".", "#", ".", "#"], [".", ".", ".", "."], ["#", ".", "#", "."]],
          ["CAT", "BAT", "CABS", "TAB"],
        ],
        expected: [["C", "A", "T", "#"], ["A", "#", "A", "#"], ["B", "A", "T", "S"], ["#", "B", "#", "S"]],
        label: "4x4 crossword",
      },
      {
        input: [
          [[".", "."], [".", "."]],
          ["AB", "CD"],
        ],
        expected: [["A", "B"], ["C", "D"]],
        label: "2x2 simple",
      },
    ],
  },
  {
    id: "bt-n-queens-large",
    title: "N-Queens Count (Large N)",
    difficulty: "17-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n (up to 14), return the number of distinct solutions to the n-queens puzzle. Optimize with bitmask backtracking.",
    examples: [
      "nQueensCountLarge(10) => 724",
    ],
    constraints: ["1 <= n <= 14"],
    functionName: "nQueensCountLarge",
    starterCode: `function nQueensCountLarge(n) {\n  // Use optimized backtracking\n}`,
    testCases: [
      { input: [8], expected: 92, label: "n=8" },
      { input: [10], expected: 724, label: "n=10" },
      { input: [11], expected: 2680, label: "n=11" },
      { input: [12], expected: 14200, label: "n=12" },
      { input: [13], expected: 73712, label: "n=13" },
    ],
  },
  {
    id: "bt-word-squares",
    title: "Word Squares",
    difficulty: "17-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of unique strings words, return all word squares. A word square is a sequence of k words where the kth word equals the kth column read top-to-bottom. All words have the same length.",
    examples: [
      'wordSquares(["area","lead","wall","lady","ball"]) => [["wall","area","lead","lady"],["ball","area","lead","lady"]]',
    ],
    constraints: ["1 <= words.length <= 1000", "1 <= words[i].length <= 5", "All words same length"],
    functionName: "wordSquares",
    starterCode: `function wordSquares(words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["area", "lead", "wall", "lady", "ball"]],
        expected: [["ball", "area", "lead", "lady"], ["wall", "area", "lead", "lady"]],
        label: "4-letter words",
      },
      {
        input: [["abat", "baba", "atan", "atal"]],
        expected: [["baba", "abat", "baba", "atan"], ["baba", "abat", "baba", "atal"]],
        label: "repeating patterns",
      },
    ],
  },
  {
    id: "bt-paint-house-iii",
    title: "Paint House III (Neighborhoods)",
    difficulty: "17-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given m houses in a row, n colors, and a target number of neighborhoods, find the minimum cost to paint all houses such that there are exactly target neighborhoods. A neighborhood is a maximal group of consecutive houses with the same color. houses[i] = 0 means unpainted; houses[i] > 0 means already painted. cost[i][j] is the cost of painting house i with color j+1. Return -1 if impossible.",
    examples: [
      "minCost([0,0,0,0,0], [[1,10],[10,1],[10,1],[1,10],[5,1]], 5, 2, 3) => 9",
    ],
    constraints: ["1 <= m <= 100", "1 <= n <= 20", "1 <= target <= m"],
    functionName: "minCostPaint",
    starterCode: `function minCostPaint(houses, cost, m, n, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 0, 0, 0], [[1, 10], [10, 1], [10, 1], [1, 10], [5, 1]], 5, 2, 3], expected: 9, label: "5 houses, 2 colors, 3 neighborhoods" },
      { input: [[0, 2, 1, 2, 0], [[1, 10], [10, 1], [10, 1], [1, 10], [5, 1]], 5, 2, 3], expected: 11, label: "some pre-painted" },
      { input: [[3, 1, 2, 3], [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1]], 4, 3, 3], expected: -1, label: "impossible" },
      { input: [[0], [[1, 2]], 1, 2, 1], expected: 1, label: "single house" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 18-expert
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-cryptarithmetic",
    title: "Cryptarithmetic Solver (SEND+MORE=MONEY)",
    difficulty: "18-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Solve the classic SEND+MORE=MONEY puzzle: assign unique digits 0-9 to each letter so that SEND + MORE = MONEY. Return a mapping of each letter to its digit.",
    examples: [
      'solveSendMoreMoney() => {S:9, E:5, N:6, D:7, M:1, O:0, R:8, Y:2}',
    ],
    constraints: ["Each letter maps to a unique digit", "S and M cannot be 0 (no leading zeros)"],
    functionName: "solveSendMoreMoney",
    starterCode: `function solveSendMoreMoney() {\n  // Return {S:?, E:?, N:?, D:?, M:?, O:?, R:?, Y:?}\n}`,
    testCases: [
      { input: [], expected: { S: 9, E: 5, N: 6, D: 7, M: 1, O: 0, R: 8, Y: 2 }, label: "SEND+MORE=MONEY" },
    ],
  },
  {
    id: "bt-generic-cryptarithmetic",
    title: "Generic Cryptarithmetic Solver",
    difficulty: "18-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given two addend words and a result word, find a mapping of letters to unique digits such that word1 + word2 = result. No leading zeros. Return the mapping, or null if no solution exists.",
    examples: [
      'cryptarithmetic("SEND", "MORE", "MONEY") => {S:9,E:5,N:6,D:7,M:1,O:0,R:8,Y:2}',
    ],
    constraints: ["1 <= word.length <= 8", "At most 10 unique letters"],
    functionName: "cryptarithmetic",
    starterCode: `function cryptarithmetic(word1, word2, result) {\n  // Return mapping object or null\n}`,
    testCases: [
      { input: ["SEND", "MORE", "MONEY"], expected: { S: 9, E: 5, N: 6, D: 7, M: 1, O: 0, R: 8, Y: 2 }, label: "SEND+MORE=MONEY" },
      { input: ["AB", "CD", "EF"], expected: null, label: "multiple solutions, return first valid or null" },
      { input: ["A", "B", "C"], expected: null, label: "too constrained, many possible" },
    ],
  },
  {
    id: "bt-regex-matching",
    title: "Regular Expression Matching",
    difficulty: "18-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element). The matching should cover the entire input string.",
    examples: [
      'isMatch("aa", "a") => false',
      'isMatch("aa", "a*") => true',
      'isMatch("ab", ".*") => true',
    ],
    constraints: ["1 <= s.length <= 20", "1 <= p.length <= 20", "p contains only lowercase, '.', '*'"],
    functionName: "isMatch",
    starterCode: `function isMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa" vs "a"' },
      { input: ["aa", "a*"], expected: true, label: '"aa" vs "a*"' },
      { input: ["ab", ".*"], expected: true, label: '"ab" vs ".*"' },
      { input: ["aab", "c*a*b"], expected: true, label: '"aab" vs "c*a*b"' },
      { input: ["mississippi", "mis*is*p*."], expected: false, label: "mississippi" },
    ],
  },
  {
    id: "bt-wildcard-matching",
    title: "Wildcard Pattern Matching",
    difficulty: "18-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Implement wildcard pattern matching with '?' (matches any single character) and '*' (matches any sequence of characters, including empty). The matching should cover the entire input string.",
    examples: [
      'wildcardMatch("aa", "a") => false',
      'wildcardMatch("aa", "*") => true',
    ],
    constraints: ["0 <= s.length <= 2000", "0 <= p.length <= 2000"],
    functionName: "wildcardMatch",
    starterCode: `function wildcardMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa" vs "a"' },
      { input: ["aa", "*"], expected: true, label: '"aa" vs "*"' },
      { input: ["cb", "?a"], expected: false, label: '"cb" vs "?a"' },
      { input: ["adceb", "*a*b"], expected: true, label: '"adceb" vs "*a*b"' },
      { input: ["acdcb", "a*c?b"], expected: false, label: '"acdcb" vs "a*c?b"' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 19-master
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-constraint-satisfaction",
    title: "CSP: Map Coloring with Constraints",
    difficulty: "19-master" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a map represented as a graph (adjacency list), a number of available colors, and initial constraints (some regions pre-colored), determine a valid coloring. Return an array where result[i] is the color (1-indexed) assigned to region i, or null if impossible.",
    examples: [
      "mapColoring(4, [[1,2],[0,2,3],[0,1,3],[1,2]], 3, {}) => [1,2,3,1] or any valid",
    ],
    constraints: ["1 <= n <= 20", "1 <= colors <= 10"],
    functionName: "mapColoring",
    starterCode: `function mapColoring(n, adj, numColors, preColored) {\n  // preColored: {regionIndex: color}\n  // Return array of colors or null\n}`,
    testCases: [
      { input: [4, [[1, 2], [0, 2, 3], [0, 1, 3], [1, 2]], 3, {}], expected: [1, 2, 3, 1], label: "4 regions, 3 colors" },
      { input: [3, [[1, 2], [0, 2], [0, 1]], 2, {}], expected: null, label: "K3 with 2 colors" },
      { input: [3, [[1, 2], [0, 2], [0, 1]], 3, { 0: 1 }], expected: [1, 2, 3], label: "pre-colored region 0" },
      { input: [4, [[1], [0, 2], [1, 3], [2]], 2, {}], expected: [1, 2, 1, 2], label: "path graph, 2 colors" },
    ],
  },
  {
    id: "bt-scheduling-intervals",
    title: "Interval Scheduling with Backtracking",
    difficulty: "19-master" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n jobs, each with a start time, end time, and profit, find the maximum profit subset of non-overlapping jobs using backtracking with memoization. Jobs are given as [start, end, profit].",
    examples: [
      "maxProfit([[1,2,50],[3,5,20],[6,19,100],[2,100,200]]) => 250",
    ],
    constraints: ["1 <= jobs.length <= 20"],
    functionName: "maxProfitJobs",
    starterCode: `function maxProfitJobs(jobs) {\n  // jobs: [[start, end, profit], ...]\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2, 50], [3, 5, 20], [6, 19, 100], [2, 100, 200]]], expected: 250, label: "4 jobs" },
      { input: [[[1, 3, 20], [2, 5, 20], [3, 10, 100], [4, 6, 70], [6, 9, 60]]], expected: 150, label: "5 jobs" },
      { input: [[[1, 2, 10]]], expected: 10, label: "single job" },
      { input: [[[1, 5, 10], [1, 5, 20], [1, 5, 30]]], expected: 30, label: "all overlapping" },
    ],
  },
  {
    id: "bt-exact-cover",
    title: "Exact Cover Problem",
    difficulty: "19-master" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a universe set {0, 1, ..., n-1} and a collection of subsets, find a sub-collection of subsets that partitions the universe (every element covered exactly once). Return the indices of the chosen subsets, or null if impossible.",
    examples: [
      "exactCover(7, [[0,3,6],[0,3],[3,4,6],[2,4,5],[1,2,5,6],[1,6]]) => [1,3,5] (sets that cover all)",
    ],
    constraints: ["1 <= n <= 20", "1 <= subsets.length <= 30"],
    functionName: "exactCover",
    starterCode: `function exactCover(n, subsets) {\n  // Return array of subset indices or null\n}`,
    testCases: [
      { input: [7, [[0, 3, 6], [0, 3], [3, 4, 6], [2, 4, 5], [1, 2, 5, 6], [1, 6]]], expected: [1, 3, 5], label: "classic example" },
      { input: [4, [[0, 1], [2, 3], [0, 2], [1, 3]]], expected: [0, 1], label: "simple 4-element" },
      { input: [3, [[0], [1], [0, 1]]], expected: null, label: "no exact cover of all 3" },
      { input: [3, [[0], [1], [2]]], expected: [0, 1, 2], label: "singletons" },
    ],
  },
  {
    id: "bt-number-placement",
    title: "Number Placement Puzzle",
    difficulty: "19-master" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an n x n grid with some cells pre-filled (0 means empty), fill it so that each row and each column contains numbers 1 to n exactly once (like a Latin square). Return the filled grid or null if impossible.",
    examples: [
      "latinSquare([[1,0],[0,0]]) => [[1,2],[2,1]]",
    ],
    constraints: ["1 <= n <= 9"],
    functionName: "latinSquare",
    starterCode: `function latinSquare(grid) {\n  // Return filled grid or null\n}`,
    testCases: [
      { input: [[[1, 0], [0, 0]]], expected: [[1, 2], [2, 1]], label: "2x2" },
      { input: [[[1, 0, 0], [0, 0, 0], [0, 0, 1]]], expected: [[1, 2, 3], [3, 1, 2], [2, 3, 1]], label: "3x3" },
      { input: [[[0, 0], [0, 0]]], expected: [[1, 2], [2, 1]], label: "2x2 empty" },
      { input: [[[1, 1], [0, 0]]], expected: null, label: "invalid pre-fill" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 20-impossible
  // ═══════════════════════════════════════════════════════════
  {
    id: "bt-pentomino-tiling",
    title: "Pentomino Rectangle Tiling",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an m x n rectangle, determine the number of ways to tile it completely with distinct pentomino pieces (each covering exactly 5 cells). There are 12 distinct free pentominoes (F,I,L,N,P,T,U,V,W,X,Y,Z). For a 6x10 rectangle, all 12 pentominoes must be used exactly once. Return the count of valid tilings.",
    examples: [
      "pentominoTiling(6, 10) => 2339",
    ],
    constraints: ["m * n = 60 (all 12 pentominoes)", "Rotations and reflections allowed"],
    functionName: "pentominoTiling",
    starterCode: `function pentominoTiling(m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [6, 10], expected: 2339, label: "6x10 rectangle" },
      { input: [5, 12], expected: 1010, label: "5x12 rectangle" },
      { input: [4, 15], expected: 368, label: "4x15 rectangle" },
      { input: [3, 20], expected: 2, label: "3x20 rectangle" },
    ],
  },
  {
    id: "bt-dancing-links-simulation",
    title: "Dancing Links (Algorithm X)",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Implement Knuth's Algorithm X using Dancing Links (DLX) for the exact cover problem. Given a binary matrix where rows represent choices and columns represent constraints, find all subsets of rows such that each column has exactly one 1. Return the number of solutions.",
    examples: [
      "dlxSolve([[1,0,0,1,0,0,1],[1,0,0,1,0,0,0],[0,0,0,1,1,0,1],[0,0,1,0,1,1,0],[0,1,1,0,0,1,1],[0,1,0,0,0,0,1]]) => 1",
    ],
    constraints: ["1 <= rows <= 50", "1 <= cols <= 50"],
    functionName: "dlxSolve",
    starterCode: `function dlxSolve(matrix) {\n  // Implement Algorithm X with Dancing Links\n  // Return number of exact cover solutions\n}`,
    testCases: [
      {
        input: [[[1, 0, 0, 1, 0, 0, 1], [1, 0, 0, 1, 0, 0, 0], [0, 0, 0, 1, 1, 0, 1], [0, 0, 1, 0, 1, 1, 0], [0, 1, 1, 0, 0, 1, 1], [0, 1, 0, 0, 0, 0, 1]]],
        expected: 1,
        label: "Knuth's example",
      },
      {
        input: [[[1, 0, 0], [0, 1, 0], [0, 0, 1]]],
        expected: 1,
        label: "identity matrix",
      },
      {
        input: [[[1, 0], [0, 1], [1, 1]]],
        expected: 1,
        label: "3 rows, 2 cols",
      },
      {
        input: [[[1, 1], [1, 0], [0, 1]]],
        expected: 2,
        label: "two solutions",
      },
    ],
  },
  {
    id: "bt-sudoku-multi",
    title: "Multi-Sudoku Solver",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Solve a Samurai Sudoku: five overlapping standard 9x9 sudoku grids arranged in a plus pattern. The input is a 21x21 grid where cells outside the five grids are marked 'x', empty cells are '.', and given digits are '1'-'9'. Return the solved grid.",
    examples: [
      "solveSamuraiSudoku(grid) => solved 21x21 grid",
    ],
    constraints: ["Grid is 21x21", "Exactly one solution exists"],
    functionName: "solveSamuraiSudoku",
    starterCode: `function solveSamuraiSudoku(grid) {\n  // Solve the samurai sudoku and return the filled grid\n}`,
    testCases: [
      {
        input: [
          "placeholder_samurai_grid",
        ],
        expected: "placeholder_solved",
        label: "samurai sudoku (structural test)",
      },
    ],
  },
  {
    id: "bt-nqueen-bitmask-all-solutions",
    title: "N-Queens Bitmask All Solutions (N=14)",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Using bitmask-optimized backtracking, compute the exact number of solutions to the N-Queens problem for N up to 14. This requires extremely efficient pruning.",
    examples: [
      "nQueensBitmask(14) => 365596",
    ],
    constraints: ["1 <= n <= 14"],
    functionName: "nQueensBitmask",
    starterCode: `function nQueensBitmask(n) {\n  // Implement bitmask backtracking for N-queens\n}`,
    testCases: [
      { input: [10], expected: 724, label: "n=10" },
      { input: [12], expected: 14200, label: "n=12" },
      { input: [13], expected: 73712, label: "n=13" },
      { input: [14], expected: 365596, label: "n=14" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // Additional challenges to reach 80+
  // ═══════════════════════════════════════════════════════════

  // Level 1
  {
    id: "bt-power-of-set",
    title: "Power Set Size",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n, return the total number of subsets of a set with n elements. While the answer is 2^n, implement it by actually generating all subsets via backtracking and counting them.",
    examples: [
      "powerSetSize(3) => 8",
    ],
    constraints: ["0 <= n <= 15"],
    functionName: "powerSetSize",
    starterCode: `function powerSetSize(n) {\n  // Generate all subsets via backtracking and count\n}`,
    testCases: [
      { input: [0], expected: 1, label: "n=0" },
      { input: [1], expected: 2, label: "n=1" },
      { input: [3], expected: 8, label: "n=3" },
      { input: [5], expected: 32, label: "n=5" },
      { input: [10], expected: 1024, label: "n=10" },
    ],
  },

  // Level 2
  {
    id: "bt-unique-bsts",
    title: "Count Structurally Unique BSTs",
    difficulty: "2-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n, return the number of structurally unique BSTs that store values 1..n. Use recursive backtracking with memoization.",
    examples: [
      "numTrees(3) => 5",
    ],
    constraints: ["1 <= n <= 19"],
    functionName: "numTrees",
    starterCode: `function numTrees(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "n=1" },
      { input: [3], expected: 5, label: "n=3" },
      { input: [5], expected: 42, label: "n=5" },
      { input: [10], expected: 16796, label: "n=10" },
    ],
  },

  // Level 3
  {
    id: "bt-all-combinations-size-k",
    title: "All k-Element Subsets Sum",
    difficulty: "3-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of distinct integers and an integer k, return the sum of all k-element subsets' maximums. Use backtracking to generate all subsets of size k.",
    examples: [
      "sumOfMaxInSubsets([1,2,3], 2) => 8 (max of [1,2]=2, max of [1,3]=3, max of [2,3]=3 => 8)",
    ],
    constraints: ["1 <= nums.length <= 15", "1 <= k <= nums.length"],
    functionName: "sumOfMaxInSubsets",
    starterCode: `function sumOfMaxInSubsets(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 2], expected: 8, label: "[1,2,3], k=2" },
      { input: [[1, 2, 3, 4], 2], expected: 20, label: "[1,2,3,4], k=2" },
      { input: [[5], 1], expected: 5, label: "[5], k=1" },
      { input: [[1, 2, 3], 3], expected: 3, label: "[1,2,3], k=3" },
    ],
  },

  // Level 4
  {
    id: "bt-nested-list-weight-sum",
    title: "Nested List Weight Sum",
    difficulty: "4-beginner" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a nested list of integers, return the sum of all integers weighted by their depth. For example, [[1,1],2,[1,1]] has depth-1 integer 2 and four depth-2 integers 1, so sum = 2*1 + 1*2 + 1*2 + 1*2 + 1*2 = 10.",
    examples: [
      "depthSum([[1,1],2,[1,1]]) => 10",
    ],
    constraints: ["Nesting depth <= 50"],
    functionName: "depthSum",
    starterCode: `function depthSum(nestedList) {\n  // nestedList elements can be numbers or arrays\n}`,
    testCases: [
      { input: [[[1, 1], 2, [1, 1]]], expected: 10, label: "[[1,1],2,[1,1]]" },
      { input: [[1, [4, [6]]]], expected: 27, label: "[1,[4,[6]]]" },
      { input: [[0]], expected: 0, label: "[0]" },
      { input: [[[[[5]]]]], expected: 20, label: "deeply nested 5" },
    ],
  },

  // Level 5
  {
    id: "bt-decode-ways",
    title: "Decode Ways with Backtracking",
    difficulty: "5-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "A message containing letters A-Z is encoded as numbers (A=1, B=2, ..., Z=26). Given a string of digits, return the number of ways to decode it using backtracking.",
    examples: [
      'numDecodings("12") => 2 (AB or L)',
    ],
    constraints: ["1 <= s.length <= 20", "s contains digits only"],
    functionName: "numDecodings",
    starterCode: `function numDecodings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["12"], expected: 2, label: '"12"' },
      { input: ["226"], expected: 3, label: '"226"' },
      { input: ["06"], expected: 0, label: '"06" (invalid)' },
      { input: ["11106"], expected: 2, label: '"11106"' },
      { input: ["111111"], expected: 13, label: '"111111"' },
    ],
  },

  // Level 6
  {
    id: "bt-path-with-max-gold",
    title: "Path with Maximum Gold",
    difficulty: "6-elementary" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "In a gold mine grid, each cell has an integer representing gold or 0 (empty). Return the maximum amount of gold you can collect starting from any cell with gold and moving to adjacent cells (no revisiting, no empty cells).",
    examples: [
      "getMaximumGold([[0,6,0],[5,8,7],[0,9,0]]) => 24",
    ],
    constraints: ["1 <= m, n <= 15", "0 <= grid[i][j] <= 100"],
    functionName: "getMaximumGold",
    starterCode: `function getMaximumGold(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 6, 0], [5, 8, 7], [0, 9, 0]]], expected: 24, label: "3x3 grid" },
      { input: [[[1, 0, 7], [2, 0, 6], [3, 4, 5], [0, 3, 0], [9, 0, 20]]], expected: 28, label: "5x3 grid" },
      { input: [[[1]]], expected: 1, label: "1x1" },
      { input: [[[0, 0], [0, 0]]], expected: 0, label: "no gold" },
    ],
  },

  // Level 7
  {
    id: "bt-flip-match-preorder",
    title: "Flip Binary Tree to Match Preorder",
    difficulty: "7-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a binary tree (as array, 1-indexed with null for missing) and a desired pre-order traversal voyage, flip the minimum number of nodes (swap left and right children) to match the voyage. Return the list of flipped node values, or [-1] if impossible.",
    examples: [
      "flipMatchVoyage([null,1,2,3], [1,3,2]) => [1]",
    ],
    constraints: ["1 <= n <= 100"],
    functionName: "flipMatchVoyage",
    starterCode: `function flipMatchVoyage(tree, voyage) {\n  // tree: 1-indexed array, null for missing\n  // Return array of flipped node values or [-1]\n}`,
    testCases: [
      { input: [[null, 1, 2, 3], [1, 3, 2]], expected: [1], label: "flip root" },
      { input: [[null, 1, 2, 3], [1, 2, 3]], expected: [], label: "no flip needed" },
      { input: [[null, 1, 2], [2, 1]], expected: [-1], label: "impossible" },
      { input: [[null, 1], [1]], expected: [], label: "single node" },
    ],
  },

  // Level 8
  {
    id: "bt-maximum-score-words",
    title: "Maximum Score Words Formed by Letters",
    difficulty: "8-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a list of words, a list of available letters, and a score array for each letter (a=score[0], b=score[1], ...), return the maximum score of any valid set of words you can form. Each letter can only be used once.",
    examples: [
      'maxScoreWords(["dog","cat","dad","good"], ["a","a","c","d","d","d","g","o","o"], [1,0,9,5,0,0,3,0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0]) => 23',
    ],
    constraints: ["1 <= words.length <= 14", "1 <= letters.length <= 100"],
    functionName: "maxScoreWords",
    starterCode: `function maxScoreWords(words, letters, score) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["dog", "cat", "dad", "good"], ["a", "a", "c", "d", "d", "d", "g", "o", "o"], [1, 0, 9, 5, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
        expected: 23,
        label: "dad+good=23",
      },
      {
        input: [["xxxz", "ax", "bx", "cx"], ["z", "a", "b", "c", "x", "x", "x"], [4, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 0]],
        expected: 27,
        label: "ax+bx+cx=27",
      },
      {
        input: [["a"], ["a"], [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]],
        expected: 1,
        label: "single word",
      },
    ],
  },

  // Level 9
  {
    id: "bt-word-pattern-search",
    title: "Pattern Match in Grid",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a 2D grid of characters and a pattern string, determine if the pattern exists in the grid. Characters in the pattern can match any character in the grid but the same pattern character must always match the same grid character (bijective). Return true/false.",
    examples: [
      'patternMatchGrid([["a","b"],["c","d"]], "xxyy") => false',
    ],
    constraints: ["1 <= m, n <= 5", "1 <= pattern.length <= 10"],
    functionName: "patternMatchGrid",
    starterCode: `function patternMatchGrid(grid, pattern) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["a", "b"], ["b", "a"]], "xyyx"], expected: true, label: "2x2, xyyx" },
      { input: [[["a", "b"], ["c", "d"]], "xxyy"], expected: false, label: "no bijective path" },
      { input: [[["a", "a"], ["a", "a"]], "xxxx"], expected: true, label: "all same" },
      { input: [[["a"]], "x"], expected: true, label: "single cell" },
    ],
  },

  // Level 10
  {
    id: "bt-remove-boxes",
    title: "Remove Boxes (Maximum Points)",
    difficulty: "10-intermediate" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given several boxes with different colors represented by different integers. Each time you can pick a continuous sequence of boxes with the same color (k boxes), remove them and get k*k points. Return the maximum points using backtracking with memoization.",
    examples: [
      "removeBoxes([1,3,2,2,2,3,4,3,1]) => 23",
    ],
    constraints: ["1 <= boxes.length <= 100", "1 <= boxes[i] <= 100"],
    functionName: "removeBoxes",
    starterCode: `function removeBoxes(boxes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 2, 2, 2, 3, 4, 3, 1]], expected: 23, label: "standard example" },
      { input: [[1, 1, 1]], expected: 9, label: "all same" },
      { input: [[1]], expected: 1, label: "single box" },
      { input: [[1, 2, 1]], expected: 5, label: "[1,2,1]" },
    ],
  },

  // Level 11
  {
    id: "bt-count-number-with-unique-digits",
    title: "Count Numbers with Unique Digits",
    difficulty: "11-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an integer n, count all numbers with unique digits x where 0 <= x < 10^n. Use backtracking to enumerate valid digit combinations.",
    examples: [
      "countNumbersWithUniqueDigits(2) => 91",
    ],
    constraints: ["0 <= n <= 8"],
    functionName: "countNumbersWithUniqueDigits",
    starterCode: `function countNumbersWithUniqueDigits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "n=0" },
      { input: [1], expected: 10, label: "n=1" },
      { input: [2], expected: 91, label: "n=2" },
      { input: [3], expected: 739, label: "n=3" },
      { input: [5], expected: 32491, label: "n=5" },
    ],
  },

  // Level 12
  {
    id: "bt-cherry-pickup",
    title: "Cherry Pickup via Backtracking",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an n x n grid where 0=empty, 1=cherry, -1=thorn, find the maximum cherries you can collect going from (0,0) to (n-1,n-1) and back, only moving right/down on the way there and left/up on the way back. Equivalent to two paths from (0,0) to (n-1,n-1). Return max cherries.",
    examples: [
      "cherryPickup([[0,1,-1],[1,0,-1],[1,1,1]]) => 5",
    ],
    constraints: ["1 <= n <= 15"],
    functionName: "cherryPickup",
    starterCode: `function cherryPickup(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, -1], [1, 0, -1], [1, 1, 1]]], expected: 5, label: "3x3" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 all cherries" },
      { input: [[[1, -1], [-1, 1]]], expected: 0, label: "blocked" },
      { input: [[[1]]], expected: 1, label: "1x1" },
    ],
  },

  // Level 13
  {
    id: "bt-encode-shortest-superstring",
    title: "Shortest Superstring via Backtracking",
    difficulty: "13-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given an array of strings, find the shortest string that contains each string as a substring. Use backtracking with overlap computation. Return the length of the shortest superstring.",
    examples: [
      'shortestSuperstring(["alex","loves","leetcode","coding"]) => length 19',
    ],
    constraints: ["1 <= words.length <= 12", "1 <= words[i].length <= 20"],
    functionName: "shortestSuperstringLen",
    starterCode: `function shortestSuperstringLen(words) {\n  // Return the length of the shortest superstring\n}`,
    testCases: [
      { input: [["alex", "loves", "leetcode", "coding"]], expected: 19, label: "4 words" },
      { input: [["catg", "ctaagt", "gcta", "ttca", "atgcatc"]], expected: 16, label: "5 words" },
      { input: [["abc", "bcd"]], expected: 4, label: "overlap" },
      { input: [["a", "b", "c"]], expected: 3, label: "no overlap" },
    ],
  },

  // Level 14
  {
    id: "bt-unique-binary-search-trees-ii",
    title: "Generate All Structurally Unique BSTs",
    difficulty: "14-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n, generate all structurally unique BSTs that store values 1..n. Return the number of nodes in all generated trees combined (to verify correctness without complex tree comparison).",
    examples: [
      "totalNodesAllBSTs(3) => 25 (5 trees * 3 nodes + some vary)",
    ],
    constraints: ["1 <= n <= 8"],
    functionName: "totalNodesAllBSTs",
    starterCode: `function totalNodesAllBSTs(n) {\n  // Generate all unique BSTs and return total node count\n}`,
    testCases: [
      { input: [1], expected: 1, label: "n=1, 1 tree * 1 node" },
      { input: [2], expected: 4, label: "n=2, 2 trees * 2 nodes" },
      { input: [3], expected: 15, label: "n=3, 5 trees * 3 nodes" },
      { input: [4], expected: 56, label: "n=4, 14 trees * 4 nodes" },
    ],
  },

  // Level 15
  {
    id: "bt-max-number-k-swaps",
    title: "Maximum Number After K Swaps",
    difficulty: "15-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a number as a string and an integer k, find the maximum number you can get by performing at most k swap operations on its digits. Use backtracking with pruning.",
    examples: [
      'findMaximumNum("1234567", 4) => "7654321"',
    ],
    constraints: ["1 <= num.length <= 10", "0 <= k <= 10"],
    functionName: "findMaximumNum",
    starterCode: `function findMaximumNum(num, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1234567", 4], expected: "7654321", label: "enough swaps" },
      { input: ["4321", 2], expected: "4321", label: "already max" },
      { input: ["129814999", 4], expected: "999984121", label: "complex case" },
      { input: ["12", 1], expected: "21", label: "simple swap" },
      { input: ["111", 3], expected: "111", label: "all same" },
    ],
  },

  // Level 16
  {
    id: "bt-frog-jump",
    title: "Frog Jump (Backtracking)",
    difficulty: "16-hard" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "A frog crosses a river by jumping on stones. Given a sorted array of stone positions, determine if the frog can cross. The first jump must be 1 unit. Each subsequent jump must be k-1, k, or k+1 units where k was the last jump distance. Return true if the frog can reach the last stone.",
    examples: [
      "canCross([0,1,3,5,6,8,12,17]) => true",
    ],
    constraints: ["2 <= stones.length <= 2000", "0 <= stones[i] <= 2^31 - 1"],
    functionName: "canCross",
    starterCode: `function canCross(stones) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 3, 5, 6, 8, 12, 17]], expected: true, label: "can cross" },
      { input: [[0, 1, 2, 3, 4, 8, 9, 11]], expected: false, label: "cannot cross" },
      { input: [[0, 1, 3, 6, 10, 15, 16, 21]], expected: true, label: "increasing jumps" },
      { input: [[0, 2]], expected: false, label: "first jump must be 1" },
    ],
  },

  // Level 17
  {
    id: "bt-robot-room-cleaner",
    title: "Robot Room Cleaner Simulation",
    difficulty: "17-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "A robot in a room represented by a grid (1=open, 0=blocked) starts at (startRow, startCol) facing up. It can move forward, turn left, turn right, or clean. Simulate the cleaning using backtracking. Return the number of cells cleaned.",
    examples: [
      "cleanRoom([[1,1,1],[1,0,1],[1,1,1]], 0, 0) => 8",
    ],
    constraints: ["1 <= m, n <= 20", "Start cell is always open"],
    functionName: "cleanRoom",
    starterCode: `function cleanRoom(room, startRow, startCol) {\n  // Return number of cells cleaned\n}`,
    testCases: [
      { input: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]], 0, 0], expected: 8, label: "3x3 with center blocked" },
      { input: [[[1, 1], [1, 1]], 0, 0], expected: 4, label: "2x2 all open" },
      { input: [[[1]], 0, 0], expected: 1, label: "single cell" },
      { input: [[[1, 0], [1, 1]], 0, 0], expected: 3, label: "2x2 one blocked" },
    ],
  },

  // Level 18
  {
    id: "bt-number-of-squareful-arrays",
    title: "Squareful Arrays",
    difficulty: "18-expert" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "An array is squareful if the sum of every pair of adjacent elements is a perfect square. Given an integer array nums, return the number of permutations of nums that are squareful. Two permutations are different if they differ at any index.",
    examples: [
      "numSquarefulPerms([1,17,8]) => 2",
    ],
    constraints: ["1 <= nums.length <= 12", "0 <= nums[i] <= 10^9"],
    functionName: "numSquarefulPerms",
    starterCode: `function numSquarefulPerms(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 17, 8]], expected: 2, label: "[1,17,8]" },
      { input: [[2, 2, 2]], expected: 1, label: "[2,2,2]" },
      { input: [[1, 1, 1]], expected: 0, label: "[1,1,1] (1+1=2 not square)" },
      { input: [[0, 0, 0]], expected: 1, label: "[0,0,0] (0+0=0 is square)" },
    ],
  },

  // Level 19
  {
    id: "bt-word-rectangle",
    title: "Maximum Word Rectangle",
    difficulty: "19-master" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given a list of words, find the maximum area of a rectangle formed by words where each row is a word from the list and each column also forms a word from the list. Return the maximum area (rows * cols), or 0 if no valid rectangle exists.",
    examples: [
      'maxRectangleArea(["area","lead","wall","lady","ball"]) => 16 (4x4 word square)',
    ],
    constraints: ["1 <= words.length <= 1000", "1 <= words[i].length <= 10"],
    functionName: "maxRectangleArea",
    starterCode: `function maxRectangleArea(words) {\n  // Return maximum area\n}`,
    testCases: [
      { input: [["area", "lead", "wall", "lady", "ball"]], expected: 16, label: "4x4 square" },
      { input: [["ab", "cd", "ac", "bd"]], expected: 4, label: "2x2 square" },
      { input: [["abc"]], expected: 0, label: "cannot form rectangle" },
      { input: [["aa", "aa"]], expected: 4, label: "2x2 with repeated" },
    ],
  },

  // Level 20
  {
    id: "bt-traveling-salesman-exact",
    title: "Traveling Salesman (Exact)",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Backtracking",
    description:
      "Given n cities and a distance matrix, find the shortest route that visits every city exactly once and returns to the starting city. Use backtracking with branch-and-bound pruning. Return the minimum tour cost.",
    examples: [
      "tsp([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]) => 80",
    ],
    constraints: ["2 <= n <= 15"],
    functionName: "tsp",
    starterCode: `function tsp(dist) {\n  // dist[i][j] = distance from city i to city j\n  // Return minimum tour cost\n}`,
    testCases: [
      { input: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]], expected: 80, label: "4 cities" },
      { input: [[[0, 1], [1, 0]]], expected: 2, label: "2 cities" },
      { input: [[[0, 1, 10], [1, 0, 1], [10, 1, 0]]], expected: 12, label: "3 cities" },
      { input: [[[0, 5, 10, 15], [5, 0, 20, 10], [10, 20, 0, 25], [15, 10, 25, 0]]], expected: 50, label: "4 cities symmetric" },
    ],
  },
];
