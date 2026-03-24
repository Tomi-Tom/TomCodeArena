import type { Challenge } from "./challenges";

export const dpChallenges: Challenge[] = [
  // ── LEVEL 1: BEGINNER ──────────────────────────────────
  {
    id: "dp-fibonacci",
    title: "Fibonacci (DP)",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 1-beginner] Return the nth Fibonacci number using dynamic programming. F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2). Use tabulation or memoization instead of naive recursion.",
    examples: ["fib(0) => 0", "fib(5) => 5", "fib(10) => 55"],
    constraints: ["0 <= n <= 45"],
    functionName: "fib",
    starterCode: `function fib(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "fib(0)" },
      { input: [1], expected: 1, label: "fib(1)" },
      { input: [5], expected: 5, label: "fib(5)" },
      { input: [10], expected: 55, label: "fib(10)" },
      { input: [20], expected: 6765, label: "fib(20)" },
    ],
  },
  {
    id: "dp-tribonacci",
    title: "N-th Tribonacci Number",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 1-beginner] The Tribonacci sequence is defined as: T(0)=0, T(1)=1, T(2)=1, and T(n)=T(n-1)+T(n-2)+T(n-3) for n>=3. Given n, return the value of T(n).",
    examples: ["tribonacci(4) => 4", "tribonacci(25) => 1389537"],
    constraints: ["0 <= n <= 37"],
    functionName: "tribonacci",
    starterCode: `function tribonacci(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "tribonacci(0)" },
      { input: [1], expected: 1, label: "tribonacci(1)" },
      { input: [4], expected: 4, label: "tribonacci(4)" },
      { input: [10], expected: 149, label: "tribonacci(10)" },
      { input: [25], expected: 1389537, label: "tribonacci(25)" },
    ],
  },

  // ── LEVEL 2 ────────────────────────────────────────────
  {
    id: "dp-climbing-stairs",
    title: "Climbing Stairs (DP)",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 2-novice] You are climbing a staircase with n steps. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.",
    examples: ["climbStairs(2) => 2", "climbStairs(3) => 3", "climbStairs(5) => 8"],
    constraints: ["1 <= n <= 45"],
    functionName: "climbStairs",
    starterCode: `function climbStairs(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "n=1" },
      { input: [2], expected: 2, label: "n=2" },
      { input: [3], expected: 3, label: "n=3" },
      { input: [5], expected: 8, label: "n=5" },
      { input: [10], expected: 89, label: "n=10" },
    ],
  },
  {
    id: "dp-get-max-profit",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 2-novice] Given an array prices where prices[i] is the price of a stock on the ith day, find the maximum profit from one buy and one sell. You must buy before selling. Return 0 if no profit is possible.",
    examples: ["maxProfit([7,1,5,3,6,4]) => 5", "maxProfit([7,6,4,3,1]) => 0"],
    constraints: ["1 <= prices.length <= 100000", "0 <= prices[i] <= 10000"],
    functionName: "maxProfit",
    starterCode: `function maxProfit(prices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], expected: 5, label: "[7,1,5,3,6,4]" },
      { input: [[7, 6, 4, 3, 1]], expected: 0, label: "[7,6,4,3,1]" },
      { input: [[2, 4, 1]], expected: 2, label: "[2,4,1]" },
      { input: [[1]], expected: 0, label: "[1]" },
    ],
  },

  // ── LEVEL 3 ────────────────────────────────────────────
  {
    id: "dp-min-cost-climbing-stairs",
    title: "Min Cost Climbing Stairs",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 3-elementary] You are given an integer array cost where cost[i] is the cost of the ith step. You can start from step 0 or step 1. Once you pay the cost, you can climb 1 or 2 steps. Return the minimum cost to reach the top of the floor (past the last index).",
    examples: ["minCostClimbing([10,15,20]) => 15", "minCostClimbing([1,100,1,1,1,100,1,1,100,1]) => 6"],
    constraints: ["2 <= cost.length <= 1000", "0 <= cost[i] <= 999"],
    functionName: "minCostClimbing",
    starterCode: `function minCostClimbing(cost) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 15, 20]], expected: 15, label: "[10,15,20]" },
      { input: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], expected: 6, label: "[1,100,1,1,1,100,1,1,100,1]" },
      { input: [[0, 0, 0, 1]], expected: 0, label: "[0,0,0,1]" },
      { input: [[10, 15]], expected: 10, label: "[10,15]" },
    ],
  },
  {
    id: "dp-counting-bits",
    title: "Counting Bits",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 3-elementary] Given an integer n, return an array ans of length n+1 such that for each i (0 <= i <= n), ans[i] is the number of 1s in the binary representation of i. Use DP, not counting bits individually.",
    examples: ["countBits(2) => [0,1,1]", "countBits(5) => [0,1,1,2,1,2]"],
    constraints: ["0 <= n <= 100000"],
    functionName: "countBits",
    starterCode: `function countBits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: [0], label: "n=0" },
      { input: [2], expected: [0, 1, 1], label: "n=2" },
      { input: [5], expected: [0, 1, 1, 2, 1, 2], label: "n=5" },
      { input: [8], expected: [0, 1, 1, 2, 1, 2, 2, 3, 1], label: "n=8" },
    ],
  },

  // ── LEVEL 4 ────────────────────────────────────────────
  {
    id: "dp-house-robber",
    title: "House Robber",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 4-basic] You are a robber planning to rob houses along a street. Each house has a certain amount of money. Adjacent houses have connected security systems. If two adjacent houses are robbed the same night, the police will be alerted. Return the maximum amount of money you can rob without alerting the police.",
    examples: ["rob([1,2,3,1]) => 4", "rob([2,7,9,3,1]) => 12"],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 400"],
    functionName: "rob",
    starterCode: `function rob(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 1]], expected: 4, label: "[1,2,3,1]" },
      { input: [[2, 7, 9, 3, 1]], expected: 12, label: "[2,7,9,3,1]" },
      { input: [[5]], expected: 5, label: "[5]" },
      { input: [[1, 2]], expected: 2, label: "[1,2]" },
      { input: [[2, 1, 1, 2]], expected: 4, label: "[2,1,1,2]" },
    ],
  },
  {
    id: "dp-max-subarray",
    title: "Maximum Subarray (Kadane)",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 4-basic] Given an integer array nums, find the contiguous subarray with the largest sum and return that sum. This is Kadane's algorithm.",
    examples: ["maxSubarray([-2,1,-3,4,-1,2,1,-5,4]) => 6", "maxSubarray([1]) => 1"],
    constraints: ["1 <= nums.length <= 100000"],
    functionName: "maxSubarray",
    starterCode: `function maxSubarray(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6, label: "[-2,1,-3,4,-1,2,1,-5,4]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[-1, -2, -3]], expected: -1, label: "[-1,-2,-3]" },
      { input: [[5, 4, -1, 7, 8]], expected: 23, label: "[5,4,-1,7,8]" },
    ],
  },

  // ── LEVEL 5 ────────────────────────────────────────────
  {
    id: "dp-coin-change",
    title: "Coin Change",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 5-intermediate] Given an array of coin denominations and a target amount, return the fewest number of coins needed to make up that amount. If it cannot be made, return -1. You may use each coin denomination an unlimited number of times.",
    examples: ["coinChange([1,5,10,25], 30) => 2", "coinChange([2], 3) => -1"],
    constraints: ["1 <= coins.length <= 12", "0 <= amount <= 10000"],
    functionName: "coinChange",
    starterCode: `function coinChange(coins, amount) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 5, 10, 25], 30], expected: 2, label: "coins=[1,5,10,25], amount=30" },
      { input: [[2], 3], expected: -1, label: "coins=[2], amount=3" },
      { input: [[1], 0], expected: 0, label: "coins=[1], amount=0" },
      { input: [[1, 2, 5], 11], expected: 3, label: "coins=[1,2,5], amount=11" },
      { input: [[186, 419, 83, 408], 6249], expected: 20, label: "coins=[186,419,83,408], amount=6249" },
    ],
  },
  {
    id: "dp-longest-increasing-subseq",
    title: "Longest Increasing Subsequence",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 5-intermediate] Given an integer array nums, return the length of the longest strictly increasing subsequence.",
    examples: ["lengthOfLIS([10,9,2,5,3,7,101,18]) => 4", "lengthOfLIS([0,1,0,3,2,3]) => 4"],
    constraints: ["1 <= nums.length <= 2500"],
    functionName: "lengthOfLIS",
    starterCode: `function lengthOfLIS(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4, label: "[10,9,2,5,3,7,101,18]" },
      { input: [[0, 1, 0, 3, 2, 3]], expected: 4, label: "[0,1,0,3,2,3]" },
      { input: [[7, 7, 7, 7]], expected: 1, label: "[7,7,7,7]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[3, 5, 6, 2, 5, 4, 19, 5, 6, 7, 12]], expected: 6, label: "[3,5,6,2,5,4,19,5,6,7,12]" },
    ],
  },

  // ── LEVEL 6 ────────────────────────────────────────────
  {
    id: "dp-longest-common-subseq",
    title: "Longest Common Subsequence",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 6-competent] Given two strings text1 and text2, return the length of their longest common subsequence. A subsequence is a sequence derived by deleting some (or no) characters without changing the order.",
    examples: ['longestCommonSubseq("abcde","ace") => 3', 'longestCommonSubseq("abc","def") => 0'],
    constraints: ["1 <= text1.length, text2.length <= 1000"],
    functionName: "longestCommonSubseq",
    starterCode: `function longestCommonSubseq(text1, text2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcde", "ace"], expected: 3, label: '"abcde","ace"' },
      { input: ["abc", "abc"], expected: 3, label: '"abc","abc"' },
      { input: ["abc", "def"], expected: 0, label: '"abc","def"' },
      { input: ["oxcpqrsvwf", "shmtulqrypy"], expected: 2, label: '"oxcpqrsvwf","shmtulqrypy"' },
    ],
  },
  {
    id: "dp-knapsack-01",
    title: "0/1 Knapsack",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 6-competent] Given n items with weights and values, and a knapsack with capacity W, return the maximum value you can achieve. Each item can be used at most once. weights[i] and values[i] represent the ith item.",
    examples: ["knapsack([1,2,3],[6,10,12],5) => 22"],
    constraints: ["1 <= n <= 100", "1 <= W <= 1000"],
    functionName: "knapsack",
    starterCode: `function knapsack(weights, values, W) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [6, 10, 12], 5], expected: 22, label: "w=[1,2,3],v=[6,10,12],W=5" },
      { input: [[2, 3, 4, 5], [3, 4, 5, 6], 5], expected: 7, label: "w=[2,3,4,5],v=[3,4,5,6],W=5" },
      { input: [[10], [100], 5], expected: 0, label: "item too heavy" },
      { input: [[1, 1, 1], [10, 20, 30], 2], expected: 50, label: "w=[1,1,1],v=[10,20,30],W=2" },
    ],
  },

  // ── LEVEL 7 ────────────────────────────────────────────
  {
    id: "dp-unbounded-knapsack",
    title: "Unbounded Knapsack",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 7-proficient] Given n items with weights and values, and a knapsack with capacity W, return the maximum value you can achieve. Unlike 0/1 knapsack, you can use each item unlimited times.",
    examples: ["unboundedKnapsack([1,3,4,5],[10,40,50,70],8) => 110"],
    constraints: ["1 <= n <= 100", "1 <= W <= 1000"],
    functionName: "unboundedKnapsack",
    starterCode: `function unboundedKnapsack(weights, values, W) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 4, 5], [10, 40, 50, 70], 8], expected: 110, label: "w=[1,3,4,5],v=[10,40,50,70],W=8" },
      { input: [[5, 10, 15], [10, 30, 20], 30], expected: 90, label: "w=[5,10,15],v=[10,30,20],W=30" },
      { input: [[1], [1], 5], expected: 5, label: "single item, W=5" },
      { input: [[2, 3], [5, 8], 7], expected: 21, label: "w=[2,3],v=[5,8],W=7" },
    ],
  },
  {
    id: "dp-partition-equal-subset",
    title: "Partition Equal Subset Sum",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 7-proficient] Given an integer array nums, determine if you can partition the array into two subsets such that the sum of elements in both subsets is equal. Return true or false.",
    examples: ["canPartition([1,5,11,5]) => true", "canPartition([1,2,3,5]) => false"],
    constraints: ["1 <= nums.length <= 200", "1 <= nums[i] <= 100"],
    functionName: "canPartition",
    starterCode: `function canPartition(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 5, 11, 5]], expected: true, label: "[1,5,11,5]" },
      { input: [[1, 2, 3, 5]], expected: false, label: "[1,2,3,5]" },
      { input: [[1, 1]], expected: true, label: "[1,1]" },
      { input: [[2, 2, 1, 1]], expected: true, label: "[2,2,1,1]" },
      { input: [[100]], expected: false, label: "[100]" },
    ],
  },

  // ── LEVEL 8 ────────────────────────────────────────────
  {
    id: "dp-target-sum",
    title: "Target Sum",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 8-skilled] Given an integer array nums and a target, you want to assign + or - to each element and find the number of ways to achieve the target sum.",
    examples: ["findTargetSumWays([1,1,1,1,1], 3) => 5"],
    constraints: ["1 <= nums.length <= 20", "0 <= nums[i] <= 1000", "0 <= sum(nums) <= 1000"],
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
    id: "dp-unique-paths",
    title: "Unique Paths",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 8-skilled] A robot is on an m x n grid at the top-left corner. It can only move right or down. Return the number of unique paths to the bottom-right corner.",
    examples: ["uniquePaths(3,7) => 28", "uniquePaths(3,2) => 3"],
    constraints: ["1 <= m, n <= 100"],
    functionName: "uniquePaths",
    starterCode: `function uniquePaths(m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 7], expected: 28, label: "3x7 grid" },
      { input: [3, 2], expected: 3, label: "3x2 grid" },
      { input: [1, 1], expected: 1, label: "1x1 grid" },
      { input: [7, 3], expected: 28, label: "7x3 grid" },
      { input: [10, 10], expected: 48620, label: "10x10 grid" },
    ],
  },

  // ── LEVEL 9 ────────────────────────────────────────────
  {
    id: "dp-edit-distance",
    title: "Edit Distance",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 9-advanced] Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You can insert, delete, or replace a character.",
    examples: ['editDistance("horse","ros") => 3', 'editDistance("intention","execution") => 5'],
    constraints: ["0 <= word1.length, word2.length <= 500"],
    functionName: "editDistance",
    starterCode: `function editDistance(word1, word2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["horse", "ros"], expected: 3, label: '"horse","ros"' },
      { input: ["intention", "execution"], expected: 5, label: '"intention","execution"' },
      { input: ["", "abc"], expected: 3, label: '"","abc"' },
      { input: ["abc", "abc"], expected: 0, label: '"abc","abc"' },
      { input: ["a", "b"], expected: 1, label: '"a","b"' },
    ],
  },
  {
    id: "dp-word-break",
    title: "Word Break",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 9-advanced] Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.",
    examples: ['wordBreak("leetcode",["leet","code"]) => true', 'wordBreak("catsandog",["cats","dog","sand","and","cat"]) => false'],
    constraints: ["1 <= s.length <= 300", "1 <= wordDict.length <= 1000"],
    functionName: "wordBreak",
    starterCode: `function wordBreak(s, wordDict) {\n  // Your code here\n}`,
    testCases: [
      { input: ["leetcode", ["leet", "code"]], expected: true, label: '"leetcode"' },
      { input: ["applepenapple", ["apple", "pen"]], expected: true, label: '"applepenapple"' },
      { input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, label: '"catsandog"' },
      { input: ["a", ["a"]], expected: true, label: '"a"' },
      { input: ["cars", ["car", "ca", "rs"]], expected: true, label: '"cars"' },
    ],
  },

  // ── LEVEL 10 ───────────────────────────────────────────
  {
    id: "dp-decode-ways",
    title: "Decode Ways",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 10-experienced] A message containing letters A-Z can be encoded as numbers 1-26 (A=1, B=2, ..., Z=26). Given a string s of digits, return the total number of ways to decode it. '06' is not valid (leading zero), but '6' is valid.",
    examples: ['numDecodings("12") => 2', 'numDecodings("226") => 3', 'numDecodings("06") => 0'],
    constraints: ["1 <= s.length <= 100", "s contains only digits"],
    functionName: "numDecodings",
    starterCode: `function numDecodings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["12"], expected: 2, label: '"12"' },
      { input: ["226"], expected: 3, label: '"226"' },
      { input: ["06"], expected: 0, label: '"06"' },
      { input: ["11106"], expected: 2, label: '"11106"' },
      { input: ["10"], expected: 1, label: '"10"' },
    ],
  },
  {
    id: "dp-jump-game",
    title: "Jump Game II",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 10-experienced] Given an array of non-negative integers nums where nums[i] is the max jump length from position i, return the minimum number of jumps to reach the last index. You can always reach the last index.",
    examples: ["jump([2,3,1,1,4]) => 2", "jump([2,3,0,1,4]) => 2"],
    constraints: ["1 <= nums.length <= 10000", "0 <= nums[i] <= 1000"],
    functionName: "jump",
    starterCode: `function jump(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 1, 1, 4]], expected: 2, label: "[2,3,1,1,4]" },
      { input: [[2, 3, 0, 1, 4]], expected: 2, label: "[2,3,0,1,4]" },
      { input: [[1]], expected: 0, label: "[1]" },
      { input: [[1, 2, 3]], expected: 2, label: "[1,2,3]" },
      { input: [[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 1, 0]], expected: 2, label: "[10,9,8,7,...,1,0]" },
    ],
  },

  // ── LEVEL 11 ───────────────────────────────────────────
  {
    id: "dp-palindrome-partitioning",
    title: "Palindrome Partitioning II",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 11-seasoned] Given a string s, return the minimum number of cuts needed so that every substring of the partition is a palindrome.",
    examples: ['minCut("aab") => 1', 'minCut("a") => 0'],
    constraints: ["1 <= s.length <= 2000"],
    functionName: "minCut",
    starterCode: `function minCut(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: 1, label: '"aab"' },
      { input: ["a"], expected: 0, label: '"a"' },
      { input: ["ab"], expected: 1, label: '"ab"' },
      { input: ["aba"], expected: 0, label: '"aba"' },
      { input: ["aabaa"], expected: 0, label: '"aabaa"' },
    ],
  },
  {
    id: "dp-unique-paths-obstacles",
    title: "Unique Paths with Obstacles",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 11-seasoned] A robot is on an m x n grid with obstacles. Grid value 1 means obstacle, 0 means empty. The robot starts at top-left and can only move right or down. Return the number of unique paths to the bottom-right corner.",
    examples: ["uniquePathsWithObstacles([[0,0,0],[0,1,0],[0,0,0]]) => 2"],
    constraints: ["1 <= m, n <= 100", "obstacleGrid[i][j] is 0 or 1"],
    functionName: "uniquePathsWithObstacles",
    starterCode: `function uniquePathsWithObstacles(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 0], [0, 1, 0], [0, 0, 0]]], expected: 2, label: "3x3 with center obstacle" },
      { input: [[[0, 1], [0, 0]]], expected: 1, label: "2x2 with obstacle" },
      { input: [[[1, 0]]], expected: 0, label: "start blocked" },
      { input: [[[0, 0], [0, 0]]], expected: 2, label: "2x2 no obstacles" },
    ],
  },

  // ── LEVEL 12 ───────────────────────────────────────────
  {
    id: "dp-matrix-chain",
    title: "Matrix Chain Multiplication",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 12-distinguished] Given an array p[] representing dimensions of matrices (matrix i has dimensions p[i-1] x p[i]), find the minimum number of scalar multiplications needed to multiply the chain. For n matrices, p has n+1 elements.",
    examples: ["matrixChain([1,2,3,4]) => 18", "matrixChain([10,20,30,40,30]) => 30000"],
    constraints: ["2 <= p.length <= 100"],
    functionName: "matrixChain",
    starterCode: `function matrixChain(p) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: 18, label: "[1,2,3,4]" },
      { input: [[10, 20, 30, 40, 30]], expected: 30000, label: "[10,20,30,40,30]" },
      { input: [[10, 20, 30]], expected: 6000, label: "[10,20,30]" },
      { input: [[40, 20, 30, 10, 30]], expected: 26000, label: "[40,20,30,10,30]" },
    ],
  },
  {
    id: "dp-burst-balloons",
    title: "Burst Balloons",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 12-distinguished] You have n balloons with numbers. Bursting balloon i gives you nums[i-1]*nums[i]*nums[i+1] coins (treat out-of-bounds as 1). Find the maximum coins you can collect by bursting all balloons wisely.",
    examples: ["maxCoins([3,1,5,8]) => 167"],
    constraints: ["1 <= n <= 300", "0 <= nums[i] <= 100"],
    functionName: "maxCoins",
    starterCode: `function maxCoins(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 5, 8]], expected: 167, label: "[3,1,5,8]" },
      { input: [[1, 5]], expected: 10, label: "[1,5]" },
      { input: [[5]], expected: 5, label: "[5]" },
      { input: [[1, 2, 3]], expected: 12, label: "[1,2,3]" },
    ],
  },

  // ── LEVEL 13 ───────────────────────────────────────────
  {
    id: "dp-regex-matching",
    title: "Regular Expression Matching",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 13-expert] Implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element). The matching should cover the entire input string.",
    examples: ['isMatch("aa","a") => false', 'isMatch("aa","a*") => true', 'isMatch("ab",".*") => true'],
    constraints: ["1 <= s.length <= 20", "1 <= p.length <= 30"],
    functionName: "isMatch",
    starterCode: `function isMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa","a"' },
      { input: ["aa", "a*"], expected: true, label: '"aa","a*"' },
      { input: ["ab", ".*"], expected: true, label: '"ab",".*"' },
      { input: ["aab", "c*a*b"], expected: true, label: '"aab","c*a*b"' },
      { input: ["mississippi", "mis*is*ip*."], expected: true, label: '"mississippi","mis*is*ip*."' },
    ],
  },
  {
    id: "dp-wildcard-matching",
    title: "Wildcard Matching",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 13-expert] Implement wildcard pattern matching with '?' (matches any single character) and '*' (matches any sequence of characters including empty). The matching should cover the entire input string.",
    examples: ['isWildcardMatch("cb","?a") => false', 'isWildcardMatch("adceb","*a*b") => true'],
    constraints: ["0 <= s.length, p.length <= 2000"],
    functionName: "isWildcardMatch",
    starterCode: `function isWildcardMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa","a"' },
      { input: ["aa", "*"], expected: true, label: '"aa","*"' },
      { input: ["cb", "?a"], expected: false, label: '"cb","?a"' },
      { input: ["adceb", "*a*b"], expected: true, label: '"adceb","*a*b"' },
      { input: ["", "*"], expected: true, label: '"","*"' },
    ],
  },

  // ── LEVEL 14 ───────────────────────────────────────────
  {
    id: "dp-interleaving-string",
    title: "Interleaving String",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 14-master] Given strings s1, s2, and s3, determine whether s3 is formed by interleaving s1 and s2. An interleaving maintains the left-to-right order of characters from each string.",
    examples: ['isInterleave("aabcc","dbbca","aadbbcbcac") => true', 'isInterleave("aabcc","dbbca","aadbbbaccc") => false'],
    constraints: ["0 <= s1.length, s2.length <= 100", "s3.length = s1.length + s2.length"],
    functionName: "isInterleave",
    starterCode: `function isInterleave(s1, s2, s3) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabcc", "dbbca", "aadbbcbcac"], expected: true, label: '"aadbbcbcac"' },
      { input: ["aabcc", "dbbca", "aadbbbaccc"], expected: false, label: '"aadbbbaccc"' },
      { input: ["", "", ""], expected: true, label: "all empty" },
      { input: ["a", "b", "ab"], expected: true, label: '"a","b","ab"' },
      { input: ["a", "b", "ba"], expected: true, label: '"a","b","ba"' },
    ],
  },
  {
    id: "dp-longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 14-master] Given a string containing only '(' and ')', find the length of the longest valid (well-formed) parentheses substring.",
    examples: ['longestValidParentheses("(()") => 2', 'longestValidParentheses(")()())") => 4'],
    constraints: ["0 <= s.length <= 30000"],
    functionName: "longestValidParentheses",
    starterCode: `function longestValidParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(()"], expected: 2, label: '"(()"' },
      { input: [")()())"], expected: 4, label: '")()())"' },
      { input: [""], expected: 0, label: '""' },
      { input: ["()(()"], expected: 2, label: '"()(())"' },
      { input: ["(()())"], expected: 6, label: '"(()())"' },
    ],
  },

  // ── LEVEL 15 ───────────────────────────────────────────
  {
    id: "dp-maximal-rectangle",
    title: "Maximal Rectangle",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 15-grandmaster] Given a 2D binary matrix filled with '0' and '1', find the largest rectangle containing only '1's and return its area.",
    examples: ['maximalRectangle([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]) => 6'],
    constraints: ["0 <= rows, cols <= 200"],
    functionName: "maximalRectangle",
    starterCode: `function maximalRectangle(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]],
        expected: 6,
        label: "4x5 matrix",
      },
      { input: [[["0"]]], expected: 0, label: "single 0" },
      { input: [[["1"]]], expected: 1, label: "single 1" },
      { input: [[["1", "1"], ["1", "1"]]], expected: 4, label: "2x2 all ones" },
    ],
  },
  {
    id: "dp-russian-doll-envelopes",
    title: "Russian Doll Envelopes",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 15-grandmaster] You have envelopes where envelopes[i] = [wi, hi] represents width and height. One envelope can fit into another if both width and height are strictly greater. Return the maximum number of envelopes you can Russian doll (nest inside each other). Rotation is not allowed.",
    examples: ["maxEnvelopes([[5,4],[6,4],[6,7],[2,3]]) => 3"],
    constraints: ["1 <= envelopes.length <= 5000"],
    functionName: "maxEnvelopes",
    starterCode: `function maxEnvelopes(envelopes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[5, 4], [6, 4], [6, 7], [2, 3]]], expected: 3, label: "[[5,4],[6,4],[6,7],[2,3]]" },
      { input: [[[1, 1], [1, 1], [1, 1]]], expected: 1, label: "all same" },
      { input: [[[1, 1]]], expected: 1, label: "single envelope" },
      { input: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 4, label: "nested chain" },
    ],
  },

  // ── LEVEL 16 ───────────────────────────────────────────
  {
    id: "dp-cherry-pickup",
    title: "Cherry Pickup",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 16-legendary] Given an n x n grid where grid[i][j] is 0 (empty), 1 (cherry), or -1 (thorn/blocked), find the maximum cherries you can collect going from (0,0) to (n-1,n-1) and back. You can only move right or down going, and left or up returning. A cherry is collected once. Model as two people walking from (0,0) to (n-1,n-1) simultaneously.",
    examples: ["cherryPickup([[0,1,-1],[1,0,-1],[1,1,1]]) => 5"],
    constraints: ["1 <= n <= 50", "grid[i][j] in {-1, 0, 1}"],
    functionName: "cherryPickup",
    starterCode: `function cherryPickup(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 1, -1], [1, 0, -1], [1, 1, 1]]], expected: 5, label: "3x3 example" },
      { input: [[[1, 1], [1, 1]]], expected: 4, label: "2x2 all cherries" },
      { input: [[[1]]], expected: 1, label: "1x1" },
      { input: [[[1, -1], [-1, 1]]], expected: 0, label: "blocked path" },
    ],
  },
  {
    id: "dp-house-robber-ii",
    title: "House Robber II (Circular)",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 16-legendary] All houses are arranged in a circle, meaning the first and last houses are adjacent. Given an array representing money in each house, return the maximum amount you can rob without robbing two adjacent houses.",
    examples: ["robCircular([2,3,2]) => 3", "robCircular([1,2,3,1]) => 4"],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 1000"],
    functionName: "robCircular",
    starterCode: `function robCircular(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 2]], expected: 3, label: "[2,3,2]" },
      { input: [[1, 2, 3, 1]], expected: 4, label: "[1,2,3,1]" },
      { input: [[1, 2, 3]], expected: 3, label: "[1,2,3]" },
      { input: [[5]], expected: 5, label: "[5]" },
      { input: [[1, 1]], expected: 1, label: "[1,1]" },
    ],
  },

  // ── LEVEL 17 ───────────────────────────────────────────
  {
    id: "dp-optimal-bst",
    title: "Optimal Binary Search Tree",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 17-mythical] Given sorted keys and their search frequencies, find the minimum cost of a BST where cost is the sum of (frequency * depth) for each key. Depth of root is 1. Return the minimum total search cost.",
    examples: ["optimalBST([10,12,20],[34,8,50]) => 142"],
    constraints: ["1 <= n <= 25"],
    functionName: "optimalBST",
    starterCode: `function optimalBST(keys, freq) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 12, 20], [34, 8, 50]], expected: 142, label: "3 keys" },
      { input: [[10, 12], [34, 50]], expected: 118, label: "2 keys" },
      { input: [[10], [34]], expected: 34, label: "1 key" },
      { input: [[10, 20, 30, 40], [4, 2, 6, 3]], expected: 26, label: "4 keys" },
    ],
  },
  {
    id: "dp-tsp-bitmask",
    title: "Traveling Salesman (Bitmask DP)",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 17-mythical] Given a distance matrix dist[i][j] representing the cost to go from city i to city j, find the minimum cost to visit all cities exactly once and return to the starting city (city 0). Use bitmask DP.",
    examples: ["tsp([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]) => 80"],
    constraints: ["2 <= n <= 15", "dist[i][j] >= 0"],
    functionName: "tsp",
    starterCode: `function tsp(dist) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]],
        expected: 80,
        label: "4 cities",
      },
      {
        input: [[[0, 1], [1, 0]]],
        expected: 2,
        label: "2 cities",
      },
      {
        input: [[[0, 5, 10], [5, 0, 3], [10, 3, 0]]],
        expected: 18,
        label: "3 cities",
      },
      {
        input: [[[0, 2, 9, 10], [1, 0, 6, 4], [15, 7, 0, 8], [6, 3, 12, 0]]],
        expected: 21,
        label: "4 cities asymmetric",
      },
    ],
  },

  // ── LEVEL 18 ───────────────────────────────────────────
  {
    id: "dp-digit-count",
    title: "Digit DP: Count Numbers with Property",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 18-transcendent] Given two integers low and high, count the number of integers in range [low, high] whose digit sum is between a and b inclusive. Use digit DP to solve efficiently.",
    examples: ["countDigitSum(1, 100, 5, 10) => 45"],
    constraints: ["1 <= low <= high <= 10^9", "0 <= a <= b <= 100"],
    functionName: "countDigitSum",
    starterCode: `function countDigitSum(low, high, a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 20, 1, 3], expected: 11, label: "[1,20], sum in [1,3]" },
      { input: [1, 100, 5, 10], expected: 45, label: "[1,100], sum in [5,10]" },
      { input: [10, 10, 1, 1], expected: 1, label: "[10,10], sum=1" },
      { input: [1, 9, 1, 9], expected: 9, label: "[1,9], sum in [1,9]" },
    ],
  },
  {
    id: "dp-bitmask-assignment",
    title: "Bitmask DP: Minimum Cost Assignment",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 18-transcendent] Given n workers and n tasks, cost[i][j] is the cost to assign task j to worker i. Each worker does exactly one task, each task is done by exactly one worker. Return the minimum total cost. Use bitmask DP where the bitmask represents which tasks have been assigned.",
    examples: ["minCostAssignment([[9,2,7],[6,4,3],[5,8,1]]) => 7"],
    constraints: ["1 <= n <= 15"],
    functionName: "minCostAssignment",
    starterCode: `function minCostAssignment(cost) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[9, 2, 7], [6, 4, 3], [5, 8, 1]]], expected: 7, label: "3x3" },
      { input: [[[1, 2], [3, 4]]], expected: 5, label: "2x2" },
      { input: [[[5]]], expected: 5, label: "1x1" },
      { input: [[[1, 3, 5, 9], [2, 4, 6, 8], [7, 1, 3, 5], [8, 6, 4, 2]]], expected: 8, label: "4x4" },
    ],
  },

  // ── LEVEL 19 ───────────────────────────────────────────
  {
    id: "dp-tree-diameter",
    title: "Tree DP: Binary Tree Maximum Path Sum",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 19-impossible-minus] Given a binary tree as an array (null for missing nodes, level-order), find the maximum path sum. A path is any sequence of connected nodes (does not need to pass through root). Return the maximum sum. The tree is given as a level-order array where null means no node.",
    examples: ["maxPathSum([1,2,3]) => 6", "maxPathSum([-10,9,20,null,null,15,7]) => 42"],
    constraints: ["1 <= number of nodes <= 1000", "-1000 <= Node.val <= 1000"],
    functionName: "maxPathSum",
    starterCode: `function maxPathSum(tree) {\n  // tree is level-order array, null = no node\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 6, label: "[1,2,3]" },
      { input: [[-10, 9, 20, null, null, 15, 7]], expected: 42, label: "[-10,9,20,null,null,15,7]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[-3]], expected: -3, label: "[-3]" },
      { input: [[2, -1, -2]], expected: 2, label: "[2,-1,-2]" },
    ],
  },
  {
    id: "dp-probability",
    title: "Probability DP: Knight Probability",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 19-impossible-minus] On an n x n chessboard, a knight starts at cell (row, column) and makes exactly k moves. Each move is chosen uniformly at random from the 8 possible knight moves. Return the probability that the knight remains on the board after k moves. Return a number rounded to 5 decimal places.",
    examples: ["knightProbability(3, 2, 0, 0) => 0.0625"],
    constraints: ["1 <= n <= 25", "0 <= k <= 100", "0 <= row, column < n"],
    functionName: "knightProbability",
    starterCode: `function knightProbability(n, k, row, column) {\n  // Return probability rounded to 5 decimal places\n}`,
    testCases: [
      { input: [3, 2, 0, 0], expected: 0.0625, label: "n=3,k=2,(0,0)" },
      { input: [1, 0, 0, 0], expected: 1.0, label: "n=1,k=0,(0,0)" },
      { input: [3, 1, 0, 0], expected: 0.25, label: "n=3,k=1,(0,0)" },
      { input: [8, 3, 4, 4], expected: 0.65234, label: "n=8,k=3,(4,4)" },
    ],
  },

  // ── LEVEL 20 ───────────────────────────────────────────
  {
    id: "dp-sprague-grundy",
    title: "Game Theory DP: Sprague-Grundy (Nim Variant)",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 20-impossible] You play a game with piles of stones. On each turn, a player picks a pile and removes 1, 2, or 3 stones from it. The player who takes the last stone wins. Given an array of pile sizes, determine if the first player wins with optimal play. Return true if first player wins, false otherwise. Use Sprague-Grundy theorem.",
    examples: ["canWinNim([1]) => true", "canWinNim([4]) => false", "canWinNim([1,2]) => true"],
    constraints: ["1 <= piles.length <= 20", "1 <= piles[i] <= 100"],
    functionName: "canWinNim",
    starterCode: `function canWinNim(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1]], expected: true, label: "[1]" },
      { input: [[4]], expected: false, label: "[4]" },
      { input: [[1, 2]], expected: true, label: "[1,2]" },
      { input: [[4, 4]], expected: false, label: "[4,4]" },
      { input: [[1, 1, 1]], expected: true, label: "[1,1,1]" },
    ],
  },
  {
    id: "dp-profile-bitmask",
    title: "Profile DP: Domino Tiling",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 20-impossible] Given an m x n grid, count the number of ways to tile it with 1x2 dominoes (horizontal or vertical). The grid must be completely covered. If impossible, return 0. Use profile/broken profile bitmask DP.",
    examples: ["countTilings(2, 3) => 3", "countTilings(2, 4) => 5"],
    constraints: ["1 <= m <= 8", "1 <= n <= 8"],
    functionName: "countTilings",
    starterCode: `function countTilings(m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 3], expected: 3, label: "2x3" },
      { input: [2, 4], expected: 5, label: "2x4" },
      { input: [1, 2], expected: 1, label: "1x2" },
      { input: [2, 2], expected: 2, label: "2x2" },
      { input: [3, 3], expected: 0, label: "3x3 (odd area)" },
      { input: [4, 4], expected: 36, label: "4x4" },
    ],
  },

  // ── Additional challenges to reach 80+ ─────────────────

  // Level 1 extra
  {
    id: "dp-is-subsequence",
    title: "Is Subsequence",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 1-beginner] Given two strings s and t, return true if s is a subsequence of t, false otherwise. A subsequence is formed by deleting some (or no) characters without changing the relative order.",
    examples: ['isSubsequence("abc","ahbgdc") => true', 'isSubsequence("axc","ahbgdc") => false'],
    constraints: ["0 <= s.length <= 100", "0 <= t.length <= 10000"],
    functionName: "isSubsequence",
    starterCode: `function isSubsequence(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "ahbgdc"], expected: true, label: '"abc","ahbgdc"' },
      { input: ["axc", "ahbgdc"], expected: false, label: '"axc","ahbgdc"' },
      { input: ["", "anything"], expected: true, label: 'empty s' },
      { input: ["a", "a"], expected: true, label: '"a","a"' },
    ],
  },

  // Level 2 extra
  {
    id: "dp-divisor-game",
    title: "Divisor Game",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 2-novice] Alice and Bob take turns. Starting with number n, the current player picks x where 0 < x < n and n % x == 0, then replaces n with n - x. The player who cannot move loses. Alice goes first. Return true if Alice wins with optimal play.",
    examples: ["divisorGame(2) => true", "divisorGame(3) => false"],
    constraints: ["1 <= n <= 1000"],
    functionName: "divisorGame",
    starterCode: `function divisorGame(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: true, label: "n=2" },
      { input: [3], expected: false, label: "n=3" },
      { input: [1], expected: false, label: "n=1" },
      { input: [4], expected: true, label: "n=4" },
      { input: [6], expected: true, label: "n=6" },
    ],
  },

  // Level 3 extra
  {
    id: "dp-range-sum-query",
    title: "Range Sum Query (Immutable)",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 3-elementary] Given an integer array nums, create a function that returns the sum of elements between indices left and right inclusive. Use prefix sums for O(1) per query. The function takes (nums, left, right).",
    examples: ["rangeSum([-2,0,3,-5,2,-1], 0, 2) => 1", "rangeSum([-2,0,3,-5,2,-1], 2, 5) => -1"],
    constraints: ["1 <= nums.length <= 10000", "-100000 <= nums[i] <= 100000"],
    functionName: "rangeSum",
    starterCode: `function rangeSum(nums, left, right) {\n  // Your code here\n}`,
    testCases: [
      { input: [[-2, 0, 3, -5, 2, -1], 0, 2], expected: 1, label: "[0,2]" },
      { input: [[-2, 0, 3, -5, 2, -1], 2, 5], expected: -1, label: "[2,5]" },
      { input: [[-2, 0, 3, -5, 2, -1], 0, 5], expected: -3, label: "[0,5]" },
      { input: [[1, 2, 3, 4, 5], 1, 3], expected: 9, label: "[1,3]" },
    ],
  },

  // Level 4 extra
  {
    id: "dp-max-product-subarray",
    title: "Maximum Product Subarray",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 4-basic] Given an integer array nums, find a contiguous non-empty subarray with the largest product, and return the product. Track both max and min products (negative * negative = positive).",
    examples: ["maxProduct([2,3,-2,4]) => 6", "maxProduct([-2,0,-1]) => 0"],
    constraints: ["1 <= nums.length <= 20000"],
    functionName: "maxProduct",
    starterCode: `function maxProduct(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, -2, 4]], expected: 6, label: "[2,3,-2,4]" },
      { input: [[-2, 0, -1]], expected: 0, label: "[-2,0,-1]" },
      { input: [[-2, 3, -4]], expected: 24, label: "[-2,3,-4]" },
      { input: [[0, 2]], expected: 2, label: "[0,2]" },
      { input: [[-2]], expected: -2, label: "[-2]" },
    ],
  },

  // Level 5 extra
  {
    id: "dp-coin-change-ways",
    title: "Coin Change II (Number of Ways)",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 5-intermediate] Given coins and an amount, return the number of combinations that make up that amount. Each coin can be used unlimited times. Order does not matter.",
    examples: ["change(5, [1,2,5]) => 4", "change(3, [2]) => 0"],
    constraints: ["1 <= coins.length <= 300", "0 <= amount <= 5000"],
    functionName: "change",
    starterCode: `function change(amount, coins) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, [1, 2, 5]], expected: 4, label: "amount=5, coins=[1,2,5]" },
      { input: [3, [2]], expected: 0, label: "amount=3, coins=[2]" },
      { input: [0, [1, 2]], expected: 1, label: "amount=0" },
      { input: [10, [10]], expected: 1, label: "amount=10, coins=[10]" },
    ],
  },

  // Level 6 extra
  {
    id: "dp-longest-palindromic-subseq",
    title: "Longest Palindromic Subsequence",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 6-competent] Given a string s, find the length of the longest palindromic subsequence. A subsequence is derived by deleting some (or no) characters without changing order.",
    examples: ['longestPalindromeSubseq("bbbab") => 4', 'longestPalindromeSubseq("cbbd") => 2'],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "longestPalindromeSubseq",
    starterCode: `function longestPalindromeSubseq(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["bbbab"], expected: 4, label: '"bbbab"' },
      { input: ["cbbd"], expected: 2, label: '"cbbd"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["abcba"], expected: 5, label: '"abcba"' },
    ],
  },

  // Level 7 extra
  {
    id: "dp-min-path-sum",
    title: "Minimum Path Sum",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 7-proficient] Given an m x n grid filled with non-negative numbers, find a path from top-left to bottom-right that minimizes the sum of all numbers along its path. You can only move right or down.",
    examples: ["minPathSum([[1,3,1],[1,5,1],[4,2,1]]) => 7"],
    constraints: ["1 <= m, n <= 200"],
    functionName: "minPathSum",
    starterCode: `function minPathSum(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], expected: 7, label: "3x3" },
      { input: [[[1, 2, 3], [4, 5, 6]]], expected: 12, label: "2x3" },
      { input: [[[1]]], expected: 1, label: "1x1" },
      { input: [[[1, 2], [1, 1]]], expected: 3, label: "2x2" },
    ],
  },

  // Level 8 extra
  {
    id: "dp-perfect-squares",
    title: "Perfect Squares",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 8-skilled] Given an integer n, return the least number of perfect square numbers that sum to n. For example, 1, 4, 9, 16 are perfect squares.",
    examples: ["numSquares(12) => 3", "numSquares(13) => 2"],
    constraints: ["1 <= n <= 10000"],
    functionName: "numSquares",
    starterCode: `function numSquares(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [12], expected: 3, label: "n=12 (4+4+4)" },
      { input: [13], expected: 2, label: "n=13 (4+9)" },
      { input: [1], expected: 1, label: "n=1" },
      { input: [7], expected: 4, label: "n=7 (4+1+1+1)" },
    ],
  },

  // Level 9 extra
  {
    id: "dp-longest-palindromic-substr",
    title: "Longest Palindromic Substring",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 9-advanced] Given a string s, return the longest palindromic substring. If there are multiple with the same length, return the first one found.",
    examples: ['longestPalindrome("babad") => "bab"', 'longestPalindrome("cbbd") => "bb"'],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "longestPalindrome",
    starterCode: `function longestPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["babad"], expected: "bab", label: '"babad"' },
      { input: ["cbbd"], expected: "bb", label: '"cbbd"' },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: ["racecar"], expected: "racecar", label: '"racecar"' },
    ],
  },

  // Level 10 extra
  {
    id: "dp-min-falling-path",
    title: "Minimum Falling Path Sum",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 10-experienced] Given an n x n array of integers matrix, return the minimum sum of any falling path through matrix. A falling path starts at any element in the first row and chooses from the element directly below, or diagonally left/right below.",
    examples: ["minFallingPathSum([[2,1,3],[6,5,4],[7,8,9]]) => 13"],
    constraints: ["1 <= n <= 100", "-100 <= matrix[i][j] <= 100"],
    functionName: "minFallingPathSum",
    starterCode: `function minFallingPathSum(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 1, 3], [6, 5, 4], [7, 8, 9]]], expected: 13, label: "3x3" },
      { input: [[[-19, 57], [-40, -5]]], expected: -59, label: "2x2" },
      { input: [[[100]]], expected: 100, label: "1x1" },
      { input: [[[-48]]], expected: -48, label: "1x1 negative" },
    ],
  },

  // Level 11 extra
  {
    id: "dp-maximal-square",
    title: "Maximal Square",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 11-seasoned] Given an m x n binary matrix filled with '0' and '1', find the largest square containing only '1's and return its area.",
    examples: ['maximalSquare([["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]) => 4'],
    constraints: ["1 <= m, n <= 300"],
    functionName: "maximalSquare",
    starterCode: `function maximalSquare(matrix) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["1", "0", "1", "0", "0"], ["1", "0", "1", "1", "1"], ["1", "1", "1", "1", "1"], ["1", "0", "0", "1", "0"]]],
        expected: 4,
        label: "4x5 matrix",
      },
      { input: [[["0", "1"], ["1", "0"]]], expected: 1, label: "2x2 no adjacent" },
      { input: [[["0"]]], expected: 0, label: "single 0" },
      { input: [[["1", "1"], ["1", "1"]]], expected: 4, label: "2x2 all ones" },
    ],
  },

  // Level 12 extra
  {
    id: "dp-integer-break",
    title: "Integer Break",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 12-distinguished] Given an integer n >= 2, break it into at least two positive integers that sum to n, and maximize the product of those integers. Return the maximum product.",
    examples: ["integerBreak(2) => 1", "integerBreak(10) => 36"],
    constraints: ["2 <= n <= 58"],
    functionName: "integerBreak",
    starterCode: `function integerBreak(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: 1, label: "n=2 (1*1)" },
      { input: [10], expected: 36, label: "n=10 (3*3*4)" },
      { input: [3], expected: 2, label: "n=3 (1*2)" },
      { input: [8], expected: 18, label: "n=8 (2*3*3)" },
    ],
  },

  // Level 13 extra
  {
    id: "dp-distinct-subsequences",
    title: "Distinct Subsequences",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 13-expert] Given two strings s and t, return the number of distinct subsequences of s which equals t. A subsequence is formed by deleting some (or no) characters without disturbing the relative positions.",
    examples: ['numDistinct("rabbbit","rabbit") => 3', 'numDistinct("babgbag","bag") => 5'],
    constraints: ["0 <= s.length, t.length <= 1000"],
    functionName: "numDistinct",
    starterCode: `function numDistinct(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["rabbbit", "rabbit"], expected: 3, label: '"rabbbit","rabbit"' },
      { input: ["babgbag", "bag"], expected: 5, label: '"babgbag","bag"' },
      { input: ["a", "a"], expected: 1, label: '"a","a"' },
      { input: ["a", "b"], expected: 0, label: '"a","b"' },
    ],
  },

  // Level 14 extra
  {
    id: "dp-scramble-string",
    title: "Scramble String",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 14-master] Given two strings s1 and s2 of equal length, determine if s2 is a scramble of s1. A scramble is formed by splitting s1 into two non-empty substrings, optionally swapping them, and recursively applying the same process.",
    examples: ['isScramble("great","rgeat") => true', 'isScramble("abcde","caebd") => false'],
    constraints: ["s1.length == s2.length", "1 <= s1.length <= 30"],
    functionName: "isScramble",
    starterCode: `function isScramble(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["great", "rgeat"], expected: true, label: '"great","rgeat"' },
      { input: ["abcde", "caebd"], expected: false, label: '"abcde","caebd"' },
      { input: ["a", "a"], expected: true, label: '"a","a"' },
      { input: ["ab", "ba"], expected: true, label: '"ab","ba"' },
    ],
  },

  // Level 15 extra
  {
    id: "dp-super-egg-drop",
    title: "Super Egg Drop",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 15-grandmaster] You are given k identical eggs and an n-floor building. Find the minimum number of moves to determine the critical floor (the highest floor from which an egg can be dropped without breaking). An egg that survives can be reused. Use DP to minimize worst-case moves.",
    examples: ["superEggDrop(1, 2) => 2", "superEggDrop(2, 6) => 3", "superEggDrop(3, 14) => 4"],
    constraints: ["1 <= k <= 100", "1 <= n <= 10000"],
    functionName: "superEggDrop",
    starterCode: `function superEggDrop(k, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2], expected: 2, label: "k=1, n=2" },
      { input: [2, 6], expected: 3, label: "k=2, n=6" },
      { input: [3, 14], expected: 4, label: "k=3, n=14" },
      { input: [2, 2], expected: 2, label: "k=2, n=2" },
    ],
  },

  // Level 16 extra
  {
    id: "dp-strange-printer",
    title: "Strange Printer",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 16-legendary] A strange printer can only print a sequence of the same character each time. At each turn, the printer can start from any position and print to any ending position, overwriting existing characters. Given a string s, return the minimum number of turns the printer needs to print it.",
    examples: ['strangePrinter("aaabbb") => 2', 'strangePrinter("aba") => 2'],
    constraints: ["1 <= s.length <= 100"],
    functionName: "strangePrinter",
    starterCode: `function strangePrinter(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aaabbb"], expected: 2, label: '"aaabbb"' },
      { input: ["aba"], expected: 2, label: '"aba"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["abcabc"], expected: 5, label: '"abcabc"' },
    ],
  },

  // Level 17 extra
  {
    id: "dp-stone-game",
    title: "Stone Game (Game Theory DP)",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 17-mythical] Alice and Bob play a game with piles of stones in a row. They take turns (Alice first). On each turn, a player takes the entire pile from either end. The player with the most stones wins. Given piles, return the maximum score difference (Alice - Bob) with optimal play.",
    examples: ["stoneGame([5,3,4,5]) => 2"],
    constraints: ["2 <= piles.length <= 500", "piles.length is even", "1 <= piles[i] <= 500"],
    functionName: "stoneGame",
    starterCode: `function stoneGame(piles) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 4, 5]], expected: 2, label: "[5,3,4,5]" },
      { input: [[3, 7, 2, 3]], expected: 5, label: "[3,7,2,3]" },
      { input: [[1, 2]], expected: 1, label: "[1,2]" },
      { input: [[7, 8, 8, 7]], expected: 0, label: "[7,8,8,7]" },
    ],
  },

  // Level 18 extra
  {
    id: "dp-count-palindromic-subseq",
    title: "Count Different Palindromic Subsequences",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 18-transcendent] Given a string s, return the number of different non-empty palindromic subsequences in s. Since the answer may be very large, return it modulo 10^9 + 7.",
    examples: ['countPalindromicSubseq("bccb") => 6', 'countPalindromicSubseq("a") => 1'],
    constraints: ["1 <= s.length <= 1000", "s contains only lowercase letters a-d"],
    functionName: "countPalindromicSubseq",
    starterCode: `function countPalindromicSubseq(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["bccb"], expected: 6, label: '"bccb"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["abcd"], expected: 4, label: '"abcd"' },
      { input: ["aab"], expected: 3, label: '"aab"' },
    ],
  },

  // Level 19 extra
  {
    id: "dp-frog-jump",
    title: "Frog Jump",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 19-impossible-minus] A frog crosses a river by jumping on stones. Stones are at positions given in a sorted array. Starting at position 0 with a first jump of 1 unit, if the last jump was k units, the next jump must be k-1, k, or k+1 units. Return true if the frog can reach the last stone.",
    examples: ["canCross([0,1,3,5,6,8,12,17]) => true", "canCross([0,1,2,3,4,8,9,11]) => false"],
    constraints: ["2 <= stones.length <= 2000", "0 <= stones[i] <= 2^31 - 1"],
    functionName: "canCross",
    starterCode: `function canCross(stones) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 3, 5, 6, 8, 12, 17]], expected: true, label: "[0,1,3,5,6,8,12,17]" },
      { input: [[0, 1, 2, 3, 4, 8, 9, 11]], expected: false, label: "[0,1,2,3,4,8,9,11]" },
      { input: [[0, 1]], expected: true, label: "[0,1]" },
      { input: [[0, 2]], expected: false, label: "[0,2] first jump must be 1" },
    ],
  },

  // Level 20 extra
  {
    id: "dp-palindrome-removal",
    title: "Palindrome Removal",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 20-impossible] Given an integer array arr, in one move you can select a palindromic subarray from arr and remove it. Return the minimum number of moves needed to remove all numbers from the array.",
    examples: ["minimumMoves([1,2]) => 2", "minimumMoves([1,3,4,1,5]) => 3"],
    constraints: ["1 <= arr.length <= 100", "1 <= arr[i] <= 20"],
    functionName: "minimumMoves",
    starterCode: `function minimumMoves(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2]], expected: 2, label: "[1,2]" },
      { input: [[1, 3, 4, 1, 5]], expected: 3, label: "[1,3,4,1,5]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 2, 1]], expected: 1, label: "[1,2,1]" },
      { input: [[1, 2, 3, 2, 1]], expected: 1, label: "[1,2,3,2,1]" },
    ],
  },

  // More Level 5
  {
    id: "dp-delete-earn",
    title: "Delete and Earn",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 5-intermediate] Given an array nums, you can delete any nums[i] to earn nums[i] points, but you must also delete every element equal to nums[i]-1 and nums[i]+1. Return the maximum points you can earn.",
    examples: ["deleteAndEarn([3,4,2]) => 6", "deleteAndEarn([2,2,3,3,3,4]) => 9"],
    constraints: ["1 <= nums.length <= 20000", "1 <= nums[i] <= 10000"],
    functionName: "deleteAndEarn",
    starterCode: `function deleteAndEarn(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 4, 2]], expected: 6, label: "[3,4,2]" },
      { input: [[2, 2, 3, 3, 3, 4]], expected: 9, label: "[2,2,3,3,3,4]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 1, 1, 2, 4, 5, 5, 5, 6]], expected: 18, label: "[1,1,1,2,4,5,5,5,6]" },
    ],
  },

  // More Level 6
  {
    id: "dp-ones-and-zeroes",
    title: "Ones and Zeroes",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 6-competent] Given an array of binary strings strs, and two integers m and n, return the size of the largest subset of strs such that there are at most m 0's and n 1's in the subset. This is a 2D knapsack problem.",
    examples: ['findMaxForm(["10","0001","111001","1","0"], 5, 3) => 4'],
    constraints: ["1 <= strs.length <= 600", "1 <= m, n <= 100"],
    functionName: "findMaxForm",
    starterCode: `function findMaxForm(strs, m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [["10", "0001", "111001", "1", "0"], 5, 3], expected: 4, label: "m=5,n=3" },
      { input: [["10", "0", "1"], 1, 1], expected: 2, label: "m=1,n=1" },
      { input: [["0", "0", "0"], 2, 0], expected: 2, label: "only zeros, m=2" },
      { input: [["111", "1000", "0"], 3, 3], expected: 2, label: "m=3,n=3" },
    ],
  },

  // More Level 8
  {
    id: "dp-house-robber-iii",
    title: "House Robber III (Tree)",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 8-skilled] Houses form a binary tree. A thief cannot rob two directly-linked houses. Given a tree as level-order array (null for missing), return the max amount the thief can rob.",
    examples: ["robTree([3,2,3,null,3,null,1]) => 7", "robTree([3,4,5,1,3,null,1]) => 9"],
    constraints: ["1 <= number of nodes <= 10000"],
    functionName: "robTree",
    starterCode: `function robTree(tree) {\n  // tree is level-order array, null = missing node\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 3, null, 3, null, 1]], expected: 7, label: "[3,2,3,null,3,null,1]" },
      { input: [[3, 4, 5, 1, 3, null, 1]], expected: 9, label: "[3,4,5,1,3,null,1]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[4, 1, null, 2, null, 3]], expected: 7, label: "[4,1,null,2,null,3]" },
    ],
  },

  // More Level 9
  {
    id: "dp-arithmetic-slices",
    title: "Arithmetic Slices II (Subsequences)",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 9-advanced] Given an integer array nums, return the number of all arithmetic subsequences of nums. A sequence is arithmetic if it has at least 3 elements and the difference between consecutive elements is constant.",
    examples: ["numberOfArithmeticSlices([2,4,6,8,10]) => 7"],
    constraints: ["1 <= nums.length <= 1000", "-2^31 <= nums[i] <= 2^31 - 1"],
    functionName: "numberOfArithmeticSlices",
    starterCode: `function numberOfArithmeticSlices(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 6, 8, 10]], expected: 7, label: "[2,4,6,8,10]" },
      { input: [[7, 7, 7, 7, 7]], expected: 16, label: "[7,7,7,7,7]" },
      { input: [[1, 2, 3]], expected: 1, label: "[1,2,3]" },
      { input: [[1, 2]], expected: 0, label: "[1,2]" },
    ],
  },

  // More Level 10
  {
    id: "dp-ugly-number-ii",
    title: "Ugly Number II",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 10-experienced] An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5. Given an integer n, return the nth ugly number. 1 is typically treated as an ugly number.",
    examples: ["nthUglyNumber(10) => 12", "nthUglyNumber(1) => 1"],
    constraints: ["1 <= n <= 1690"],
    functionName: "nthUglyNumber",
    starterCode: `function nthUglyNumber(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [10], expected: 12, label: "n=10" },
      { input: [1], expected: 1, label: "n=1" },
      { input: [15], expected: 24, label: "n=15" },
      { input: [7], expected: 8, label: "n=7" },
    ],
  },

  // More Level 11
  {
    id: "dp-paint-house",
    title: "Paint Houses (3 Colors)",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 11-seasoned] There are n houses in a row. Each house can be painted red, blue, or green. The cost of painting each house with each color is given by an n x 3 cost matrix. No two adjacent houses can have the same color. Return the minimum cost to paint all houses.",
    examples: ["minCostPaint([[17,2,17],[16,16,5],[14,3,19]]) => 10"],
    constraints: ["1 <= n <= 100", "1 <= costs[i][j] <= 20"],
    functionName: "minCostPaint",
    starterCode: `function minCostPaint(costs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[17, 2, 17], [16, 16, 5], [14, 3, 19]]], expected: 10, label: "3 houses" },
      { input: [[[7, 6, 2]]], expected: 2, label: "1 house" },
      { input: [[[1, 2, 3], [1, 2, 3]]], expected: 3, label: "2 houses" },
      { input: [[[5, 8, 6], [19, 14, 13], [7, 5, 12], [14, 15, 17], [3, 20, 10]]], expected: 43, label: "5 houses" },
    ],
  },

  // More Level 12
  {
    id: "dp-count-subsets-sum",
    title: "Count Subsets with Sum",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 12-distinguished] Given an array of non-negative integers and a target sum, count the number of subsets whose elements sum to the target.",
    examples: ["countSubsets([1,2,3,3], 6) => 3"],
    constraints: ["1 <= nums.length <= 200", "0 <= target <= 1000"],
    functionName: "countSubsets",
    starterCode: `function countSubsets(nums, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 3], 6], expected: 3, label: "[1,2,3,3], target=6" },
      { input: [[1, 1, 1, 1], 2], expected: 6, label: "[1,1,1,1], target=2" },
      { input: [[5], 5], expected: 1, label: "[5], target=5" },
      { input: [[1, 2, 3], 7], expected: 0, label: "[1,2,3], target=7" },
    ],
  },

  // More Level 13
  {
    id: "dp-dungeon-game",
    title: "Dungeon Game",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 13-expert] A knight starts at the top-left of an m x n grid and must reach the bottom-right (princess). Each cell adds/subtracts health. Health must always be >= 1. Find the minimum initial health needed to reach the princess. You can only move right or down.",
    examples: ["calculateMinHP([[-2,-3,3],[-5,-10,1],[10,30,-5]]) => 7"],
    constraints: ["1 <= m, n <= 200"],
    functionName: "calculateMinHP",
    starterCode: `function calculateMinHP(dungeon) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[-2, -3, 3], [-5, -10, 1], [10, 30, -5]]], expected: 7, label: "3x3 dungeon" },
      { input: [[[0]]], expected: 1, label: "single zero cell" },
      { input: [[[100]]], expected: 1, label: "single positive cell" },
      { input: [[[-3, 5], [-10, 1]]], expected: 4, label: "2x2 dungeon" },
    ],
  },

  // More Level 14
  {
    id: "dp-shortest-common-supersequence",
    title: "Shortest Common Supersequence",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 14-master] Given two strings str1 and str2, return the shortest string that has both str1 and str2 as subsequences. If there are multiple valid answers, return any of them.",
    examples: ['shortestCommonSuperseq("abac","cab") => "cabac"'],
    constraints: ["1 <= str1.length, str2.length <= 1000"],
    functionName: "shortestCommonSuperseq",
    starterCode: `function shortestCommonSuperseq(str1, str2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abac", "cab"], expected: "cabac", label: '"abac","cab"' },
      { input: ["a", "b"], expected: "ab", label: '"a","b"' },
      { input: ["abc", "abc"], expected: "abc", label: '"abc","abc"' },
      { input: ["aa", "aa"], expected: "aa", label: '"aa","aa"' },
    ],
  },

  // More Level 15
  {
    id: "dp-num-distinct-islands",
    title: "Number of Music Playlists",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 15-grandmaster] Your music player has n different songs. You want to make a playlist of goal songs. Every song must be played at least once. A song can only be replayed if k other songs have been played since its last play. Return the number of possible playlists, modulo 10^9 + 7.",
    examples: ["numMusicPlaylists(3, 3, 1) => 6", "numMusicPlaylists(2, 3, 0) => 6"],
    constraints: ["0 <= k < n <= goal <= 100"],
    functionName: "numMusicPlaylists",
    starterCode: `function numMusicPlaylists(n, goal, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 3, 1], expected: 6, label: "n=3,goal=3,k=1" },
      { input: [2, 3, 0], expected: 6, label: "n=2,goal=3,k=0" },
      { input: [2, 3, 1], expected: 2, label: "n=2,goal=3,k=1" },
      { input: [1, 1, 0], expected: 1, label: "n=1,goal=1,k=0" },
    ],
  },

  // More Level 16
  {
    id: "dp-min-cost-to-merge-stones",
    title: "Minimum Cost to Merge Stones",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 16-legendary] There are n piles of stones in a row. Each move, you merge exactly k consecutive piles into one pile at a cost equal to the total number of stones in those k piles. Return the minimum cost to merge all piles into one pile. If impossible, return -1.",
    examples: ["mergeStones([3,2,4,1], 2) => 20", "mergeStones([3,2,4,1], 3) => -1"],
    constraints: ["1 <= stones.length <= 30", "2 <= k <= 30"],
    functionName: "mergeStones",
    starterCode: `function mergeStones(stones, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2, 4, 1], 2], expected: 20, label: "[3,2,4,1], k=2" },
      { input: [[3, 2, 4, 1], 3], expected: -1, label: "[3,2,4,1], k=3" },
      { input: [[3, 5, 1, 2, 6], 3], expected: 25, label: "[3,5,1,2,6], k=3" },
      { input: [[1], 2], expected: 0, label: "single pile" },
    ],
  },

  // More Level 17
  {
    id: "dp-paint-house-k-colors",
    title: "Paint House III (Neighborhoods)",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 17-mythical] There are m houses in a row, each can be painted with one of n colors. Some houses are already painted (non-zero in houses array). The cost of painting house i with color j+1 is cost[i][j]. A neighborhood is a group of consecutive houses with the same color. Return the minimum cost to paint all unpainted houses so there are exactly target neighborhoods. Return -1 if not possible.",
    examples: ["minCostNeighborhoods([0,0,0,0,0], [[1,10],[10,1],[10,1],[1,10],[5,1]], 5, 2, 3) => 9"],
    constraints: ["1 <= m <= 100", "1 <= n <= 20", "1 <= target <= m"],
    functionName: "minCostNeighborhoods",
    starterCode: `function minCostNeighborhoods(houses, cost, m, n, target) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[0, 0, 0, 0, 0], [[1, 10], [10, 1], [10, 1], [1, 10], [5, 1]], 5, 2, 3],
        expected: 9,
        label: "5 houses, 2 colors, 3 neighborhoods",
      },
      {
        input: [[0, 2, 1, 2, 0], [[1, 10], [10, 1], [10, 1], [1, 10], [5, 1]], 5, 2, 3],
        expected: 11,
        label: "some pre-painted",
      },
      {
        input: [[3, 1, 2, 3], [[1, 1, 1], [1, 1, 1], [1, 1, 1], [1, 1, 1]], 4, 3, 3],
        expected: 0,
        label: "all pre-painted",
      },
      {
        input: [[0, 0], [[1, 2], [3, 4]], 2, 2, 2],
        expected: 5,
        label: "2 houses, 2 neighborhoods",
      },
    ],
  },

  // More Level 18
  {
    id: "dp-student-attendance-ii",
    title: "Student Attendance Record II",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 18-transcendent] An attendance record is a string of 'A' (absent), 'L' (late), 'P' (present). A student is eligible if: strictly fewer than 2 days absent total, AND never 3 or more consecutive late days. Given n, return the number of valid attendance records of length n, modulo 10^9 + 7.",
    examples: ["checkRecord(2) => 8", "checkRecord(1) => 3"],
    constraints: ["1 <= n <= 100000"],
    functionName: "checkRecord",
    starterCode: `function checkRecord(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 3, label: "n=1" },
      { input: [2], expected: 8, label: "n=2" },
      { input: [3], expected: 19, label: "n=3" },
      { input: [10], expected: 3536, label: "n=10" },
      { input: [100], expected: 985598218, label: "n=100" },
    ],
  },

  // More Level 19
  {
    id: "dp-number-of-ways-stay",
    title: "Number of Ways to Stay in Same Place",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 19-impossible-minus] You have a pointer at index 0 in an array of size arrLen. At each step, the pointer can move left, right, or stay. Return the number of ways the pointer is at index 0 after exactly steps steps, modulo 10^9 + 7. The pointer cannot go outside [0, arrLen-1].",
    examples: ["numWays(3, 2) => 4", "numWays(2, 4) => 2"],
    constraints: ["1 <= steps <= 500", "1 <= arrLen <= 10^6"],
    functionName: "numWays",
    starterCode: `function numWays(steps, arrLen) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 2], expected: 4, label: "steps=3, arrLen=2" },
      { input: [2, 4], expected: 2, label: "steps=2, arrLen=4" },
      { input: [4, 2], expected: 8, label: "steps=4, arrLen=2" },
      { input: [1, 1], expected: 1, label: "steps=1, arrLen=1" },
    ],
  },

  // More Level 20
  {
    id: "dp-k-inverse-pairs",
    title: "K Inverse Pairs Array",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 20-impossible] Given two integers n and k, find the number of arrays of integers 1 to n that have exactly k inverse pairs. An inverse pair is a pair (i,j) where i < j and a[i] > a[j]. Return the answer modulo 10^9 + 7.",
    examples: ["kInversePairs(3, 0) => 1", "kInversePairs(3, 1) => 2"],
    constraints: ["1 <= n <= 1000", "0 <= k <= 1000"],
    functionName: "kInversePairs",
    starterCode: `function kInversePairs(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 0], expected: 1, label: "n=3,k=0" },
      { input: [3, 1], expected: 2, label: "n=3,k=1" },
      { input: [3, 3], expected: 1, label: "n=3,k=3 (reverse)" },
      { input: [5, 5], expected: 22, label: "n=5,k=5" },
      { input: [1000, 1000], expected: 663677020, label: "n=1000,k=1000" },
    ],
  },

  // More challenges to fill gaps

  // Level 2 extra
  {
    id: "dp-pascal-triangle",
    title: "Pascal's Triangle Row",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 2-novice] Given an integer rowIndex, return the rowIndex-th (0-indexed) row of Pascal's triangle. Each number is the sum of the two numbers above it.",
    examples: ["getRow(3) => [1,3,3,1]", "getRow(0) => [1]"],
    constraints: ["0 <= rowIndex <= 33"],
    functionName: "getRow",
    starterCode: `function getRow(rowIndex) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: [1], label: "row 0" },
      { input: [1], expected: [1, 1], label: "row 1" },
      { input: [3], expected: [1, 3, 3, 1], label: "row 3" },
      { input: [5], expected: [1, 5, 10, 10, 5, 1], label: "row 5" },
    ],
  },

  // Level 3 extra
  {
    id: "dp-min-cost-tickets",
    title: "Minimum Cost For Tickets",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 3-elementary] You plan to travel on certain days of the year (given as sorted array). You can buy: 1-day pass for costs[0], 7-day pass for costs[1], or 30-day pass for costs[2]. Return the minimum cost to travel on all listed days.",
    examples: ["mincostTickets([1,4,6,7,8,20], [2,7,15]) => 11"],
    constraints: ["1 <= days.length <= 365", "1 <= days[i] <= 365"],
    functionName: "mincostTickets",
    starterCode: `function mincostTickets(days, costs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 4, 6, 7, 8, 20], [2, 7, 15]], expected: 11, label: "[1,4,6,7,8,20]" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 30, 31], [2, 7, 15]], expected: 17, label: "many consecutive" },
      { input: [[1], [1, 5, 10]], expected: 1, label: "single day" },
      { input: [[1, 365], [100, 200, 300]], expected: 200, label: "two far apart days" },
    ],
  },

  // Level 4 extra
  {
    id: "dp-counting-stairs-k",
    title: "Climbing Stairs with K Steps",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 4-basic] You are climbing a staircase with n steps. Each time you can climb 1 to k steps. Return the number of distinct ways to reach the top.",
    examples: ["climbStairsK(3, 2) => 3", "climbStairsK(4, 3) => 7"],
    constraints: ["1 <= n <= 30", "1 <= k <= n"],
    functionName: "climbStairsK",
    starterCode: `function climbStairsK(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 2], expected: 3, label: "n=3,k=2" },
      { input: [4, 3], expected: 7, label: "n=4,k=3" },
      { input: [1, 1], expected: 1, label: "n=1,k=1" },
      { input: [5, 5], expected: 16, label: "n=5,k=5" },
    ],
  },

  // Level 7 extra
  {
    id: "dp-triangle-min-total",
    title: "Triangle Minimum Path",
    difficulty: "easy",
    category: "Dynamic Programming",
    description:
      "[Level 7-proficient] Given a triangle array, return the minimum path sum from top to bottom. At each step, you may move to an adjacent number on the row below (index i or i+1).",
    examples: ["minimumTotal([[2],[3,4],[6,5,7],[4,1,8,3]]) => 11"],
    constraints: ["1 <= triangle.length <= 200"],
    functionName: "minimumTotal",
    starterCode: `function minimumTotal(triangle) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2], [3, 4], [6, 5, 7], [4, 1, 8, 3]]], expected: 11, label: "4-row triangle" },
      { input: [[[-10]]], expected: -10, label: "single element" },
      { input: [[[1], [2, 3]]], expected: 3, label: "2-row triangle" },
      { input: [[[2], [3, 4], [6, 5, 7]]], expected: 10, label: "3-row triangle" },
    ],
  },

  // Level 8 extra
  {
    id: "dp-longest-string-chain",
    title: "Longest String Chain",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 8-skilled] A word chain is a sequence where each word is a predecessor of the next (you can insert exactly one letter to get the next word). Given a list of words, return the length of the longest possible word chain.",
    examples: ['longestStrChain(["a","b","ba","bca","bda","bdca"]) => 4'],
    constraints: ["1 <= words.length <= 1000", "1 <= words[i].length <= 16"],
    functionName: "longestStrChain",
    starterCode: `function longestStrChain(words) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "ba", "bca", "bda", "bdca"]], expected: 4, label: "chain a->ba->bda->bdca" },
      { input: [["xbc", "pcxbcf", "xb", "cxbc", "pcxbc"]], expected: 5, label: "5-chain" },
      { input: [["a"]], expected: 1, label: "single word" },
      { input: [["a", "ab", "abc", "abcd"]], expected: 4, label: "simple chain" },
    ],
  },

  // Level 10 extra
  {
    id: "dp-stock-cooldown",
    title: "Best Time to Buy and Sell Stock with Cooldown",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 10-experienced] Given an array of stock prices, find the max profit with as many transactions as you like, but after selling you must wait one day before buying again (cooldown).",
    examples: ["maxProfitCooldown([1,2,3,0,2]) => 3"],
    constraints: ["1 <= prices.length <= 5000"],
    functionName: "maxProfitCooldown",
    starterCode: `function maxProfitCooldown(prices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 0, 2]], expected: 3, label: "[1,2,3,0,2]" },
      { input: [[1]], expected: 0, label: "[1]" },
      { input: [[1, 2, 4]], expected: 3, label: "[1,2,4]" },
      { input: [[2, 1]], expected: 0, label: "[2,1]" },
    ],
  },

  // Level 11 extra
  {
    id: "dp-stock-at-most-k",
    title: "Best Time to Buy and Sell Stock IV (At Most K)",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 11-seasoned] Given stock prices and integer k, return the maximum profit with at most k transactions. You must sell before buying again.",
    examples: ["maxProfitK(2, [2,4,1]) => 2", "maxProfitK(2, [3,2,6,5,0,3]) => 7"],
    constraints: ["0 <= k <= 100", "0 <= prices.length <= 1000"],
    functionName: "maxProfitK",
    starterCode: `function maxProfitK(k, prices) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, [2, 4, 1]], expected: 2, label: "k=2, [2,4,1]" },
      { input: [2, [3, 2, 6, 5, 0, 3]], expected: 7, label: "k=2, [3,2,6,5,0,3]" },
      { input: [1, [1, 2]], expected: 1, label: "k=1, [1,2]" },
      { input: [0, [1, 2, 3]], expected: 0, label: "k=0" },
    ],
  },

  // Level 12 extra
  {
    id: "dp-longest-common-substr",
    title: "Longest Common Substring",
    difficulty: "medium",
    category: "Dynamic Programming",
    description:
      "[Level 12-distinguished] Given two strings, find the length of the longest substring (contiguous) common to both.",
    examples: ['longestCommonSubstr("abcde","abfce") => 2', 'longestCommonSubstr("abc","abc") => 3'],
    constraints: ["0 <= s1.length, s2.length <= 1000"],
    functionName: "longestCommonSubstr",
    starterCode: `function longestCommonSubstr(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcde", "abfce"], expected: 2, label: '"abcde","abfce" -> "ab"' },
      { input: ["abc", "abc"], expected: 3, label: '"abc","abc"' },
      { input: ["abc", "def"], expected: 0, label: 'no common' },
      { input: ["xyzabcxyz", "abc"], expected: 3, label: '"xyzabcxyz","abc"' },
    ],
  },

  // Level 14 extra
  {
    id: "dp-max-sum-3-subarrays",
    title: "Maximum Sum of 3 Non-Overlapping Subarrays",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 14-master] Given an integer array nums and integer k, find three non-overlapping subarrays of length k with maximum total sum. Return the starting indices of the three subarrays (lexicographically smallest if tied).",
    examples: ["maxSumOfThreeSubarrays([1,2,1,2,6,7,5,1], 2) => [0,3,5]"],
    constraints: ["1 <= nums.length <= 20000", "1 <= k <= floor(nums.length/3)"],
    functionName: "maxSumOfThreeSubarrays",
    starterCode: `function maxSumOfThreeSubarrays(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1, 2, 6, 7, 5, 1], 2], expected: [0, 3, 5], label: "[1,2,1,2,6,7,5,1], k=2" },
      { input: [[1, 2, 1, 2, 1, 2, 1, 2, 1], 2], expected: [0, 2, 4], label: "repeating, k=2" },
      { input: [[7, 13, 20, 19, 19, 2, 10, 1, 1, 19], 3], expected: [1, 4, 7], label: "k=3" },
      { input: [[4, 5, 10, 6, 11, 17, 4, 11, 1, 3], 1], expected: [4, 5, 7], label: "k=1" },
    ],
  },

  // Level 15 extra
  {
    id: "dp-number-of-lis",
    title: "Number of Longest Increasing Subsequences",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 15-grandmaster] Given an unsorted array of integers, find the number of longest increasing subsequences.",
    examples: ["findNumberOfLIS([1,3,5,4,7]) => 2", "findNumberOfLIS([2,2,2,2,2]) => 5"],
    constraints: ["1 <= nums.length <= 2000"],
    functionName: "findNumberOfLIS",
    starterCode: `function findNumberOfLIS(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 4, 7]], expected: 2, label: "[1,3,5,4,7]" },
      { input: [[2, 2, 2, 2, 2]], expected: 5, label: "[2,2,2,2,2]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 2, 4, 3, 5, 4, 7, 2]], expected: 3, label: "[1,2,4,3,5,4,7,2]" },
    ],
  },

  // Level 16 extra
  {
    id: "dp-min-insertion-palindrome",
    title: "Minimum Insertion Steps to Make Palindrome",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 16-legendary] Given a string s, return the minimum number of character insertions needed to make it a palindrome. You can insert any character at any position.",
    examples: ['minInsertions("zzazz") => 0', 'minInsertions("mbadm") => 2'],
    constraints: ["1 <= s.length <= 500"],
    functionName: "minInsertions",
    starterCode: `function minInsertions(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["zzazz"], expected: 0, label: '"zzazz"' },
      { input: ["mbadm"], expected: 2, label: '"mbadm"' },
      { input: ["leetcode"], expected: 5, label: '"leetcode"' },
      { input: ["a"], expected: 0, label: '"a"' },
    ],
  },

  // Level 18 extra
  {
    id: "dp-count-vowel-permutation",
    title: "Count Vowels Permutation",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 18-transcendent] Given n, count how many strings of length n can be formed using only lowercase vowels (a,e,i,o,u) under these rules: 'a' may only be followed by 'e'; 'e' by 'a' or 'i'; 'i' by anything except 'i'; 'o' by 'i' or 'u'; 'u' by 'a'. Return count modulo 10^9+7.",
    examples: ["countVowelPermutation(1) => 5", "countVowelPermutation(2) => 10"],
    constraints: ["1 <= n <= 20000"],
    functionName: "countVowelPermutation",
    starterCode: `function countVowelPermutation(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 5, label: "n=1" },
      { input: [2], expected: 10, label: "n=2" },
      { input: [5], expected: 68, label: "n=5" },
      { input: [144], expected: 18208803, label: "n=144" },
    ],
  },

  // Level 19 extra
  {
    id: "dp-freedom-trail",
    title: "Freedom Trail",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 19-impossible-minus] Given a string ring and a string key, you can rotate the ring clockwise or counterclockwise to align characters with 12:00 position. Initially, the first character of ring is at 12:00. After aligning a character, pressing a button takes 1 step. Return the minimum steps to spell key.",
    examples: ['findRotateSteps("godding","gd") => 4'],
    constraints: ["1 <= ring.length, key.length <= 100"],
    functionName: "findRotateSteps",
    starterCode: `function findRotateSteps(ring, key) {\n  // Your code here\n}`,
    testCases: [
      { input: ["godding", "gd"], expected: 4, label: '"godding","gd"' },
      { input: ["godding", "godding"], expected: 13, label: '"godding","godding"' },
      { input: ["a", "a"], expected: 1, label: '"a","a"' },
      { input: ["caotmcaataijjxi", "oatjiioicitatajtijciocjcaaxaaatmctxamacaamjjx"], expected: 137, label: "complex ring" },
    ],
  },

  // Level 20 extra
  {
    id: "dp-stickers-spell-word",
    title: "Stickers to Spell Word",
    difficulty: "hard",
    category: "Dynamic Programming",
    description:
      "[Level 20-impossible] You have n stickers, each with lowercase English letters. You want to spell out the given target string by cutting individual letters from stickers. Each sticker can be used any number of times. Return the minimum number of stickers to spell target. Return -1 if impossible.",
    examples: ['minStickers(["with","example","science"], "thehat") => 3'],
    constraints: ["1 <= stickers.length <= 50", "1 <= target.length <= 15"],
    functionName: "minStickers",
    starterCode: `function minStickers(stickers, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [["with", "example", "science"], "thehat"], expected: 3, label: '"thehat"' },
      { input: [["notice", "possible"], "basicbasic"], expected: -1, label: '"basicbasic"' },
      { input: [["a", "b", "c"], "abc"], expected: 3, label: '"abc"' },
      { input: [["abc", "bce"], "abbe"], expected: 2, label: '"abbe"' },
    ],
  },
];
