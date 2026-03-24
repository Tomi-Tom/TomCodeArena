import type { Challenge } from "./challenges";

export const greedyChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-BEGINNER
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-assign-cookies",
    title: "Assign Cookies",
    difficulty: "1-beginner",
    category: "Greedy",
    description:
      "You are a parent and want to give cookies to children. Each child i has a greed factor g[i], and each cookie j has a size s[j]. A child is content if s[j] >= g[i]. Maximize the number of content children. Each child gets at most one cookie.",
    examples: [
      "assignCookies([1,2,3], [1,1]) => 1",
      "assignCookies([1,2], [1,2,3]) => 2",
    ],
    constraints: [
      "1 <= g.length <= 30000",
      "0 <= s.length <= 30000",
      "1 <= g[i], s[j] <= 2^31 - 1",
    ],
    functionName: "assignCookies",
    starterCode: `function assignCookies(g, s) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [1, 1]], expected: 1, label: "g=[1,2,3], s=[1,1]" },
      { input: [[1, 2], [1, 2, 3]], expected: 2, label: "g=[1,2], s=[1,2,3]" },
      { input: [[10, 9, 8, 7], [5, 6, 7, 8]], expected: 2, label: "g=[10,9,8,7], s=[5,6,7,8]" },
      { input: [[], [1, 2, 3]], expected: 0, label: "no children" },
      { input: [[1, 2, 3], []], expected: 0, label: "no cookies" },
    ],
  },
  {
    id: "greedy-max-units-truck",
    title: "Maximum Units on a Truck",
    difficulty: "1-beginner",
    category: "Greedy",
    description:
      "You are given boxTypes where boxTypes[i] = [numberOfBoxes_i, numberOfUnitsPerBox_i] and truckSize (max number of boxes). Choose boxes to maximize total units on the truck.",
    examples: [
      "maxUnits([[1,3],[2,2],[3,1]], 4) => 8",
      "maxUnits([[5,10],[2,5],[4,7],[3,9]], 10) => 91",
    ],
    constraints: [
      "1 <= boxTypes.length <= 1000",
      "1 <= numberOfBoxes_i, numberOfUnitsPerBox_i <= 1000",
      "1 <= truckSize <= 10^6",
    ],
    functionName: "maxUnits",
    starterCode: `function maxUnits(boxTypes, truckSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3], [2, 2], [3, 1]], 4], expected: 8, label: "basic case" },
      { input: [[[5, 10], [2, 5], [4, 7], [3, 9]], 10], expected: 91, label: "larger case" },
      { input: [[[1, 1]], 1], expected: 1, label: "single box type" },
      { input: [[[3, 5], [2, 10]], 5], expected: 35, label: "take all" },
    ],
  },
  {
    id: "greedy-buy-sell-stock",
    title: "Best Time to Buy and Sell Stock II",
    difficulty: "1-beginner",
    category: "Greedy",
    description:
      "Given an array prices where prices[i] is the price of a stock on day i, find the maximum profit. You may buy and sell multiple times (buy before you sell again). You can only hold one share at a time.",
    examples: [
      "maxProfit([7,1,5,3,6,4]) => 7",
      "maxProfit([1,2,3,4,5]) => 4",
      "maxProfit([7,6,4,3,1]) => 0",
    ],
    constraints: ["1 <= prices.length <= 30000", "0 <= prices[i] <= 10000"],
    functionName: "maxProfit",
    starterCode: `function maxProfit(prices) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], expected: 7, label: "[7,1,5,3,6,4]" },
      { input: [[1, 2, 3, 4, 5]], expected: 4, label: "[1,2,3,4,5]" },
      { input: [[7, 6, 4, 3, 1]], expected: 0, label: "decreasing prices" },
      { input: [[2, 4, 1]], expected: 2, label: "[2,4,1]" },
    ],
  },
  {
    id: "greedy-lemonade-change",
    title: "Lemonade Change",
    difficulty: "1-beginner",
    category: "Greedy",
    description:
      "At a lemonade stand, each lemonade costs $5. Customers pay with $5, $10, or $20. You must provide correct change. You start with no money. Return true if you can provide change for every customer.",
    examples: [
      "lemonadeChange([5,5,5,10,20]) => true",
      "lemonadeChange([5,5,10,10,20]) => false",
    ],
    constraints: [
      "1 <= bills.length <= 10^5",
      "bills[i] is 5, 10, or 20",
    ],
    functionName: "lemonadeChange",
    starterCode: `function lemonadeChange(bills) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 5, 5, 10, 20]], expected: true, label: "[5,5,5,10,20]" },
      { input: [[5, 5, 10, 10, 20]], expected: false, label: "[5,5,10,10,20]" },
      { input: [[5]], expected: true, label: "single $5" },
      { input: [[10]], expected: false, label: "single $10, no change" },
      { input: [[5, 5, 10]], expected: true, label: "[5,5,10]" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 2-ELEMENTARY
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-min-cost-connect-sticks",
    title: "Minimum Cost to Connect Sticks",
    difficulty: "2-elementary",
    category: "Greedy",
    description:
      "You have sticks of various lengths. To connect two sticks, the cost equals the sum of their lengths. Connect all sticks into one at minimum total cost. Return the minimum cost.",
    examples: [
      "connectSticks([2,4,3]) => 14",
      "connectSticks([1,8,3,5]) => 30",
    ],
    constraints: [
      "1 <= sticks.length <= 10^4",
      "1 <= sticks[i] <= 10^4",
    ],
    functionName: "connectSticks",
    starterCode: `function connectSticks(sticks) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 3]], expected: 14, label: "[2,4,3]" },
      { input: [[1, 8, 3, 5]], expected: 30, label: "[1,8,3,5]" },
      { input: [[5]], expected: 0, label: "single stick" },
      { input: [[1, 1, 1, 1]], expected: 8, label: "[1,1,1,1]" },
    ],
  },
  {
    id: "greedy-minimum-moves-equal",
    title: "Minimum Moves to Equal Array Elements",
    difficulty: "2-elementary",
    category: "Greedy",
    description:
      "Given an integer array nums, in one move you can increment n-1 elements by 1. Return the minimum number of moves to make all elements equal. Hint: incrementing n-1 elements by 1 is equivalent to decrementing one element by 1.",
    examples: [
      "minMoves([1,2,3]) => 3",
      "minMoves([1,1,1]) => 0",
    ],
    constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    functionName: "minMoves",
    starterCode: `function minMoves(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 3, label: "[1,2,3]" },
      { input: [[1, 1, 1]], expected: 0, label: "all equal" },
      { input: [[1, 10]], expected: 9, label: "[1,10]" },
      { input: [[5, 6, 8, 8, 5]], expected: 8, label: "[5,6,8,8,5]" },
    ],
  },
  {
    id: "greedy-largest-number",
    title: "Largest Number from Array",
    difficulty: "2-elementary",
    category: "Greedy",
    description:
      "Given a list of non-negative integers, arrange them such that they form the largest number. Return the result as a string. If the result is all zeros, return '0'.",
    examples: [
      'largestNumber([10,2]) => "210"',
      'largestNumber([3,30,34,5,9]) => "9534330"',
    ],
    constraints: ["1 <= nums.length <= 100", "0 <= nums[i] <= 10^9"],
    functionName: "largestNumber",
    starterCode: `function largestNumber(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 2]], expected: "210", label: "[10,2]" },
      { input: [[3, 30, 34, 5, 9]], expected: "9534330", label: "[3,30,34,5,9]" },
      { input: [[0, 0]], expected: "0", label: "[0,0]" },
      { input: [[1]], expected: "1", label: "[1]" },
      { input: [[999999998, 999999997, 999999999]], expected: "999999999999999998999999997", label: "large nums" },
    ],
  },
  {
    id: "greedy-boats-to-save",
    title: "Boats to Save People",
    difficulty: "2-elementary",
    category: "Greedy",
    description:
      "You are given people where people[i] is the weight of the ith person, and a limit which is the max weight a boat can carry. Each boat carries at most two people at the same time. Return the minimum number of boats.",
    examples: [
      "numBoats([1,2], 3) => 1",
      "numBoats([3,2,2,1], 3) => 3",
      "numBoats([3,5,3,4], 5) => 4",
    ],
    constraints: [
      "1 <= people.length <= 50000",
      "1 <= people[i] <= limit <= 30000",
    ],
    functionName: "numBoats",
    starterCode: `function numBoats(people, limit) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], 3], expected: 1, label: "[1,2], limit=3" },
      { input: [[3, 2, 2, 1], 3], expected: 3, label: "[3,2,2,1], limit=3" },
      { input: [[3, 5, 3, 4], 5], expected: 4, label: "[3,5,3,4], limit=5" },
      { input: [[1, 1, 1, 1], 2], expected: 2, label: "all light" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-BASIC
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-can-place-flowers",
    title: "Can Place Flowers",
    difficulty: "3-basic",
    category: "Greedy",
    description:
      "You have a flowerbed represented as an array of 0s and 1s. No two adjacent flowers are allowed. Return true if n new flowers can be planted without violating the rule.",
    examples: [
      "canPlaceFlowers([1,0,0,0,1], 1) => true",
      "canPlaceFlowers([1,0,0,0,1], 2) => false",
    ],
    constraints: [
      "1 <= flowerbed.length <= 20000",
      "flowerbed[i] is 0 or 1",
      "No two adjacent flowers in the initial flowerbed",
    ],
    functionName: "canPlaceFlowers",
    starterCode: `function canPlaceFlowers(flowerbed, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 0, 0, 1], 1], expected: true, label: "can plant 1" },
      { input: [[1, 0, 0, 0, 1], 2], expected: false, label: "cannot plant 2" },
      { input: [[0, 0, 0, 0, 0], 3], expected: true, label: "all empty, plant 3" },
      { input: [[1], 0], expected: true, label: "plant 0" },
      { input: [[0], 1], expected: true, label: "single empty spot" },
    ],
  },
  {
    id: "greedy-max-ice-cream-bars",
    title: "Maximum Ice Cream Bars",
    difficulty: "3-basic",
    category: "Greedy",
    description:
      "Given an array costs where costs[i] is the price of the ith ice cream bar, and an integer coins, return the maximum number of ice cream bars you can buy.",
    examples: [
      "maxIceCream([1,3,2,4,1], 7) => 4",
      "maxIceCream([10,6,8,7,7,8], 5) => 0",
    ],
    constraints: ["1 <= costs.length <= 10^5", "1 <= costs[i] <= 10^5", "1 <= coins <= 10^8"],
    functionName: "maxIceCream",
    starterCode: `function maxIceCream(costs, coins) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 2, 4, 1], 7], expected: 4, label: "costs=[1,3,2,4,1], coins=7" },
      { input: [[10, 6, 8, 7, 7, 8], 5], expected: 0, label: "too expensive" },
      { input: [[1, 1, 1], 3], expected: 3, label: "buy all" },
      { input: [[7, 3, 5, 2, 1], 10], expected: 3, label: "[7,3,5,2,1], coins=10" },
    ],
  },
  {
    id: "greedy-meeting-rooms",
    title: "Minimum Meeting Rooms",
    difficulty: "3-basic",
    category: "Greedy",
    description:
      "Given an array of meeting time intervals where intervals[i] = [start, end], return the minimum number of conference rooms required.",
    examples: [
      "minMeetingRooms([[0,30],[5,10],[15,20]]) => 2",
      "minMeetingRooms([[7,10],[2,4]]) => 1",
    ],
    constraints: [
      "1 <= intervals.length <= 10^4",
      "0 <= start < end <= 10^6",
    ],
    functionName: "minMeetingRooms",
    starterCode: `function minMeetingRooms(intervals) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 30], [5, 10], [15, 20]]], expected: 2, label: "overlapping" },
      { input: [[[7, 10], [2, 4]]], expected: 1, label: "no overlap" },
      { input: [[[1, 5], [2, 6], [3, 7], [4, 8]]], expected: 4, label: "all overlap" },
      { input: [[[1, 2]]], expected: 1, label: "single meeting" },
    ],
  },
  {
    id: "greedy-array-partition",
    title: "Array Partition",
    difficulty: "3-basic",
    category: "Greedy",
    description:
      "Given an integer array of 2n integers, group them into n pairs and return the maximum sum of min(pair) over all pairs.",
    examples: [
      "arrayPartition([1,4,3,2]) => 4",
      "arrayPartition([6,2,6,5,1,2]) => 9",
    ],
    constraints: ["1 <= n <= 10^4", "nums.length == 2n", "-10^4 <= nums[i] <= 10^4"],
    functionName: "arrayPartition",
    starterCode: `function arrayPartition(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 4, 3, 2]], expected: 4, label: "[1,4,3,2]" },
      { input: [[6, 2, 6, 5, 1, 2]], expected: 9, label: "[6,2,6,5,1,2]" },
      { input: [[1, 1]], expected: 1, label: "[1,1]" },
      { input: [[3, 3, 3, 3]], expected: 6, label: "[3,3,3,3]" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 4-NOVICE
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-valid-parenthesis-string",
    title: "Valid Parenthesis String",
    difficulty: "4-novice",
    category: "Greedy",
    description:
      "Given a string s containing only '(', ')' and '*', where '*' can be '(', ')' or empty, return true if s is valid.",
    examples: [
      'validParenthesis("()") => true',
      'validParenthesis("(*)") => true',
      'validParenthesis("(*))") => true',
    ],
    constraints: ["1 <= s.length <= 100"],
    functionName: "validParenthesis",
    starterCode: `function validParenthesis(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["()"], expected: true, label: '"()"' },
      { input: ["(*)"], expected: true, label: '"(*)"' },
      { input: ["(*))"], expected: true, label: '"(*))"' },
      { input: [")("], expected: false, label: '")("' },
      { input: ["((*)"], expected: true, label: '"((*)"' },
    ],
  },
  {
    id: "greedy-two-city-scheduling",
    title: "Two City Scheduling",
    difficulty: "4-novice",
    category: "Greedy",
    description:
      "A company plans to interview 2n people. costs[i] = [aCost, bCost] is the cost of flying person i to city A or B. Return the minimum cost to fly every person such that exactly n people arrive in each city.",
    examples: [
      "twoCitySchedule([[10,20],[30,200],[400,50],[30,20]]) => 110",
    ],
    constraints: [
      "2 * n == costs.length",
      "1 <= costs.length <= 100",
      "costs.length is even",
    ],
    functionName: "twoCitySchedule",
    starterCode: `function twoCitySchedule(costs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[10, 20], [30, 200], [400, 50], [30, 20]]], expected: 110, label: "basic" },
      { input: [[[259, 770], [448, 54], [926, 667], [184, 139], [840, 118], [577, 469]]], expected: 1859, label: "6 people" },
      { input: [[[1, 100], [100, 1]]], expected: 2, label: "2 people" },
      { input: [[[10, 10], [10, 10]]], expected: 20, label: "equal costs" },
    ],
  },
  {
    id: "greedy-min-deletions-unique-freq",
    title: "Minimum Deletions for Unique Frequencies",
    difficulty: "4-novice",
    category: "Greedy",
    description:
      "Given a string s, return the minimum number of character deletions to make every character's frequency unique (no two characters have the same frequency).",
    examples: [
      'minDeletions("aab") => 0',
      'minDeletions("aaabbbcc") => 2',
      'minDeletions("ceabaacb") => 2',
    ],
    constraints: ["1 <= s.length <= 10^5", "s contains only lowercase English letters"],
    functionName: "minDeletions",
    starterCode: `function minDeletions(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: 0, label: '"aab"' },
      { input: ["aaabbbcc"], expected: 2, label: '"aaabbbcc"' },
      { input: ["ceabaacb"], expected: 2, label: '"ceabaacb"' },
      { input: ["a"], expected: 0, label: '"a"' },
      { input: ["abcabc"], expected: 3, label: '"abcabc"' },
    ],
  },
  {
    id: "greedy-broken-calculator",
    title: "Broken Calculator",
    difficulty: "4-novice",
    category: "Greedy",
    description:
      "On a broken calculator that starts with startValue, you can multiply by 2 or subtract 1 in each operation. Return the minimum number of operations to reach target.",
    examples: [
      "brokenCalc(2, 3) => 2",
      "brokenCalc(5, 8) => 2",
      "brokenCalc(3, 10) => 3",
    ],
    constraints: ["1 <= startValue, target <= 10^9"],
    functionName: "brokenCalc",
    starterCode: `function brokenCalc(startValue, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 3], expected: 2, label: "2 -> 3" },
      { input: [5, 8], expected: 2, label: "5 -> 8" },
      { input: [3, 10], expected: 3, label: "3 -> 10" },
      { input: [1, 1], expected: 0, label: "already equal" },
      { input: [1024, 1], expected: 1023, label: "1024 -> 1" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-INTERMEDIATE-LOW
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-jump-game",
    title: "Jump Game",
    difficulty: "5-intermediate-low",
    category: "Greedy",
    description:
      "Given an array of non-negative integers nums, you are initially at the first index. Each element represents the maximum jump length from that position. Return true if you can reach the last index.",
    examples: [
      "canJump([2,3,1,1,4]) => true",
      "canJump([3,2,1,0,4]) => false",
    ],
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 10^5"],
    functionName: "canJump",
    starterCode: `function canJump(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 1, 1, 4]], expected: true, label: "[2,3,1,1,4]" },
      { input: [[3, 2, 1, 0, 4]], expected: false, label: "[3,2,1,0,4]" },
      { input: [[0]], expected: true, label: "single element" },
      { input: [[1, 0, 1]], expected: false, label: "[1,0,1]" },
      { input: [[2, 0, 0]], expected: true, label: "[2,0,0]" },
    ],
  },
  {
    id: "greedy-jump-game-ii",
    title: "Jump Game II",
    difficulty: "5-intermediate-low",
    category: "Greedy",
    description:
      "Given an array of non-negative integers nums where you start at index 0, return the minimum number of jumps to reach the last index. You can always reach the last index.",
    examples: [
      "jump([2,3,1,1,4]) => 2",
      "jump([2,3,0,1,4]) => 2",
    ],
    constraints: ["1 <= nums.length <= 10^4", "0 <= nums[i] <= 1000"],
    functionName: "jump",
    starterCode: `function jump(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 1, 1, 4]], expected: 2, label: "[2,3,1,1,4]" },
      { input: [[2, 3, 0, 1, 4]], expected: 2, label: "[2,3,0,1,4]" },
      { input: [[1]], expected: 0, label: "single element" },
      { input: [[1, 1, 1, 1]], expected: 3, label: "[1,1,1,1]" },
      { input: [[10, 1, 1, 1, 1]], expected: 1, label: "big first jump" },
    ],
  },
  {
    id: "greedy-gas-station",
    title: "Gas Station",
    difficulty: "5-intermediate-low",
    category: "Greedy",
    description:
      "There are n gas stations along a circular route. gas[i] is the amount of gas at station i, cost[i] is the gas cost to travel to the next station. Return the starting station index if you can travel around the circuit once clockwise, otherwise return -1. The solution is guaranteed to be unique if it exists.",
    examples: [
      "canCompleteCircuit([1,2,3,4,5], [3,4,5,1,2]) => 3",
      "canCompleteCircuit([2,3,4], [3,4,3]) => -1",
    ],
    constraints: ["gas.length == cost.length", "1 <= n <= 10^5"],
    functionName: "canCompleteCircuit",
    starterCode: `function canCompleteCircuit(gas, cost) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], expected: 3, label: "starts at 3" },
      { input: [[2, 3, 4], [3, 4, 3]], expected: -1, label: "impossible" },
      { input: [[5, 1, 2, 3, 4], [4, 4, 1, 5, 1]], expected: 4, label: "starts at 4" },
      { input: [[3], [3]], expected: 0, label: "single station" },
    ],
  },
  {
    id: "greedy-wiggle-subsequence",
    title: "Wiggle Subsequence",
    difficulty: "5-intermediate-low",
    category: "Greedy",
    description:
      "A wiggle sequence alternates between rising and falling differences. Given an integer array, return the length of the longest wiggle subsequence.",
    examples: [
      "wiggleMaxLength([1,7,4,9,2,5]) => 6",
      "wiggleMaxLength([1,17,5,10,13,15,10,5,16,8]) => 7",
    ],
    constraints: ["1 <= nums.length <= 1000"],
    functionName: "wiggleMaxLength",
    starterCode: `function wiggleMaxLength(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 7, 4, 9, 2, 5]], expected: 6, label: "[1,7,4,9,2,5]" },
      { input: [[1, 17, 5, 10, 13, 15, 10, 5, 16, 8]], expected: 7, label: "longer sequence" },
      { input: [[1, 2, 3, 4, 5]], expected: 2, label: "monotone increasing" },
      { input: [[0]], expected: 1, label: "single element" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 6-INTERMEDIATE
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-partition-labels",
    title: "Partition Labels",
    difficulty: "6-intermediate",
    category: "Greedy",
    description:
      "Given a string s, partition it into as many parts as possible so that each letter appears in at most one part. Return an array of the sizes of these parts.",
    examples: [
      'partitionLabels("ababcbacadefegdehijhklij") => [9,7,8]',
      'partitionLabels("eccbbbbdec") => [10]',
    ],
    constraints: ["1 <= s.length <= 500", "s consists of lowercase English letters"],
    functionName: "partitionLabels",
    starterCode: `function partitionLabels(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ababcbacadefegdehijhklij"], expected: [9, 7, 8], label: "classic example" },
      { input: ["eccbbbbdec"], expected: [10], label: "single partition" },
      { input: ["abc"], expected: [1, 1, 1], label: "all unique" },
      { input: ["a"], expected: [1], label: "single char" },
    ],
  },
  {
    id: "greedy-queue-reconstruction",
    title: "Queue Reconstruction by Height",
    difficulty: "6-intermediate",
    category: "Greedy",
    description:
      "People are described by [h, k] where h is height and k is the number of people in front who have height >= h. Reconstruct the queue.",
    examples: [
      "reconstructQueue([[7,0],[4,4],[7,1],[5,0],[6,1],[5,2]]) => [[5,0],[7,0],[5,2],[6,1],[4,4],[7,1]]",
    ],
    constraints: [
      "1 <= people.length <= 2000",
      "0 <= h <= 10^6",
      "0 <= k < people.length",
    ],
    functionName: "reconstructQueue",
    starterCode: `function reconstructQueue(people) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[7, 0], [4, 4], [7, 1], [5, 0], [6, 1], [5, 2]]],
        expected: [[5, 0], [7, 0], [5, 2], [6, 1], [4, 4], [7, 1]],
        label: "classic",
      },
      {
        input: [[[6, 0], [5, 0], [4, 0], [3, 2], [2, 2], [1, 4]]],
        expected: [[4, 0], [5, 0], [2, 2], [3, 2], [1, 4], [6, 0]],
        label: "sorted heights",
      },
      { input: [[[1, 0]]], expected: [[1, 0]], label: "single person" },
      {
        input: [[[7, 0], [7, 1]]],
        expected: [[7, 0], [7, 1]],
        label: "two same height",
      },
    ],
  },
  {
    id: "greedy-task-scheduler",
    title: "Task Scheduler",
    difficulty: "6-intermediate",
    category: "Greedy",
    description:
      "Given tasks represented by characters and a cooldown interval n, find the minimum number of intervals the CPU needs to execute all tasks. Same tasks must be separated by at least n intervals.",
    examples: [
      'taskScheduler(["A","A","A","B","B","B"], 2) => 8',
      'taskScheduler(["A","A","A","B","B","B"], 0) => 6',
    ],
    constraints: [
      "1 <= tasks.length <= 10^4",
      "tasks[i] is uppercase English letter",
      "0 <= n <= 100",
    ],
    functionName: "taskScheduler",
    starterCode: `function taskScheduler(tasks, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "A", "A", "B", "B", "B"], 2], expected: 8, label: "AAABBB, n=2" },
      { input: [["A", "A", "A", "B", "B", "B"], 0], expected: 6, label: "AAABBB, n=0" },
      { input: [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2], expected: 16, label: "many A's" },
      { input: [["A"], 2], expected: 1, label: "single task" },
    ],
  },
  {
    id: "greedy-remove-k-digits",
    title: "Remove K Digits",
    difficulty: "6-intermediate",
    category: "Greedy",
    description:
      "Given a string num representing a non-negative integer and an integer k, remove k digits from the number so that the new number is the smallest possible. Return as a string without leading zeros.",
    examples: [
      'removeKDigits("1432219", 3) => "1219"',
      'removeKDigits("10200", 1) => "200"',
      'removeKDigits("10", 2) => "0"',
    ],
    constraints: ["1 <= k <= num.length <= 10^5"],
    functionName: "removeKDigits",
    starterCode: `function removeKDigits(num, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1432219", 3], expected: "1219", label: '"1432219", k=3' },
      { input: ["10200", 1], expected: "200", label: '"10200", k=1' },
      { input: ["10", 2], expected: "0", label: '"10", k=2' },
      { input: ["9", 1], expected: "0", label: '"9", k=1' },
      { input: ["112", 1], expected: "11", label: '"112", k=1' },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-INTERMEDIATE-HIGH
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-non-overlapping-intervals",
    title: "Non-overlapping Intervals",
    difficulty: "7-intermediate-high",
    category: "Greedy",
    description:
      "Given an array of intervals where intervals[i] = [start, end], return the minimum number of intervals you need to remove to make the rest non-overlapping.",
    examples: [
      "eraseOverlapIntervals([[1,2],[2,3],[3,4],[1,3]]) => 1",
      "eraseOverlapIntervals([[1,2],[1,2],[1,2]]) => 2",
    ],
    constraints: [
      "1 <= intervals.length <= 10^5",
      "intervals[i].length == 2",
    ],
    functionName: "eraseOverlapIntervals",
    starterCode: `function eraseOverlapIntervals(intervals) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [2, 3], [3, 4], [1, 3]]], expected: 1, label: "remove [1,3]" },
      { input: [[[1, 2], [1, 2], [1, 2]]], expected: 2, label: "duplicates" },
      { input: [[[1, 2], [2, 3]]], expected: 0, label: "no overlap" },
      { input: [[[1, 100], [11, 22], [1, 11], [2, 12]]], expected: 2, label: "large overlap" },
    ],
  },
  {
    id: "greedy-min-arrows-burst-balloons",
    title: "Minimum Arrows to Burst Balloons",
    difficulty: "7-intermediate-high",
    category: "Greedy",
    description:
      "Balloons are represented as intervals [xstart, xend] on a wall. An arrow shot at x bursts all balloons where xstart <= x <= xend. Return the minimum number of arrows to burst all balloons.",
    examples: [
      "findMinArrows([[10,16],[2,8],[1,6],[7,12]]) => 2",
      "findMinArrows([[1,2],[3,4],[5,6],[7,8]]) => 4",
    ],
    constraints: [
      "1 <= points.length <= 10^5",
    ],
    functionName: "findMinArrows",
    starterCode: `function findMinArrows(points) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[10, 16], [2, 8], [1, 6], [7, 12]]], expected: 2, label: "overlapping balloons" },
      { input: [[[1, 2], [3, 4], [5, 6], [7, 8]]], expected: 4, label: "no overlap" },
      { input: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 2, label: "touching" },
      { input: [[[1, 10]]], expected: 1, label: "single balloon" },
    ],
  },
  {
    id: "greedy-reorganize-string",
    title: "Reorganize String",
    difficulty: "7-intermediate-high",
    category: "Greedy",
    description:
      "Given a string s, rearrange the characters so that no two adjacent characters are the same. Return any valid rearrangement, or empty string if impossible.",
    examples: [
      'reorganize("aab") => "aba"',
      'reorganize("aaab") => ""',
    ],
    constraints: ["1 <= s.length <= 500"],
    functionName: "reorganize",
    starterCode: `function reorganize(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: "aba", label: '"aab"' },
      { input: ["aaab"], expected: "", label: '"aaab" impossible' },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: ["aabb"], expected: "abab", label: '"aabb"' },
    ],
  },
  {
    id: "greedy-hand-of-straights",
    title: "Hand of Straights",
    difficulty: "7-intermediate-high",
    category: "Greedy",
    description:
      "Given an array hand of integers and a groupSize W, return true if you can rearrange the hand into groups of W consecutive cards.",
    examples: [
      "isNStraightHand([1,2,3,6,2,3,4,7,8], 3) => true",
      "isNStraightHand([1,2,3,4,5], 4) => false",
    ],
    constraints: [
      "1 <= hand.length <= 10^4",
      "0 <= hand[i] <= 10^9",
      "1 <= W <= hand.length",
    ],
    functionName: "isNStraightHand",
    starterCode: `function isNStraightHand(hand, groupSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 6, 2, 3, 4, 7, 8], 3], expected: true, label: "groups of 3" },
      { input: [[1, 2, 3, 4, 5], 4], expected: false, label: "not divisible" },
      { input: [[1, 1, 2, 2, 3, 3], 3], expected: true, label: "two groups" },
      { input: [[1], 1], expected: true, label: "single card" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 8-PROFICIENT
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-car-pooling",
    title: "Car Pooling",
    difficulty: "8-proficient",
    category: "Greedy",
    description:
      "You have a vehicle with capacity seats. trips[i] = [numPassengers, from, to] means numPassengers get on at from and off at to. Return true if it's possible to pick up and drop off all passengers without exceeding capacity.",
    examples: [
      "carPooling([[2,1,5],[3,3,7]], 4) => false",
      "carPooling([[2,1,5],[3,3,7]], 5) => true",
    ],
    constraints: [
      "1 <= trips.length <= 1000",
      "1 <= numPassengers <= 100",
      "0 <= from < to <= 1000",
      "1 <= capacity <= 10^5",
    ],
    functionName: "carPooling",
    starterCode: `function carPooling(trips, capacity) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[2, 1, 5], [3, 3, 7]], 4], expected: false, label: "over capacity" },
      { input: [[[2, 1, 5], [3, 3, 7]], 5], expected: true, label: "just enough" },
      { input: [[[2, 1, 5], [3, 5, 7]], 3], expected: true, label: "no overlap" },
      { input: [[[9, 0, 1]], 10], expected: true, label: "single trip" },
    ],
  },
  {
    id: "greedy-reduce-array-half",
    title: "Reduce Array Size to Half",
    difficulty: "8-proficient",
    category: "Greedy",
    description:
      "Given an integer array arr, choose a set of integers and remove all occurrences from arr. Return the minimum size of the set so that at least half of the integers of the array are removed.",
    examples: [
      "minSetSize([3,3,3,3,5,5,5,2,2,7]) => 2",
      "minSetSize([7,7,7,7,7,7]) => 1",
    ],
    constraints: ["1 <= arr.length <= 10^5", "arr.length is even"],
    functionName: "minSetSize",
    starterCode: `function minSetSize(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 3, 3, 3, 5, 5, 5, 2, 2, 7]], expected: 2, label: "mixed freq" },
      { input: [[7, 7, 7, 7, 7, 7]], expected: 1, label: "all same" },
      { input: [[1, 2, 3, 4]], expected: 2, label: "all unique" },
      { input: [[1, 1, 2, 2, 3, 3]], expected: 2, label: "equal frequencies" },
    ],
  },
  {
    id: "greedy-bag-of-tokens",
    title: "Bag of Tokens",
    difficulty: "8-proficient",
    category: "Greedy",
    description:
      "You have tokens[i] valued tokens and initial power. You can play face-up (spend tokens[i] power, gain 1 score) or face-down (spend 1 score, gain tokens[i] power). Each token is used at most once. Maximize your score.",
    examples: [
      "bagOfTokensScore([100], 50) => 0",
      "bagOfTokensScore([100,200], 150) => 1",
      "bagOfTokensScore([100,200,300,400], 200) => 2",
    ],
    constraints: ["0 <= tokens.length <= 1000", "0 <= tokens[i], power < 10^4"],
    functionName: "bagOfTokensScore",
    starterCode: `function bagOfTokensScore(tokens, power) {\n  // Your code here\n}`,
    testCases: [
      { input: [[100], 50], expected: 0, label: "not enough power" },
      { input: [[100, 200], 150], expected: 1, label: "[100,200], p=150" },
      { input: [[100, 200, 300, 400], 200], expected: 2, label: "optimal play" },
      { input: [[], 100], expected: 0, label: "no tokens" },
    ],
  },
  {
    id: "greedy-max-length-pair-chain",
    title: "Maximum Length of Pair Chain",
    difficulty: "8-proficient",
    category: "Greedy",
    description:
      "Given pairs where pairs[i] = [left, right] and left < right, find the longest chain where b < c for consecutive [a,b] and [c,d] pairs.",
    examples: [
      "findLongestChain([[1,2],[2,3],[3,4]]) => 2",
      "findLongestChain([[1,2],[7,8],[4,5]]) => 3",
    ],
    constraints: ["1 <= pairs.length <= 1000", "-1000 <= left < right <= 1000"],
    functionName: "findLongestChain",
    starterCode: `function findLongestChain(pairs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [2, 3], [3, 4]]], expected: 2, label: "overlapping" },
      { input: [[[1, 2], [7, 8], [4, 5]]], expected: 3, label: "non-overlapping" },
      { input: [[[1, 10]]], expected: 1, label: "single pair" },
      { input: [[[-1, 0], [0, 1], [1, 2]]], expected: 2, label: "touching" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-ADVANCED-LOW
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-activity-selection",
    title: "Activity Selection Problem",
    difficulty: "9-advanced-low",
    category: "Greedy",
    description:
      "Given n activities with start and finish times, select the maximum number of non-overlapping activities. Activities are given as arrays [start, finish].",
    examples: [
      "activitySelection([[1,2],[3,4],[0,6],[5,7],[8,9],[5,9]]) => 4",
    ],
    constraints: [
      "1 <= activities.length <= 10^5",
      "0 <= start < finish <= 10^9",
    ],
    functionName: "activitySelection",
    starterCode: `function activitySelection(activities) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4], [0, 6], [5, 7], [8, 9], [5, 9]]], expected: 4, label: "classic" },
      { input: [[[1, 3], [2, 5], [4, 7], [1, 8]]], expected: 2, label: "heavy overlap" },
      { input: [[[0, 1]]], expected: 1, label: "single activity" },
      { input: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 4, label: "chain" },
    ],
  },
  {
    id: "greedy-fractional-knapsack",
    title: "Fractional Knapsack",
    difficulty: "9-advanced-low",
    category: "Greedy",
    description:
      "Given items with weights and values, and a knapsack capacity, maximize the total value. You can take fractions of items. items[i] = [value, weight]. Return the maximum value rounded to 2 decimal places.",
    examples: [
      "fractionalKnapsack([[60,10],[100,20],[120,30]], 50) => 240",
    ],
    constraints: [
      "1 <= items.length <= 10^5",
      "1 <= value, weight <= 10^4",
      "1 <= capacity <= 10^8",
    ],
    functionName: "fractionalKnapsack",
    starterCode: `function fractionalKnapsack(items, capacity) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[60, 10], [100, 20], [120, 30]], 50], expected: 240, label: "classic" },
      { input: [[[500, 30]], 10], expected: 166.67, label: "fractional item" },
      { input: [[[10, 5], [20, 10]], 100], expected: 30, label: "take all" },
      { input: [[[100, 50], [60, 20], [120, 30]], 50], expected: 180, label: "value density" },
    ],
  },
  {
    id: "greedy-huffman-encoding",
    title: "Huffman Encoding Lengths",
    difficulty: "9-advanced-low",
    category: "Greedy",
    description:
      "Given an array of character frequencies, build a Huffman tree and return the total weighted path length (sum of frequency * code length for each character). This is the minimum total bits needed.",
    examples: [
      "huffmanCost([5,9,12,13,16,45]) => 224",
    ],
    constraints: [
      "2 <= freq.length <= 10^5",
      "1 <= freq[i] <= 10^6",
    ],
    functionName: "huffmanCost",
    starterCode: `function huffmanCost(freq) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 9, 12, 13, 16, 45]], expected: 224, label: "classic example" },
      { input: [[1, 1]], expected: 2, label: "two equal" },
      { input: [[10, 10, 10, 10]], expected: 80, label: "all equal" },
      { input: [[1, 2, 3]], expected: 9, label: "three chars" },
    ],
  },
  {
    id: "greedy-minimum-platforms",
    title: "Minimum Platforms",
    difficulty: "9-advanced-low",
    category: "Greedy",
    description:
      "Given arrival and departure times of trains, find the minimum number of platforms required at the station so that no train is left waiting.",
    examples: [
      "minPlatforms([900,940,950,1100,1500,1800], [910,1200,1120,1130,1900,2000]) => 3",
    ],
    constraints: [
      "1 <= n <= 50000",
      "arrival[i] < departure[i]",
    ],
    functionName: "minPlatforms",
    starterCode: `function minPlatforms(arrival, departure) {\n  // Your code here\n}`,
    testCases: [
      { input: [[900, 940, 950, 1100, 1500, 1800], [910, 1200, 1120, 1130, 1900, 2000]], expected: 3, label: "classic" },
      { input: [[100, 200, 300], [110, 210, 310]], expected: 1, label: "no overlap" },
      { input: [[100, 100, 100], [200, 200, 200]], expected: 3, label: "all overlap" },
      { input: [[100], [200]], expected: 1, label: "single train" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 10-ADVANCED
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-job-sequencing",
    title: "Job Sequencing with Deadlines",
    difficulty: "10-advanced",
    category: "Greedy",
    description:
      "Given jobs where each job has a deadline and profit, and each job takes 1 unit of time, find the maximum profit and the number of jobs that can be scheduled. Each job must be completed before its deadline. Return [numJobs, maxProfit].",
    examples: [
      "jobSequencing([[1,2,100],[2,1,19],[3,2,27],[4,1,25],[5,3,15]]) => [2, 127]",
    ],
    constraints: [
      "1 <= n <= 10^5",
      "1 <= deadline <= n",
      "1 <= profit <= 500",
    ],
    functionName: "jobSequencing",
    starterCode: `function jobSequencing(jobs) {\n  // jobs[i] = [id, deadline, profit]\n  // Return [numJobs, maxProfit]\n}`,
    testCases: [
      { input: [[[1, 2, 100], [2, 1, 19], [3, 2, 27], [4, 1, 25], [5, 3, 15]]], expected: [2, 127], label: "classic" },
      { input: [[[1, 4, 20], [2, 1, 10], [3, 1, 40], [4, 1, 30]]], expected: [2, 60], label: "tight deadlines" },
      { input: [[[1, 1, 50]]], expected: [1, 50], label: "single job" },
      { input: [[[1, 2, 10], [2, 2, 20], [3, 2, 30]]], expected: [2, 50], label: "same deadlines" },
    ],
  },
  {
    id: "greedy-interval-scheduling-max",
    title: "Interval Scheduling Maximization",
    difficulty: "10-advanced",
    category: "Greedy",
    description:
      "Given a set of intervals, find the maximum number of mutually compatible intervals (no two intervals overlap). This is the classic ISMP. Return the count.",
    examples: [
      "maxIntervals([[0,6],[1,4],[3,5],[3,8],[4,7],[5,9],[6,10],[8,11]]) => 4",
    ],
    constraints: [
      "1 <= intervals.length <= 10^5",
    ],
    functionName: "maxIntervals",
    starterCode: `function maxIntervals(intervals) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 6], [1, 4], [3, 5], [3, 8], [4, 7], [5, 9], [6, 10], [8, 11]]], expected: 4, label: "classic ISMP" },
      { input: [[[1, 2], [2, 3], [3, 4]]], expected: 3, label: "no overlap" },
      { input: [[[1, 10], [2, 3], [4, 5], [6, 7]]], expected: 3, label: "one big, three small" },
      { input: [[[1, 2]]], expected: 1, label: "single interval" },
    ],
  },
  {
    id: "greedy-max-events-attended",
    title: "Maximum Number of Events",
    difficulty: "10-advanced",
    category: "Greedy",
    description:
      "Given events where events[i] = [startDay, endDay], you can attend an event on any day d where startDay <= d <= endDay. You can only attend one event per day. Return the maximum number of events you can attend.",
    examples: [
      "maxEvents([[1,2],[2,3],[3,4]]) => 3",
      "maxEvents([[1,2],[2,3],[3,4],[1,2]]) => 4",
    ],
    constraints: [
      "1 <= events.length <= 10^5",
      "1 <= startDay <= endDay <= 10^5",
    ],
    functionName: "maxEvents",
    starterCode: `function maxEvents(events) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [2, 3], [3, 4]]], expected: 3, label: "non-overlapping" },
      { input: [[[1, 2], [2, 3], [3, 4], [1, 2]]], expected: 4, label: "overlapping" },
      { input: [[[1, 1], [1, 1], [1, 1]]], expected: 1, label: "all same day" },
      { input: [[[1, 4], [4, 4], [2, 2], [3, 4], [1, 1]]], expected: 4, label: "mixed" },
    ],
  },
  {
    id: "greedy-split-array-consecutive",
    title: "Split Array into Consecutive Subsequences",
    difficulty: "10-advanced",
    category: "Greedy",
    description:
      "Given a sorted integer array, return true if you can split it into one or more subsequences, each consisting of consecutive integers with length >= 3.",
    examples: [
      "isPossible([1,2,3,3,4,5]) => true",
      "isPossible([1,2,3,3,4,4,5,5]) => true",
      "isPossible([1,2,3,4,4,5]) => false",
    ],
    constraints: ["1 <= nums.length <= 10^4"],
    functionName: "isPossible",
    starterCode: `function isPossible(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 3, 4, 5]], expected: true, label: "split into two" },
      { input: [[1, 2, 3, 3, 4, 4, 5, 5]], expected: true, label: "two subsequences" },
      { input: [[1, 2, 3, 4, 4, 5]], expected: false, label: "impossible" },
      { input: [[1, 2, 3]], expected: true, label: "exactly one" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-ADVANCED-PLUS
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-min-cost-hiring-workers",
    title: "Minimum Cost to Hire K Workers",
    difficulty: "11-advanced-plus",
    category: "Greedy",
    description:
      "Given quality and wage arrays for workers, hire exactly k workers. Each worker must be paid at least their minimum wage, and pay must be proportional to quality. Return the minimum total cost rounded to 5 decimal places.",
    examples: [
      "mincostToHireWorkers([10,20,5], [70,50,30], 2) => 105",
    ],
    constraints: [
      "n == quality.length == wage.length",
      "1 <= k <= n <= 10^4",
    ],
    functionName: "mincostToHireWorkers",
    starterCode: `function mincostToHireWorkers(quality, wage, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 5], [70, 50, 30], 2], expected: 105, label: "basic" },
      { input: [[3, 1, 10, 10, 1], [4, 8, 2, 2, 7], 3], expected: 30.66667, label: "larger" },
      { input: [[1, 1], [1, 1], 2], expected: 2, label: "equal workers" },
      { input: [[10], [50], 1], expected: 50, label: "single worker" },
    ],
  },
  {
    id: "greedy-meeting-scheduler",
    title: "Meeting Scheduler",
    difficulty: "11-advanced-plus",
    category: "Greedy",
    description:
      "Given availability time slots of two people slots1 and slots2, and a meeting duration, return the earliest time slot that works for both. Return [start, start+duration] or empty array if no common slot found.",
    examples: [
      "meetingScheduler([[10,50],[60,120],[140,210]], [[0,15],[60,70]], 8) => [60,68]",
    ],
    constraints: [
      "1 <= slots1.length, slots2.length <= 10^4",
      "slots1[i].length == slots2[j].length == 2",
    ],
    functionName: "meetingScheduler",
    starterCode: `function meetingScheduler(slots1, slots2, duration) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[10, 50], [60, 120], [140, 210]], [[0, 15], [60, 70]], 8], expected: [60, 68], label: "basic" },
      { input: [[[10, 50], [60, 120]], [[0, 15], [60, 70]], 12], expected: [], label: "no common slot" },
      { input: [[[0, 100]], [[50, 150]], 25], expected: [50, 75], label: "overlap" },
      { input: [[[1, 10]], [[5, 15]], 3], expected: [5, 8], label: "partial overlap" },
    ],
  },
  {
    id: "greedy-video-stitching",
    title: "Video Stitching",
    difficulty: "11-advanced-plus",
    category: "Greedy",
    description:
      "Given clips where clips[i] = [start, end], return the minimum number of clips to cover the interval [0, time]. Return -1 if impossible.",
    examples: [
      "videoStitching([[0,2],[4,6],[8,10],[1,9],[1,5],[5,9]], 10) => 3",
    ],
    constraints: [
      "1 <= clips.length <= 100",
      "0 <= start <= end <= 100",
      "1 <= time <= 100",
    ],
    functionName: "videoStitching",
    starterCode: `function videoStitching(clips, time) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 2], [4, 6], [8, 10], [1, 9], [1, 5], [5, 9]], 10], expected: 3, label: "classic" },
      { input: [[[0, 1], [1, 2]], 5], expected: -1, label: "impossible" },
      { input: [[[0, 4], [2, 8]], 5], expected: 2, label: "two clips" },
      { input: [[[0, 10]], 10], expected: 1, label: "single clip covers all" },
    ],
  },
  {
    id: "greedy-furthest-building",
    title: "Furthest Building You Can Reach",
    difficulty: "11-advanced-plus",
    category: "Greedy",
    description:
      "Given building heights, bricks, and ladders, return the furthest building index you can reach. You can use bricks (need height diff bricks) or a ladder to go up. Going down is free.",
    examples: [
      "furthestBuilding([4,2,7,6,9,14,12], 5, 1) => 4",
      "furthestBuilding([4,12,2,7,3,18,20,3,19], 10, 2) => 7",
    ],
    constraints: [
      "1 <= heights.length <= 10^5",
      "1 <= heights[i] <= 10^6",
      "0 <= bricks <= 10^9",
      "0 <= ladders <= heights.length",
    ],
    functionName: "furthestBuilding",
    starterCode: `function furthestBuilding(heights, bricks, ladders) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 2, 7, 6, 9, 14, 12], 5, 1], expected: 4, label: "basic" },
      { input: [[4, 12, 2, 7, 3, 18, 20, 3, 19], 10, 2], expected: 7, label: "larger" },
      { input: [[1, 2, 3], 0, 2], expected: 2, label: "ladders only" },
      { input: [[5, 4, 3, 2, 1], 0, 0], expected: 4, label: "all downhill" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 12-EXPERT-LOW
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-max-performance-team",
    title: "Maximum Performance of a Team",
    difficulty: "12-expert-low",
    category: "Greedy",
    description:
      "Given n engineers with speed and efficiency arrays, choose at most k engineers to maximize performance = sum(speed) * min(efficiency). Return performance modulo 10^9 + 7.",
    examples: [
      "maxPerformance(6, [2,10,3,1,5,8], [5,4,3,9,7,2], 2) => 60",
    ],
    constraints: [
      "1 <= k <= n <= 10^5",
      "1 <= speed[i], efficiency[i] <= 10^5",
    ],
    functionName: "maxPerformance",
    starterCode: `function maxPerformance(n, speed, efficiency, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [6, [2, 10, 3, 1, 5, 8], [5, 4, 3, 9, 7, 2], 2], expected: 60, label: "k=2" },
      { input: [6, [2, 10, 3, 1, 5, 8], [5, 4, 3, 9, 7, 2], 3], expected: 68, label: "k=3" },
      { input: [1, [5], [3], 1], expected: 15, label: "single engineer" },
      { input: [3, [1, 2, 3], [3, 2, 1], 2], expected: 8, label: "three engineers" },
    ],
  },
  {
    id: "greedy-minimum-deletions-beautiful",
    title: "Minimum Deletions to Make String Balanced",
    difficulty: "12-expert-low",
    category: "Greedy",
    description:
      "Given a string s consisting only of 'a' and 'b', return the minimum number of deletions to make s balanced (all 'a's come before all 'b's).",
    examples: [
      'minDeletionsBalanced("aababbab") => 2',
      'minDeletionsBalanced("bbaaaaabb") => 2',
    ],
    constraints: ["1 <= s.length <= 10^5", "s consists of 'a' and 'b' only"],
    functionName: "minDeletionsBalanced",
    starterCode: `function minDeletionsBalanced(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aababbab"], expected: 2, label: '"aababbab"' },
      { input: ["bbaaaaabb"], expected: 2, label: '"bbaaaaabb"' },
      { input: ["aaa"], expected: 0, label: "already balanced" },
      { input: ["bbb"], expected: 0, label: "all b" },
      { input: ["ba"], expected: 1, label: '"ba"' },
    ],
  },
  {
    id: "greedy-min-swaps-increasing",
    title: "Minimum Swaps to Sort",
    difficulty: "12-expert-low",
    category: "Greedy",
    description:
      "Given an array of distinct integers, find the minimum number of swaps required to sort the array in ascending order.",
    examples: [
      "minSwaps([4,3,2,1]) => 2",
      "minSwaps([1,5,4,3,2]) => 2",
    ],
    constraints: ["1 <= arr.length <= 10^5", "All elements are distinct"],
    functionName: "minSwaps",
    starterCode: `function minSwaps(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 3, 2, 1]], expected: 2, label: "reverse sorted" },
      { input: [[1, 5, 4, 3, 2]], expected: 2, label: "partial reverse" },
      { input: [[1, 2, 3]], expected: 0, label: "already sorted" },
      { input: [[2, 1]], expected: 1, label: "two elements" },
    ],
  },
  {
    id: "greedy-advantage-shuffle",
    title: "Advantage Shuffle",
    difficulty: "12-expert-low",
    category: "Greedy",
    description:
      "Given two integer arrays nums1 and nums2 of the same length, rearrange nums1 to maximize the number of indices i where nums1[i] > nums2[i]. Return any valid permutation of nums1.",
    examples: [
      "advantageCount([2,7,11,15], [1,10,4,11]) => [2,11,7,15]",
    ],
    constraints: ["1 <= nums1.length <= 10^5", "nums1.length == nums2.length"],
    functionName: "advantageCount",
    starterCode: `function advantageCount(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 7, 11, 15], [1, 10, 4, 11]], expected: [2, 11, 7, 15], label: "classic" },
      { input: [[12, 24, 8, 32], [13, 25, 32, 11]], expected: [24, 32, 8, 12], label: "another case" },
      { input: [[1], [1]], expected: [1], label: "single equal" },
      { input: [[5, 5], [3, 3]], expected: [5, 5], label: "all win" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-EXPERT
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-min-refueling-stops",
    title: "Minimum Number of Refueling Stops",
    difficulty: "13-expert",
    category: "Greedy",
    description:
      "A car starts with startFuel and needs to reach target miles away. stations[i] = [position, fuel]. Return the minimum number of refueling stops, or -1 if impossible.",
    examples: [
      "minRefuelStops(100, 10, [[10,60],[20,30],[30,30],[60,40]]) => 2",
      "minRefuelStops(1, 1, []) => 0",
    ],
    constraints: [
      "1 <= target, startFuel <= 10^9",
      "0 <= stations.length <= 500",
    ],
    functionName: "minRefuelStops",
    starterCode: `function minRefuelStops(target, startFuel, stations) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]], expected: 2, label: "two stops" },
      { input: [1, 1, []], expected: 0, label: "already there" },
      { input: [100, 1, [[10, 100]]], expected: -1, label: "can't reach first station" },
      { input: [100, 50, [[25, 25], [50, 50]]], expected: 1, label: "one stop" },
    ],
  },
  {
    id: "greedy-ipo",
    title: "IPO - Maximize Capital",
    difficulty: "13-expert",
    category: "Greedy",
    description:
      "Given k projects, initial capital w, and arrays profits and capital (minimum capital needed), select at most k projects to maximize final capital. Projects are done sequentially.",
    examples: [
      "findMaximizedCapital(2, 0, [1,2,3], [0,1,1]) => 4",
    ],
    constraints: [
      "1 <= k <= 10^5",
      "0 <= w <= 10^9",
      "profits.length == capital.length <= 10^5",
    ],
    functionName: "findMaximizedCapital",
    starterCode: `function findMaximizedCapital(k, w, profits, capital) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 0, [1, 2, 3], [0, 1, 1]], expected: 4, label: "basic" },
      { input: [3, 0, [1, 2, 3], [0, 1, 2]], expected: 6, label: "all three" },
      { input: [1, 0, [1, 2], [0, 5]], expected: 1, label: "can't afford second" },
      { input: [1, 100, [10, 20], [0, 0]], expected: 120, label: "pick best" },
    ],
  },
  {
    id: "greedy-candy-distribution",
    title: "Candy Distribution",
    difficulty: "13-expert",
    category: "Greedy",
    description:
      "Children stand in a line with ratings. Each child must get at least one candy. A child with a higher rating than a neighbor must get more candies. Return the minimum total candies.",
    examples: [
      "candy([1,0,2]) => 5",
      "candy([1,2,2]) => 4",
    ],
    constraints: ["1 <= ratings.length <= 20000", "0 <= ratings[i] <= 20000"],
    functionName: "candy",
    starterCode: `function candy(ratings) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 2]], expected: 5, label: "[1,0,2]" },
      { input: [[1, 2, 2]], expected: 4, label: "[1,2,2]" },
      { input: [[1, 3, 2, 2, 1]], expected: 7, label: "[1,3,2,2,1]" },
      { input: [[1]], expected: 1, label: "single child" },
      { input: [[1, 2, 3, 4, 5]], expected: 15, label: "increasing" },
    ],
  },
  {
    id: "greedy-course-schedule-iii",
    title: "Course Schedule III",
    difficulty: "13-expert",
    category: "Greedy",
    description:
      "Given courses where courses[i] = [duration, lastDay], return the maximum number of courses you can take. You start on day 1 and can only take one course at a time.",
    examples: [
      "scheduleCourse([[100,200],[200,1300],[1000,1250],[2000,3200]]) => 3",
    ],
    constraints: [
      "1 <= courses.length <= 10^4",
      "1 <= duration <= lastDay <= 10^4",
    ],
    functionName: "scheduleCourse",
    starterCode: `function scheduleCourse(courses) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[100, 200], [200, 1300], [1000, 1250], [2000, 3200]]], expected: 3, label: "classic" },
      { input: [[[1, 2]]], expected: 1, label: "single course" },
      { input: [[[5, 5], [4, 6], [2, 6]]], expected: 2, label: "tight schedule" },
      { input: [[[3, 2], [4, 3]]], expected: 0, label: "all too late" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 14-EXPERT-PLUS
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-patching-array",
    title: "Patching Array",
    difficulty: "14-expert-plus",
    category: "Greedy",
    description:
      "Given a sorted array of positive integers nums and a positive integer n, find the minimum number of patches (additions) needed so that any number in [1, n] can be formed as a sum of some elements.",
    examples: [
      "minPatches([1,3], 6) => 1",
      "minPatches([1,5,10], 20) => 2",
      "minPatches([1,2,2], 5) => 0",
    ],
    constraints: [
      "1 <= nums.length <= 1000",
      "1 <= nums[i] <= 10^4",
      "1 <= n <= 2^31 - 1",
    ],
    functionName: "minPatches",
    starterCode: `function minPatches(nums, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3], 6], expected: 1, label: "patch 2" },
      { input: [[1, 5, 10], 20], expected: 2, label: "need 2 patches" },
      { input: [[1, 2, 2], 5], expected: 0, label: "no patches needed" },
      { input: [[], 7], expected: 3, label: "empty array" },
    ],
  },
  {
    id: "greedy-smallest-range-k-lists",
    title: "Smallest Range Covering K Lists",
    difficulty: "14-expert-plus",
    category: "Greedy",
    description:
      "Given k sorted lists, find the smallest range [a, b] that includes at least one number from each list. Return [a, b].",
    examples: [
      "smallestRange([[4,10,15,24,26],[0,9,12,20],[5,18,22,30]]) => [20,24]",
    ],
    constraints: [
      "nums.length == k",
      "1 <= k <= 3500",
      "1 <= nums[i].length <= 50",
    ],
    functionName: "smallestRange",
    starterCode: `function smallestRange(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[4, 10, 15, 24, 26], [0, 9, 12, 20], [5, 18, 22, 30]]], expected: [20, 24], label: "classic" },
      { input: [[[1, 2, 3], [1, 2, 3], [1, 2, 3]]], expected: [1, 1], label: "same lists" },
      { input: [[[1], [2], [3]]], expected: [1, 3], label: "single elements" },
      { input: [[[10, 20], [1, 100]]], expected: [1, 10], label: "two lists" },
    ],
  },
  {
    id: "greedy-remove-duplicate-letters",
    title: "Remove Duplicate Letters",
    difficulty: "14-expert-plus",
    category: "Greedy",
    description:
      "Given a string s, remove duplicate letters so every letter appears once. The result must be the smallest in lexicographical order among all possible results.",
    examples: [
      'removeDuplicateLetters("bcabc") => "abc"',
      'removeDuplicateLetters("cbacdcbc") => "acdb"',
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists of lowercase English letters"],
    functionName: "removeDuplicateLetters",
    starterCode: `function removeDuplicateLetters(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["bcabc"], expected: "abc", label: '"bcabc"' },
      { input: ["cbacdcbc"], expected: "acdb", label: '"cbacdcbc"' },
      { input: ["a"], expected: "a", label: "single char" },
      { input: ["abacb"], expected: "abc", label: '"abacb"' },
    ],
  },
  {
    id: "greedy-max-sum-3-subarrays",
    title: "Maximum Sum of 3 Non-Overlapping Subarrays",
    difficulty: "14-expert-plus",
    category: "Greedy",
    description:
      "Given an integer array nums and an integer k, find three non-overlapping subarrays of length k with maximum total sum. Return their starting indices. If there are multiple answers, return the lexicographically smallest one.",
    examples: [
      "maxSumOfThreeSubarrays([1,2,1,2,6,7,5,1], 2) => [0,3,5]",
    ],
    constraints: [
      "1 <= nums.length <= 20000",
      "1 <= nums[i] <= 65535",
      "1 <= k <= nums.length / 3",
    ],
    functionName: "maxSumOfThreeSubarrays",
    starterCode: `function maxSumOfThreeSubarrays(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1, 2, 6, 7, 5, 1], 2], expected: [0, 3, 5], label: "classic" },
      { input: [[1, 2, 1, 2, 1, 2, 1, 2, 1], 2], expected: [0, 2, 4], label: "repeating" },
      { input: [[4, 3, 2, 1, 7, 8, 9, 10], 2], expected: [0, 4, 6], label: "ascending end" },
      { input: [[7, 13, 20, 19, 19, 2, 10, 1, 1, 19], 3], expected: [1, 4, 7], label: "larger" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-MASTER-LOW
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-create-max-number",
    title: "Create Maximum Number",
    difficulty: "15-master-low",
    category: "Greedy",
    description:
      "Given two arrays of digits nums1 and nums2 of lengths m and n, create a maximum number of length k (k <= m + n) using digits from both arrays while preserving relative order. Return the result as an array.",
    examples: [
      "maxNumber([3,4,6,5], [9,1,2,5,8,3], 5) => [9,8,6,5,3]",
    ],
    constraints: [
      "m + n >= k",
      "0 <= nums1[i], nums2[j] <= 9",
    ],
    functionName: "maxNumber",
    starterCode: `function maxNumber(nums1, nums2, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 4, 6, 5], [9, 1, 2, 5, 8, 3], 5], expected: [9, 8, 6, 5, 3], label: "classic" },
      { input: [[6, 7], [6, 0, 4], 5], expected: [6, 7, 6, 0, 4], label: "take all" },
      { input: [[3, 9], [8, 9], 3], expected: [9, 8, 9], label: "small arrays" },
      { input: [[9], [8], 2], expected: [9, 8], label: "single elements" },
    ],
  },
  {
    id: "greedy-min-cost-tree-leaf",
    title: "Minimum Cost Tree From Leaf Values",
    difficulty: "15-master-low",
    category: "Greedy",
    description:
      "Given an array arr of positive integers, build a binary tree such that: each leaf corresponds to arr elements (in order), each non-leaf node's value is the product of the largest leaf values in its left and right subtrees. Minimize the sum of all non-leaf node values.",
    examples: [
      "mctFromLeafValues([6,2,4]) => 32",
    ],
    constraints: [
      "2 <= arr.length <= 40",
      "1 <= arr[i] <= 15",
    ],
    functionName: "mctFromLeafValues",
    starterCode: `function mctFromLeafValues(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[6, 2, 4]], expected: 32, label: "[6,2,4]" },
      { input: [[1, 2, 3]], expected: 11, label: "[1,2,3]" },
      { input: [[4, 11]], expected: 44, label: "two elements" },
      { input: [[6, 2, 4, 8]], expected: 100, label: "four elements" },
    ],
  },
  {
    id: "greedy-minimum-number-taps",
    title: "Minimum Number of Taps",
    difficulty: "15-master-low",
    category: "Greedy",
    description:
      "There is a 1D garden of length n. Tap i can water the area [i - ranges[i], i + ranges[i]]. Return the minimum number of taps to water the whole garden [0, n], or -1 if impossible.",
    examples: [
      "minTaps(5, [3,4,1,1,0,0]) => 1",
      "minTaps(3, [0,0,0,0]) => -1",
    ],
    constraints: [
      "1 <= n <= 10^4",
      "ranges.length == n + 1",
      "0 <= ranges[i] <= 100",
    ],
    functionName: "minTaps",
    starterCode: `function minTaps(n, ranges) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, [3, 4, 1, 1, 0, 0]], expected: 1, label: "single tap" },
      { input: [3, [0, 0, 0, 0]], expected: -1, label: "impossible" },
      { input: [7, [1, 2, 1, 0, 2, 1, 0, 1]], expected: 3, label: "three taps" },
      { input: [1, [1, 0]], expected: 1, label: "minimal" },
    ],
  },
  {
    id: "greedy-max-profit-job-scheduling",
    title: "Maximum Profit in Job Scheduling",
    difficulty: "15-master-low",
    category: "Greedy",
    description:
      "Given startTime, endTime, and profit arrays for n jobs, find the maximum profit such that no two selected jobs overlap. A job ending at time X does not conflict with one starting at time X.",
    examples: [
      "jobScheduling([1,2,3,3], [3,4,5,6], [50,10,40,70]) => 120",
    ],
    constraints: [
      "1 <= startTime.length <= 5 * 10^4",
    ],
    functionName: "jobScheduling",
    starterCode: `function jobScheduling(startTime, endTime, profit) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 3], [3, 4, 5, 6], [50, 10, 40, 70]], expected: 120, label: "classic" },
      { input: [[1, 2, 3, 4, 6], [3, 5, 10, 6, 9], [20, 20, 100, 70, 60]], expected: 150, label: "larger" },
      { input: [[1, 1, 1], [2, 3, 4], [5, 6, 4]], expected: 6, label: "overlapping starts" },
      { input: [[1], [2], [50]], expected: 50, label: "single job" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 16-MASTER
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-reduce-1-to-n",
    title: "Minimum Operations to Reduce to One",
    difficulty: "16-master",
    category: "Greedy",
    description:
      "Given a positive integer n, apply the following operations: if n is even, divide by 2; if n is odd, either add 1 or subtract 1. Return the minimum number of operations to reduce n to 1.",
    examples: [
      "minOperationsToOne(8) => 3",
      "minOperationsToOne(7) => 4",
      "minOperationsToOne(15) => 5",
    ],
    constraints: ["1 <= n <= 2^31 - 1"],
    functionName: "minOperationsToOne",
    starterCode: `function minOperationsToOne(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [8], expected: 3, label: "8 -> 4 -> 2 -> 1" },
      { input: [7], expected: 4, label: "7 -> 8 -> 4 -> 2 -> 1" },
      { input: [15], expected: 5, label: "15" },
      { input: [1], expected: 0, label: "already 1" },
      { input: [3], expected: 2, label: "3 -> 2 -> 1" },
    ],
  },
  {
    id: "greedy-stamping-sequence",
    title: "Stamping the Sequence",
    difficulty: "16-master",
    category: "Greedy",
    description:
      "You want to form target using stamp. Initially you have a string of '?' characters the same length as target. In each turn, place the stamp over the sequence and replace every letter with the corresponding stamp letter. Return the sequence of stamp positions (in reverse order), or empty array if impossible. Maximum 10 * len(target) turns.",
    examples: [
      'stampSequence("abc", "ababc") => [0,2]',
    ],
    constraints: [
      "1 <= stamp.length <= target.length <= 1000",
    ],
    functionName: "stampSequence",
    starterCode: `function stampSequence(stamp, target) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "ababc"], expected: [0, 2], label: "basic" },
      { input: ["abca", "aabcaca"], expected: [3, 0, 1], label: "larger" },
      { input: ["a", "aaaa"], expected: [3, 2, 1, 0], label: "single char stamp" },
      { input: ["abc", "def"], expected: [], label: "impossible" },
    ],
  },
  {
    id: "greedy-earliest-full-bloom",
    title: "Earliest Possible Day of Full Bloom",
    difficulty: "16-master",
    category: "Greedy",
    description:
      "Given plantTime and growTime arrays for n seeds, you can only plant one seed per day (planting takes plantTime[i] consecutive days). After planting, a flower takes growTime[i] days to bloom. Return the earliest day all flowers bloom.",
    examples: [
      "earliestFullBloom([1,4,3], [2,3,1]) => 9",
      "earliestFullBloom([1,2,3,2], [2,1,2,1]) => 9",
    ],
    constraints: [
      "n == plantTime.length == growTime.length",
      "1 <= n <= 10^5",
    ],
    functionName: "earliestFullBloom",
    starterCode: `function earliestFullBloom(plantTime, growTime) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 4, 3], [2, 3, 1]], expected: 9, label: "classic" },
      { input: [[1, 2, 3, 2], [2, 1, 2, 1]], expected: 9, label: "four seeds" },
      { input: [[1], [1]], expected: 2, label: "single seed" },
      { input: [[1, 1], [5, 1]], expected: 6, label: "long grow" },
    ],
  },
  {
    id: "greedy-string-without-aaa-bbb",
    title: "String Without AAA or BBB",
    difficulty: "16-master",
    category: "Greedy",
    description:
      "Given two integers a and b, return any string of length a + b such that it contains exactly a 'a' letters and b 'b' letters, and does not contain 'aaa' or 'bbb' as a substring.",
    examples: [
      'strWithout3a3b(1, 2) => "bba"',
      'strWithout3a3b(4, 1) => "aabaa"',
    ],
    constraints: ["0 <= a, b <= 100", "a + b > 0"],
    functionName: "strWithout3a3b",
    starterCode: `function strWithout3a3b(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2], expected: "bba", label: "a=1, b=2" },
      { input: [4, 1], expected: "aabaa", label: "a=4, b=1" },
      { input: [1, 1], expected: "ab", label: "a=1, b=1" },
      { input: [0, 3], expected: "bbb", label: "only b" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-MASTER-PLUS
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-weighted-job-scheduling",
    title: "Weighted Job Scheduling",
    difficulty: "17-master-plus",
    category: "Greedy",
    description:
      "Given jobs as [start, end, weight], find the maximum weight subset of mutually compatible (non-overlapping) jobs. Uses greedy + binary search approach.",
    examples: [
      "weightedJobScheduling([[1,3,50],[2,5,20],[4,6,70],[6,7,60]]) => 180",
    ],
    constraints: [
      "1 <= jobs.length <= 10^5",
      "1 <= start < end <= 10^9",
      "1 <= weight <= 10^4",
    ],
    functionName: "weightedJobScheduling",
    starterCode: `function weightedJobScheduling(jobs) {\n  // jobs[i] = [start, end, weight]\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 3, 50], [2, 5, 20], [4, 6, 70], [6, 7, 60]]], expected: 180, label: "classic" },
      { input: [[[1, 2, 10], [2, 3, 20], [3, 4, 30]]], expected: 60, label: "chain" },
      { input: [[[1, 10, 100], [2, 3, 50], [4, 5, 50]]], expected: 100, label: "big vs two small" },
      { input: [[[1, 2, 5]]], expected: 5, label: "single job" },
    ],
  },
  {
    id: "greedy-optimal-file-merge",
    title: "Optimal File Merge Pattern",
    difficulty: "17-master-plus",
    category: "Greedy",
    description:
      "Given n sorted files of various sizes, merge them into a single file. The cost of merging two files is the sum of their sizes. Find the minimum total cost to merge all files. This is equivalent to optimal merge (like Huffman).",
    examples: [
      "optimalMerge([4,3,2,6]) => 29",
      "optimalMerge([2,3,4]) => 14",
    ],
    constraints: [
      "2 <= files.length <= 10^5",
      "1 <= files[i] <= 10^6",
    ],
    functionName: "optimalMerge",
    starterCode: `function optimalMerge(files) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 3, 2, 6]], expected: 29, label: "[4,3,2,6]" },
      { input: [[2, 3, 4]], expected: 14, label: "[2,3,4]" },
      { input: [[1, 1, 1, 1]], expected: 8, label: "all ones" },
      { input: [[10, 20]], expected: 30, label: "two files" },
      { input: [[5, 10, 20, 30, 30]], expected: 175, label: "five files" },
    ],
  },
  {
    id: "greedy-russian-doll-envelopes",
    title: "Russian Doll Envelopes",
    difficulty: "17-master-plus",
    category: "Greedy",
    description:
      "Given envelopes as [width, height], find the maximum number of envelopes you can Russian doll (put inside each other). An envelope fits inside another if both width and height are strictly less.",
    examples: [
      "maxEnvelopes([[5,4],[6,4],[6,7],[2,3]]) => 3",
    ],
    constraints: [
      "1 <= envelopes.length <= 10^5",
      "envelopes[i].length == 2",
    ],
    functionName: "maxEnvelopes",
    starterCode: `function maxEnvelopes(envelopes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[5, 4], [6, 4], [6, 7], [2, 3]]], expected: 3, label: "classic" },
      { input: [[[1, 1], [1, 1], [1, 1]]], expected: 1, label: "all same" },
      { input: [[[1, 1]]], expected: 1, label: "single" },
      { input: [[[1, 2], [2, 3], [3, 4], [4, 5]]], expected: 4, label: "all fit" },
    ],
  },
  {
    id: "greedy-split-into-fibonacci",
    title: "Split Array into Fibonacci Sequence",
    difficulty: "17-master-plus",
    category: "Greedy",
    description:
      "Given a string num of digits, split it into a Fibonacci-like sequence where each number is the sum of the two preceding ones. Each number must fit in a 32-bit signed integer. Return the sequence or empty array.",
    examples: [
      'splitFibonacci("1101111") => [11,0,11,11]',
      'splitFibonacci("112358130") => []',
      'splitFibonacci("0123") => []',
    ],
    constraints: [
      "1 <= num.length <= 200",
      "num contains only digits",
    ],
    functionName: "splitFibonacci",
    starterCode: `function splitFibonacci(num) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1101111"], expected: [11, 0, 11, 11], label: "valid split" },
      { input: ["112358130"], expected: [], label: "invalid" },
      { input: ["0123"], expected: [], label: "leading zero" },
      { input: ["123"], expected: [1, 2, 3], label: "simple" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 18-GRANDMASTER
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-matroids-intersection",
    title: "Matroid Scheduling Simulation",
    difficulty: "18-grandmaster",
    category: "Greedy",
    description:
      "Simulate a matroid-based greedy algorithm: Given tasks with weights and a feasibility function (tasks grouped by type, max k per type), find the maximum weight independent set. Tasks are [weight, type]. Given maxPerType limit, select tasks greedily by weight to maximize total weight.",
    examples: [
      'matroidSchedule([[10,"A"],[20,"A"],[15,"B"],[25,"B"],[5,"C"]], 1) => 60',
    ],
    constraints: [
      "1 <= tasks.length <= 10^4",
      "1 <= weight <= 10^6",
      "1 <= maxPerType <= tasks.length",
    ],
    functionName: "matroidSchedule",
    starterCode: `function matroidSchedule(tasks, maxPerType) {\n  // tasks[i] = [weight, type]\n  // Your code here\n}`,
    testCases: [
      { input: [[[10, "A"], [20, "A"], [15, "B"], [25, "B"], [5, "C"]], 1], expected: 50, label: "1 per type" },
      { input: [[[10, "A"], [20, "A"], [15, "B"], [25, "B"], [5, "C"]], 2], expected: 75, label: "2 per type" },
      { input: [[[100, "X"]], 1], expected: 100, label: "single task" },
      { input: [[[5, "A"], [5, "A"], [5, "A"]], 2], expected: 10, label: "limit 2 same type" },
    ],
  },
  {
    id: "greedy-min-cost-flights-k-stops",
    title: "Cheapest Flights Within K Stops",
    difficulty: "18-grandmaster",
    category: "Greedy",
    description:
      "There are n cities. Flights are given as [from, to, price]. Find the cheapest price from src to dst with at most k stops. Return -1 if no route exists.",
    examples: [
      "findCheapestPrice(4, [[0,1,100],[1,2,100],[2,0,100],[1,3,600],[2,3,200]], 0, 3, 1) => 700",
    ],
    constraints: [
      "1 <= n <= 100",
      "0 <= flights.length <= n * (n-1) / 2",
      "0 <= k <= n - 1",
    ],
    functionName: "findCheapestPrice",
    starterCode: `function findCheapestPrice(n, flights, src, dst, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, [[0, 1, 100], [1, 2, 100], [2, 0, 100], [1, 3, 600], [2, 3, 200]], 0, 3, 1], expected: 700, label: "1 stop" },
      { input: [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 1], expected: 200, label: "via stop is cheaper" },
      { input: [3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0], expected: 500, label: "direct only" },
      { input: [2, [], 0, 1, 0], expected: -1, label: "no flights" },
    ],
  },
  {
    id: "greedy-max-points-cards",
    title: "Maximum Points from Cards",
    difficulty: "18-grandmaster",
    category: "Greedy",
    description:
      "Given cardPoints and integer k, you can take k cards from the beginning or end of the array. Return the maximum score.",
    examples: [
      "maxScore([1,2,3,4,5,6,1], 3) => 12",
      "maxScore([2,2,2], 2) => 4",
    ],
    constraints: [
      "1 <= cardPoints.length <= 10^5",
      "1 <= cardPoints[i] <= 10^4",
      "1 <= k <= cardPoints.length",
    ],
    functionName: "maxScore",
    starterCode: `function maxScore(cardPoints, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 1], 3], expected: 12, label: "take from end" },
      { input: [[2, 2, 2], 2], expected: 4, label: "all same" },
      { input: [[9, 7, 7, 9, 7, 7, 9], 7], expected: 55, label: "take all" },
      { input: [[1, 100, 1], 1], expected: 1, label: "can only take edge" },
    ],
  },
  {
    id: "greedy-min-number-operations-sort",
    title: "Minimum Replacements to Sort Array",
    difficulty: "18-grandmaster",
    category: "Greedy",
    description:
      "Given a 0-indexed integer array, in one operation you can replace any element with any two elements that sum to it. Return the minimum number of operations to make the array sorted in non-decreasing order.",
    examples: [
      "minimumReplacement([3,9,3]) => 2",
      "minimumReplacement([1,2,3,4,5]) => 0",
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "1 <= nums[i] <= 10^9",
    ],
    functionName: "minimumReplacement",
    starterCode: `function minimumReplacement(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 9, 3]], expected: 2, label: "[3,9,3]" },
      { input: [[1, 2, 3, 4, 5]], expected: 0, label: "sorted" },
      { input: [[12, 9, 7, 6, 17, 19, 21]], expected: 6, label: "mixed" },
      { input: [[7, 6]], expected: 1, label: "two elements" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-LEGENDARY
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-secretary-problem",
    title: "Secretary Problem (Optimal Stopping)",
    difficulty: "19-legendary",
    category: "Greedy",
    description:
      "Simulate the secretary problem: Given n candidates with scores (presented one by one), use the optimal stopping rule (reject the first n/e candidates, then pick the next one better than all rejected). Return the index of the selected candidate (0-based), or n-1 if none selected.",
    examples: [
      "secretaryProblem([3,7,5,1,9,4,8,2,6,10]) => 4",
    ],
    constraints: [
      "1 <= scores.length <= 10^5",
      "All scores are distinct positive integers",
    ],
    functionName: "secretaryProblem",
    starterCode: `function secretaryProblem(scores) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 7, 5, 1, 9, 4, 8, 2, 6, 10]], expected: 4, label: "10 candidates" },
      { input: [[1]], expected: 0, label: "single candidate" },
      { input: [[5, 3]], expected: 1, label: "two candidates" },
      { input: [[1, 2, 3, 4, 5]], expected: 2, label: "ascending" },
    ],
  },
  {
    id: "greedy-ski-rental",
    title: "Ski Rental Problem",
    difficulty: "19-legendary",
    category: "Greedy",
    description:
      "The ski rental problem: renting costs r per day, buying costs b. You don't know how many days d you'll ski. The deterministic optimal strategy is to rent for b/r - 1 days then buy. Given r, b, and actual days d, compute the cost using the optimal online strategy vs optimal offline cost. Return [onlineCost, offlineCost].",
    examples: [
      "skiRental(10, 100, 15) => [190, 100]",
      "skiRental(10, 100, 5) => [50, 50]",
    ],
    constraints: [
      "1 <= r <= 1000",
      "1 <= b <= 10^6",
      "1 <= d <= 10^6",
    ],
    functionName: "skiRental",
    starterCode: `function skiRental(r, b, d) {\n  // Return [onlineCost, offlineCost]\n}`,
    testCases: [
      { input: [10, 100, 15], expected: [190, 100], label: "buy after 9 days" },
      { input: [10, 100, 5], expected: [50, 50], label: "only rent" },
      { input: [10, 100, 10], expected: [190, 100], label: "exactly at breakeven" },
      { input: [1, 10, 3], expected: [3, 3], label: "short trip" },
    ],
  },
  {
    id: "greedy-competitive-greedy-proof",
    title: "Greedy Exchange Argument Validator",
    difficulty: "19-legendary",
    category: "Greedy",
    description:
      "Given a set of items with two attributes [a, b], determine the optimal ordering using the exchange argument. Sort items to minimize the total weighted completion: sum of (a[i] * cumulative_b). Two items i,j: i before j is better if a[i]*b[j] < a[j]*b[i]. Return the minimum total cost.",
    examples: [
      "exchangeArgument([[3,2],[1,4],[2,3]]) => 21",
    ],
    constraints: [
      "1 <= items.length <= 10^5",
      "1 <= a[i], b[i] <= 10^6",
    ],
    functionName: "exchangeArgument",
    starterCode: `function exchangeArgument(items) {\n  // items[i] = [a, b]\n  // Your code here\n}`,
    testCases: [
      { input: [[[3, 2], [1, 4], [2, 3]]], expected: 21, label: "three items" },
      { input: [[[1, 1], [1, 1]]], expected: 3, label: "equal items" },
      { input: [[[5, 1]]], expected: 5, label: "single item" },
      { input: [[[2, 3], [3, 2], [4, 1], [1, 4]]], expected: 34, label: "four items" },
    ],
  },
  {
    id: "greedy-task-assignment-two-machines",
    title: "Two Machine Task Assignment",
    difficulty: "19-legendary",
    category: "Greedy",
    description:
      "Given n tasks with processing times on two machines [time_a, time_b], assign each task to one of two machines. The makespan is max(sum of assigned tasks on machine A, sum on machine B). Minimize the makespan using a greedy approach. Return the minimum makespan.",
    examples: [
      "twoMachineAssign([[3,5],[2,4],[7,1],[4,6]]) => 8",
    ],
    constraints: [
      "1 <= tasks.length <= 20",
      "1 <= time_a, time_b <= 100",
    ],
    functionName: "twoMachineAssign",
    starterCode: `function twoMachineAssign(tasks) {\n  // tasks[i] = [time_a, time_b], assign each to machine A or B\n  // Minimize makespan = max(sumA, sumB)\n}`,
    testCases: [
      { input: [[[3, 5], [2, 4], [7, 1], [4, 6]]], expected: 8, label: "four tasks" },
      { input: [[[1, 1]]], expected: 1, label: "single task" },
      { input: [[[5, 5], [5, 5]]], expected: 5, label: "equal tasks" },
      { input: [[[10, 1], [1, 10]]], expected: 10, label: "cross assign" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 20-IMPOSSIBLE
  // ══════════════════════════════════════════════════════
  {
    id: "greedy-online-caching",
    title: "Online Caching (k-Server Problem)",
    difficulty: "20-impossible",
    category: "Greedy",
    description:
      "Simulate an online caching problem: given a cache of size k and a sequence of page requests, implement the LFD (Longest Forward Distance) optimal offline algorithm. Return the number of cache misses. The LFD algorithm evicts the page whose next use is farthest in the future.",
    examples: [
      "onlineCaching([1,2,3,4,1,2,5,1,2,3,4,5], 3) => 9",
    ],
    constraints: [
      "1 <= requests.length <= 10^5",
      "1 <= k <= 1000",
      "1 <= requests[i] <= 10^4",
    ],
    functionName: "onlineCaching",
    starterCode: `function onlineCaching(requests, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3], expected: 9, label: "classic" },
      { input: [[1, 2, 1, 2], 2], expected: 2, label: "fits in cache" },
      { input: [[1, 2, 3, 1, 2, 3], 1], expected: 6, label: "cache size 1" },
      { input: [[1, 1, 1, 1], 1], expected: 1, label: "repeated page" },
    ],
  },
  {
    id: "greedy-min-cost-to-cut-stick",
    title: "Minimum Cost to Cut a Stick",
    difficulty: "20-impossible",
    category: "Greedy",
    description:
      "Given a wooden stick of length n and an array of cut positions, the cost of each cut is the length of the stick being cut. Return the minimum total cost of cuts. You can make cuts in any order.",
    examples: [
      "minCostCutStick(7, [1,3,4,5]) => 16",
      "minCostCutStick(9, [5,6,1,4,2]) => 22",
    ],
    constraints: [
      "2 <= n <= 10^6",
      "1 <= cuts.length <= min(n - 1, 100)",
    ],
    functionName: "minCostCutStick",
    starterCode: `function minCostCutStick(n, cuts) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, [1, 3, 4, 5]], expected: 16, label: "classic" },
      { input: [9, [5, 6, 1, 4, 2]], expected: 22, label: "five cuts" },
      { input: [4, [2]], expected: 4, label: "single cut" },
      { input: [10, [2, 4, 7]], expected: 20, label: "three cuts" },
    ],
  },
  {
    id: "greedy-max-total-beauty-gardens",
    title: "Maximum Total Beauty of Gardens",
    difficulty: "20-impossible",
    category: "Greedy",
    description:
      "Given flowers array, newFlowers to add, target threshold, full bonus, and partial bonus: a garden is 'full' if it has >= target flowers (earns full bonus), otherwise earns partial * min(flowers among all partial gardens). Maximize total beauty. Return the maximum beauty score.",
    examples: [
      "maximumBeauty([1,3,1,1], 7, 6, 12, 1) => 14",
    ],
    constraints: [
      "1 <= flowers.length <= 10^5",
      "1 <= flowers[i], target <= 10^5",
      "0 <= newFlowers <= 10^10",
    ],
    functionName: "maximumBeauty",
    starterCode: `function maximumBeauty(flowers, newFlowers, target, full, partial) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 1, 1], 7, 6, 12, 1], expected: 14, label: "classic" },
      { input: [[2, 4, 5, 3], 10, 5, 2, 6], expected: 30, label: "more flowers" },
      { input: [[1], 0, 1, 10, 5], expected: 10, label: "already full" },
      { input: [[5, 5, 5], 0, 10, 10, 1], expected: 5, label: "no new flowers" },
    ],
  },
  {
    id: "greedy-max-building-height",
    title: "Maximum Building Height",
    difficulty: "20-impossible",
    category: "Greedy",
    description:
      "There are n buildings in a line. Building 1 has height 0. The height difference between adjacent buildings is at most 1. Some buildings have height restrictions given as [id, maxHeight]. Return the maximum possible height of any building.",
    examples: [
      "maxBuilding(5, [[2,1],[4,1]]) => 2",
      "maxBuilding(6, []) => 5",
    ],
    constraints: [
      "2 <= n <= 10^9",
      "0 <= restrictions.length <= min(n - 1, 10^5)",
    ],
    functionName: "maxBuilding",
    starterCode: `function maxBuilding(n, restrictions) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, [[2, 1], [4, 1]]], expected: 2, label: "two restrictions" },
      { input: [6, []], expected: 5, label: "no restrictions" },
      { input: [10, [[5, 3], [2, 5], [7, 4], [10, 3]]], expected: 5, label: "four restrictions" },
      { input: [2, []], expected: 1, label: "two buildings" },
    ],
  },
];
