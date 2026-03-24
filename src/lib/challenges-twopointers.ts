import type { Challenge } from "./challenges";

export const twoPointersChallenges: Challenge[] = [
  // ── LEVEL 1-BEGINNER ──────────────────────────────────
  {
    id: "tp-two-sum-sorted",
    title: "Two Sum II - Sorted Array",
    difficulty: "1-beginner",
    category: "Two Pointers",
    description:
      "Given a 1-indexed sorted array of integers and a target, return the indices of the two numbers that add up to the target. Return them as a two-element array [index1, index2] where index1 < index2. There is exactly one solution.",
    examples: [
      "twoSumSorted([2,7,11,15], 9) => [1,2]",
      "twoSumSorted([2,3,4], 6) => [1,3]",
    ],
    constraints: [
      "2 <= nums.length <= 30000",
      "Array is sorted in non-decreasing order",
      "Exactly one solution exists",
    ],
    functionName: "twoSumSorted",
    starterCode: `function twoSumSorted(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [1, 2], label: "[2,7,11,15], target=9" },
      { input: [[2, 3, 4], 6], expected: [1, 3], label: "[2,3,4], target=6" },
      { input: [[-1, 0], -1], expected: [1, 2], label: "[-1,0], target=-1" },
      { input: [[1, 2, 3, 4, 5], 9], expected: [4, 5], label: "[1,2,3,4,5], target=9" },
    ],
  },
  {
    id: "tp-valid-palindrome",
    title: "Valid Palindrome (Two Pointers)",
    difficulty: "1-beginner",
    category: "Two Pointers",
    description:
      "Given a string, determine if it is a palindrome considering only alphanumeric characters and ignoring cases. Use a two-pointer approach.",
    examples: [
      'isPalindromeTP("A man, a plan, a canal: Panama") => true',
      'isPalindromeTP("race a car") => false',
    ],
    constraints: ["0 <= s.length <= 200000", "s consists of printable ASCII"],
    functionName: "isPalindromeTP",
    starterCode: `function isPalindromeTP(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["A man, a plan, a canal: Panama"], expected: true, label: '"A man, a plan, a canal: Panama"' },
      { input: ["race a car"], expected: false, label: '"race a car"' },
      { input: [" "], expected: true, label: '" "' },
      { input: [""], expected: true, label: "empty string" },
      { input: ["ab"], expected: false, label: '"ab"' },
    ],
  },
  {
    id: "tp-reverse-string-inplace",
    title: "Reverse String In-Place",
    difficulty: "1-beginner",
    category: "Two Pointers",
    description:
      "Given an array of characters, reverse it in-place using two pointers and return the reversed array.",
    examples: [
      'reverseChars(["h","e","l","l","o"]) => ["o","l","l","e","h"]',
    ],
    constraints: ["1 <= s.length <= 100000"],
    functionName: "reverseChars",
    starterCode: `function reverseChars(s) {\n  // Your code here\n}`,
    testCases: [
      { input: [["h", "e", "l", "l", "o"]], expected: ["o", "l", "l", "e", "h"], label: '["h","e","l","l","o"]' },
      { input: [["H", "a", "n", "n", "a", "h"]], expected: ["h", "a", "n", "n", "a", "H"], label: '["H","a","n","n","a","h"]' },
      { input: [["a"]], expected: ["a"], label: '["a"]' },
      { input: [["a", "b"]], expected: ["b", "a"], label: '["a","b"]' },
    ],
  },
  {
    id: "tp-merge-sorted-array",
    title: "Merge Sorted Array In-Place",
    difficulty: "1-beginner",
    category: "Two Pointers",
    description:
      "Given two sorted integer arrays nums1 and nums2, merge nums2 into nums1 as one sorted array. nums1 has enough space (size m + n) to hold additional elements from nums2. Return the merged array.",
    examples: [
      "mergeSortedArray([1,2,3,0,0,0], 3, [2,5,6], 3) => [1,2,2,3,5,6]",
    ],
    constraints: ["0 <= m, n <= 200", "nums1.length == m + n"],
    functionName: "mergeSortedArray",
    starterCode: `function mergeSortedArray(nums1, m, nums2, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3], expected: [1, 2, 2, 3, 5, 6], label: "[1,2,3,0,0,0] + [2,5,6]" },
      { input: [[1], 1, [], 0], expected: [1], label: "[1] + []" },
      { input: [[0], 0, [1], 1], expected: [1], label: "[0] + [1]" },
      { input: [[4, 5, 6, 0, 0, 0], 3, [1, 2, 3], 3], expected: [1, 2, 3, 4, 5, 6], label: "[4,5,6,0,0,0] + [1,2,3]" },
    ],
  },

  // ── LEVEL 2-BEGINNER ──────────────────────────────────
  {
    id: "tp-remove-duplicates-sorted",
    title: "Remove Duplicates from Sorted Array",
    difficulty: "2-beginner",
    category: "Two Pointers",
    description:
      "Given a sorted array nums, remove the duplicates in-place such that each element appears only once. Return the new length (number of unique elements). Modify the array so that the first k elements contain the unique values.",
    examples: [
      "removeDupsSorted([1,1,2]) => 2",
      "removeDupsSorted([0,0,1,1,1,2,2,3,3,4]) => 5",
    ],
    constraints: ["0 <= nums.length <= 30000", "Array is sorted in non-decreasing order"],
    functionName: "removeDupsSorted",
    starterCode: `function removeDupsSorted(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2]], expected: 2, label: "[1,1,2]" },
      { input: [[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]], expected: 5, label: "[0,0,1,1,1,2,2,3,3,4]" },
      { input: [[]], expected: 0, label: "[]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 2, 3]], expected: 3, label: "[1,2,3]" },
    ],
  },
  {
    id: "tp-move-zeroes",
    title: "Move Zeroes",
    difficulty: "2-beginner",
    category: "Two Pointers",
    description:
      "Given an integer array nums, move all 0's to the end while maintaining the relative order of the non-zero elements. Do this in-place and return the modified array.",
    examples: [
      "moveZeroes([0,1,0,3,12]) => [1,3,12,0,0]",
      "moveZeroes([0]) => [0]",
    ],
    constraints: ["1 <= nums.length <= 10000"],
    functionName: "moveZeroes",
    starterCode: `function moveZeroes(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0], label: "[0,1,0,3,12]" },
      { input: [[0]], expected: [0], label: "[0]" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "[1,2,3]" },
      { input: [[0, 0, 0, 1]], expected: [1, 0, 0, 0], label: "[0,0,0,1]" },
      { input: [[1, 0, 2, 0, 3]], expected: [1, 2, 3, 0, 0], label: "[1,0,2,0,3]" },
    ],
  },
  {
    id: "tp-is-subsequence",
    title: "Is Subsequence",
    difficulty: "2-beginner",
    category: "Two Pointers",
    description:
      "Given two strings s and t, return true if s is a subsequence of t. A subsequence is formed by deleting some (or no) characters without changing the relative order of remaining characters.",
    examples: [
      'isSubsequence("abc", "ahbgdc") => true',
      'isSubsequence("axc", "ahbgdc") => false',
    ],
    constraints: ["0 <= s.length <= 100", "0 <= t.length <= 10000"],
    functionName: "isSubsequence",
    starterCode: `function isSubsequence(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "ahbgdc"], expected: true, label: '"abc", "ahbgdc"' },
      { input: ["axc", "ahbgdc"], expected: false, label: '"axc", "ahbgdc"' },
      { input: ["", "ahbgdc"], expected: true, label: '"", "ahbgdc"' },
      { input: ["abc", ""], expected: false, label: '"abc", ""' },
      { input: ["", ""], expected: true, label: '"", ""' },
    ],
  },
  {
    id: "tp-intersection-two-arrays",
    title: "Intersection of Two Arrays II",
    difficulty: "2-beginner",
    category: "Two Pointers",
    description:
      "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must appear as many times as it shows in both arrays. Return the result sorted.",
    examples: [
      "intersect([1,2,2,1], [2,2]) => [2,2]",
      "intersect([4,9,5], [9,4,9,8,4]) => [4,9]",
    ],
    constraints: ["1 <= nums1.length, nums2.length <= 1000"],
    functionName: "intersect",
    starterCode: `function intersect(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 2, 1], [2, 2]], expected: [2, 2], label: "[1,2,2,1], [2,2]" },
      { input: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9], label: "[4,9,5], [9,4,9,8,4]" },
      { input: [[1], [1]], expected: [1], label: "[1], [1]" },
      { input: [[1, 2], [3, 4]], expected: [], label: "[1,2], [3,4]" },
    ],
  },

  // ── LEVEL 3-BEGINNER ──────────────────────────────────
  {
    id: "tp-squares-sorted-array",
    title: "Squares of a Sorted Array",
    difficulty: "3-beginner",
    category: "Two Pointers",
    description:
      "Given an integer array sorted in non-decreasing order, return an array of the squares of each number sorted in non-decreasing order. Use a two-pointer approach for O(n) time.",
    examples: [
      "sortedSquares([-4,-1,0,3,10]) => [0,1,9,16,100]",
      "sortedSquares([-7,-3,2,3,11]) => [4,9,9,49,121]",
    ],
    constraints: ["1 <= nums.length <= 10000", "Array is sorted in non-decreasing order"],
    functionName: "sortedSquares",
    starterCode: `function sortedSquares(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-4, -1, 0, 3, 10]], expected: [0, 1, 9, 16, 100], label: "[-4,-1,0,3,10]" },
      { input: [[-7, -3, 2, 3, 11]], expected: [4, 9, 9, 49, 121], label: "[-7,-3,2,3,11]" },
      { input: [[1]], expected: [1], label: "[1]" },
      { input: [[-5, -3, -2, -1]], expected: [1, 4, 9, 25], label: "[-5,-3,-2,-1]" },
      { input: [[0, 1, 2]], expected: [0, 1, 4], label: "[0,1,2]" },
    ],
  },
  {
    id: "tp-reverse-vowels",
    title: "Reverse Vowels of a String",
    difficulty: "3-beginner",
    category: "Two Pointers",
    description:
      "Given a string s, reverse only all the vowels in the string and return it. Vowels are 'a', 'e', 'i', 'o', 'u' (both lowercase and uppercase).",
    examples: [
      'reverseVowels("hello") => "holle"',
      'reverseVowels("leetcode") => "leotcede"',
    ],
    constraints: ["1 <= s.length <= 300000"],
    functionName: "reverseVowels",
    starterCode: `function reverseVowels(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: "holle", label: '"hello"' },
      { input: ["leetcode"], expected: "leotcede", label: '"leetcode"' },
      { input: ["aA"], expected: "Aa", label: '"aA"' },
      { input: ["xyz"], expected: "xyz", label: '"xyz"' },
    ],
  },
  {
    id: "tp-backspace-string-compare",
    title: "Backspace String Compare",
    difficulty: "3-beginner",
    category: "Two Pointers",
    description:
      "Given two strings s and t, return true if they are equal when both are typed into empty text editors. '#' means a backspace character. Use O(1) extra space with two pointers from the end.",
    examples: [
      'backspaceCompare("ab#c", "ad#c") => true',
      'backspaceCompare("ab##", "c#d#") => true',
    ],
    constraints: ["1 <= s.length, t.length <= 200", "s and t only contain lowercase letters and '#'"],
    functionName: "backspaceCompare",
    starterCode: `function backspaceCompare(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ab#c", "ad#c"], expected: true, label: '"ab#c", "ad#c"' },
      { input: ["ab##", "c#d#"], expected: true, label: '"ab##", "c#d#"' },
      { input: ["a#c", "b"], expected: false, label: '"a#c", "b"' },
      { input: ["a##c", "#a#c"], expected: true, label: '"a##c", "#a#c"' },
      { input: ["y#fo##f", "y#f#o##f"], expected: true, label: '"y#fo##f", "y#f#o##f"' },
    ],
  },
  {
    id: "tp-sorted-array-two-sum-less",
    title: "Count Pairs with Sum Less Than Target",
    difficulty: "3-beginner",
    category: "Two Pointers",
    description:
      "Given a 0-indexed integer array nums and an integer target, return the number of pairs (i, j) where i < j and nums[i] + nums[j] < target.",
    examples: [
      "countPairsLess([-1,1,2,3,1], 2) => 3",
      "countPairsLess([-6,2,5,-2,-7,-1,3], -2) => 10",
    ],
    constraints: ["1 <= nums.length <= 50", "-50 <= nums[i], target <= 50"],
    functionName: "countPairsLess",
    starterCode: `function countPairsLess(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-1, 1, 2, 3, 1], 2], expected: 3, label: "[-1,1,2,3,1], target=2" },
      { input: [[-6, 2, 5, -2, -7, -1, 3], -2], expected: 10, label: "[-6,2,5,-2,-7,-1,3], target=-2" },
      { input: [[1, 2], 5], expected: 1, label: "[1,2], target=5" },
      { input: [[5, 5, 5], 10], expected: 0, label: "[5,5,5], target=10" },
    ],
  },

  // ── LEVEL 4-BEGINNER ──────────────────────────────────
  {
    id: "tp-remove-element",
    title: "Remove Element",
    difficulty: "4-beginner",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer val, remove all occurrences of val in-place. Return the number of elements that are not equal to val.",
    examples: [
      "removeElement([3,2,2,3], 3) => 2",
      "removeElement([0,1,2,2,3,0,4,2], 2) => 5",
    ],
    constraints: ["0 <= nums.length <= 100", "0 <= val <= 100"],
    functionName: "removeElement",
    starterCode: `function removeElement(nums, val) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 2, 3], 3], expected: 2, label: "[3,2,2,3], val=3" },
      { input: [[0, 1, 2, 2, 3, 0, 4, 2], 2], expected: 5, label: "[0,1,2,2,3,0,4,2], val=2" },
      { input: [[], 1], expected: 0, label: "[], val=1" },
      { input: [[1], 1], expected: 0, label: "[1], val=1" },
      { input: [[4, 5], 6], expected: 2, label: "[4,5], val=6" },
    ],
  },
  {
    id: "tp-palindrome-number",
    title: "Palindrome Number (Two Pointers)",
    difficulty: "4-beginner",
    category: "Two Pointers",
    description:
      "Given an integer, return true if it is a palindrome. Convert to string and use two pointers. Negative numbers are not palindromes.",
    examples: [
      "isPalindromeNum(121) => true",
      "isPalindromeNum(-121) => false",
      "isPalindromeNum(10) => false",
    ],
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    functionName: "isPalindromeNum",
    starterCode: `function isPalindromeNum(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [121], expected: true, label: "121" },
      { input: [-121], expected: false, label: "-121" },
      { input: [10], expected: false, label: "10" },
      { input: [0], expected: true, label: "0" },
      { input: [12321], expected: true, label: "12321" },
    ],
  },
  {
    id: "tp-assign-cookies",
    title: "Assign Cookies",
    difficulty: "4-beginner",
    category: "Two Pointers",
    description:
      "You are an awesome parent and want to give cookies to your children. Each child i has a greed factor g[i], and each cookie j has a size s[j]. A child is content if s[j] >= g[i]. Maximize the number of content children.",
    examples: [
      "findContentChildren([1,2,3], [1,1]) => 1",
      "findContentChildren([1,2], [1,2,3]) => 2",
    ],
    constraints: ["1 <= g.length <= 30000", "0 <= s.length <= 30000"],
    functionName: "findContentChildren",
    starterCode: `function findContentChildren(g, s) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 1]], expected: 1, label: "g=[1,2,3], s=[1,1]" },
      { input: [[1, 2], [1, 2, 3]], expected: 2, label: "g=[1,2], s=[1,2,3]" },
      { input: [[10, 9, 8, 7], [5, 6, 7, 8]], expected: 2, label: "g=[10,9,8,7], s=[5,6,7,8]" },
      { input: [[1], []], expected: 0, label: "g=[1], s=[]" },
    ],
  },
  {
    id: "tp-valid-palindrome-ii",
    title: "Valid Palindrome II",
    difficulty: "4-beginner",
    category: "Two Pointers",
    description:
      "Given a string s, return true if the string can be a palindrome after deleting at most one character from it.",
    examples: [
      'validPalindromeII("aba") => true',
      'validPalindromeII("abca") => true',
      'validPalindromeII("abc") => false',
    ],
    constraints: ["1 <= s.length <= 100000", "s consists of lowercase English letters"],
    functionName: "validPalindromeII",
    starterCode: `function validPalindromeII(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aba"], expected: true, label: '"aba"' },
      { input: ["abca"], expected: true, label: '"abca"' },
      { input: ["abc"], expected: false, label: '"abc"' },
      { input: ["a"], expected: true, label: '"a"' },
      { input: ["deeee"], expected: true, label: '"deeee"' },
    ],
  },

  // ── LEVEL 5-ELEMENTARY ──────────────────────────────────
  {
    id: "tp-three-sum",
    title: "3Sum",
    difficulty: "5-elementary",
    category: "Two Pointers",
    description:
      "Given an integer array nums, return all unique triplets [nums[i], nums[j], nums[k]] such that i != j != k and nums[i] + nums[j] + nums[k] == 0. The solution set must not contain duplicate triplets. Return sorted triplets.",
    examples: [
      "threeSum([-1,0,1,2,-1,-4]) => [[-1,-1,2],[-1,0,1]]",
      "threeSum([0,1,1]) => []",
    ],
    constraints: ["3 <= nums.length <= 3000", "-100000 <= nums[i] <= 100000"],
    functionName: "threeSum",
    starterCode: `function threeSum(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-1, 0, 1, 2, -1, -4]], expected: [[-1, -1, 2], [-1, 0, 1]], label: "[-1,0,1,2,-1,-4]" },
      { input: [[0, 1, 1]], expected: [], label: "[0,1,1]" },
      { input: [[0, 0, 0]], expected: [[0, 0, 0]], label: "[0,0,0]" },
      { input: [[-2, 0, 1, 1, 2]], expected: [[-2, 0, 2], [-2, 1, 1]], label: "[-2,0,1,1,2]" },
    ],
  },
  {
    id: "tp-container-most-water",
    title: "Container With Most Water",
    difficulty: "5-elementary",
    category: "Two Pointers",
    description:
      "Given n non-negative integers a1, a2, ..., an where each represents a point at coordinate (i, ai), find two lines that together with the x-axis forms a container that holds the most water. Return the maximum amount of water.",
    examples: [
      "maxArea([1,8,6,2,5,4,8,3,7]) => 49",
      "maxArea([1,1]) => 1",
    ],
    constraints: ["2 <= height.length <= 100000", "0 <= height[i] <= 10000"],
    functionName: "maxArea",
    starterCode: `function maxArea(height) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], expected: 49, label: "[1,8,6,2,5,4,8,3,7]" },
      { input: [[1, 1]], expected: 1, label: "[1,1]" },
      { input: [[4, 3, 2, 1, 4]], expected: 16, label: "[4,3,2,1,4]" },
      { input: [[1, 2, 1]], expected: 2, label: "[1,2,1]" },
    ],
  },
  {
    id: "tp-sort-colors",
    title: "Sort Colors (Dutch National Flag)",
    difficulty: "5-elementary",
    category: "Two Pointers",
    description:
      "Given an array nums with n objects colored red (0), white (1), and blue (2), sort them in-place so that objects of the same color are adjacent, in the order 0, 1, 2. Use the Dutch National Flag algorithm (one-pass with two pointers).",
    examples: [
      "sortColors([2,0,2,1,1,0]) => [0,0,1,1,2,2]",
      "sortColors([2,0,1]) => [0,1,2]",
    ],
    constraints: ["1 <= nums.length <= 300", "nums[i] is 0, 1, or 2"],
    functionName: "sortColors",
    starterCode: `function sortColors(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 0, 2, 1, 1, 0]], expected: [0, 0, 1, 1, 2, 2], label: "[2,0,2,1,1,0]" },
      { input: [[2, 0, 1]], expected: [0, 1, 2], label: "[2,0,1]" },
      { input: [[0]], expected: [0], label: "[0]" },
      { input: [[1, 0]], expected: [0, 1], label: "[1,0]" },
      { input: [[2, 2, 1, 1, 0, 0]], expected: [0, 0, 1, 1, 2, 2], label: "[2,2,1,1,0,0]" },
    ],
  },
  {
    id: "tp-longest-substr-no-repeat",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "5-elementary",
    category: "Two Pointers",
    description:
      "Given a string s, find the length of the longest substring without repeating characters using a sliding window approach.",
    examples: [
      'longestSubstrNoRepeat("abcabcbb") => 3',
      'longestSubstrNoRepeat("bbbbb") => 1',
    ],
    constraints: ["0 <= s.length <= 50000"],
    functionName: "longestSubstrNoRepeat",
    starterCode: `function longestSubstrNoRepeat(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcabcbb"], expected: 3, label: '"abcabcbb"' },
      { input: ["bbbbb"], expected: 1, label: '"bbbbb"' },
      { input: ["pwwkew"], expected: 3, label: '"pwwkew"' },
      { input: [""], expected: 0, label: "empty string" },
      { input: ["dvdf"], expected: 3, label: '"dvdf"' },
    ],
  },

  // ── LEVEL 6-ELEMENTARY ──────────────────────────────────
  {
    id: "tp-three-sum-closest",
    title: "3Sum Closest",
    difficulty: "6-elementary",
    category: "Two Pointers",
    description:
      "Given an integer array nums of length n and an integer target, find three integers in nums such that the sum is closest to target. Return the sum of the three integers.",
    examples: [
      "threeSumClosest([-1,2,1,-4], 1) => 2",
      "threeSumClosest([0,0,0], 1) => 0",
    ],
    constraints: ["3 <= nums.length <= 500", "-1000 <= nums[i] <= 1000"],
    functionName: "threeSumClosest",
    starterCode: `function threeSumClosest(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-1, 2, 1, -4], 1], expected: 2, label: "[-1,2,1,-4], target=1" },
      { input: [[0, 0, 0], 1], expected: 0, label: "[0,0,0], target=1" },
      { input: [[1, 1, 1, 0], -100], expected: 2, label: "[1,1,1,0], target=-100" },
      { input: [[1, 2, 4, 8, 16, 32, 64, 128], 82], expected: 82, label: "[1,2,4,8,16,32,64,128], target=82" },
    ],
  },
  {
    id: "tp-remove-dups-sorted-ii",
    title: "Remove Duplicates from Sorted Array II",
    difficulty: "6-elementary",
    category: "Two Pointers",
    description:
      "Given a sorted array nums, remove some duplicates in-place such that each unique element appears at most twice. Return the number of elements remaining.",
    examples: [
      "removeDupsSortedII([1,1,1,2,2,3]) => 5",
      "removeDupsSortedII([0,0,1,1,1,1,2,3,3]) => 7",
    ],
    constraints: ["1 <= nums.length <= 30000"],
    functionName: "removeDupsSortedII",
    starterCode: `function removeDupsSortedII(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3]], expected: 5, label: "[1,1,1,2,2,3]" },
      { input: [[0, 0, 1, 1, 1, 1, 2, 3, 3]], expected: 7, label: "[0,0,1,1,1,1,2,3,3]" },
      { input: [[1, 1]], expected: 2, label: "[1,1]" },
      { input: [[1, 2, 3]], expected: 3, label: "[1,2,3]" },
    ],
  },
  {
    id: "tp-max-number-k-sum-pairs",
    title: "Max Number of K-Sum Pairs",
    difficulty: "6-elementary",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, in one operation you can pick two numbers from the array whose sum equals k and remove them. Return the maximum number of operations you can perform.",
    examples: [
      "maxOperations([1,2,3,4], 5) => 2",
      "maxOperations([3,1,3,4,3], 6) => 1",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 1000000000"],
    functionName: "maxOperations",
    starterCode: `function maxOperations(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 5], expected: 2, label: "[1,2,3,4], k=5" },
      { input: [[3, 1, 3, 4, 3], 6], expected: 1, label: "[3,1,3,4,3], k=6" },
      { input: [[2, 2, 2, 2], 4], expected: 2, label: "[2,2,2,2], k=4" },
      { input: [[1, 1, 1, 1], 5], expected: 0, label: "[1,1,1,1], k=5" },
    ],
  },
  {
    id: "tp-boats-save-people",
    title: "Boats to Save People",
    difficulty: "6-elementary",
    category: "Two Pointers",
    description:
      "You are given an array people where people[i] is the weight of the ith person, and an infinite number of boats where each boat can carry at most limit weight. Each boat carries at most two people at the same time. Return the minimum number of boats to carry every given person.",
    examples: [
      "numRescueBoats([1,2], 3) => 1",
      "numRescueBoats([3,2,2,1], 3) => 3",
    ],
    constraints: ["1 <= people.length <= 50000", "1 <= people[i] <= limit <= 30000"],
    functionName: "numRescueBoats",
    starterCode: `function numRescueBoats(people, limit) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], 3], expected: 1, label: "[1,2], limit=3" },
      { input: [[3, 2, 2, 1], 3], expected: 3, label: "[3,2,2,1], limit=3" },
      { input: [[3, 5, 3, 4], 5], expected: 4, label: "[3,5,3,4], limit=5" },
      { input: [[1, 1, 1, 1], 2], expected: 2, label: "[1,1,1,1], limit=2" },
    ],
  },

  // ── LEVEL 7-INTERMEDIATE ──────────────────────────────────
  {
    id: "tp-four-sum",
    title: "4Sum",
    difficulty: "7-intermediate",
    category: "Two Pointers",
    description:
      "Given an array nums of n integers and a target, return all unique quadruplets [nums[a], nums[b], nums[c], nums[d]] such that a, b, c, d are distinct indices and the sum equals target. Return sorted quadruplets.",
    examples: [
      "fourSum([1,0,-1,0,-2,2], 0) => [[-2,-1,1,2],[-2,0,0,2],[-1,0,0,1]]",
    ],
    constraints: ["1 <= nums.length <= 200", "-10^9 <= nums[i] <= 10^9"],
    functionName: "fourSum",
    starterCode: `function fourSum(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, -1, 0, -2, 2], 0], expected: [[-2, -1, 1, 2], [-2, 0, 0, 2], [-1, 0, 0, 1]], label: "[1,0,-1,0,-2,2], target=0" },
      { input: [[2, 2, 2, 2, 2], 8], expected: [[2, 2, 2, 2]], label: "[2,2,2,2,2], target=8" },
      { input: [[0, 0, 0, 0], 0], expected: [[0, 0, 0, 0]], label: "[0,0,0,0], target=0" },
      { input: [[1, 2, 3, 4], 100], expected: [], label: "[1,2,3,4], target=100" },
    ],
  },
  {
    id: "tp-trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "7-intermediate",
    category: "Two Pointers",
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining using a two-pointer approach.",
    examples: [
      "trap([0,1,0,2,1,0,1,3,2,1,2,1]) => 6",
      "trap([4,2,0,3,2,5]) => 9",
    ],
    constraints: ["0 <= n <= 20000", "0 <= height[i] <= 100000"],
    functionName: "trap",
    starterCode: `function trap(height) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], expected: 6, label: "[0,1,0,2,1,0,1,3,2,1,2,1]" },
      { input: [[4, 2, 0, 3, 2, 5]], expected: 9, label: "[4,2,0,3,2,5]" },
      { input: [[]], expected: 0, label: "[]" },
      { input: [[3, 0, 3]], expected: 3, label: "[3,0,3]" },
      { input: [[1, 2, 3, 4]], expected: 0, label: "[1,2,3,4]" },
    ],
  },
  {
    id: "tp-partition-labels",
    title: "Partition Labels",
    difficulty: "7-intermediate",
    category: "Two Pointers",
    description:
      "Given a string s, partition it into as many parts as possible so that each letter appears in at most one part. Return a list of integers representing the size of these parts.",
    examples: [
      'partitionLabels("ababcbacadefegdehijhklij") => [9,7,8]',
    ],
    constraints: ["1 <= s.length <= 500", "s consists of lowercase English letters"],
    functionName: "partitionLabels",
    starterCode: `function partitionLabels(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ababcbacadefegdehijhklij"], expected: [9, 7, 8], label: '"ababcbacadefegdehijhklij"' },
      { input: ["eccbbbbdec"], expected: [10], label: '"eccbbbbdec"' },
      { input: ["abc"], expected: [1, 1, 1], label: '"abc"' },
      { input: ["a"], expected: [1], label: '"a"' },
    ],
  },
  {
    id: "tp-max-avg-subarray",
    title: "Maximum Average Subarray I",
    difficulty: "7-intermediate",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, find a contiguous subarray of length k that has the maximum average value and return this value (as a number, not rounded).",
    examples: [
      "findMaxAverage([1,12,-5,-6,50,3], 4) => 12.75",
    ],
    constraints: ["1 <= k <= nums.length <= 100000"],
    functionName: "findMaxAverage",
    starterCode: `function findMaxAverage(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 12, -5, -6, 50, 3], 4], expected: 12.75, label: "[1,12,-5,-6,50,3], k=4" },
      { input: [[5], 1], expected: 5, label: "[5], k=1" },
      { input: [[0, 4, 0, 3, 2], 1], expected: 4, label: "[0,4,0,3,2], k=1" },
      { input: [[-1, -2, -3], 2], expected: -1.5, label: "[-1,-2,-3], k=2" },
    ],
  },

  // ── LEVEL 8-INTERMEDIATE ──────────────────────────────────
  {
    id: "tp-minimum-diff-pair",
    title: "Minimum Absolute Difference Pairs",
    difficulty: "8-intermediate",
    category: "Two Pointers",
    description:
      "Given an integer array, find all pairs of elements with the minimum absolute difference. Return a list of pairs sorted in ascending order.",
    examples: [
      "minimumAbsDifference([4,2,1,3]) => [[1,2],[2,3],[3,4]]",
    ],
    constraints: ["2 <= arr.length <= 100000"],
    functionName: "minimumAbsDifference",
    starterCode: `function minimumAbsDifference(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 1, 3]], expected: [[1, 2], [2, 3], [3, 4]], label: "[4,2,1,3]" },
      { input: [[1, 3, 6, 10, 15]], expected: [[1, 3]], label: "[1,3,6,10,15]" },
      { input: [[3, 8, -10, 23, 19, -4, -14, 27]], expected: [[-14, -10], [19, 23], [23, 27]], label: "mixed array" },
      { input: [[1, 2]], expected: [[1, 2]], label: "[1,2]" },
    ],
  },
  {
    id: "tp-interval-list-intersections",
    title: "Interval List Intersections",
    difficulty: "8-intermediate",
    category: "Two Pointers",
    description:
      "Given two lists of closed intervals, each list of intervals is pairwise disjoint and in sorted order. Return the intersection of these two interval lists. Each interval [a, b] satisfies a <= b.",
    examples: [
      "intervalIntersection([[0,2],[5,10],[13,23],[24,25]], [[1,5],[8,12],[15,24],[25,26]]) => [[1,2],[5,5],[8,10],[15,23],[24,24],[25,25]]",
    ],
    constraints: ["0 <= firstList.length, secondList.length <= 1000"],
    functionName: "intervalIntersection",
    starterCode: `function intervalIntersection(firstList, secondList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 2], [5, 10], [13, 23], [24, 25]], [[1, 5], [8, 12], [15, 24], [25, 26]]],
        expected: [[1, 2], [5, 5], [8, 10], [15, 23], [24, 24], [25, 25]],
        label: "standard case",
      },
      { input: [[], [[1, 2]]], expected: [], label: "empty first list" },
      { input: [[[1, 2]], []], expected: [], label: "empty second list" },
      { input: [[[1, 3]], [[2, 4]]], expected: [[2, 3]], label: "single overlap" },
    ],
  },
  {
    id: "tp-longest-mountain",
    title: "Longest Mountain in Array",
    difficulty: "8-intermediate",
    category: "Two Pointers",
    description:
      "Given an integer array arr, return the length of the longest subarray which is a mountain. A mountain array has length >= 3, strictly increases then strictly decreases. Return 0 if there is no mountain.",
    examples: [
      "longestMountain([2,1,4,7,3,2,5]) => 5",
      "longestMountain([2,2,2]) => 0",
    ],
    constraints: ["1 <= arr.length <= 10000"],
    functionName: "longestMountain",
    starterCode: `function longestMountain(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 1, 4, 7, 3, 2, 5]], expected: 5, label: "[2,1,4,7,3,2,5]" },
      { input: [[2, 2, 2]], expected: 0, label: "[2,2,2]" },
      { input: [[0, 1, 2, 3, 4, 5, 4, 3, 2, 1, 0]], expected: 11, label: "single mountain" },
      { input: [[1, 2, 1]], expected: 3, label: "[1,2,1]" },
      { input: [[1, 2, 3]], expected: 0, label: "[1,2,3]" },
    ],
  },
  {
    id: "tp-string-compression",
    title: "String Compression",
    difficulty: "8-intermediate",
    category: "Two Pointers",
    description:
      "Given an array of characters, compress it using the following algorithm: begin with an empty string s. For each group of consecutive repeating characters, append the character followed by the group's length (if > 1). Return the new length of the array after compression.",
    examples: [
      'compress(["a","a","b","b","c","c","c"]) => 6',
      'compress(["a"]) => 1',
    ],
    constraints: ["1 <= chars.length <= 2000"],
    functionName: "compress",
    starterCode: `function compress(chars) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "a", "b", "b", "c", "c", "c"]], expected: 6, label: '["a","a","b","b","c","c","c"]' },
      { input: [["a"]], expected: 1, label: '["a"]' },
      { input: [["a", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b", "b"]], expected: 4, label: 'a followed by 12 b\'s' },
      { input: [["a", "b", "c"]], expected: 3, label: '["a","b","c"]' },
    ],
  },

  // ── LEVEL 9-ADVANCED ──────────────────────────────────
  {
    id: "tp-minimum-window-substring",
    title: "Minimum Window Substring",
    difficulty: "9-advanced",
    category: "Two Pointers",
    description:
      'Given two strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return "".',
    examples: [
      'minWindow("ADOBECODEBANC", "ABC") => "BANC"',
      'minWindow("a", "a") => "a"',
    ],
    constraints: ["1 <= s.length, t.length <= 100000"],
    functionName: "minWindow",
    starterCode: `function minWindow(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ADOBECODEBANC", "ABC"], expected: "BANC", label: '"ADOBECODEBANC", "ABC"' },
      { input: ["a", "a"], expected: "a", label: '"a", "a"' },
      { input: ["a", "aa"], expected: "", label: '"a", "aa"' },
      { input: ["aa", "aa"], expected: "aa", label: '"aa", "aa"' },
      { input: ["abc", "cba"], expected: "abc", label: '"abc", "cba"' },
    ],
  },
  {
    id: "tp-longest-repeating-char-replacement",
    title: "Longest Repeating Character Replacement",
    difficulty: "9-advanced",
    category: "Two Pointers",
    description:
      "Given a string s and an integer k, you can choose any character of the string and change it to any other uppercase English character at most k times. Return the length of the longest substring containing the same letter you can get.",
    examples: [
      'characterReplacement("ABAB", 2) => 4',
      'characterReplacement("AABABBA", 1) => 4',
    ],
    constraints: ["1 <= s.length <= 100000", "0 <= k <= s.length"],
    functionName: "characterReplacement",
    starterCode: `function characterReplacement(s, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ABAB", 2], expected: 4, label: '"ABAB", k=2' },
      { input: ["AABABBA", 1], expected: 4, label: '"AABABBA", k=1' },
      { input: ["AAAA", 0], expected: 4, label: '"AAAA", k=0' },
      { input: ["ABCDE", 1], expected: 2, label: '"ABCDE", k=1' },
    ],
  },
  {
    id: "tp-permutation-in-string",
    title: "Permutation in String",
    difficulty: "9-advanced",
    category: "Two Pointers",
    description:
      "Given two strings s1 and s2, return true if s2 contains a permutation of s1. In other words, return true if one of s1's permutations is a substring of s2.",
    examples: [
      'checkInclusion("ab", "eidbaooo") => true',
      'checkInclusion("ab", "eidboaoo") => false',
    ],
    constraints: ["1 <= s1.length, s2.length <= 10000"],
    functionName: "checkInclusion",
    starterCode: `function checkInclusion(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ab", "eidbaooo"], expected: true, label: '"ab", "eidbaooo"' },
      { input: ["ab", "eidboaoo"], expected: false, label: '"ab", "eidboaoo"' },
      { input: ["a", "a"], expected: true, label: '"a", "a"' },
      { input: ["abc", "bbbca"], expected: true, label: '"abc", "bbbca"' },
      { input: ["hello", "ooolleoooleh"], expected: false, label: '"hello", "ooolleoooleh"' },
    ],
  },
  {
    id: "tp-find-all-anagrams",
    title: "Find All Anagrams in a String",
    difficulty: "9-advanced",
    category: "Two Pointers",
    description:
      "Given two strings s and p, return an array of all the start indices of p's anagrams in s. An anagram is a word formed by rearranging letters.",
    examples: [
      'findAnagrams("cbaebabacd", "abc") => [0,6]',
      'findAnagrams("abab", "ab") => [0,1,2]',
    ],
    constraints: ["1 <= s.length, p.length <= 30000"],
    functionName: "findAnagrams",
    starterCode: `function findAnagrams(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["cbaebabacd", "abc"], expected: [0, 6], label: '"cbaebabacd", "abc"' },
      { input: ["abab", "ab"], expected: [0, 1, 2], label: '"abab", "ab"' },
      { input: ["a", "a"], expected: [0], label: '"a", "a"' },
      { input: ["abc", "def"], expected: [], label: '"abc", "def"' },
    ],
  },

  // ── LEVEL 10-ADVANCED ──────────────────────────────────
  {
    id: "tp-sliding-window-maximum",
    title: "Sliding Window Maximum",
    difficulty: "10-advanced",
    category: "Two Pointers",
    description:
      "Given an integer array nums and a sliding window of size k moving from left to right, return the max value in each window position.",
    examples: [
      "maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3) => [3,3,5,5,6,7]",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= k <= nums.length"],
    functionName: "maxSlidingWindow",
    starterCode: `function maxSlidingWindow(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7], label: "[1,3,-1,-3,5,3,6,7], k=3" },
      { input: [[1], 1], expected: [1], label: "[1], k=1" },
      { input: [[1, -1], 1], expected: [1, -1], label: "[1,-1], k=1" },
      { input: [[9, 11], 2], expected: [11], label: "[9,11], k=2" },
      { input: [[4, 3, 2, 1], 2], expected: [4, 3, 2], label: "[4,3,2,1], k=2" },
    ],
  },
  {
    id: "tp-fruit-into-baskets",
    title: "Fruit Into Baskets",
    difficulty: "10-advanced",
    category: "Two Pointers",
    description:
      "You are visiting a farm with a row of fruit trees. You have two baskets, and each basket can only hold one type of fruit. Starting from any tree, you must pick exactly one fruit from every tree moving right. You stop when you encounter a third type. Return the maximum number of fruits you can pick.",
    examples: [
      "totalFruit([1,2,1]) => 3",
      "totalFruit([0,1,2,2]) => 3",
      "totalFruit([1,2,3,2,2]) => 4",
    ],
    constraints: ["1 <= fruits.length <= 100000"],
    functionName: "totalFruit",
    starterCode: `function totalFruit(fruits) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1]], expected: 3, label: "[1,2,1]" },
      { input: [[0, 1, 2, 2]], expected: 3, label: "[0,1,2,2]" },
      { input: [[1, 2, 3, 2, 2]], expected: 4, label: "[1,2,3,2,2]" },
      { input: [[3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4]], expected: 5, label: "longer array" },
    ],
  },
  {
    id: "tp-subarray-product-less-k",
    title: "Subarray Product Less Than K",
    difficulty: "10-advanced",
    category: "Two Pointers",
    description:
      "Given an array of positive integers nums and an integer k, return the number of contiguous subarrays where the product of all elements is strictly less than k.",
    examples: [
      "numSubarrayProductLessK([10,5,2,6], 100) => 8",
    ],
    constraints: ["1 <= nums.length <= 30000", "1 <= nums[i] <= 1000", "0 <= k <= 10^6"],
    functionName: "numSubarrayProductLessK",
    starterCode: `function numSubarrayProductLessK(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 5, 2, 6], 100], expected: 8, label: "[10,5,2,6], k=100" },
      { input: [[1, 2, 3], 0], expected: 0, label: "[1,2,3], k=0" },
      { input: [[1, 1, 1], 2], expected: 6, label: "[1,1,1], k=2" },
      { input: [[10, 9, 10, 4, 3, 8, 3, 3, 6, 2, 10, 10, 9, 3], 19], expected: 18, label: "longer array" },
    ],
  },
  {
    id: "tp-max-consecutive-ones-iii",
    title: "Max Consecutive Ones III",
    difficulty: "10-advanced",
    category: "Two Pointers",
    description:
      "Given a binary array nums and an integer k, return the maximum number of consecutive 1's in the array if you can flip at most k 0's.",
    examples: [
      "longestOnes([1,1,1,0,0,0,1,1,1,1,0], 2) => 6",
      "longestOnes([0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], 3) => 10",
    ],
    constraints: ["1 <= nums.length <= 100000", "0 <= k <= nums.length"],
    functionName: "longestOnes",
    starterCode: `function longestOnes(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2], expected: 6, label: "k=2" },
      { input: [[0, 0, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1], 3], expected: 10, label: "k=3" },
      { input: [[1, 1, 1], 0], expected: 3, label: "all ones, k=0" },
      { input: [[0, 0, 0], 3], expected: 3, label: "all zeros, k=3" },
    ],
  },

  // ── LEVEL 11-PROFICIENT ──────────────────────────────────
  {
    id: "tp-subarrays-k-different",
    title: "Subarrays with K Different Integers",
    difficulty: "11-proficient",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, return the number of good subarrays of nums. A good subarray is a subarray where the number of different integers in that subarray is exactly k.",
    examples: [
      "subarraysWithKDistinct([1,2,1,2,3], 2) => 7",
      "subarraysWithKDistinct([1,2,1,3,4], 3) => 3",
    ],
    constraints: ["1 <= nums.length <= 20000", "1 <= nums[i], k <= nums.length"],
    functionName: "subarraysWithKDistinct",
    starterCode: `function subarraysWithKDistinct(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1, 2, 3], 2], expected: 7, label: "[1,2,1,2,3], k=2" },
      { input: [[1, 2, 1, 3, 4], 3], expected: 3, label: "[1,2,1,3,4], k=3" },
      { input: [[1, 1, 1], 1], expected: 6, label: "[1,1,1], k=1" },
      { input: [[1, 2, 3], 3], expected: 1, label: "[1,2,3], k=3" },
    ],
  },
  {
    id: "tp-minimum-size-subarray-sum",
    title: "Minimum Size Subarray Sum",
    difficulty: "11-proficient",
    category: "Two Pointers",
    description:
      "Given an array of positive integers nums and a positive integer target, return the minimal length of a contiguous subarray of which the sum is greater than or equal to target. If there is no such subarray, return 0.",
    examples: [
      "minSubArrayLen(7, [2,3,1,2,4,3]) => 2",
      "minSubArrayLen(11, [1,1,1,1,1,1,1,1]) => 0",
    ],
    constraints: ["1 <= target <= 10^9", "1 <= nums.length <= 100000"],
    functionName: "minSubArrayLen",
    starterCode: `function minSubArrayLen(target, nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, [2, 3, 1, 2, 4, 3]], expected: 2, label: "target=7" },
      { input: [4, [1, 4, 4]], expected: 1, label: "target=4" },
      { input: [11, [1, 1, 1, 1, 1, 1, 1, 1]], expected: 0, label: "target=11, impossible" },
      { input: [15, [1, 2, 3, 4, 5]], expected: 5, label: "target=15" },
    ],
  },
  {
    id: "tp-longest-substr-k-distinct",
    title: "Longest Substring with At Most K Distinct Characters",
    difficulty: "11-proficient",
    category: "Two Pointers",
    description:
      "Given a string s and an integer k, return the length of the longest substring that contains at most k distinct characters.",
    examples: [
      'lengthOfLongestSubstringKDistinct("eceba", 2) => 3',
      'lengthOfLongestSubstringKDistinct("aa", 1) => 2',
    ],
    constraints: ["1 <= s.length <= 50000", "0 <= k <= 50"],
    functionName: "lengthOfLongestSubstringKDistinct",
    starterCode: `function lengthOfLongestSubstringKDistinct(s, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["eceba", 2], expected: 3, label: '"eceba", k=2' },
      { input: ["aa", 1], expected: 2, label: '"aa", k=1' },
      { input: ["a", 0], expected: 0, label: '"a", k=0' },
      { input: ["aabacbebebe", 3], expected: 7, label: '"aabacbebebe", k=3' },
    ],
  },
  {
    id: "tp-count-nice-subarrays",
    title: "Count Number of Nice Subarrays",
    difficulty: "11-proficient",
    category: "Two Pointers",
    description:
      "Given an array of integers nums and an integer k, a continuous subarray is called nice if there are exactly k odd numbers in it. Return the number of nice subarrays.",
    examples: [
      "numberOfSubarrays([1,1,2,1,1], 3) => 2",
      "numberOfSubarrays([2,4,6], 1) => 0",
    ],
    constraints: ["1 <= nums.length <= 50000", "1 <= nums[i] <= 100000", "1 <= k <= nums.length"],
    functionName: "numberOfSubarrays",
    starterCode: `function numberOfSubarrays(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 1, 1], 3], expected: 2, label: "[1,1,2,1,1], k=3" },
      { input: [[2, 4, 6], 1], expected: 0, label: "[2,4,6], k=1" },
      { input: [[2, 2, 2, 1, 2, 2, 1, 2, 2, 2], 2], expected: 16, label: "k=2" },
      { input: [[1, 1, 1, 1, 1], 1], expected: 5, label: "all odd, k=1" },
    ],
  },

  // ── LEVEL 12-PROFICIENT ──────────────────────────────────
  {
    id: "tp-max-points-from-cards",
    title: "Maximum Points You Can Obtain from Cards",
    difficulty: "12-proficient",
    category: "Two Pointers",
    description:
      "Given integer array cardPoints and integer k. In each step, you can take one card from the beginning or end of the row. Take exactly k cards. Return the maximum score.",
    examples: [
      "maxScore([1,2,3,4,5,6,1], 3) => 12",
      "maxScore([9,7,7,9,7,7,9], 7) => 55",
    ],
    constraints: ["1 <= cardPoints.length <= 100000", "1 <= k <= cardPoints.length"],
    functionName: "maxScore",
    starterCode: `function maxScore(cardPoints, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 1], 3], expected: 12, label: "k=3" },
      { input: [[2, 2, 2], 2], expected: 4, label: "k=2" },
      { input: [[9, 7, 7, 9, 7, 7, 9], 7], expected: 55, label: "k=7 (all)" },
      { input: [[1, 79, 80, 1, 1, 1, 200, 1], 3], expected: 202, label: "k=3 mixed" },
    ],
  },
  {
    id: "tp-grumpy-bookstore-owner",
    title: "Grumpy Bookstore Owner",
    difficulty: "12-proficient",
    category: "Two Pointers",
    description:
      "A bookstore owner has a store open for n minutes. customers[i] is the number of customers entering at minute i. If grumpy[i] == 1 the owner is grumpy and customers are dissatisfied. The owner can use a secret technique for minutes consecutive minutes to not be grumpy. Return the maximum number of satisfied customers.",
    examples: [
      "maxSatisfied([1,0,1,2,1,1,7,5], [0,1,0,1,0,1,0,1], 3) => 16",
    ],
    constraints: ["1 <= customers.length <= 20000", "0 <= customers[i] <= 1000"],
    functionName: "maxSatisfied",
    starterCode: `function maxSatisfied(customers, grumpy, minutes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 1, 2, 1, 1, 7, 5], [0, 1, 0, 1, 0, 1, 0, 1], 3], expected: 16, label: "standard case" },
      { input: [[1], [0], 1], expected: 1, label: "single minute" },
      { input: [[4, 10, 10], [1, 1, 0], 2], expected: 24, label: "small case" },
      { input: [[2, 6, 6, 9], [0, 0, 1, 1], 1], expected: 17, label: "minutes=1" },
    ],
  },
  {
    id: "tp-count-binary-substrings",
    title: "Count Binary Substrings",
    difficulty: "12-proficient",
    category: "Two Pointers",
    description:
      "Given a binary string s, return the number of non-empty substrings that have the same number of consecutive 0's and 1's, and all the 0's and all the 1's in these substrings are grouped consecutively.",
    examples: [
      'countBinarySubstrings("00110011") => 6',
      'countBinarySubstrings("10101") => 4',
    ],
    constraints: ["1 <= s.length <= 100000", "s consists of '0' and '1'"],
    functionName: "countBinarySubstrings",
    starterCode: `function countBinarySubstrings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["00110011"], expected: 6, label: '"00110011"' },
      { input: ["10101"], expected: 4, label: '"10101"' },
      { input: ["00110"], expected: 3, label: '"00110"' },
      { input: ["0"], expected: 0, label: '"0"' },
    ],
  },
  {
    id: "tp-get-equal-substrings-budget",
    title: "Get Equal Substrings Within Budget",
    difficulty: "12-proficient",
    category: "Two Pointers",
    description:
      "You are given two strings s and t of the same length and an integer maxCost. The cost of changing the i-th character of s to t is |s[i] - t[i]| (ASCII difference). Return the maximum length of a substring of s that can be changed to the corresponding substring of t with a cost <= maxCost.",
    examples: [
      'equalSubstring("abcd", "bcdf", 3) => 3',
      'equalSubstring("abcd", "cdef", 3) => 1',
    ],
    constraints: ["1 <= s.length <= 100000", "s.length == t.length"],
    functionName: "equalSubstring",
    starterCode: `function equalSubstring(s, t, maxCost) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcd", "bcdf", 3], expected: 3, label: '"abcd","bcdf", maxCost=3' },
      { input: ["abcd", "cdef", 3], expected: 1, label: '"abcd","cdef", maxCost=3' },
      { input: ["abcd", "acde", 0], expected: 1, label: "maxCost=0" },
      { input: ["krrgw", "zjxss", 19], expected: 2, label: "varied costs" },
    ],
  },

  // ── LEVEL 13-EXPERT ──────────────────────────────────
  {
    id: "tp-shortest-subarray-sum-k",
    title: "Shortest Subarray with Sum at Least K",
    difficulty: "13-expert",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, return the length of the shortest non-empty subarray of nums with a sum of at least k. If there is no such subarray, return -1. Note: nums may contain negative numbers.",
    examples: [
      "shortestSubarray([1], 1) => 1",
      "shortestSubarray([1,2], 4) => -1",
      "shortestSubarray([2,-1,2], 3) => 3",
    ],
    constraints: ["1 <= nums.length <= 100000", "-100000 <= nums[i] <= 100000"],
    functionName: "shortestSubarray",
    starterCode: `function shortestSubarray(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1], 1], expected: 1, label: "[1], k=1" },
      { input: [[1, 2], 4], expected: -1, label: "[1,2], k=4" },
      { input: [[2, -1, 2], 3], expected: 3, label: "[2,-1,2], k=3" },
      { input: [[84, -37, 32, 40, 95], 167], expected: 3, label: "mixed values" },
    ],
  },
  {
    id: "tp-longest-substr-two-distinct",
    title: "Longest Substring with At Most Two Distinct Characters",
    difficulty: "13-expert",
    category: "Two Pointers",
    description:
      "Given a string s, return the length of the longest substring that contains at most two distinct characters.",
    examples: [
      'longestSubstrTwoDistinct("eceba") => 3',
      'longestSubstrTwoDistinct("ccaabbb") => 5',
    ],
    constraints: ["1 <= s.length <= 100000"],
    functionName: "longestSubstrTwoDistinct",
    starterCode: `function longestSubstrTwoDistinct(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["eceba"], expected: 3, label: '"eceba"' },
      { input: ["ccaabbb"], expected: 5, label: '"ccaabbb"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["aac"], expected: 3, label: '"aac"' },
    ],
  },
  {
    id: "tp-max-erasure-value",
    title: "Maximum Erasure Value",
    difficulty: "13-expert",
    category: "Two Pointers",
    description:
      "Given an array of positive integers nums, return the maximum sum of a subarray with all unique elements.",
    examples: [
      "maximumUniqueSubarray([4,2,4,5,6]) => 17",
      "maximumUniqueSubarray([5,2,1,2,5,2,1,2,5]) => 8",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 10000"],
    functionName: "maximumUniqueSubarray",
    starterCode: `function maximumUniqueSubarray(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 4, 5, 6]], expected: 17, label: "[4,2,4,5,6]" },
      { input: [[5, 2, 1, 2, 5, 2, 1, 2, 5]], expected: 8, label: "[5,2,1,2,5,2,1,2,5]" },
      { input: [[1, 2, 3]], expected: 6, label: "[1,2,3]" },
      { input: [[10]], expected: 10, label: "[10]" },
    ],
  },
  {
    id: "tp-longest-turbulent-subarray",
    title: "Longest Turbulent Subarray",
    difficulty: "13-expert",
    category: "Two Pointers",
    description:
      "Given an integer array arr, return the length of a maximum size turbulent subarray. A subarray is turbulent if the comparison sign flips between each adjacent pair: arr[i] > arr[i+1] < arr[i+2] > ... or arr[i] < arr[i+1] > arr[i+2] < ...",
    examples: [
      "maxTurbulenceSize([9,4,2,10,7,8,8,1,9]) => 5",
      "maxTurbulenceSize([4,8,12,16]) => 2",
    ],
    constraints: ["1 <= arr.length <= 40000"],
    functionName: "maxTurbulenceSize",
    starterCode: `function maxTurbulenceSize(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[9, 4, 2, 10, 7, 8, 8, 1, 9]], expected: 5, label: "[9,4,2,10,7,8,8,1,9]" },
      { input: [[4, 8, 12, 16]], expected: 2, label: "[4,8,12,16]" },
      { input: [[100]], expected: 1, label: "[100]" },
      { input: [[9, 9]], expected: 1, label: "[9,9]" },
    ],
  },

  // ── LEVEL 14-EXPERT ──────────────────────────────────
  {
    id: "tp-number-of-substrings-all-three",
    title: "Number of Substrings Containing All Three Characters",
    difficulty: "14-expert",
    category: "Two Pointers",
    description:
      "Given a string s consisting only of characters a, b and c, return the number of substrings containing at least one occurrence of all these characters.",
    examples: [
      'numberOfSubstrings("abcabc") => 10',
      'numberOfSubstrings("aaacb") => 3',
    ],
    constraints: ["3 <= s.length <= 50000"],
    functionName: "numberOfSubstrings",
    starterCode: `function numberOfSubstrings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcabc"], expected: 10, label: '"abcabc"' },
      { input: ["aaacb"], expected: 3, label: '"aaacb"' },
      { input: ["abc"], expected: 1, label: '"abc"' },
      { input: ["aabbcc"], expected: 6, label: '"aabbcc"' },
    ],
  },
  {
    id: "tp-replace-substring-balanced",
    title: "Replace the Substring for Balanced String",
    difficulty: "14-expert",
    category: "Two Pointers",
    description:
      "Given a string s of length n containing only 'Q', 'W', 'E', 'R', return the minimum length of the substring that can be replaced so that s becomes balanced (each character appears exactly n/4 times).",
    examples: [
      'balancedString("QWER") => 0',
      'balancedString("QQWE") => 1',
      'balancedString("QQQW") => 2',
    ],
    constraints: ["4 <= s.length <= 100000", "s.length is a multiple of 4"],
    functionName: "balancedString",
    starterCode: `function balancedString(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["QWER"], expected: 0, label: '"QWER"' },
      { input: ["QQWE"], expected: 1, label: '"QQWE"' },
      { input: ["QQQW"], expected: 2, label: '"QQQW"' },
      { input: ["QQQQ"], expected: 3, label: '"QQQQ"' },
      { input: ["WWEQERQWQWWRWWERQWEQ"], expected: 4, label: "longer string" },
    ],
  },
  {
    id: "tp-count-subarrays-score-less-k",
    title: "Count Subarrays With Score Less Than K",
    difficulty: "14-expert",
    category: "Two Pointers",
    description:
      "The score of an array is defined as the product of its sum and its length. Given a positive integer array nums and an integer k, return the number of non-empty subarrays whose score is strictly less than k.",
    examples: [
      "countSubarrays([2,1,4,3,5], 10) => 6",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 100000"],
    functionName: "countSubarraysScore",
    starterCode: `function countSubarraysScore(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 1, 4, 3, 5], 10], expected: 6, label: "[2,1,4,3,5], k=10" },
      { input: [[1, 1, 1], 5], expected: 5, label: "[1,1,1], k=5" },
      { input: [[5], 5], expected: 0, label: "[5], k=5" },
      { input: [[1], 2], expected: 1, label: "[1], k=2" },
    ],
  },
  {
    id: "tp-minimum-operations-reduce-x",
    title: "Minimum Operations to Reduce X to Zero",
    difficulty: "14-expert",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer x, in one operation you can remove the leftmost or rightmost element and subtract its value from x. Return the minimum number of operations to reduce x to exactly 0, or -1 if not possible.",
    examples: [
      "minOperations([1,1,4,2,3], 5) => 2",
      "minOperations([5,6,7,8,9], 4) => -1",
    ],
    constraints: ["1 <= nums.length <= 100000"],
    functionName: "minOperations",
    starterCode: `function minOperations(nums, x) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 4, 2, 3], 5], expected: 2, label: "[1,1,4,2,3], x=5" },
      { input: [[5, 6, 7, 8, 9], 4], expected: -1, label: "[5,6,7,8,9], x=4" },
      { input: [[3, 2, 20, 1, 1, 3], 10], expected: 5, label: "[3,2,20,1,1,3], x=10" },
      { input: [[1, 1], 3], expected: -1, label: "[1,1], x=3" },
    ],
  },

  // ── LEVEL 15-EXPERT ──────────────────────────────────
  {
    id: "tp-k-radius-subarray-averages",
    title: "K Radius Subarray Averages",
    difficulty: "15-expert",
    category: "Two Pointers",
    description:
      "Given a 0-indexed array nums of n integers and an integer k, the k-radius average for index i is the average of all elements between index i-k and i+k inclusive. If there are less than k elements before or after index i, return -1 for that index. Return the array of k-radius averages (floor division).",
    examples: [
      "getAverages([7,4,3,9,1,8,5,2,6], 3) => [-1,-1,-1,5,4,4,-1,-1,-1]",
    ],
    constraints: ["1 <= nums.length <= 100000", "0 <= k <= 100000"],
    functionName: "getAverages",
    starterCode: `function getAverages(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 4, 3, 9, 1, 8, 5, 2, 6], 3], expected: [-1, -1, -1, 5, 4, 4, -1, -1, -1], label: "k=3" },
      { input: [[100000], 0], expected: [100000], label: "k=0" },
      { input: [[8], 100000], expected: [-1], label: "k larger than array" },
      { input: [[1, 2, 3, 4, 5], 1], expected: [-1, 2, 3, 4, -1], label: "k=1" },
    ],
  },
  {
    id: "tp-max-sum-two-no-overlap",
    title: "Maximum Sum of Two Non-Overlapping Subarrays",
    difficulty: "15-expert",
    category: "Two Pointers",
    description:
      "Given an integer array nums and two integers firstLen and secondLen, return the maximum sum of elements in two non-overlapping subarrays with lengths firstLen and secondLen.",
    examples: [
      "maxSumTwoNoOverlap([0,6,5,2,2,5,1,9,4], 1, 2) => 20",
    ],
    constraints: ["1 <= firstLen, secondLen <= 1000", "firstLen + secondLen <= nums.length"],
    functionName: "maxSumTwoNoOverlap",
    starterCode: `function maxSumTwoNoOverlap(nums, firstLen, secondLen) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 6, 5, 2, 2, 5, 1, 9, 4], 1, 2], expected: 20, label: "firstLen=1, secondLen=2" },
      { input: [[3, 8, 1, 3, 2, 1, 8, 9, 0], 3, 2], expected: 29, label: "firstLen=3, secondLen=2" },
      { input: [[2, 1, 5, 6, 0, 9, 5, 0, 3, 8], 4, 3], expected: 31, label: "firstLen=4, secondLen=3" },
      { input: [[1, 2], 1, 1], expected: 3, label: "minimal" },
    ],
  },
  {
    id: "tp-frequency-of-most-frequent",
    title: "Frequency of the Most Frequent Element",
    difficulty: "15-expert",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, in one operation you can choose an index and increment the element at that index by 1. Return the maximum possible frequency of an element after performing at most k operations.",
    examples: [
      "maxFrequency([1,2,4], 5) => 3",
      "maxFrequency([1,4,8,13], 5) => 2",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 100000"],
    functionName: "maxFrequency",
    starterCode: `function maxFrequency(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 4], 5], expected: 3, label: "[1,2,4], k=5" },
      { input: [[1, 4, 8, 13], 5], expected: 2, label: "[1,4,8,13], k=5" },
      { input: [[3, 9, 6], 2], expected: 1, label: "[3,9,6], k=2" },
      { input: [[1, 1, 1], 10], expected: 3, label: "[1,1,1], k=10" },
    ],
  },
  {
    id: "tp-minimum-adjacent-swaps-palindrome",
    title: "Minimum Number of Moves to Make Palindrome",
    difficulty: "15-expert",
    category: "Two Pointers",
    description:
      "Given a string s, return the minimum number of moves to make s a palindrome. In each move, you can swap two adjacent characters. It is guaranteed a palindrome can be formed.",
    examples: [
      'minMovesToPalindrome("aabb") => 2',
      'minMovesToPalindrome("letelt") => 2',
    ],
    constraints: ["1 <= s.length <= 2000", "s consists only of lowercase English letters"],
    functionName: "minMovesToPalindrome",
    starterCode: `function minMovesToPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabb"], expected: 2, label: '"aabb"' },
      { input: ["letelt"], expected: 2, label: '"letelt"' },
      { input: ["mamad"], expected: 3, label: '"mamad"' },
      { input: ["abba"], expected: 0, label: '"abba"' },
    ],
  },

  // ── LEVEL 16-MASTER ──────────────────────────────────
  {
    id: "tp-substring-concatenation-all-words",
    title: "Substring with Concatenation of All Words",
    difficulty: "16-master",
    category: "Two Pointers",
    description:
      "Given a string s and an array of strings words (all of the same length), return all starting indices of substring(s) in s that is a concatenation of each word in words exactly once, in any order, without any intervening characters.",
    examples: [
      'findSubstring("barfoothefoobarman", ["foo","bar"]) => [0,9]',
    ],
    constraints: ["1 <= s.length <= 10000", "1 <= words.length <= 5000", "1 <= words[i].length <= 30"],
    functionName: "findSubstring",
    starterCode: `function findSubstring(s, words) {\n  // Your code here\n}`,
    testCases: [
      { input: ["barfoothefoobarman", ["foo", "bar"]], expected: [0, 9], label: '"barfoothefoobarman"' },
      { input: ["wordgoodgoodgoodbestword", ["word", "good", "best", "word"]], expected: [], label: "no match" },
      { input: ["barfoofoobarthefoobarman", ["bar", "foo", "the"]], expected: [6, 9, 12], label: "multiple matches" },
      { input: ["a", ["a"]], expected: [0], label: "single char" },
    ],
  },
  {
    id: "tp-count-subarrays-max-k-times",
    title: "Count Subarrays Where Max Element Appears at Least K Times",
    difficulty: "16-master",
    category: "Two Pointers",
    description:
      "Given an integer array nums and a positive integer k, return the number of subarrays where the maximum element of nums appears at least k times in that subarray.",
    examples: [
      "countSubarraysMax([1,3,2,3,3], 2) => 6",
      "countSubarraysMax([1,4,2,1], 3) => 0",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 1000000"],
    functionName: "countSubarraysMax",
    starterCode: `function countSubarraysMax(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 2, 3, 3], 2], expected: 6, label: "[1,3,2,3,3], k=2" },
      { input: [[1, 4, 2, 1], 3], expected: 0, label: "[1,4,2,1], k=3" },
      { input: [[3, 3, 3], 1], expected: 6, label: "[3,3,3], k=1" },
      { input: [[1, 2, 3, 4, 5], 1], expected: 1, label: "[1,2,3,4,5], k=1" },
    ],
  },
  {
    id: "tp-min-window-subsequence",
    title: "Minimum Window Subsequence",
    difficulty: "16-master",
    category: "Two Pointers",
    description:
      'Given strings s1 and s2, return the minimum contiguous substring part of s1, such that s2 is a subsequence of that part. If no such window exists, return "".',
    examples: [
      'minWindowSubseq("abcdebdde", "bde") => "bcde"',
      'minWindowSubseq("jmeqksfrsdcmsiwvaovztaqenrat", "u") => ""',
    ],
    constraints: ["1 <= s1.length <= 20000", "1 <= s2.length <= 100"],
    functionName: "minWindowSubseq",
    starterCode: `function minWindowSubseq(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcdebdde", "bde"], expected: "bcde", label: '"abcdebdde", "bde"' },
      { input: ["jmeqksfrsdcmsiwvaovztaqenrat", "u"], expected: "", label: "no match" },
      { input: ["abcde", "ace"], expected: "abcde", label: '"abcde", "ace"' },
      { input: ["aaa", "a"], expected: "a", label: '"aaa", "a"' },
    ],
  },
  {
    id: "tp-smallest-range-covering-k-lists",
    title: "Smallest Range Covering Elements from K Lists",
    difficulty: "16-master",
    category: "Two Pointers",
    description:
      "Given k lists of sorted integers, find the smallest range that includes at least one number from each of the k lists. Return [start, end].",
    examples: [
      "smallestRange([[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]) => [20,24]",
    ],
    constraints: ["1 <= k <= 3500", "1 <= list[i].length <= 50"],
    functionName: "smallestRange",
    starterCode: `function smallestRange(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], expected: [20, 24], label: "3 lists" },
      { input: [[[1, 2, 3], [1, 2, 3], [1, 2, 3]]], expected: [1, 1], label: "identical lists" },
      { input: [[[1], [2], [3]]], expected: [1, 3], label: "single element lists" },
      { input: [[[10, 20], [1, 100]]], expected: [10, 100], label: "2 lists" },
    ],
  },

  // ── LEVEL 17-GRANDMASTER ──────────────────────────────────
  {
    id: "tp-max-sliding-window-median",
    title: "Sliding Window Median",
    difficulty: "17-grandmaster",
    category: "Two Pointers",
    description:
      "Given an array of integers nums and an integer k, there is a sliding window of size k moving from left to right. Return the median array for each window position. For arrays of even length, the median is the average of the two middle values.",
    examples: [
      "medianSlidingWindow([1,3,-1,-3,5,3,6,7], 3) => [1,-1,-1,3,5,6]",
    ],
    constraints: ["1 <= k <= nums.length <= 100000"],
    functionName: "medianSlidingWindow",
    starterCode: `function medianSlidingWindow(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [1, -1, -1, 3, 5, 6], label: "k=3" },
      { input: [[1, 2, 3, 4, 2, 3, 1, 4, 2], 3], expected: [2, 3, 3, 3, 2, 3, 2], label: "k=3 varied" },
      { input: [[1, 2], 1], expected: [1, 2], label: "k=1" },
      { input: [[1, 2, 3, 4], 4], expected: [2.5], label: "k=4 even" },
    ],
  },
  {
    id: "tp-longest-substring-vowels-k-consonants",
    title: "Longest Substring with Every Vowel and K Consonants",
    difficulty: "17-grandmaster",
    category: "Two Pointers",
    description:
      "Given a string word and a non-negative integer k, return the total number of substrings of word that contain every vowel ('a', 'e', 'i', 'o', 'u') at least once and exactly k consonants.",
    examples: [
      'countOfSubstrings("aeioqq", 1) => 0',
      'countOfSubstrings("aeiou", 0) => 1',
    ],
    constraints: ["5 <= word.length <= 200000", "0 <= k <= word.length - 5"],
    functionName: "countOfSubstrings",
    starterCode: `function countOfSubstrings(word, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aeioqq", 1], expected: 0, label: '"aeioqq", k=1' },
      { input: ["aeiou", 0], expected: 1, label: '"aeiou", k=0' },
      { input: ["ieaouqqieaouqq", 1], expected: 3, label: "longer string, k=1" },
      { input: ["aeiou", 1], expected: 0, label: '"aeiou", k=1' },
    ],
  },
  {
    id: "tp-max-beauty-array-after-operation",
    title: "Maximum Beauty of an Array After Applying Operation",
    difficulty: "17-grandmaster",
    category: "Two Pointers",
    description:
      "Given a 0-indexed array nums and a non-negative integer k. In one operation, you can replace nums[i] with any integer in range [nums[i] - k, nums[i] + k]. Return the maximum possible beauty of the array after applying the operation to each index. Beauty is the length of the longest subsequence of equal elements.",
    examples: [
      "maximumBeauty([4,6,1,2], 2) => 3",
      "maximumBeauty([1,1,1,1], 10) => 4",
    ],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i], k <= 100000"],
    functionName: "maximumBeauty",
    starterCode: `function maximumBeauty(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 6, 1, 2], 2], expected: 3, label: "[4,6,1,2], k=2" },
      { input: [[1, 1, 1, 1], 10], expected: 4, label: "[1,1,1,1], k=10" },
      { input: [[100, 1, 50], 0], expected: 1, label: "k=0" },
      { input: [[1, 2, 3, 4, 5], 1], expected: 3, label: "[1,2,3,4,5], k=1" },
    ],
  },
  {
    id: "tp-count-complete-subarrays",
    title: "Count Complete Subarrays in an Array",
    difficulty: "17-grandmaster",
    category: "Two Pointers",
    description:
      "Given an array nums of positive integers, a subarray is called complete if the number of distinct elements in the subarray is equal to the number of distinct elements in the whole array. Return the number of complete subarrays.",
    examples: [
      "countCompleteSubarrays([1,3,1,2,2]) => 4",
      "countCompleteSubarrays([5,5,5,5]) => 10",
    ],
    constraints: ["1 <= nums.length <= 1000", "1 <= nums[i] <= 2000"],
    functionName: "countCompleteSubarrays",
    starterCode: `function countCompleteSubarrays(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 1, 2, 2]], expected: 4, label: "[1,3,1,2,2]" },
      { input: [[5, 5, 5, 5]], expected: 10, label: "[5,5,5,5]" },
      { input: [[1, 2, 3]], expected: 1, label: "[1,2,3]" },
      { input: [[1, 2, 1, 2]], expected: 7, label: "[1,2,1,2]" },
    ],
  },

  // ── LEVEL 18-LEGENDARY ──────────────────────────────────
  {
    id: "tp-count-distinct-in-each-subarray-k",
    title: "Distinct Numbers in Each Subarray of Size K",
    difficulty: "18-legendary",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, return an array where the i-th element is the number of distinct integers in the subarray nums[i..i+k-1].",
    examples: [
      "distinctNumbers([1,2,3,2,2,1,3], 3) => [3,2,2,2,3]",
    ],
    constraints: ["1 <= k <= nums.length <= 100000"],
    functionName: "distinctNumbers",
    starterCode: `function distinctNumbers(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 2, 2, 1, 3], 3], expected: [3, 2, 2, 2, 3], label: "k=3" },
      { input: [[1, 1, 1, 1], 2], expected: [1, 1, 1], label: "all same, k=2" },
      { input: [[1, 2, 3, 4], 4], expected: [4], label: "k=n" },
      { input: [[1, 2, 1, 3, 2], 2], expected: [2, 2, 2, 2], label: "k=2" },
    ],
  },
  {
    id: "tp-max-sum-distinct-subarrays-k",
    title: "Maximum Sum of Distinct Subarrays With Length K",
    difficulty: "18-legendary",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an integer k, find the maximum subarray sum of all the subarrays of nums that have length k and all elements are distinct. Return 0 if no such subarray exists.",
    examples: [
      "maximumSubarraySum([1,5,4,2,9,9,9], 3) => 15",
      "maximumSubarraySum([4,4,4], 3) => 0",
    ],
    constraints: ["1 <= k <= nums.length <= 100000"],
    functionName: "maximumSubarraySum",
    starterCode: `function maximumSubarraySum(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 5, 4, 2, 9, 9, 9], 3], expected: 15, label: "k=3" },
      { input: [[4, 4, 4], 3], expected: 0, label: "all same" },
      { input: [[1, 2, 3], 3], expected: 6, label: "exact length" },
      { input: [[9, 9, 9, 1, 2, 3], 3], expected: 12, label: "dups then distinct" },
    ],
  },
  {
    id: "tp-min-recolors-k-consecutive-black",
    title: "Minimum Recolors to Get K Consecutive Black Blocks",
    difficulty: "18-legendary",
    category: "Two Pointers",
    description:
      "Given a 0-indexed string blocks of length n, where blocks[i] is either 'W' or 'B', representing the color of the ith block. Return the minimum number of operations needed such that there is at least one occurrence of k consecutive 'B' blocks. An operation is changing a 'W' to a 'B'.",
    examples: [
      'minimumRecolors("WBBWWBBWBW", 7) => 3',
      'minimumRecolors("WBWBBBW", 2) => 0',
    ],
    constraints: ["1 <= blocks.length <= 100", "1 <= k <= blocks.length"],
    functionName: "minimumRecolors",
    starterCode: `function minimumRecolors(blocks, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["WBBWWBBWBW", 7], expected: 3, label: "k=7" },
      { input: ["WBWBBBW", 2], expected: 0, label: "k=2" },
      { input: ["WWWW", 2], expected: 2, label: "all white" },
      { input: ["BBBB", 3], expected: 0, label: "all black" },
    ],
  },
  {
    id: "tp-longest-nice-subarray",
    title: "Longest Nice Subarray",
    difficulty: "18-legendary",
    category: "Two Pointers",
    description:
      "Given an array nums of positive integers, a subarray is called nice if the bitwise AND of every pair of elements in different positions is equal to 0. Return the length of the longest nice subarray.",
    examples: [
      "longestNiceSubarray([1,3,8,48,10]) => 3",
      "longestNiceSubarray([3,1,5,11,13]) => 1",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= nums[i] <= 10^9"],
    functionName: "longestNiceSubarray",
    starterCode: `function longestNiceSubarray(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 8, 48, 10]], expected: 3, label: "[1,3,8,48,10]" },
      { input: [[3, 1, 5, 11, 13]], expected: 1, label: "[3,1,5,11,13]" },
      { input: [[1, 2, 4, 8]], expected: 4, label: "powers of 2" },
      { input: [[7]], expected: 1, label: "single element" },
    ],
  },

  // ── LEVEL 19-MYTHICAL ──────────────────────────────────
  {
    id: "tp-min-consecutive-cards",
    title: "Minimum Consecutive Cards to Pick Up",
    difficulty: "19-mythical",
    category: "Two Pointers",
    description:
      "Given an integer array cards, return the minimum number of consecutive cards you have to pick up to have a pair of matching cards (same value). Return -1 if impossible.",
    examples: [
      "minimumCardPickup([3,4,2,3,4,7]) => 4",
      "minimumCardPickup([1,0,5,3]) => -1",
    ],
    constraints: ["1 <= cards.length <= 100000"],
    functionName: "minimumCardPickup",
    starterCode: `function minimumCardPickup(cards) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 4, 2, 3, 4, 7]], expected: 4, label: "[3,4,2,3,4,7]" },
      { input: [[1, 0, 5, 3]], expected: -1, label: "[1,0,5,3]" },
      { input: [[1, 1]], expected: 2, label: "[1,1]" },
      { input: [[95, 11, 8, 65, 5, 86, 30, 27, 30, 73, 15, 91, 30, 7, 37, 26, 55, 76, 60, 43, 36, 85, 47, 96, 6]], expected: 4, label: "longer array" },
    ],
  },
  {
    id: "tp-max-len-repeated-subarray",
    title: "Maximum Length of Repeated Subarray",
    difficulty: "19-mythical",
    category: "Two Pointers",
    description:
      "Given two integer arrays nums1 and nums2, return the maximum length of a subarray that appears in both arrays.",
    examples: [
      "findLength([1,2,3,2,1], [3,2,1,4,7]) => 3",
    ],
    constraints: ["1 <= nums1.length, nums2.length <= 1000"],
    functionName: "findLength",
    starterCode: `function findLength(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 2, 1], [3, 2, 1, 4, 7]], expected: 3, label: "standard case" },
      { input: [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]], expected: 5, label: "all zeros" },
      { input: [[1, 2, 3], [4, 5, 6]], expected: 0, label: "no overlap" },
      { input: [[1], [1]], expected: 1, label: "single element" },
    ],
  },
  {
    id: "tp-count-subarrays-median-k",
    title: "Count Subarrays With Median K",
    difficulty: "19-mythical",
    category: "Two Pointers",
    description:
      "Given an array nums of distinct integers and an integer k, return the number of non-empty subarrays in which the median equals k. The median of an array of length n is the element in the middle after sorting. For even-length arrays, the median is the left-middle element.",
    examples: [
      "countSubarraysMedian([3,2,1,4,5], 4) => 3",
      "countSubarraysMedian([2,3,1], 3) => 1",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= k <= 10^9"],
    functionName: "countSubarraysMedian",
    starterCode: `function countSubarraysMedian(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 1, 4, 5], 4], expected: 3, label: "[3,2,1,4,5], k=4" },
      { input: [[2, 3, 1], 3], expected: 1, label: "[2,3,1], k=3" },
      { input: [[5, 19, 11, 15, 13, 16, 4, 6, 2, 7, 10, 8, 18, 20, 1, 14, 9, 17, 12, 3], 6], expected: 6, label: "larger array" },
      { input: [[1], 1], expected: 1, label: "[1], k=1" },
    ],
  },
  {
    id: "tp-find-k-closest-elements",
    title: "Find K Closest Elements",
    difficulty: "19-mythical",
    category: "Two Pointers",
    description:
      "Given a sorted integer array arr, two integers k and x, return the k closest integers to x in the array. The result should also be sorted in ascending order. An integer a is closer to x than b if |a - x| < |b - x|, or |a - x| == |b - x| and a < b.",
    examples: [
      "findClosestElements([1,2,3,4,5], 4, 3) => [1,2,3,4]",
      "findClosestElements([1,2,3,4,5], 4, -1) => [1,2,3,4]",
    ],
    constraints: ["1 <= k <= arr.length <= 10000"],
    functionName: "findClosestElements",
    starterCode: `function findClosestElements(arr, k, x) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 4, 3], expected: [1, 2, 3, 4], label: "k=4, x=3" },
      { input: [[1, 2, 3, 4, 5], 4, -1], expected: [1, 2, 3, 4], label: "k=4, x=-1" },
      { input: [[1, 1, 1, 10, 10, 10], 1, 9], expected: [10], label: "k=1, x=9" },
      { input: [[0, 1, 2, 3, 4, 5], 3, 2], expected: [1, 2, 3], label: "k=3, x=2" },
    ],
  },

  // ── LEVEL 20-IMPOSSIBLE ──────────────────────────────────
  {
    id: "tp-max-sum-almost-unique-subarrays",
    title: "Maximum Sum of Almost Unique Subarrays",
    difficulty: "20-impossible",
    category: "Two Pointers",
    description:
      "Given an integer array nums, and two positive integers m and k, return the maximum element sum of a subarray of length k that has at least m distinct elements. Return 0 if no such subarray exists.",
    examples: [
      "maxSum([2,6,7,3,1,7], 3, 4) => 18",
      "maxSum([5,9,9,2,4,5,4], 1, 3) => 23",
    ],
    constraints: ["1 <= nums.length <= 200000", "1 <= m <= k <= nums.length"],
    functionName: "maxSum",
    starterCode: `function maxSum(nums, m, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 6, 7, 3, 1, 7], 3, 4], expected: 18, label: "m=3, k=4" },
      { input: [[5, 9, 9, 2, 4, 5, 4], 1, 3], expected: 23, label: "m=1, k=3" },
      { input: [[1, 2, 1, 2, 1, 2, 1], 3, 3], expected: 0, label: "impossible m=3, k=3" },
      { input: [[1, 1, 1, 1], 1, 2], expected: 2, label: "all same" },
    ],
  },
  {
    id: "tp-min-ops-make-array-continuous",
    title: "Minimum Number of Operations to Make Array Continuous",
    difficulty: "20-impossible",
    category: "Two Pointers",
    description:
      "Given an integer array nums, in one operation you can replace any element with any integer. An array is continuous if: all elements are unique, and max - min == nums.length - 1. Return the minimum number of operations to make nums continuous.",
    examples: [
      "minOperationsContinuous([4,2,5,3]) => 0",
      "minOperationsContinuous([1,2,3,5,6]) => 1",
    ],
    constraints: ["1 <= nums.length <= 100000"],
    functionName: "minOperationsContinuous",
    starterCode: `function minOperationsContinuous(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 5, 3]], expected: 0, label: "already continuous" },
      { input: [[1, 2, 3, 5, 6]], expected: 1, label: "one gap" },
      { input: [[1, 10, 100, 1000]], expected: 3, label: "sparse" },
      { input: [[8, 5, 9, 9, 8, 4]], expected: 2, label: "with duplicates" },
    ],
  },
  {
    id: "tp-count-subarrays-fixed-bounds",
    title: "Count Subarrays With Fixed Bounds",
    difficulty: "20-impossible",
    category: "Two Pointers",
    description:
      "Given an integer array nums and two integers minK and maxK, a fixed-bound subarray is a subarray that satisfies: the minimum value is equal to minK and the maximum value is equal to maxK. Return the number of fixed-bound subarrays.",
    examples: [
      "countSubarraysFixedBounds([1,3,5,2,7,5], 1, 5) => 2",
      "countSubarraysFixedBounds([1,1,1,1], 1, 1) => 10",
    ],
    constraints: ["2 <= nums.length <= 100000"],
    functionName: "countSubarraysFixedBounds",
    starterCode: `function countSubarraysFixedBounds(nums, minK, maxK) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 2, 7, 5], 1, 5], expected: 2, label: "minK=1, maxK=5" },
      { input: [[1, 1, 1, 1], 1, 1], expected: 10, label: "all same" },
      { input: [[7, 7, 7], 1, 5], expected: 0, label: "no valid subarray" },
      { input: [[1, 5, 1, 5], 1, 5], expected: 5, label: "alternating" },
    ],
  },
  {
    id: "tp-shortest-superstring-window",
    title: "Minimum Window That Contains All Targets",
    difficulty: "20-impossible",
    category: "Two Pointers",
    description:
      "Given an integer array nums and an array targets, find the length of the shortest contiguous subarray of nums that contains all elements of targets (with the same frequency). Return -1 if no such subarray exists.",
    examples: [
      "shortestContaining([1,2,3,2,5,2,3], [2,3,2]) => 3",
      "shortestContaining([1,2,3], [4]) => -1",
    ],
    constraints: ["1 <= nums.length <= 100000", "1 <= targets.length <= nums.length"],
    functionName: "shortestContaining",
    starterCode: `function shortestContaining(nums, targets) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 2, 5, 2, 3], [2, 3, 2]], expected: 3, label: "targets=[2,3,2]" },
      { input: [[1, 2, 3], [4]], expected: -1, label: "impossible" },
      { input: [[1, 1, 1, 1], [1, 1]], expected: 2, label: "targets=[1,1]" },
      { input: [[5, 3, 5, 3, 5], [5, 3, 5]], expected: 3, label: "targets=[5,3,5]" },
    ],
  },
];
