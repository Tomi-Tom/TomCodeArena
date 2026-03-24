import type { Challenge } from "./challenges";

export const bitChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1 – BEGINNER
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-check-even-odd",
    title: "Check Even or Odd",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return true if n is even and false if n is odd. Use bitwise operations instead of the modulo operator.",
    examples: ["isEven(4) => true", "isEven(7) => false"],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    functionName: "isEven",
    starterCode: `function isEven(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [4], expected: true, label: "isEven(4)" },
      { input: [7], expected: false, label: "isEven(7)" },
      { input: [0], expected: true, label: "isEven(0)" },
      { input: [-3], expected: false, label: "isEven(-3)" },
      { input: [1024], expected: true, label: "isEven(1024)" },
    ],
  },
  {
    id: "bit-get-bit",
    title: "Get Bit at Position",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n and a position p (0-indexed from the right), return the bit value (0 or 1) at that position.",
    examples: ["getBit(5, 0) => 1", "getBit(5, 1) => 0", "getBit(5, 2) => 1"],
    constraints: ["0 <= n <= 2^31 - 1", "0 <= p <= 30"],
    functionName: "getBit",
    starterCode: `function getBit(n, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 0], expected: 1, label: "getBit(5, 0)" },
      { input: [5, 1], expected: 0, label: "getBit(5, 1)" },
      { input: [5, 2], expected: 1, label: "getBit(5, 2)" },
      { input: [0, 0], expected: 0, label: "getBit(0, 0)" },
      { input: [255, 7], expected: 1, label: "getBit(255, 7)" },
    ],
  },
  {
    id: "bit-set-bit",
    title: "Set Bit at Position",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n and a position p (0-indexed from the right), set the bit at that position to 1 and return the result.",
    examples: ["setBit(5, 1) => 7", "setBit(0, 3) => 8"],
    constraints: ["0 <= n <= 2^31 - 1", "0 <= p <= 30"],
    functionName: "setBit",
    starterCode: `function setBit(n, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 1], expected: 7, label: "setBit(5, 1)" },
      { input: [0, 3], expected: 8, label: "setBit(0, 3)" },
      { input: [15, 2], expected: 15, label: "setBit(15, 2)" },
      { input: [0, 0], expected: 1, label: "setBit(0, 0)" },
    ],
  },
  {
    id: "bit-clear-bit",
    title: "Clear Bit at Position",
    difficulty: "1-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n and a position p (0-indexed from the right), clear (set to 0) the bit at that position and return the result.",
    examples: ["clearBit(7, 1) => 5", "clearBit(5, 0) => 4"],
    constraints: ["0 <= n <= 2^31 - 1", "0 <= p <= 30"],
    functionName: "clearBit",
    starterCode: `function clearBit(n, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, 1], expected: 5, label: "clearBit(7, 1)" },
      { input: [5, 0], expected: 4, label: "clearBit(5, 0)" },
      { input: [8, 3], expected: 0, label: "clearBit(8, 3)" },
      { input: [15, 0], expected: 14, label: "clearBit(15, 0)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2 – ELEMENTARY
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-count-set-bits",
    title: "Count Set Bits (Hamming Weight)",
    difficulty: "2-elementary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a non-negative integer n, return the number of 1-bits in its binary representation (also known as the Hamming weight).",
    examples: ["countBits(11) => 3", "countBits(128) => 1"],
    constraints: ["0 <= n <= 2^31 - 1"],
    functionName: "countBits",
    starterCode: `function countBits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [11], expected: 3, label: "countBits(11) – binary 1011" },
      { input: [128], expected: 1, label: "countBits(128)" },
      { input: [0], expected: 0, label: "countBits(0)" },
      { input: [255], expected: 8, label: "countBits(255)" },
      { input: [1023], expected: 10, label: "countBits(1023)" },
    ],
  },
  {
    id: "bit-power-of-two",
    title: "Power of Two",
    difficulty: "2-elementary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return true if it is a power of two. Use bitwise operations. A power of two has exactly one set bit.",
    examples: ["isPowerOfTwo(16) => true", "isPowerOfTwo(6) => false"],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    functionName: "isPowerOfTwo",
    starterCode: `function isPowerOfTwo(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: true, label: "isPowerOfTwo(1)" },
      { input: [16], expected: true, label: "isPowerOfTwo(16)" },
      { input: [6], expected: false, label: "isPowerOfTwo(6)" },
      { input: [0], expected: false, label: "isPowerOfTwo(0)" },
      { input: [-16], expected: false, label: "isPowerOfTwo(-16)" },
    ],
  },
  {
    id: "bit-toggle-bit",
    title: "Toggle Bit at Position",
    difficulty: "2-elementary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n and a position p (0-indexed from the right), toggle (flip) the bit at that position and return the result.",
    examples: ["toggleBit(5, 1) => 7", "toggleBit(7, 1) => 5"],
    constraints: ["0 <= n <= 2^31 - 1", "0 <= p <= 30"],
    functionName: "toggleBit",
    starterCode: `function toggleBit(n, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 1], expected: 7, label: "toggleBit(5, 1)" },
      { input: [7, 1], expected: 5, label: "toggleBit(7, 1)" },
      { input: [0, 0], expected: 1, label: "toggleBit(0, 0)" },
      { input: [1, 0], expected: 0, label: "toggleBit(1, 0)" },
    ],
  },
  {
    id: "bit-power-of-four",
    title: "Power of Four",
    difficulty: "2-elementary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return true if it is a power of four. Use bitwise operations. A power of four is a power of two whose only set bit is at an even position (0, 2, 4, ...).",
    examples: ["isPowerOfFour(16) => true", "isPowerOfFour(8) => false"],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    functionName: "isPowerOfFour",
    starterCode: `function isPowerOfFour(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: true, label: "isPowerOfFour(1)" },
      { input: [16], expected: true, label: "isPowerOfFour(16)" },
      { input: [8], expected: false, label: "isPowerOfFour(8)" },
      { input: [64], expected: true, label: "isPowerOfFour(64)" },
      { input: [0], expected: false, label: "isPowerOfFour(0)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 3 – NOVICE
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-hamming-distance",
    title: "Hamming Distance",
    difficulty: "3-novice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers x and y, return the Hamming distance between them. The Hamming distance is the number of positions at which the corresponding bits differ.",
    examples: ["hammingDistance(1, 4) => 2"],
    constraints: ["0 <= x, y <= 2^31 - 1"],
    functionName: "hammingDistance",
    starterCode: `function hammingDistance(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 4], expected: 2, label: "hammingDistance(1, 4)" },
      { input: [3, 1], expected: 1, label: "hammingDistance(3, 1)" },
      { input: [0, 0], expected: 0, label: "hammingDistance(0, 0)" },
      { input: [15, 0], expected: 4, label: "hammingDistance(15, 0)" },
    ],
  },
  {
    id: "bit-reverse-bits",
    title: "Reverse Bits",
    difficulty: "3-novice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Reverse the bits of a given 32-bit unsigned integer. Return the resulting unsigned integer.",
    examples: [
      "reverseBits(43261596) => 964176192",
      "reverseBits(4294967293) => 3221225471",
    ],
    constraints: ["Input is a 32-bit unsigned integer"],
    functionName: "reverseBits",
    starterCode: `function reverseBits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [43261596], expected: 964176192, label: "reverseBits(43261596)" },
      { input: [4294967293], expected: 3221225471, label: "reverseBits(4294967293)" },
      { input: [0], expected: 0, label: "reverseBits(0)" },
      { input: [1], expected: 2147483648, label: "reverseBits(1)" },
    ],
  },
  {
    id: "bit-number-complement",
    title: "Number Complement",
    difficulty: "3-novice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a positive integer n, return its complement. The complement flips all bits in the binary representation of n (only considering bits up to the highest set bit).",
    examples: ["findComplement(5) => 2", "findComplement(1) => 0"],
    constraints: ["1 <= n <= 2^31 - 1"],
    functionName: "findComplement",
    starterCode: `function findComplement(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: 2, label: "findComplement(5) – 101 -> 010" },
      { input: [1], expected: 0, label: "findComplement(1)" },
      { input: [7], expected: 0, label: "findComplement(7) – 111 -> 000" },
      { input: [10], expected: 5, label: "findComplement(10) – 1010 -> 0101" },
    ],
  },
  {
    id: "bit-missing-number",
    title: "Missing Number",
    difficulty: "3-novice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array nums containing n distinct numbers in the range [0, n], return the one number missing from the array. Use XOR for an O(1) space solution.",
    examples: ["missingNumber([3,0,1]) => 2", "missingNumber([0,1]) => 2"],
    constraints: ["n == nums.length", "0 <= nums[i] <= n", "All values are unique"],
    functionName: "missingNumber",
    starterCode: `function missingNumber(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 0, 1]], expected: 2, label: "missingNumber([3,0,1])" },
      { input: [[0, 1]], expected: 2, label: "missingNumber([0,1])" },
      { input: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8, label: "missingNumber([9,6,4,2,3,5,7,0,1])" },
      { input: [[0]], expected: 1, label: "missingNumber([0])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4 – APPRENTICE
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-single-number",
    title: "Single Number",
    difficulty: "4-apprentice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a non-empty array of integers where every element appears twice except for one, find that single one. Use XOR for O(n) time and O(1) space.",
    examples: ["singleNumber([2,2,1]) => 1", "singleNumber([4,1,2,1,2]) => 4"],
    constraints: ["1 <= nums.length <= 30000", "Each element appears exactly twice except one"],
    functionName: "singleNumber",
    starterCode: `function singleNumber(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 2, 1]], expected: 1, label: "singleNumber([2,2,1])" },
      { input: [[4, 1, 2, 1, 2]], expected: 4, label: "singleNumber([4,1,2,1,2])" },
      { input: [[1]], expected: 1, label: "singleNumber([1])" },
      { input: [[0, 1, 0]], expected: 1, label: "singleNumber([0,1,0])" },
    ],
  },
  {
    id: "bit-add-without-plus",
    title: "Add Without Plus Operator",
    difficulty: "4-apprentice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers a and b, return their sum without using the + or - operators. Use bitwise operations (XOR for sum without carry, AND + shift for carry).",
    examples: ["getSum(1, 2) => 3", "getSum(-2, 3) => 1"],
    constraints: ["-1000 <= a, b <= 1000"],
    functionName: "getSum",
    starterCode: `function getSum(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2], expected: 3, label: "getSum(1, 2)" },
      { input: [-2, 3], expected: 1, label: "getSum(-2, 3)" },
      { input: [0, 0], expected: 0, label: "getSum(0, 0)" },
      { input: [5, 5], expected: 10, label: "getSum(5, 5)" },
    ],
  },
  {
    id: "bit-swap-without-temp",
    title: "Swap Two Numbers Without Temp",
    difficulty: "4-apprentice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of two integers [a, b], swap them without using a temporary variable. Use XOR swap. Return [b, a].",
    examples: ["swapNumbers([1, 2]) => [2, 1]"],
    constraints: ["Array has exactly 2 elements"],
    functionName: "swapNumbers",
    starterCode: `function swapNumbers(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2]], expected: [2, 1], label: "swapNumbers([1, 2])" },
      { input: [[0, 5]], expected: [5, 0], label: "swapNumbers([0, 5])" },
      { input: [[3, 3]], expected: [3, 3], label: "swapNumbers([3, 3])" },
      { input: [[-1, 1]], expected: [1, -1], label: "swapNumbers([-1, 1])" },
    ],
  },
  {
    id: "bit-binary-gap",
    title: "Binary Gap",
    difficulty: "4-apprentice" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a positive integer n, find the longest distance between any two adjacent 1-bits in its binary representation. If there are fewer than two 1-bits, return 0.",
    examples: ["binaryGap(22) => 2", "binaryGap(8) => 0"],
    constraints: ["1 <= n <= 2^31 - 1"],
    functionName: "binaryGap",
    starterCode: `function binaryGap(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [22], expected: 2, label: "binaryGap(22) – 10110" },
      { input: [8], expected: 0, label: "binaryGap(8) – 1000" },
      { input: [5], expected: 2, label: "binaryGap(5) – 101" },
      { input: [6], expected: 1, label: "binaryGap(6) – 110" },
      { input: [1], expected: 0, label: "binaryGap(1)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 – COMPETENT
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-single-number-ii",
    title: "Single Number II",
    difficulty: "5-competent" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer array where every element appears three times except for one which appears exactly once, find the single element. Use bit manipulation for O(1) space.",
    examples: ["singleNumberII([2,2,3,2]) => 3", "singleNumberII([0,1,0,1,0,1,99]) => 99"],
    constraints: ["1 <= nums.length <= 30000", "Each element appears exactly three times except one"],
    functionName: "singleNumberII",
    starterCode: `function singleNumberII(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 2, 3, 2]], expected: 3, label: "singleNumberII([2,2,3,2])" },
      { input: [[0, 1, 0, 1, 0, 1, 99]], expected: 99, label: "singleNumberII([0,1,0,1,0,1,99])" },
      { input: [[1]], expected: 1, label: "singleNumberII([1])" },
      { input: [[30000, 500, 100, 30000, 100, 30000, 100]], expected: 500, label: "singleNumberII with 500" },
    ],
  },
  {
    id: "bit-single-number-iii",
    title: "Single Number III",
    difficulty: "5-competent" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer array where exactly two elements appear once and all other elements appear twice, find the two single elements. Return them in ascending order.",
    examples: ["singleNumberIII([1,2,1,3,2,5]) => [3,5]"],
    constraints: ["2 <= nums.length <= 30000"],
    functionName: "singleNumberIII",
    starterCode: `function singleNumberIII(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 1, 3, 2, 5]], expected: [3, 5], label: "singleNumberIII([1,2,1,3,2,5])" },
      { input: [[-1, 0]], expected: [-1, 0], label: "singleNumberIII([-1,0])" },
      { input: [[1, 2]], expected: [1, 2], label: "singleNumberIII([1,2])" },
      { input: [[3, 3, 7, 7, 10, 20]], expected: [10, 20], label: "singleNumberIII with 10,20" },
    ],
  },
  {
    id: "bit-counting-bits-array",
    title: "Counting Bits Array",
    difficulty: "5-competent" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return an array ans of length n + 1 such that for each i (0 <= i <= n), ans[i] is the number of 1-bits in the binary representation of i.",
    examples: ["countingBits(5) => [0,1,1,2,1,2]"],
    constraints: ["0 <= n <= 100000"],
    functionName: "countingBits",
    starterCode: `function countingBits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: [0, 1, 1, 2, 1, 2], label: "countingBits(5)" },
      { input: [2], expected: [0, 1, 1], label: "countingBits(2)" },
      { input: [0], expected: [0], label: "countingBits(0)" },
      { input: [8], expected: [0, 1, 1, 2, 1, 2, 2, 3, 1], label: "countingBits(8)" },
    ],
  },
  {
    id: "bit-gray-code",
    title: "Gray Code",
    difficulty: "5-competent" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return a Gray code sequence of n bits. A Gray code sequence starts at 0, and each successive value differs from the previous by exactly one bit. Return the sequence as an array of numbers.",
    examples: ["grayCode(2) => [0,1,3,2]"],
    constraints: ["1 <= n <= 16"],
    functionName: "grayCode",
    starterCode: `function grayCode(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: [0, 1, 3, 2], label: "grayCode(2)" },
      { input: [1], expected: [0, 1], label: "grayCode(1)" },
      { input: [3], expected: [0, 1, 3, 2, 6, 7, 5, 4], label: "grayCode(3)" },
      { input: [4], expected: [0, 1, 3, 2, 6, 7, 5, 4, 12, 13, 15, 14, 10, 11, 9, 8], label: "grayCode(4)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 6 – PROFICIENT
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-bitwise-and-range",
    title: "Bitwise AND of Numbers Range",
    difficulty: "6-proficient" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers left and right (left <= right), return the bitwise AND of all numbers in the range [left, right] inclusive.",
    examples: ["rangeBitwiseAnd(5, 7) => 4", "rangeBitwiseAnd(0, 0) => 0"],
    constraints: ["0 <= left <= right <= 2^31 - 1"],
    functionName: "rangeBitwiseAnd",
    starterCode: `function rangeBitwiseAnd(left, right) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 7], expected: 4, label: "rangeBitwiseAnd(5, 7)" },
      { input: [0, 0], expected: 0, label: "rangeBitwiseAnd(0, 0)" },
      { input: [1, 2147483647], expected: 0, label: "rangeBitwiseAnd(1, 2^31-1)" },
      { input: [12, 15], expected: 12, label: "rangeBitwiseAnd(12, 15)" },
    ],
  },
  {
    id: "bit-utf8-validation",
    title: "UTF-8 Validation",
    difficulty: "6-proficient" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of integers representing bytes, determine if it is a valid UTF-8 encoding. Each integer represents one byte (only the least significant 8 bits are used). A valid UTF-8 character is 1-4 bytes: 1-byte (0xxxxxxx), 2-byte (110xxxxx 10xxxxxx), 3-byte (1110xxxx 10xxxxxx 10xxxxxx), 4-byte (11110xxx 10xxxxxx 10xxxxxx 10xxxxxx).",
    examples: ["validUtf8([197, 130, 1]) => true", "validUtf8([235, 140, 4]) => false"],
    constraints: ["1 <= data.length <= 50000", "0 <= data[i] <= 255"],
    functionName: "validUtf8",
    starterCode: `function validUtf8(data) {\n  // Your code here\n}`,
    testCases: [
      { input: [[197, 130, 1]], expected: true, label: "validUtf8([197, 130, 1])" },
      { input: [[235, 140, 4]], expected: false, label: "validUtf8([235, 140, 4])" },
      { input: [[0]], expected: true, label: "validUtf8([0])" },
      { input: [[255]], expected: false, label: "validUtf8([255])" },
      { input: [[240, 162, 138, 147]], expected: true, label: "validUtf8 4-byte char" },
    ],
  },
  {
    id: "bit-reverse-each-byte",
    title: "Reverse Bits in Each Byte",
    difficulty: "6-proficient" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of bytes (integers 0-255), reverse the bits within each byte and return the resulting array.",
    examples: ["reverseBytes([1, 255, 128]) => [128, 255, 1]"],
    constraints: ["0 <= byte <= 255"],
    functionName: "reverseBytes",
    starterCode: `function reverseBytes(bytes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 255, 128]], expected: [128, 255, 1], label: "reverseBytes([1, 255, 128])" },
      { input: [[0]], expected: [0], label: "reverseBytes([0])" },
      { input: [[170]], expected: [85], label: "reverseBytes([170]) – 10101010 -> 01010101" },
      { input: [[3, 12]], expected: [192, 48], label: "reverseBytes([3, 12])" },
    ],
  },
  {
    id: "bit-decode-xored-array",
    title: "Decode XORed Array",
    difficulty: "6-proficient" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "There is a hidden array arr of n+1 integers. You are given the first element (first) and an encoded array where encoded[i] = arr[i] XOR arr[i+1]. Return the original array.",
    examples: ["decode([1,2,3], 1) => [1,0,2,1]"],
    constraints: ["1 <= encoded.length <= 10000", "0 <= encoded[i] <= 10^5"],
    functionName: "decode",
    starterCode: `function decode(encoded, first) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 1], expected: [1, 0, 2, 1], label: "decode([1,2,3], 1)" },
      { input: [[6, 2, 7, 3], 4], expected: [4, 2, 0, 7, 4], label: "decode([6,2,7,3], 4)" },
      { input: [[], 5], expected: [5], label: "decode([], 5)" },
      { input: [[0], 0], expected: [0, 0], label: "decode([0], 0)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 7 – SKILLED
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-subsets-bitmask",
    title: "Generate Subsets via Bitmask",
    difficulty: "7-skilled" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of distinct integers, return all possible subsets (power set) using bitmask enumeration. Return subsets sorted by size, then lexicographically.",
    examples: ["subsets([1,2,3]) => [[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]]"],
    constraints: ["1 <= nums.length <= 10", "All elements are distinct"],
    functionName: "subsets",
    starterCode: `function subsets(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]], label: "subsets([1,2,3])" },
      { input: [[0]], expected: [[], [0]], label: "subsets([0])" },
      { input: [[1, 2]], expected: [[], [1], [2], [1, 2]], label: "subsets([1,2])" },
      { input: [[5, 10]], expected: [[], [5], [10], [5, 10]], label: "subsets([5,10])" },
    ],
  },
  {
    id: "bit-xor-queries",
    title: "XOR Queries of a Subarray",
    difficulty: "7-skilled" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array arr and a list of queries where each query is [left, right], return the XOR of elements from index left to right inclusive for each query. Use prefix XOR for efficiency.",
    examples: ["xorQueries([1,3,4,8], [[0,1],[1,2],[0,3],[3,3]]) => [2,7,14,8]"],
    constraints: ["1 <= arr.length <= 30000", "1 <= queries.length <= 30000"],
    functionName: "xorQueries",
    starterCode: `function xorQueries(arr, queries) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 4, 8], [[0, 1], [1, 2], [0, 3], [3, 3]]], expected: [2, 7, 14, 8], label: "xorQueries basic" },
      { input: [[4, 8, 2, 10], [[2, 3], [1, 3], [0, 0], [0, 3]]], expected: [8, 0, 4, 0], label: "xorQueries set 2" },
      { input: [[5], [[0, 0]]], expected: [5], label: "xorQueries single" },
      { input: [[1, 1, 1], [[0, 2]]], expected: [1], label: "xorQueries all ones" },
    ],
  },
  {
    id: "bit-min-flips-or",
    title: "Minimum Flips to Make a OR b Equal c",
    difficulty: "7-skilled" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given three positive integers a, b, and c, return the minimum number of bit flips required so that (a OR b) == c. A flip changes a single bit from 0 to 1 or 1 to 0.",
    examples: ["minFlips(2, 6, 5) => 3", "minFlips(4, 2, 7) => 1"],
    constraints: ["1 <= a, b, c <= 10^9"],
    functionName: "minFlips",
    starterCode: `function minFlips(a, b, c) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 6, 5], expected: 3, label: "minFlips(2, 6, 5)" },
      { input: [4, 2, 7], expected: 1, label: "minFlips(4, 2, 7)" },
      { input: [1, 2, 3], expected: 0, label: "minFlips(1, 2, 3)" },
      { input: [8, 3, 5], expected: 3, label: "minFlips(8, 3, 5)" },
    ],
  },
  {
    id: "bit-total-hamming-distance",
    title: "Total Hamming Distance",
    difficulty: "7-skilled" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of integers, return the sum of Hamming distances between all pairs of numbers. Count bit-by-bit: for each bit position, count how many numbers have a 0 and how many have a 1, then multiply.",
    examples: ["totalHammingDistance([4, 14, 2]) => 6"],
    constraints: ["1 <= nums.length <= 10000", "0 <= nums[i] <= 10^9"],
    functionName: "totalHammingDistance",
    starterCode: `function totalHammingDistance(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 14, 2]], expected: 6, label: "totalHammingDistance([4, 14, 2])" },
      { input: [[4, 14, 4]], expected: 4, label: "totalHammingDistance([4, 14, 4])" },
      { input: [[0]], expected: 0, label: "totalHammingDistance([0])" },
      { input: [[1, 1, 1]], expected: 0, label: "totalHammingDistance([1,1,1])" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8 – ADVANCED BEGINNER
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-repeated-dna",
    title: "Repeated DNA Sequences",
    difficulty: "8-advanced-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a string s representing a DNA sequence (characters A, C, G, T), return all 10-letter-long substrings that occur more than once. Use bit encoding (2 bits per nucleotide) for efficient hashing.",
    examples: ['repeatedDna("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT") => ["AAAAACCCCC","CCCCCAAAAA"]'],
    constraints: ["1 <= s.length <= 100000", "s consists of A, C, G, T"],
    functionName: "repeatedDna",
    starterCode: `function repeatedDna(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"], expected: ["AAAAACCCCC", "CCCCCAAAAA"], label: "repeatedDna basic" },
      { input: ["AAAAAAAAAAAAA"], expected: ["AAAAAAAAAA"], label: "repeatedDna all A's" },
      { input: ["ACGTACGTAC"], expected: [], label: "repeatedDna no repeats" },
      { input: ["AAAAAAAAAAA"], expected: ["AAAAAAAAAA"], label: "repeatedDna 11 A's" },
    ],
  },
  {
    id: "bit-divide-two-integers",
    title: "Divide Two Integers (Bit Manipulation)",
    difficulty: "8-advanced-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers dividend and divisor, divide them without using multiplication, division, or mod operators. Return the quotient truncated toward zero. If the result overflows 32-bit signed integer range, return 2^31 - 1.",
    examples: ["divide(10, 3) => 3", "divide(7, -2) => -3"],
    constraints: ["-2^31 <= dividend, divisor <= 2^31 - 1", "divisor != 0"],
    functionName: "divide",
    starterCode: `function divide(dividend, divisor) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 3], expected: 3, label: "divide(10, 3)" },
      { input: [7, -2], expected: -3, label: "divide(7, -2)" },
      { input: [0, 1], expected: 0, label: "divide(0, 1)" },
      { input: [-2147483648, -1], expected: 2147483647, label: "divide overflow" },
      { input: [1, 1], expected: 1, label: "divide(1, 1)" },
    ],
  },
  {
    id: "bit-letter-case-permutation",
    title: "Letter Case Permutation",
    difficulty: "8-advanced-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a string s, generate all strings by toggling the case of each letter. Digits remain unchanged. Use bitmask to enumerate which letters to toggle. Return results sorted lexicographically.",
    examples: ['letterCasePermutation("a1b2") => ["A1B2","A1b2","a1B2","a1b2"]'],
    constraints: ["1 <= s.length <= 12", "s consists of letters and digits"],
    functionName: "letterCasePermutation",
    starterCode: `function letterCasePermutation(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a1b2"], expected: ["A1B2", "A1b2", "a1B2", "a1b2"], label: 'letterCasePermutation("a1b2")' },
      { input: ["3z4"], expected: ["3Z4", "3z4"], label: 'letterCasePermutation("3z4")' },
      { input: ["12"], expected: ["12"], label: 'letterCasePermutation("12")' },
      { input: ["a"], expected: ["A", "a"], label: 'letterCasePermutation("a")' },
    ],
  },
  {
    id: "bit-concatenation-xor",
    title: "Concatenation of Consecutive Binary Numbers",
    difficulty: "8-advanced-beginner" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer n, return the decimal value of the binary string formed by concatenating the binary representations of 1 to n in order, modulo 10^9 + 7.",
    examples: ["concatenatedBinary(3) => 27", "concatenatedBinary(12) => 505379714"],
    constraints: ["1 <= n <= 100000"],
    functionName: "concatenatedBinary",
    starterCode: `function concatenatedBinary(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "concatenatedBinary(1)" },
      { input: [3], expected: 27, label: "concatenatedBinary(3)" },
      { input: [12], expected: 505379714, label: "concatenatedBinary(12)" },
      { input: [4], expected: 220, label: "concatenatedBinary(4)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9 – INTERMEDIATE
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-max-xor-two",
    title: "Maximum XOR of Two Numbers in Array",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer array nums, return the maximum XOR of any two elements. Use a trie-based approach or bit-by-bit greedy with prefix sets.",
    examples: ["findMaxXor([3,10,5,25,2,8]) => 28"],
    constraints: ["1 <= nums.length <= 20000", "0 <= nums[i] <= 2^31 - 1"],
    functionName: "findMaxXor",
    starterCode: `function findMaxXor(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 10, 5, 25, 2, 8]], expected: 28, label: "findMaxXor([3,10,5,25,2,8])" },
      { input: [[14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]], expected: 127, label: "findMaxXor larger set" },
      { input: [[0]], expected: 0, label: "findMaxXor([0])" },
      { input: [[1, 2]], expected: 3, label: "findMaxXor([1,2])" },
    ],
  },
  {
    id: "bit-find-duplicate",
    title: "Find the Duplicate Number (XOR approach)",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of n+1 integers where each integer is in [1, n], find the one duplicate number using bit counting. For each bit position, count how many numbers in [1..n] have that bit set vs how many in the array have it set. If the array count exceeds the expected count, that bit is set in the duplicate.",
    examples: ["findDuplicate([1,3,4,2,2]) => 2"],
    constraints: ["1 <= n <= 100000", "nums.length == n+1", "Exactly one duplicate exists"],
    functionName: "findDuplicate",
    starterCode: `function findDuplicate(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 4, 2, 2]], expected: 2, label: "findDuplicate([1,3,4,2,2])" },
      { input: [[3, 1, 3, 4, 2]], expected: 3, label: "findDuplicate([3,1,3,4,2])" },
      { input: [[1, 1]], expected: 1, label: "findDuplicate([1,1])" },
      { input: [[2, 2, 2, 2, 2]], expected: 2, label: "findDuplicate all 2s" },
    ],
  },
  {
    id: "bit-flip-to-ones",
    title: "Minimum Number of Flips to Convert",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers a and b, return the number of bit flips needed to convert a to b. This is equivalent to the number of set bits in a XOR b.",
    examples: ["bitFlipsToConvert(29, 15) => 2"],
    constraints: ["0 <= a, b <= 2^31 - 1"],
    functionName: "bitFlipsToConvert",
    starterCode: `function bitFlipsToConvert(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [29, 15], expected: 2, label: "bitFlipsToConvert(29, 15)" },
      { input: [0, 0], expected: 0, label: "bitFlipsToConvert(0, 0)" },
      { input: [0, 255], expected: 8, label: "bitFlipsToConvert(0, 255)" },
      { input: [1, 2], expected: 2, label: "bitFlipsToConvert(1, 2)" },
    ],
  },
  {
    id: "bit-rightmost-diff",
    title: "Find Rightmost Differing Bit",
    difficulty: "9-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integers m and n, find the position (1-indexed from right) of the rightmost bit where they differ. If they are equal, return -1.",
    examples: ["rightmostDiff(11, 9) => 2", "rightmostDiff(52, 4) => 5"],
    constraints: ["0 <= m, n <= 2^31 - 1"],
    functionName: "rightmostDiff",
    starterCode: `function rightmostDiff(m, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [11, 9], expected: 2, label: "rightmostDiff(11, 9)" },
      { input: [52, 4], expected: 5, label: "rightmostDiff(52, 4)" },
      { input: [0, 0], expected: -1, label: "rightmostDiff(0, 0)" },
      { input: [1, 0], expected: 1, label: "rightmostDiff(1, 0)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 10 – UPPER INTERMEDIATE
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-longest-consecutive-ones",
    title: "Longest Consecutive 1s After One Flip",
    difficulty: "10-upper-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a binary integer n, find the length of the longest sequence of 1s you can create by flipping exactly one 0 bit to 1.",
    examples: ["longestOnesFlip(1775) => 8"],
    constraints: ["0 <= n <= 2^31 - 1"],
    functionName: "longestOnesFlip",
    starterCode: `function longestOnesFlip(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1775], expected: 8, label: "longestOnesFlip(1775) – 11011101111" },
      { input: [0], expected: 1, label: "longestOnesFlip(0)" },
      { input: [2147483647], expected: 31, label: "longestOnesFlip(2^31-1)" },
      { input: [15], expected: 5, label: "longestOnesFlip(15) – 1111" },
    ],
  },
  {
    id: "bit-next-power-of-two",
    title: "Next Higher Power of Two",
    difficulty: "10-upper-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a positive integer n, return the smallest power of two that is greater than or equal to n. Use bit manipulation (fill right bits, then add 1).",
    examples: ["nextPowerOfTwo(5) => 8", "nextPowerOfTwo(8) => 8"],
    constraints: ["1 <= n <= 2^30"],
    functionName: "nextPowerOfTwo",
    starterCode: `function nextPowerOfTwo(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: 8, label: "nextPowerOfTwo(5)" },
      { input: [8], expected: 8, label: "nextPowerOfTwo(8)" },
      { input: [1], expected: 1, label: "nextPowerOfTwo(1)" },
      { input: [17], expected: 32, label: "nextPowerOfTwo(17)" },
      { input: [1000], expected: 1024, label: "nextPowerOfTwo(1000)" },
    ],
  },
  {
    id: "bit-parity",
    title: "Compute Parity of a Number",
    difficulty: "10-upper-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Compute the parity of a 32-bit number. Parity is 1 if the number of set bits is odd, 0 if even. Use the XOR folding technique: XOR the top half with the bottom half, repeat until 1 bit remains.",
    examples: ["parity(7) => 1", "parity(3) => 0"],
    constraints: ["0 <= n <= 2^32 - 1"],
    functionName: "parity",
    starterCode: `function parity(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [7], expected: 1, label: "parity(7) – 111 has 3 bits" },
      { input: [3], expected: 0, label: "parity(3) – 11 has 2 bits" },
      { input: [0], expected: 0, label: "parity(0)" },
      { input: [255], expected: 0, label: "parity(255) – 8 bits set" },
      { input: [1], expected: 1, label: "parity(1)" },
    ],
  },
  {
    id: "bit-abs-without-branch",
    title: "Absolute Value Without Branching",
    difficulty: "10-upper-intermediate" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Compute the absolute value of a 32-bit signed integer without using any conditionals or a built-in absolute value function. Use the sign-bit trick: mask = n >> 31, result = (n + mask) ^ mask.",
    examples: ["absNoBranch(-5) => 5", "absNoBranch(3) => 3"],
    constraints: ["-2^31 + 1 <= n <= 2^31 - 1"],
    functionName: "absNoBranch",
    starterCode: `function absNoBranch(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [-5], expected: 5, label: "absNoBranch(-5)" },
      { input: [3], expected: 3, label: "absNoBranch(3)" },
      { input: [0], expected: 0, label: "absNoBranch(0)" },
      { input: [-1], expected: 1, label: "absNoBranch(-1)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 11 – SEASONED
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-max-product-word-lengths",
    title: "Maximum Product of Word Lengths",
    difficulty: "11-seasoned" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of strings, find the maximum product of lengths of two words that share no common letters. Use bitmask to represent which letters each word contains, then AND to check for common letters.",
    examples: ['maxProduct(["abcw","baz","foo","bar","xtfn","abcdef"]) => 16'],
    constraints: ["2 <= words.length <= 1000", "1 <= words[i].length <= 1000"],
    functionName: "maxProduct",
    starterCode: `function maxProduct(words) {\n  // Your code here\n}`,
    testCases: [
      { input: [["abcw", "baz", "foo", "bar", "xtfn", "abcdef"]], expected: 16, label: "maxProduct basic" },
      { input: [["a", "ab", "abc", "d", "cd", "bcd", "abcd"]], expected: 4, label: "maxProduct set 2" },
      { input: [["a", "aa", "aaa", "aaaa"]], expected: 0, label: "maxProduct all same letter" },
      { input: [["ab", "cd"]], expected: 4, label: "maxProduct two words" },
    ],
  },
  {
    id: "bit-count-pairs-xor-range",
    title: "Count Pairs With XOR in Range",
    difficulty: "11-seasoned" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers nums, and two integers low and high, return the number of pairs (i, j) where i < j and low <= (nums[i] XOR nums[j]) <= high.",
    examples: ["countPairsXor([1,4,2,7], 2, 6) => 6"],
    constraints: ["1 <= nums.length <= 2000", "0 <= nums[i] <= 20000", "1 <= low <= high <= 20000"],
    functionName: "countPairsXor",
    starterCode: `function countPairsXor(nums, low, high) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 4, 2, 7], 2, 6], expected: 6, label: "countPairsXor([1,4,2,7], 2, 6)" },
      { input: [[9, 8, 4, 2, 1], 5, 14], expected: 8, label: "countPairsXor set 2" },
      { input: [[1, 1], 0, 0], expected: 1, label: "countPairsXor equal elements" },
      { input: [[5], 1, 10], expected: 0, label: "countPairsXor single element" },
    ],
  },
  {
    id: "bit-circular-shift",
    title: "Circular Bit Shift",
    difficulty: "11-seasoned" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement both left and right circular (rotate) shifts on an n-bit number. Given an integer num, the bit width w, the direction ('left' or 'right'), and shift amount k, return the result of the circular shift.",
    examples: ["circularShift(13, 4, 'left', 1) => 11", "circularShift(13, 4, 'right', 1) => 14"],
    constraints: ["0 <= num < 2^w", "1 <= w <= 31", "0 <= k <= 100"],
    functionName: "circularShift",
    starterCode: `function circularShift(num, w, direction, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [13, 4, "left", 1], expected: 11, label: "circularShift left 1101->1011" },
      { input: [13, 4, "right", 1], expected: 14, label: "circularShift right 1101->1110" },
      { input: [1, 8, "left", 3], expected: 8, label: "circularShift 1 left 3 in 8 bits" },
      { input: [255, 8, "right", 4], expected: 255, label: "circularShift 11111111 right 4" },
    ],
  },
  {
    id: "bit-interleave",
    title: "Interleave Bits of Two Numbers",
    difficulty: "11-seasoned" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two 16-bit integers x and y, interleave their bits. The result alternates bits from x and y: bit 0 of x, bit 0 of y, bit 1 of x, bit 1 of y, etc. Return the 32-bit result.",
    examples: ["interleaveBits(5, 3) => 27"],
    constraints: ["0 <= x, y <= 65535"],
    functionName: "interleaveBits",
    starterCode: `function interleaveBits(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 3], expected: 27, label: "interleaveBits(5=101, 3=011) => 011011 = 27" },
      { input: [0, 0], expected: 0, label: "interleaveBits(0, 0)" },
      { input: [1, 0], expected: 1, label: "interleaveBits(1, 0)" },
      { input: [0, 1], expected: 2, label: "interleaveBits(0, 1)" },
      { input: [15, 15], expected: 255, label: "interleaveBits(15, 15)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12 – ADVANCED
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-min-xor-sum-pairs",
    title: "Minimum XOR Sum of Two Arrays",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integer arrays nums1 and nums2 of equal length n, pair each element from nums1 with a unique element from nums2 to minimize the sum of XOR values. Use bitmask DP. Return the minimum XOR sum.",
    examples: ["minXorSum([1,0,3], [5,3,4]) => 8"],
    constraints: ["1 <= n <= 14", "0 <= nums1[i], nums2[i] <= 10^7"],
    functionName: "minXorSum",
    starterCode: `function minXorSum(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 3], [5, 3, 4]], expected: 8, label: "minXorSum([1,0,3], [5,3,4])" },
      { input: [[1, 2], [2, 3]], expected: 2, label: "minXorSum([1,2], [2,3])" },
      { input: [[0], [0]], expected: 0, label: "minXorSum([0], [0])" },
      { input: [[5, 5], [5, 5]], expected: 0, label: "minXorSum identical" },
    ],
  },
  {
    id: "bit-all-subsets-of-mask",
    title: "Enumerate All Submasks",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a bitmask m, enumerate all submasks of m (all values s where s & m == s) in decreasing order, including 0. Return them as an array.",
    examples: ["enumSubmasks(5) => [5,4,1,0]"],
    constraints: ["0 <= m <= 1023"],
    functionName: "enumSubmasks",
    starterCode: `function enumSubmasks(m) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: [5, 4, 1, 0], label: "enumSubmasks(5=101)" },
      { input: [7], expected: [7, 6, 5, 4, 3, 2, 1, 0], label: "enumSubmasks(7=111)" },
      { input: [0], expected: [0], label: "enumSubmasks(0)" },
      { input: [8], expected: [8, 0], label: "enumSubmasks(8=1000)" },
    ],
  },
  {
    id: "bit-traveling-salesman",
    title: "Shortest Hamiltonian Path (Bitmask DP)",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an n x n distance matrix, find the minimum cost to visit all nodes exactly once starting from node 0. Use bitmask DP where dp[mask][i] = minimum cost to reach node i having visited the set of nodes indicated by mask.",
    examples: ["shortestPath([[0,10,15],[10,0,20],[15,20,0]]) => 25"],
    constraints: ["2 <= n <= 12", "Matrix is symmetric with non-negative entries"],
    functionName: "shortestPath",
    starterCode: `function shortestPath(dist) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 10, 15], [10, 0, 20], [15, 20, 0]]], expected: 25, label: "shortestPath 3 nodes" },
      { input: [[[0, 1], [1, 0]]], expected: 1, label: "shortestPath 2 nodes" },
      { input: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]], expected: 55, label: "shortestPath 4 nodes" },
      { input: [[[0, 5, 10], [5, 0, 3], [10, 3, 0]]], expected: 8, label: "shortestPath 3 nodes v2" },
    ],
  },
  {
    id: "bit-can-partition-k-subsets",
    title: "Partition to K Equal Sum Subsets (Bitmask)",
    difficulty: "12-advanced" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an integer array nums and an integer k, return true if it is possible to divide the array into k non-empty subsets whose sums are all equal. Use bitmask DP.",
    examples: ["canPartitionK([4,3,2,3,5,2,1], 4) => true"],
    constraints: ["1 <= k <= nums.length <= 16", "1 <= nums[i] <= 10000"],
    functionName: "canPartitionK",
    starterCode: `function canPartitionK(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[4, 3, 2, 3, 5, 2, 1], 4], expected: true, label: "canPartitionK basic" },
      { input: [[1, 2, 3, 4], 3], expected: false, label: "canPartitionK impossible" },
      { input: [[2, 2, 2, 2, 3, 4, 5], 4], expected: false, label: "canPartitionK uneven" },
      { input: [[1, 1, 1, 1], 2], expected: true, label: "canPartitionK simple" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13 – EXPERT
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-max-xor-subarray",
    title: "Maximum XOR Subarray",
    difficulty: "13-expert" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of integers, find the maximum XOR of any contiguous subarray. Use prefix XOR combined with a trie or linear basis approach.",
    examples: ["maxXorSubarray([1, 2, 3, 4]) => 7"],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i] <= 10^9"],
    functionName: "maxXorSubarray",
    starterCode: `function maxXorSubarray(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: 7, label: "maxXorSubarray([1,2,3,4])" },
      { input: [[8, 1, 2]], expected: 11, label: "maxXorSubarray([8,1,2])" },
      { input: [[5]], expected: 5, label: "maxXorSubarray([5])" },
      { input: [[0, 0, 0]], expected: 0, label: "maxXorSubarray all zeros" },
    ],
  },
  {
    id: "bit-count-triplets-xor-zero",
    title: "Count Triplets With XOR Equal to Zero",
    difficulty: "13-expert" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array arr, count the number of triplets (i, j, k) where 0 <= i < j <= k < arr.length and the XOR of elements from index i to k is 0. When prefix[i] == prefix[k+1], any j in (i, k] works, contributing (k - i) triplets.",
    examples: ["countTriplets([2, 3, 1, 6, 7]) => 4"],
    constraints: ["1 <= arr.length <= 300", "1 <= arr[i] <= 10^8"],
    functionName: "countTriplets",
    starterCode: `function countTriplets(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 1, 6, 7]], expected: 4, label: "countTriplets([2,3,1,6,7])" },
      { input: [[1, 1, 1, 1, 1]], expected: 10, label: "countTriplets all 1s" },
      { input: [[7]], expected: 0, label: "countTriplets single" },
      { input: [[1, 2]], expected: 0, label: "countTriplets([1,2])" },
    ],
  },
  {
    id: "bit-flip-matrix",
    title: "Score After Flipping Matrix",
    difficulty: "13-expert" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an m x n binary matrix, you can toggle any row or column (flip all bits). Maximize the sum when each row is interpreted as a binary number. Greedy: ensure all first-column bits are 1 (flip rows), then for each column maximize the count of 1s (flip column if more 0s).",
    examples: ["matrixScore([[0,0,1,1],[1,0,1,0],[1,1,0,0]]) => 39"],
    constraints: ["1 <= m, n <= 20"],
    functionName: "matrixScore",
    starterCode: `function matrixScore(grid) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0, 1, 1], [1, 0, 1, 0], [1, 1, 0, 0]]], expected: 39, label: "matrixScore basic" },
      { input: [[[0]]], expected: 1, label: "matrixScore single" },
      { input: [[[1, 1], [1, 1]]], expected: 6, label: "matrixScore all ones" },
      { input: [[[0, 1], [1, 0]]], expected: 6, label: "matrixScore 2x2" },
    ],
  },
  {
    id: "bit-maximum-and-pair",
    title: "Maximum AND of Array After Choosing K Elements",
    difficulty: "13-expert" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers and an integer k, choose exactly k elements to maximize their bitwise AND. Build the answer greedily from the most significant bit: try setting each bit and check if at least k elements have all the chosen bits set.",
    examples: ["maxAndK([7, 5, 3, 1], 2) => 5"],
    constraints: ["1 <= k <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1"],
    functionName: "maxAndK",
    starterCode: `function maxAndK(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 5, 3, 1], 2], expected: 5, label: "maxAndK([7,5,3,1], 2)" },
      { input: [[15, 14, 12, 8], 3], expected: 12, label: "maxAndK([15,14,12,8], 3)" },
      { input: [[1, 2, 4, 8], 1], expected: 8, label: "maxAndK pick single max" },
      { input: [[3, 3, 3], 3], expected: 3, label: "maxAndK all same" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 14 – SENIOR
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-find-kth-smallest-xor",
    title: "Kth Smallest XOR Coordinate Value",
    difficulty: "14-senior" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a 2D matrix, compute the XOR of all elements from (0,0) to (i,j) for every cell. Return the kth smallest value among all such XOR values (1-indexed). Use 2D prefix XOR.",
    examples: ["kthSmallestXor([[5,2],[1,6]], 1) => 0"],
    constraints: ["1 <= m, n <= 200", "1 <= k <= m*n", "0 <= matrix[i][j] <= 10^6"],
    functionName: "kthSmallestXor",
    starterCode: `function kthSmallestXor(matrix, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[5, 2], [1, 6]], 1], expected: 0, label: "kthSmallestXor basic k=1" },
      { input: [[[5, 2], [1, 6]], 2], expected: 2, label: "kthSmallestXor basic k=2" },
      { input: [[[5, 2], [1, 6]], 4], expected: 7, label: "kthSmallestXor basic k=4" },
      { input: [[[0]], 1], expected: 0, label: "kthSmallestXor single" },
    ],
  },
  {
    id: "bit-minimize-xor",
    title: "Minimize XOR",
    difficulty: "14-senior" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two positive integers num1 and num2, find the positive integer x such that x has the same number of set bits as num2, and the value x XOR num1 is minimized. Return x.",
    examples: ["minimizeXor(3, 5) => 3", "minimizeXor(1, 12) => 3"],
    constraints: ["1 <= num1, num2 <= 10^9"],
    functionName: "minimizeXor",
    starterCode: `function minimizeXor(num1, num2) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 5], expected: 3, label: "minimizeXor(3, 5)" },
      { input: [1, 12], expected: 3, label: "minimizeXor(1, 12)" },
      { input: [25, 72], expected: 24, label: "minimizeXor(25, 72)" },
      { input: [7, 1], expected: 4, label: "minimizeXor(7, 1)" },
    ],
  },
  {
    id: "bit-xor-all-pairings",
    title: "Bitwise XOR of All Pairings",
    difficulty: "14-senior" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given two integer arrays nums1 and nums2, consider every pair (nums1[i], nums2[j]) and XOR them. Return the XOR of all such results. Key insight: each element of nums1 is XORed with all elements of nums2, so it appears len(nums2) times.",
    examples: ["xorAllPairings([2,1,3], [10,2,5,0]) => 13"],
    constraints: ["1 <= nums1.length, nums2.length <= 100000", "0 <= nums[i] <= 10^9"],
    functionName: "xorAllPairings",
    starterCode: `function xorAllPairings(nums1, nums2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 1, 3], [10, 2, 5, 0]], expected: 13, label: "xorAllPairings basic" },
      { input: [[1, 2], [3, 4]], expected: 0, label: "xorAllPairings even lengths" },
      { input: [[0], [0]], expected: 0, label: "xorAllPairings zeros" },
      { input: [[5], [1, 2, 3]], expected: 4, label: "xorAllPairings single + three" },
    ],
  },
  {
    id: "bit-closest-integer-same-weight",
    title: "Closest Integer With Same Weight",
    difficulty: "14-senior" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "The weight of a non-negative integer is the number of set bits. Given a positive integer n, return the closest integer (could be larger or smaller) that has the same weight. Swap the two rightmost consecutive bits that differ.",
    examples: ["closestSameWeight(6) => 5", "closestSameWeight(7) => 11"],
    constraints: ["1 <= n <= 2^30 - 1", "n is not 0 and not all 1s up to 31 bits"],
    functionName: "closestSameWeight",
    starterCode: `function closestSameWeight(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [6], expected: 5, label: "closestSameWeight(6=110) => 5=101" },
      { input: [7], expected: 11, label: "closestSameWeight(7=111) => 11=1011" },
      { input: [8], expected: 4, label: "closestSameWeight(8=1000) => 4=0100" },
      { input: [1], expected: 2, label: "closestSameWeight(1) => 2" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 15 – SPECIALIST
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-fenwick-tree",
    title: "Binary Indexed Tree (Fenwick Tree)",
    difficulty: "15-specialist" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement a Binary Indexed Tree (Fenwick Tree) that supports two operations: update(i, delta) to add delta to element at index i, and query(i) to get the prefix sum from index 1 to i. Given an array and a list of operations, return the results of all query operations.",
    examples: ["fenwick([1,3,5], [['update',1,2],['query',2],['query',3]]) => [6,11]"],
    constraints: ["1 <= arr.length <= 100000", "Operations are 'update' or 'query'"],
    functionName: "fenwick",
    starterCode: `function fenwick(arr, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5], [["update", 1, 2], ["query", 2], ["query", 3]]], expected: [6, 11], label: "fenwick basic" },
      { input: [[0, 0, 0], [["update", 1, 5], ["query", 1], ["update", 2, 3], ["query", 2]]], expected: [5, 8], label: "fenwick zeros" },
      { input: [[1, 2, 3, 4, 5], [["query", 5]]], expected: [15], label: "fenwick full sum" },
      { input: [[10], [["query", 1], ["update", 1, -3], ["query", 1]]], expected: [10, 7], label: "fenwick single element" },
    ],
  },
  {
    id: "bit-max-xor-with-element",
    title: "Maximum XOR With an Element From Array",
    difficulty: "15-specialist" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array nums and queries of the form [xi, mi], answer each query: find the maximum XOR of xi with any element in nums that is <= mi. Return -1 if no such element exists. Sort nums and process queries offline with a trie.",
    examples: ["maxXorQueries([0,1,2,3,4], [[3,1],[1,3],[5,6]]) => [3,3,7]"],
    constraints: ["1 <= nums.length <= 100000", "1 <= queries.length <= 100000"],
    functionName: "maxXorQueries",
    starterCode: `function maxXorQueries(nums, queries) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 1, 2, 3, 4], [[3, 1], [1, 3], [5, 6]]], expected: [3, 3, 7], label: "maxXorQueries basic" },
      { input: [[5, 2, 4, 6, 6, 3], [[12, 4], [8, 1], [6, 3]]], expected: [15, 11, 5], label: "maxXorQueries set 2" },
      { input: [[1], [[1, 0]]], expected: [-1], label: "maxXorQueries no valid element" },
      { input: [[0], [[0, 0]]], expected: [0], label: "maxXorQueries zero" },
    ],
  },
  {
    id: "bit-subset-sum-bitmask",
    title: "Sum Over Subsets (SOS) DP",
    difficulty: "15-specialist" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array f of size 2^n (indexed 0 to 2^n - 1), compute for each mask the sum of f[sub] over all submasks sub of mask. This is the classic Sum Over Subsets DP. Return the resulting array.",
    examples: ["sosDp([1,2,3,4]) => [1,3,4,10]"],
    constraints: ["n <= 16", "f.length == 2^n"],
    functionName: "sosDp",
    starterCode: `function sosDp(f) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [1, 3, 4, 10], label: "sosDp 2-bit" },
      { input: [[5, 3]], expected: [5, 8], label: "sosDp 1-bit" },
      { input: [[1]], expected: [1], label: "sosDp 0-bit" },
      { input: [[1, 0, 0, 0, 0, 0, 0, 0]], expected: [1, 1, 1, 1, 1, 1, 1, 1], label: "sosDp 3-bit only f[0]" },
    ],
  },
  {
    id: "bit-broken-calculator",
    title: "Broken Calculator (Bit Greedy)",
    difficulty: "15-specialist" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "A broken calculator starts at startValue. You can multiply by 2 or subtract 1. Return the minimum operations to reach target. Work backwards: if target is odd, add 1; if target > startValue and even, divide by 2; otherwise add the difference.",
    examples: ["brokenCalc(2, 3) => 2", "brokenCalc(5, 8) => 2"],
    constraints: ["1 <= startValue, target <= 10^9"],
    functionName: "brokenCalc",
    starterCode: `function brokenCalc(startValue, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 3], expected: 2, label: "brokenCalc(2, 3)" },
      { input: [5, 8], expected: 2, label: "brokenCalc(5, 8)" },
      { input: [3, 10], expected: 3, label: "brokenCalc(3, 10)" },
      { input: [1, 1000000000], expected: 39, label: "brokenCalc large target" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16 – MASTER
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-xor-basis",
    title: "XOR Basis (Linear Algebra over GF(2))",
    difficulty: "16-master" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Build a XOR basis (linear basis over GF(2)) from an array of integers. The basis stores the minimal set of values such that any XOR-reachable value can be produced. Return the basis values sorted in descending order (excluding zeros).",
    examples: ["xorBasis([3, 5, 6]) => [6, 3]"],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1"],
    functionName: "xorBasis",
    starterCode: `function xorBasis(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 5, 6]], expected: [6, 3], label: "xorBasis([3,5,6])" },
      { input: [[1, 2, 4]], expected: [4, 2, 1], label: "xorBasis independent" },
      { input: [[7, 7, 7]], expected: [7], label: "xorBasis duplicates" },
      { input: [[1, 3]], expected: [3], label: "xorBasis([1,3]) => reduced" },
    ],
  },
  {
    id: "bit-max-xor-basis",
    title: "Maximum XOR From Basis",
    difficulty: "16-master" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers, find the maximum XOR that can be formed by selecting any subset of the array. Build a XOR basis, then greedily XOR basis elements from highest to lowest bit.",
    examples: ["maxXorBasis([3, 5, 6, 2]) => 7"],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1"],
    functionName: "maxXorBasis",
    starterCode: `function maxXorBasis(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 5, 6, 2]], expected: 7, label: "maxXorBasis([3,5,6,2])" },
      { input: [[1, 2, 4]], expected: 7, label: "maxXorBasis powers of two" },
      { input: [[10, 20, 30]], expected: 30, label: "maxXorBasis([10,20,30])" },
      { input: [[0, 0, 0]], expected: 0, label: "maxXorBasis all zeros" },
    ],
  },
  {
    id: "bit-count-xor-reachable",
    title: "Count Distinct XOR-Reachable Values",
    difficulty: "16-master" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers, count how many distinct values can be formed by XORing any subset of the array (including the empty subset which gives 0). This equals 2^(rank of XOR basis).",
    examples: ["countXorReachable([1, 2, 3]) => 4"],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1"],
    functionName: "countXorReachable",
    starterCode: `function countXorReachable(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: 4, label: "countXorReachable([1,2,3])" },
      { input: [[1, 2, 4]], expected: 8, label: "countXorReachable independent" },
      { input: [[5, 5]], expected: 2, label: "countXorReachable duplicates" },
      { input: [[0]], expected: 1, label: "countXorReachable([0])" },
    ],
  },
  {
    id: "bit-parallel-popcount",
    title: "Parallel Bit Count (SWAR)",
    difficulty: "16-master" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement the population count (number of set bits) of a 32-bit integer using the SWAR (SIMD Within A Register) technique. Use the classic sequence: group pairs, nibbles, bytes, then accumulate. Do NOT use a loop that checks one bit at a time.",
    examples: ["swarPopcount(255) => 8", "swarPopcount(0) => 0"],
    constraints: ["0 <= n <= 2^32 - 1"],
    functionName: "swarPopcount",
    starterCode: `function swarPopcount(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [255], expected: 8, label: "swarPopcount(255)" },
      { input: [0], expected: 0, label: "swarPopcount(0)" },
      { input: [4294967295], expected: 32, label: "swarPopcount(2^32-1)" },
      { input: [2863311530], expected: 16, label: "swarPopcount(0xAAAAAAAA)" },
      { input: [1], expected: 1, label: "swarPopcount(1)" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 17 – GRANDMASTER
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-parallel-prefix-xor",
    title: "Bit-Parallel Prefix XOR",
    difficulty: "17-grandmaster" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers, compute the prefix XOR array where prefixXor[i] = nums[0] ^ nums[1] ^ ... ^ nums[i]. Then, using the prefix XOR, answer range XOR queries. Given queries [l, r], return the XOR of nums[l..r].",
    examples: ["prefixXorQuery([1,2,3,4], [[0,3],[1,2]]) => [4,1]"],
    constraints: ["1 <= nums.length <= 100000"],
    functionName: "prefixXorQuery",
    starterCode: `function prefixXorQuery(nums, queries) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], [[0, 3], [1, 2]]], expected: [4, 1], label: "prefixXorQuery basic" },
      { input: [[5], [[0, 0]]], expected: [5], label: "prefixXorQuery single" },
      { input: [[7, 7, 7], [[0, 1], [0, 2], [1, 2]]], expected: [0, 7, 0], label: "prefixXorQuery sevens" },
      { input: [[1, 1, 1, 1], [[0, 3]]], expected: [0], label: "prefixXorQuery all ones" },
    ],
  },
  {
    id: "bit-simd-add-bytes",
    title: "SIMD-Style Parallel Byte Addition",
    difficulty: "17-grandmaster" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Simulate SIMD parallel byte addition. Given two 32-bit integers where each contains 4 packed bytes (byte 0 in bits 0-7, byte 1 in bits 8-15, etc.), add corresponding bytes with saturation at 255 (if sum > 255, clamp to 255). Return the result as a 32-bit integer.",
    examples: ["simdAddSat(0x01020304, 0x050607FF) => 0x06080AFF"],
    constraints: ["0 <= a, b <= 0xFFFFFFFF"],
    functionName: "simdAddSat",
    starterCode: `function simdAddSat(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [16909060, 84281343], expected: 101124351, label: "simdAddSat basic" },
      { input: [0, 0], expected: 0, label: "simdAddSat zeros" },
      { input: [4294967295, 1], expected: 4294967295, label: "simdAddSat all 0xFF + 1 saturates" },
      { input: [16843009, 16843009], expected: 33686018, label: "simdAddSat 0x01010101 + 0x01010101" },
    ],
  },
  {
    id: "bit-bitboard-rook-attacks",
    title: "Bitboard Rook Attack Mask",
    difficulty: "17-grandmaster" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "In chess bitboard representation, a board is a 64-bit number where each bit represents a square (bit 0 = a1, bit 7 = h1, bit 56 = a8, bit 63 = h8). Given a rook position (0-63) and an occupancy bitboard (as array of two 32-bit ints [lo, hi]), compute the squares the rook can attack (sliding in 4 directions, stopping at the first occupied square inclusive). Return as [lo, hi].",
    examples: ["rookAttacks(28, [0, 0]) => [286335504, 286331153]"],
    constraints: ["0 <= pos <= 63", "Occupancy is a pair of 32-bit integers [lo, hi]"],
    functionName: "rookAttacks",
    starterCode: `function rookAttacks(pos, occupancy) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, [0, 0]], expected: [16843006, 16843009], label: "rookAttacks corner a1 empty board" },
      { input: [0, [2, 0]], expected: [2, 0], label: "rookAttacks a1 blocked at b1" },
      { input: [63, [0, 0]], expected: [2155905152, 2139062143], label: "rookAttacks corner h8 empty" },
      { input: [27, [0, 0]], expected: [2155905032, 134744072], label: "rookAttacks d4 empty" },
    ],
  },
  {
    id: "bit-gf2-matrix-mult",
    title: "Matrix Multiplication over GF(2)",
    difficulty: "17-grandmaster" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Multiply two n x n binary matrices over GF(2) (where addition is XOR and multiplication is AND). Each matrix is represented as an array of n integers where the j-th bit of the i-th integer is the value at row i, column j. Return the product matrix in the same format.",
    examples: ["gf2MatMul([3, 1], [1, 2]) => [3, 1]"],
    constraints: ["1 <= n <= 30"],
    functionName: "gf2MatMul",
    starterCode: `function gf2MatMul(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1], [1, 2]], expected: [3, 1], label: "gf2MatMul 2x2" },
      { input: [[1], [1]], expected: [1], label: "gf2MatMul 1x1 identity" },
      { input: [[7, 5, 3], [1, 2, 4]], expected: [7, 5, 3], label: "gf2MatMul 3x3 times identity" },
      { input: [[0, 0], [0, 0]], expected: [0, 0], label: "gf2MatMul zeros" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18 – LEGENDARY
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-fenwick-2d",
    title: "2D Fenwick Tree (Binary Indexed Tree 2D)",
    difficulty: "18-legendary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement a 2D Binary Indexed Tree (Fenwick Tree) that supports point updates and rectangle sum queries. Given a 2D array and operations, process them and return results of all query operations. Operations: update(r, c, delta) adds delta to cell (r,c); query(r1, c1, r2, c2) returns sum of rectangle.",
    examples: ["fenwick2d([[1,2],[3,4]], [['query',1,1,2,2],['update',1,1,5],['query',1,1,1,1]]) => [10,6]"],
    constraints: ["1 <= rows, cols <= 200"],
    functionName: "fenwick2d",
    starterCode: `function fenwick2d(matrix, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [["query", 1, 1, 2, 2], ["update", 1, 1, 5], ["query", 1, 1, 1, 1]]], expected: [10, 6], label: "fenwick2d basic" },
      { input: [[[0]], [["update", 1, 1, 3], ["query", 1, 1, 1, 1]]], expected: [3], label: "fenwick2d single cell" },
      { input: [[[1, 1, 1], [1, 1, 1], [1, 1, 1]], [["query", 1, 1, 3, 3]]], expected: [9], label: "fenwick2d 3x3 all ones" },
      { input: [[[5, 10], [15, 20]], [["query", 1, 2, 2, 2]]], expected: [30], label: "fenwick2d column query" },
    ],
  },
  {
    id: "bit-xor-linked-list",
    title: "XOR Linked List Simulation",
    difficulty: "18-legendary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "An XOR linked list stores the XOR of previous and next node addresses instead of separate pointers. Simulate this with array indices: each node stores prevIndex XOR nextIndex. Implement insert at end and traverse forward. Given a sequence of values to insert, return the traversal order.",
    examples: ["xorLinkedList([1, 2, 3, 4]) => [1, 2, 3, 4]"],
    constraints: ["1 <= values.length <= 10000"],
    functionName: "xorLinkedList",
    starterCode: `function xorLinkedList(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [1, 2, 3, 4], label: "xorLinkedList basic" },
      { input: [[42]], expected: [42], label: "xorLinkedList single" },
      { input: [[5, 10, 15]], expected: [5, 10, 15], label: "xorLinkedList three" },
      { input: [[1, 1, 1, 1]], expected: [1, 1, 1, 1], label: "xorLinkedList duplicates" },
    ],
  },
  {
    id: "bit-gray-to-binary",
    title: "Gray Code to Binary Converter",
    difficulty: "18-legendary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a Gray code value (as an integer), convert it to the standard binary representation. The MSB stays the same; each subsequent bit is XOR of the Gray bit and the previously computed binary bit. Implement this efficiently using right-shift XOR cascade.",
    examples: ["grayToBinary(6) => 4", "grayToBinary(15) => 10"],
    constraints: ["0 <= gray <= 2^31 - 1"],
    functionName: "grayToBinary",
    starterCode: `function grayToBinary(gray) {\n  // Your code here\n}`,
    testCases: [
      { input: [6], expected: 4, label: "grayToBinary(6) – 110 -> 100" },
      { input: [15], expected: 10, label: "grayToBinary(15) – 1111 -> 1010" },
      { input: [0], expected: 0, label: "grayToBinary(0)" },
      { input: [1], expected: 1, label: "grayToBinary(1)" },
      { input: [13], expected: 9, label: "grayToBinary(13)" },
    ],
  },
  {
    id: "bit-max-and-subarray",
    title: "Maximum AND Value of Subarray of Length K",
    difficulty: "18-legendary" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers and an integer k, find the maximum bitwise AND of any contiguous subarray of length k. Use a sliding window and bit-by-bit analysis.",
    examples: ["maxAndSubarray([5, 7, 6, 3], 2) => 6"],
    constraints: ["1 <= k <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1"],
    functionName: "maxAndSubarray",
    starterCode: `function maxAndSubarray(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 7, 6, 3], 2], expected: 6, label: "maxAndSubarray([5,7,6,3], 2)" },
      { input: [[15, 14, 12, 8], 3], expected: 12, label: "maxAndSubarray([15,14,12,8], 3)" },
      { input: [[1, 2, 3, 4, 5], 1], expected: 5, label: "maxAndSubarray k=1" },
      { input: [[7, 7, 7, 7], 4], expected: 7, label: "maxAndSubarray all same" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19 – MYTHICAL
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-kth-smallest-xor-basis",
    title: "Kth Smallest XOR from Basis",
    difficulty: "19-mythical" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an array of non-negative integers, find the k-th smallest value (1-indexed) that can be formed by XORing any subset of the array. Build a reduced XOR basis, then use the binary representation of k to select basis elements.",
    examples: ["kthXor([1, 2, 3], 3) => 2"],
    constraints: ["1 <= nums.length <= 100000", "0 <= nums[i] <= 2^30 - 1", "1 <= k <= 2^(basis rank)"],
    functionName: "kthXor",
    starterCode: `function kthXor(nums, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 1], expected: 0, label: "kthXor k=1 (always 0)" },
      { input: [[1, 2, 3], 2], expected: 1, label: "kthXor k=2" },
      { input: [[1, 2, 3], 3], expected: 2, label: "kthXor k=3" },
      { input: [[1, 2, 3], 4], expected: 3, label: "kthXor k=4" },
      { input: [[1, 2, 4], 8], expected: 7, label: "kthXor k=8 max" },
    ],
  },
  {
    id: "bit-nimber-multiplication",
    title: "Nimber Multiplication (GF(2^n))",
    difficulty: "19-mythical" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement nimber multiplication (multiplication in GF(2^n) for the nimber field). Use the recursive algorithm: split inputs at the highest power of 2 boundary, apply the formula a*b = (aH*bH*D) XOR ((aH XOR aL)*(bH XOR bL)) XOR (aL*bL) where D is the half-power-of-2 value. Base case: 0*x=0, 1*x=x.",
    examples: ["nimberMul(6, 3) => 4"],
    constraints: ["0 <= a, b <= 255"],
    functionName: "nimberMul",
    starterCode: `function nimberMul(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 3], expected: 1, label: "nimberMul(2, 3)" },
      { input: [6, 3], expected: 4, label: "nimberMul(6, 3)" },
      { input: [0, 5], expected: 0, label: "nimberMul(0, 5)" },
      { input: [1, 7], expected: 7, label: "nimberMul(1, 7)" },
      { input: [15, 15], expected: 10, label: "nimberMul(15, 15)" },
    ],
  },
  {
    id: "bit-gf2-matrix-power",
    title: "Binary Matrix Exponentiation over GF(2)",
    difficulty: "19-mythical" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given an n x n binary matrix (each row encoded as an integer) and a power p, compute the matrix raised to the p-th power over GF(2) using binary exponentiation. Return the resulting matrix.",
    examples: ["gf2MatPow([3, 2], 2) => [1, 0]"],
    constraints: ["1 <= n <= 30", "1 <= p <= 10^9"],
    functionName: "gf2MatPow",
    starterCode: `function gf2MatPow(mat, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 2], 1], expected: [3, 2], label: "gf2MatPow power 1 = identity" },
      { input: [[3, 2], 2], expected: [1, 2], label: "gf2MatPow 2x2 squared" },
      { input: [[1], 1000000000], expected: [1], label: "gf2MatPow 1x1 large power" },
      { input: [[3, 1], 3], expected: [3, 1], label: "gf2MatPow cubed" },
    ],
  },
  {
    id: "bit-wavelet-tree-rank",
    title: "Wavelet Tree Rank Query",
    difficulty: "19-mythical" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Build a wavelet tree over an array of non-negative integers (values 0 to 255). Answer rank queries: rank(val, pos) returns the number of occurrences of val in arr[0..pos-1]. The wavelet tree splits values by bit from MSB to LSB.",
    examples: ["waveletRank([3,1,4,1,5,9,2,6], [[1,4],[5,8]]) => [2,1]"],
    constraints: ["1 <= arr.length <= 100000", "0 <= arr[i] <= 255"],
    functionName: "waveletRank",
    starterCode: `function waveletRank(arr, queries) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5, 9, 2, 6], [[1, 4], [5, 8]]], expected: [2, 1], label: "waveletRank basic" },
      { input: [[1, 1, 1], [[1, 3]]], expected: [3], label: "waveletRank all same" },
      { input: [[0, 1, 2, 3], [[0, 1], [3, 4]]], expected: [1, 1], label: "waveletRank sequential" },
      { input: [[5], [[5, 1], [3, 1]]], expected: [1, 0], label: "waveletRank single element" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 20 – IMPOSSIBLE
  // ══════════════════════════════════════════════════════════
  {
    id: "bit-bitboard-magic-bishop",
    title: "Bitboard Magic Bitboard Bishop Attacks",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Implement bishop attack generation using the classical sliding approach on a chess bitboard. Given a bishop position (0-63) and an occupancy bitboard (as [lo, hi] pair of 32-bit ints), compute all squares the bishop can attack by sliding diagonally, stopping at the first occupied square (inclusive). Return as [lo, hi].",
    examples: ["bishopAttacks(28, [0, 0]) represents bishop on e4 on empty board"],
    constraints: ["0 <= pos <= 63", "Occupancy is [lo, hi]"],
    functionName: "bishopAttacks",
    starterCode: `function bishopAttacks(pos, occupancy) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, [0, 0]], expected: [2216338432, 567382630], label: "bishopAttacks a1 empty" },
      { input: [28, [0, 0]], expected: [570427144, 1108109314], label: "bishopAttacks e4 empty" },
      { input: [0, [512, 0]], expected: [512, 0], label: "bishopAttacks a1 blocked at b2" },
      { input: [63, [0, 0]], expected: [1108109312, 570425344], label: "bishopAttacks h8 empty" },
    ],
  },
  {
    id: "bit-xor-sat-2d",
    title: "2D XOR Prefix Sum Queries",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a 2D matrix of non-negative integers, build a 2D XOR prefix array. Answer queries of the form [r1, c1, r2, c2] returning the XOR of all elements in the submatrix from (r1,c1) to (r2,c2) inclusive (0-indexed). Use inclusion-exclusion with XOR.",
    examples: ["xor2D([[1,2],[3,4]], [[0,0,1,1]]) => [4]"],
    constraints: ["1 <= rows, cols <= 200", "0 <= matrix[i][j] <= 10^6"],
    functionName: "xor2D",
    starterCode: `function xor2D(matrix, queries) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[0, 0, 1, 1]]], expected: [4], label: "xor2D full matrix" },
      { input: [[[1, 2], [3, 4]], [[0, 0, 0, 0], [1, 1, 1, 1]]], expected: [1, 4], label: "xor2D single cells" },
      { input: [[[5]], [[0, 0, 0, 0]]], expected: [5], label: "xor2D 1x1" },
      { input: [[[1, 1], [1, 1]], [[0, 0, 1, 1]]], expected: [0], label: "xor2D all ones" },
    ],
  },
  {
    id: "bit-gaussian-elimination-gf2",
    title: "Gaussian Elimination over GF(2)",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Given a system of linear equations over GF(2) represented as an augmented matrix (each row is an integer where bit j is the coefficient of variable j, and the MSB after the variables is the constant), find if the system has a solution. If yes, return any solution as an array of 0/1 values for each variable. If no solution, return [-1].",
    examples: ["gaussGF2([5, 6, 3], 2) => [1,1] or another valid solution"],
    constraints: ["1 <= equations <= 30", "1 <= variables <= 30"],
    functionName: "gaussGF2",
    starterCode: `function gaussGF2(equations, numVars) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 6], 2], expected: [1, 1], label: "gaussGF2 x^y=1, x^y=0 – two eqs" },
      { input: [[3, 5], 2], expected: [0, 1], label: "gaussGF2 basic system" },
      { input: [[1], 0], expected: [-1], label: "gaussGF2 no vars, constant 1 = impossible" },
      { input: [[2, 4], 2], expected: [0, 0], label: "gaussGF2 homogeneous" },
    ],
  },
  {
    id: "bit-full-chess-move-gen",
    title: "Complete Chess Move Generation (Bitboard)",
    difficulty: "20-impossible" as Challenge["difficulty"],
    category: "Bit Manipulation",
    description:
      "Using bitboard representation, generate all legal pseudo-legal moves for a given piece type on a given square with given friendly and enemy occupancy bitboards. Support: pawn (with double push and captures), knight, king, rook, bishop. Return the count of target squares. Bitboards are represented as [lo, hi] pairs.",
    examples: ["moveGen('knight', 28, [0,0], [0,0]) => 8"],
    constraints: ["piece is one of: 'pawn','knight','bishop','rook','king'", "0 <= square <= 63"],
    functionName: "moveGen",
    starterCode: `function moveGen(piece, square, friendly, enemy) {\n  // Your code here\n}`,
    testCases: [
      { input: ["knight", 28, [0, 0], [0, 0]], expected: 8, label: "moveGen knight center" },
      { input: ["knight", 0, [0, 0], [0, 0]], expected: 2, label: "moveGen knight corner" },
      { input: ["king", 28, [0, 0], [0, 0]], expected: 8, label: "moveGen king center" },
      { input: ["rook", 0, [0, 0], [0, 0]], expected: 14, label: "moveGen rook corner empty" },
      { input: ["king", 0, [0, 0], [0, 0]], expected: 3, label: "moveGen king corner" },
    ],
  },
];
