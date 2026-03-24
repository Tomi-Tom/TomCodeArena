import type { Challenge } from "./challenges";

export const mathChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════
  // LEVEL 1-4: BEGINNER
  // ═══════════════════════════════════════════════════════

  // 1 ── Factorial
  {
    id: "math-factorial",
    title: "Factorial",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 1-beginner. Compute n! (n factorial). By definition, 0! = 1.",
    examples: ["factorial(0) => 1", "factorial(5) => 120", "factorial(10) => 3628800"],
    constraints: ["0 <= n <= 20"],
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

  // 2 ── Is Prime
  {
    id: "math-is-prime",
    title: "Is Prime",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 1-beginner. Determine whether a given positive integer is a prime number.",
    examples: ["isPrime(2) => true", "isPrime(4) => false", "isPrime(17) => true"],
    constraints: ["1 <= n <= 10^6"],
    functionName: "isPrime",
    starterCode: `function isPrime(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: false, label: "isPrime(1)" },
      { input: [2], expected: true, label: "isPrime(2)" },
      { input: [4], expected: false, label: "isPrime(4)" },
      { input: [17], expected: true, label: "isPrime(17)" },
      { input: [97], expected: true, label: "isPrime(97)" },
    ],
  },

  // 3 ── GCD
  {
    id: "math-gcd",
    title: "Greatest Common Divisor",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 2-elementary. Compute the GCD (greatest common divisor) of two non-negative integers using the Euclidean algorithm.",
    examples: ["gcd(12, 8) => 4", "gcd(0, 5) => 5"],
    constraints: ["0 <= a, b <= 10^9", "At least one of a, b is non-zero"],
    functionName: "gcd",
    starterCode: `function gcd(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [12, 8], expected: 4, label: "gcd(12,8)" },
      { input: [0, 5], expected: 5, label: "gcd(0,5)" },
      { input: [7, 13], expected: 1, label: "gcd(7,13)" },
      { input: [100, 75], expected: 25, label: "gcd(100,75)" },
      { input: [1, 1], expected: 1, label: "gcd(1,1)" },
    ],
  },

  // 4 ── LCM
  {
    id: "math-lcm",
    title: "Least Common Multiple",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 2-elementary. Compute the LCM (least common multiple) of two positive integers.",
    examples: ["lcm(4, 6) => 12", "lcm(3, 7) => 21"],
    constraints: ["1 <= a, b <= 10^6"],
    functionName: "lcm",
    starterCode: `function lcm(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 6], expected: 12, label: "lcm(4,6)" },
      { input: [3, 7], expected: 21, label: "lcm(3,7)" },
      { input: [12, 18], expected: 36, label: "lcm(12,18)" },
      { input: [1, 1], expected: 1, label: "lcm(1,1)" },
      { input: [5, 10], expected: 10, label: "lcm(5,10)" },
    ],
  },

  // 5 ── Fibonacci (iterative)
  {
    id: "math-fibonacci-iter",
    title: "Fibonacci (Iterative)",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 2-elementary. Return the nth Fibonacci number using an iterative approach. F(0)=0, F(1)=1.",
    examples: ["fibonacci(0) => 0", "fibonacci(10) => 55"],
    constraints: ["0 <= n <= 40"],
    functionName: "fibonacci",
    starterCode: `function fibonacci(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "fibonacci(0)" },
      { input: [1], expected: 1, label: "fibonacci(1)" },
      { input: [10], expected: 55, label: "fibonacci(10)" },
      { input: [20], expected: 6765, label: "fibonacci(20)" },
    ],
  },

  // 6 ── Power of Two
  {
    id: "math-power-of-two",
    title: "Power of Two",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. Determine whether a given positive integer is a power of two.",
    examples: ["isPowerOfTwo(1) => true", "isPowerOfTwo(16) => true", "isPowerOfTwo(18) => false"],
    constraints: ["1 <= n <= 2^31 - 1"],
    functionName: "isPowerOfTwo",
    starterCode: `function isPowerOfTwo(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: true, label: "isPowerOfTwo(1)" },
      { input: [16], expected: true, label: "isPowerOfTwo(16)" },
      { input: [18], expected: false, label: "isPowerOfTwo(18)" },
      { input: [1024], expected: true, label: "isPowerOfTwo(1024)" },
      { input: [6], expected: false, label: "isPowerOfTwo(6)" },
    ],
  },

  // 7 ── Count Digits
  {
    id: "math-count-digits",
    title: "Count Digits",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. Return the number of digits in a non-negative integer.",
    examples: ["countDigits(0) => 1", "countDigits(12345) => 5"],
    constraints: ["0 <= n <= 10^15"],
    functionName: "countDigits",
    starterCode: `function countDigits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "countDigits(0)" },
      { input: [5], expected: 1, label: "countDigits(5)" },
      { input: [12345], expected: 5, label: "countDigits(12345)" },
      { input: [1000000], expected: 7, label: "countDigits(1000000)" },
    ],
  },

  // 8 ── Sum of Digits
  {
    id: "math-sum-of-digits",
    title: "Sum of Digits",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. Return the sum of all digits of a non-negative integer.",
    examples: ["sumOfDigits(123) => 6", "sumOfDigits(0) => 0"],
    constraints: ["0 <= n <= 10^15"],
    functionName: "sumOfDigits",
    starterCode: `function sumOfDigits(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "sumOfDigits(0)" },
      { input: [123], expected: 6, label: "sumOfDigits(123)" },
      { input: [999], expected: 27, label: "sumOfDigits(999)" },
      { input: [10001], expected: 2, label: "sumOfDigits(10001)" },
    ],
  },

  // 9 ── Reverse Integer
  {
    id: "math-reverse-integer",
    title: "Reverse Integer",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. Reverse the digits of a signed 32-bit integer. Return 0 if the reversed integer overflows 32-bit range [-2^31, 2^31 - 1].",
    examples: ["reverseInt(123) => 321", "reverseInt(-456) => -654", "reverseInt(1534236469) => 0"],
    constraints: ["-2^31 <= x <= 2^31 - 1"],
    functionName: "reverseInt",
    starterCode: `function reverseInt(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [123], expected: 321, label: "reverseInt(123)" },
      { input: [-456], expected: -654, label: "reverseInt(-456)" },
      { input: [120], expected: 21, label: "reverseInt(120)" },
      { input: [0], expected: 0, label: "reverseInt(0)" },
      { input: [1534236469], expected: 0, label: "reverseInt(1534236469) overflow" },
    ],
  },

  // 10 ── Absolute Value
  {
    id: "math-absolute-value",
    title: "Absolute Value",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 1-beginner. Return the absolute value of an integer without using any built-in absolute value function.",
    examples: ["absoluteValue(-5) => 5", "absoluteValue(3) => 3", "absoluteValue(0) => 0"],
    constraints: ["-10^9 <= n <= 10^9"],
    functionName: "absoluteValue",
    starterCode: `function absoluteValue(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [-5], expected: 5, label: "absoluteValue(-5)" },
      { input: [3], expected: 3, label: "absoluteValue(3)" },
      { input: [0], expected: 0, label: "absoluteValue(0)" },
      { input: [-1000000], expected: 1000000, label: "absoluteValue(-1000000)" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 5-8: INTERMEDIATE
  // ═══════════════════════════════════════════════════════

  // 11 ── Sieve of Eratosthenes
  {
    id: "math-sieve-eratosthenes",
    title: "Sieve of Eratosthenes",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. Return an array of all prime numbers up to and including n, using the Sieve of Eratosthenes algorithm.",
    examples: ["sieve(10) => [2,3,5,7]", "sieve(1) => []"],
    constraints: ["0 <= n <= 10000"],
    functionName: "sieve",
    starterCode: `function sieve(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: [], label: "sieve(1)" },
      { input: [10], expected: [2, 3, 5, 7], label: "sieve(10)" },
      { input: [20], expected: [2, 3, 5, 7, 11, 13, 17, 19], label: "sieve(20)" },
      { input: [2], expected: [2], label: "sieve(2)" },
      { input: [0], expected: [], label: "sieve(0)" },
    ],
  },

  // 12 ── Prime Factorization
  {
    id: "math-prime-factorization",
    title: "Prime Factorization",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. Return the sorted array of prime factors of n (with repetition). For example, 12 = 2*2*3.",
    examples: ["primeFactors(12) => [2,2,3]", "primeFactors(1) => []"],
    constraints: ["1 <= n <= 10^7"],
    functionName: "primeFactors",
    starterCode: `function primeFactors(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: [], label: "primeFactors(1)" },
      { input: [12], expected: [2, 2, 3], label: "primeFactors(12)" },
      { input: [100], expected: [2, 2, 5, 5], label: "primeFactors(100)" },
      { input: [17], expected: [17], label: "primeFactors(17)" },
      { input: [60], expected: [2, 2, 3, 5], label: "primeFactors(60)" },
    ],
  },

  // 13 ── Modular Exponentiation
  {
    id: "math-mod-exp",
    title: "Modular Exponentiation",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 6-comfortable. Compute (base^exp) % mod efficiently using fast exponentiation (binary exponentiation). All inputs are non-negative integers.",
    examples: ["modExp(2, 10, 1000) => 24", "modExp(3, 13, 7) => 3"],
    constraints: ["0 <= base, exp <= 10^9", "1 <= mod <= 10^9"],
    functionName: "modExp",
    starterCode: `function modExp(base, exp, mod) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10, 1000], expected: 24, label: "modExp(2,10,1000)" },
      { input: [3, 13, 7], expected: 3, label: "modExp(3,13,7)" },
      { input: [2, 0, 5], expected: 1, label: "modExp(2,0,5)" },
      { input: [0, 0, 1], expected: 0, label: "modExp(0,0,1)" },
      { input: [5, 3, 13], expected: 8, label: "modExp(5,3,13)" },
    ],
  },

  // 14 ── Roman to Integer
  {
    id: "math-roman-to-int",
    title: "Roman Numeral to Integer",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 6-comfortable. Convert a valid Roman numeral string to its integer value. Symbols: I=1, V=5, X=10, L=50, C=100, D=500, M=1000. Subtraction rules apply.",
    examples: ["romanToInt('XIV') => 14", "romanToInt('MCMXCIV') => 1994"],
    constraints: ["1 <= result <= 3999", "Input is a valid Roman numeral"],
    functionName: "romanToInt",
    starterCode: `function romanToInt(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["III"], expected: 3, label: "romanToInt('III')" },
      { input: ["XIV"], expected: 14, label: "romanToInt('XIV')" },
      { input: ["MCMXCIV"], expected: 1994, label: "romanToInt('MCMXCIV')" },
      { input: ["CDXLIV"], expected: 444, label: "romanToInt('CDXLIV')" },
      { input: ["MMMCMXCIX"], expected: 3999, label: "romanToInt('MMMCMXCIX')" },
    ],
  },

  // 15 ── Integer to Roman
  {
    id: "math-int-to-roman",
    title: "Integer to Roman Numeral",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 6-comfortable. Convert an integer to its Roman numeral representation.",
    examples: ["intToRoman(14) => 'XIV'", "intToRoman(1994) => 'MCMXCIV'"],
    constraints: ["1 <= num <= 3999"],
    functionName: "intToRoman",
    starterCode: `function intToRoman(num) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: "III", label: "intToRoman(3)" },
      { input: [14], expected: "XIV", label: "intToRoman(14)" },
      { input: [1994], expected: "MCMXCIV", label: "intToRoman(1994)" },
      { input: [444], expected: "CDXLIV", label: "intToRoman(444)" },
      { input: [3999], expected: "MMMCMXCIX", label: "intToRoman(3999)" },
    ],
  },

  // 16 ── Base Conversion
  {
    id: "math-base-conversion",
    title: "Base Conversion",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 7-proficient. Convert a non-negative integer from one base to another. Input is a string in the source base, return a string in the target base. Use digits 0-9 and lowercase a-z for bases > 10.",
    examples: ["convertBase('ff', 16, 10) => '255'", "convertBase('1010', 2, 10) => '10'"],
    constraints: ["2 <= fromBase, toBase <= 36", "Input is valid for the given base"],
    functionName: "convertBase",
    starterCode: `function convertBase(numStr, fromBase, toBase) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ff", 16, 10], expected: "255", label: "convertBase('ff',16,10)" },
      { input: ["1010", 2, 10], expected: "10", label: "convertBase('1010',2,10)" },
      { input: ["255", 10, 16], expected: "ff", label: "convertBase('255',10,16)" },
      { input: ["0", 2, 10], expected: "0", label: "convertBase('0',2,10)" },
      { input: ["10", 10, 2], expected: "1010", label: "convertBase('10',10,2)" },
    ],
  },

  // 17 ── Happy Number
  {
    id: "math-happy-number",
    title: "Happy Number",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. A happy number is defined by replacing the number with the sum of the squares of its digits repeatedly until it equals 1 (happy) or loops endlessly (not happy). Return true if n is happy.",
    examples: ["isHappy(19) => true", "isHappy(2) => false"],
    constraints: ["1 <= n <= 10^6"],
    functionName: "isHappy",
    starterCode: `function isHappy(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [19], expected: true, label: "isHappy(19)" },
      { input: [2], expected: false, label: "isHappy(2)" },
      { input: [1], expected: true, label: "isHappy(1)" },
      { input: [7], expected: true, label: "isHappy(7)" },
      { input: [4], expected: false, label: "isHappy(4)" },
    ],
  },

  // 18 ── Ugly Number
  {
    id: "math-ugly-number",
    title: "Ugly Number",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. An ugly number is a positive integer whose prime factors are limited to 2, 3, and 5. Return true if n is ugly. 1 is considered ugly.",
    examples: ["isUgly(6) => true", "isUgly(14) => false"],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    functionName: "isUgly",
    starterCode: `function isUgly(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [6], expected: true, label: "isUgly(6)" },
      { input: [1], expected: true, label: "isUgly(1)" },
      { input: [14], expected: false, label: "isUgly(14)" },
      { input: [0], expected: false, label: "isUgly(0)" },
      { input: [30], expected: true, label: "isUgly(30)" },
    ],
  },

  // 19 ── Perfect Number
  {
    id: "math-perfect-number",
    title: "Perfect Number",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 6-comfortable. A perfect number is a positive integer that is equal to the sum of its proper divisors (excluding itself). Determine whether a number is perfect.",
    examples: ["isPerfect(6) => true", "isPerfect(28) => true", "isPerfect(12) => false"],
    constraints: ["1 <= n <= 10^8"],
    functionName: "isPerfect",
    starterCode: `function isPerfect(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [6], expected: true, label: "isPerfect(6)" },
      { input: [28], expected: true, label: "isPerfect(28)" },
      { input: [12], expected: false, label: "isPerfect(12)" },
      { input: [1], expected: false, label: "isPerfect(1)" },
      { input: [496], expected: true, label: "isPerfect(496)" },
    ],
  },

  // 20 ── Armstrong Number
  {
    id: "math-armstrong-number",
    title: "Armstrong Number",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 7-proficient. An Armstrong (narcissistic) number is a number that equals the sum of its own digits each raised to the power of the number of digits. For example, 153 = 1^3 + 5^3 + 3^3.",
    examples: ["isArmstrong(153) => true", "isArmstrong(9474) => true", "isArmstrong(10) => false"],
    constraints: ["0 <= n <= 10^9"],
    functionName: "isArmstrong",
    starterCode: `function isArmstrong(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [153], expected: true, label: "isArmstrong(153)" },
      { input: [9474], expected: true, label: "isArmstrong(9474)" },
      { input: [10], expected: false, label: "isArmstrong(10)" },
      { input: [0], expected: true, label: "isArmstrong(0)" },
      { input: [370], expected: true, label: "isArmstrong(370)" },
    ],
  },

  // 21 ── Nth Ugly Number
  {
    id: "math-nth-ugly",
    title: "Nth Ugly Number",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 8-skilled. Find the nth ugly number. Ugly numbers are positive integers whose prime factors only include 2, 3, 5. The sequence is 1, 2, 3, 4, 5, 6, 8, 9, 10, 12, ...",
    examples: ["nthUgly(10) => 12", "nthUgly(1) => 1"],
    constraints: ["1 <= n <= 1690"],
    functionName: "nthUgly",
    starterCode: `function nthUgly(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "nthUgly(1)" },
      { input: [10], expected: 12, label: "nthUgly(10)" },
      { input: [15], expected: 24, label: "nthUgly(15)" },
      { input: [7], expected: 8, label: "nthUgly(7)" },
    ],
  },

  // 22 ── Count Primes
  {
    id: "math-count-primes",
    title: "Count Primes Below N",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 7-proficient. Count the number of prime numbers strictly less than n.",
    examples: ["countPrimes(10) => 4", "countPrimes(2) => 0"],
    constraints: ["0 <= n <= 5 * 10^6"],
    functionName: "countPrimes",
    starterCode: `function countPrimes(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [10], expected: 4, label: "countPrimes(10)" },
      { input: [0], expected: 0, label: "countPrimes(0)" },
      { input: [2], expected: 0, label: "countPrimes(2)" },
      { input: [20], expected: 8, label: "countPrimes(20)" },
      { input: [100], expected: 25, label: "countPrimes(100)" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 9-12: ADVANCED
  // ═══════════════════════════════════════════════════════

  // 23 ── Extended GCD
  {
    id: "math-extended-gcd",
    title: "Extended Euclidean Algorithm",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. Implement the Extended Euclidean Algorithm. Given non-negative integers a, b, return [g, x, y] such that a*x + b*y = g = gcd(a, b).",
    examples: ["extGcd(35, 15) => [5, 1, -2]"],
    constraints: ["0 <= a, b <= 10^9", "Not both zero"],
    functionName: "extGcd",
    starterCode: `function extGcd(a, b) {\n  // Return [gcd, x, y]\n}`,
    testCases: [
      { input: [35, 15], expected: [5, 1, -2], label: "extGcd(35,15)" },
      { input: [3, 7], expected: [1, -2, 1], label: "extGcd(3,7)" },
      { input: [0, 5], expected: [5, 0, 1], label: "extGcd(0,5)" },
      { input: [12, 8], expected: [4, 1, -1], label: "extGcd(12,8)" },
    ],
  },

  // 24 ── Modular Inverse
  {
    id: "math-mod-inverse",
    title: "Modular Multiplicative Inverse",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. Find the modular multiplicative inverse of a under modulo m. That is, find x such that (a * x) mod m = 1. Return -1 if no inverse exists (gcd(a, m) != 1).",
    examples: ["modInverse(3, 7) => 5", "modInverse(2, 4) => -1"],
    constraints: ["1 <= a, m <= 10^9"],
    functionName: "modInverse",
    starterCode: `function modInverse(a, m) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 7], expected: 5, label: "modInverse(3,7)" },
      { input: [2, 4], expected: -1, label: "modInverse(2,4)" },
      { input: [1, 5], expected: 1, label: "modInverse(1,5)" },
      { input: [10, 17], expected: 12, label: "modInverse(10,17)" },
    ],
  },

  // 25 ── Chinese Remainder Theorem (small)
  {
    id: "math-crt-small",
    title: "Chinese Remainder Theorem",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 10-expert. Given arrays of remainders and pairwise coprime moduli, find the smallest non-negative x such that x mod moduli[i] = remainders[i] for all i. The moduli are guaranteed pairwise coprime.",
    examples: ["crt([2, 3, 2], [3, 5, 7]) => 23"],
    constraints: ["1 <= number of moduli <= 10", "All moduli are pairwise coprime", "Product of moduli fits in a 64-bit integer"],
    functionName: "crt",
    starterCode: `function crt(remainders, moduli) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3, 2], [3, 5, 7]], expected: 23, label: "crt([2,3,2],[3,5,7])" },
      { input: [[1, 2], [3, 5]], expected: 7, label: "crt([1,2],[3,5])" },
      { input: [[0], [7]], expected: 0, label: "crt([0],[7])" },
      { input: [[1, 1, 1], [2, 3, 5]], expected: 1, label: "crt([1,1,1],[2,3,5])" },
    ],
  },

  // 26 ── Euler's Totient
  {
    id: "math-euler-totient",
    title: "Euler's Totient Function",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 10-expert. Compute Euler's totient function phi(n): the count of integers from 1 to n that are coprime with n.",
    examples: ["eulerTotient(1) => 1", "eulerTotient(10) => 4", "eulerTotient(12) => 4"],
    constraints: ["1 <= n <= 10^7"],
    functionName: "eulerTotient",
    starterCode: `function eulerTotient(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "eulerTotient(1)" },
      { input: [10], expected: 4, label: "eulerTotient(10)" },
      { input: [12], expected: 4, label: "eulerTotient(12)" },
      { input: [7], expected: 6, label: "eulerTotient(7)" },
      { input: [36], expected: 12, label: "eulerTotient(36)" },
    ],
  },

  // 27 ── Catalan Numbers
  {
    id: "math-catalan",
    title: "Catalan Number",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 10-expert. Compute the nth Catalan number. C(0)=1, C(n) = sum(C(i)*C(n-1-i)) for i=0..n-1. Alternatively C(n) = (2n)! / ((n+1)! * n!).",
    examples: ["catalan(0) => 1", "catalan(3) => 5", "catalan(5) => 42"],
    constraints: ["0 <= n <= 20"],
    functionName: "catalan",
    starterCode: `function catalan(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "catalan(0)" },
      { input: [3], expected: 5, label: "catalan(3)" },
      { input: [5], expected: 42, label: "catalan(5)" },
      { input: [10], expected: 16796, label: "catalan(10)" },
    ],
  },

  // 28 ── Matrix Exponentiation for Fibonacci
  {
    id: "math-matrix-fib",
    title: "Fibonacci via Matrix Exponentiation",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 11-challenging. Compute the nth Fibonacci number using matrix exponentiation in O(log n) time. Use the identity [[1,1],[1,0]]^n = [[F(n+1),F(n)],[F(n),F(n-1)]]. Return F(n) mod 10^9+7.",
    examples: ["matrixFib(0) => 0", "matrixFib(10) => 55", "matrixFib(50) => 586268941"],
    constraints: ["0 <= n <= 10^9"],
    functionName: "matrixFib",
    starterCode: `function matrixFib(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "matrixFib(0)" },
      { input: [1], expected: 1, label: "matrixFib(1)" },
      { input: [10], expected: 55, label: "matrixFib(10)" },
      { input: [50], expected: 586268941, label: "matrixFib(50)" },
    ],
  },

  // 29 ── Fast Power
  {
    id: "math-fast-power",
    title: "Fast Power (Binary Exponentiation)",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. Compute base^exp using binary exponentiation. Return the exact result (no modular arithmetic). Assume the result fits in a 64-bit integer.",
    examples: ["fastPow(2, 10) => 1024", "fastPow(3, 5) => 243"],
    constraints: ["0 <= base, exp <= 30", "Result fits in a 64-bit integer"],
    functionName: "fastPow",
    starterCode: `function fastPow(base, exp) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10], expected: 1024, label: "fastPow(2,10)" },
      { input: [3, 5], expected: 243, label: "fastPow(3,5)" },
      { input: [5, 0], expected: 1, label: "fastPow(5,0)" },
      { input: [1, 100], expected: 1, label: "fastPow(1,100)" },
      { input: [7, 4], expected: 2401, label: "fastPow(7,4)" },
    ],
  },

  // 30 ── Integer to English Words
  {
    id: "math-int-to-english",
    title: "Integer to English Words",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 12-formidable. Convert a non-negative integer to its English words representation. For example, 1234567 becomes 'One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven'.",
    examples: ["intToEnglish(0) => 'Zero'", "intToEnglish(123) => 'One Hundred Twenty Three'"],
    constraints: ["0 <= num <= 2^31 - 1"],
    functionName: "intToEnglish",
    starterCode: `function intToEnglish(num) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: "Zero", label: "intToEnglish(0)" },
      { input: [123], expected: "One Hundred Twenty Three", label: "intToEnglish(123)" },
      { input: [1000], expected: "One Thousand", label: "intToEnglish(1000)" },
      { input: [1234567], expected: "One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven", label: "intToEnglish(1234567)" },
      { input: [50868], expected: "Fifty Thousand Eight Hundred Sixty Eight", label: "intToEnglish(50868)" },
    ],
  },

  // 31 ── Digital Root
  {
    id: "math-digital-root",
    title: "Digital Root",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. The digital root is the single-digit value obtained by repeatedly summing all digits until a single digit is reached. Compute it in O(1) without loops.",
    examples: ["digitalRoot(0) => 0", "digitalRoot(493193) => 2"],
    constraints: ["0 <= n <= 10^9"],
    functionName: "digitalRoot",
    starterCode: `function digitalRoot(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "digitalRoot(0)" },
      { input: [493193], expected: 2, label: "digitalRoot(493193)" },
      { input: [9], expected: 9, label: "digitalRoot(9)" },
      { input: [38], expected: 2, label: "digitalRoot(38)" },
    ],
  },

  // 32 ── Integer Square Root
  {
    id: "math-isqrt",
    title: "Integer Square Root",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. Compute the integer square root of a non-negative integer n: the largest integer r such that r*r <= n. Do not use any built-in square root function.",
    examples: ["isqrt(4) => 2", "isqrt(8) => 2", "isqrt(0) => 0"],
    constraints: ["0 <= n <= 2^31 - 1"],
    functionName: "isqrt",
    starterCode: `function isqrt(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "isqrt(0)" },
      { input: [4], expected: 2, label: "isqrt(4)" },
      { input: [8], expected: 2, label: "isqrt(8)" },
      { input: [100], expected: 10, label: "isqrt(100)" },
      { input: [2147483647], expected: 46340, label: "isqrt(2^31-1)" },
    ],
  },

  // 33 ── Next Prime
  {
    id: "math-next-prime",
    title: "Next Prime",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. Given a positive integer n, return the smallest prime number greater than n.",
    examples: ["nextPrime(4) => 5", "nextPrime(7) => 11"],
    constraints: ["1 <= n <= 10^6"],
    functionName: "nextPrime",
    starterCode: `function nextPrime(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [4], expected: 5, label: "nextPrime(4)" },
      { input: [7], expected: 11, label: "nextPrime(7)" },
      { input: [13], expected: 17, label: "nextPrime(13)" },
      { input: [1], expected: 2, label: "nextPrime(1)" },
      { input: [100], expected: 101, label: "nextPrime(100)" },
    ],
  },

  // 34 ── Goldbach Conjecture Check
  {
    id: "math-goldbach",
    title: "Goldbach Pair",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 8-skilled. Given an even number n >= 4, find two prime numbers that sum to n. Return them as [p1, p2] where p1 <= p2. Return the pair with the smallest p1.",
    examples: ["goldbach(4) => [2, 2]", "goldbach(28) => [5, 23]"],
    constraints: ["4 <= n <= 10^6", "n is even"],
    functionName: "goldbach",
    starterCode: `function goldbach(n) {\n  // Return [p1, p2] with p1 <= p2\n}`,
    testCases: [
      { input: [4], expected: [2, 2], label: "goldbach(4)" },
      { input: [28], expected: [5, 23], label: "goldbach(28)" },
      { input: [10], expected: [3, 7], label: "goldbach(10)" },
      { input: [100], expected: [3, 97], label: "goldbach(100)" },
    ],
  },

  // 35 ── Collatz Sequence Length
  {
    id: "math-collatz",
    title: "Collatz Sequence Length",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. The Collatz sequence: if n is even, n = n/2; if odd, n = 3n+1. Repeat until n=1. Return the number of steps to reach 1.",
    examples: ["collatzLength(1) => 0", "collatzLength(6) => 8"],
    constraints: ["1 <= n <= 10^6"],
    functionName: "collatzLength",
    starterCode: `function collatzLength(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 0, label: "collatzLength(1)" },
      { input: [6], expected: 8, label: "collatzLength(6)" },
      { input: [27], expected: 111, label: "collatzLength(27)" },
      { input: [2], expected: 1, label: "collatzLength(2)" },
    ],
  },

  // 36 ── Pascal's Triangle Row
  {
    id: "math-pascal-row",
    title: "Pascal's Triangle Row",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. Return the nth row (0-indexed) of Pascal's triangle.",
    examples: ["pascalRow(0) => [1]", "pascalRow(3) => [1,3,3,1]"],
    constraints: ["0 <= n <= 30"],
    functionName: "pascalRow",
    starterCode: `function pascalRow(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: [1], label: "pascalRow(0)" },
      { input: [1], expected: [1, 1], label: "pascalRow(1)" },
      { input: [3], expected: [1, 3, 3, 1], label: "pascalRow(3)" },
      { input: [5], expected: [1, 5, 10, 10, 5, 1], label: "pascalRow(5)" },
    ],
  },

  // 37 ── Number of Divisors
  {
    id: "math-num-divisors",
    title: "Number of Divisors",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. Return the total number of positive divisors of n.",
    examples: ["numDivisors(12) => 6", "numDivisors(1) => 1"],
    constraints: ["1 <= n <= 10^9"],
    functionName: "numDivisors",
    starterCode: `function numDivisors(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "numDivisors(1)" },
      { input: [12], expected: 6, label: "numDivisors(12)" },
      { input: [7], expected: 2, label: "numDivisors(7)" },
      { input: [36], expected: 9, label: "numDivisors(36)" },
      { input: [100], expected: 9, label: "numDivisors(100)" },
    ],
  },

  // 38 ── Sum of Divisors
  {
    id: "math-sum-divisors",
    title: "Sum of Divisors",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 5-intermediate. Return the sum of all positive divisors of n (including n itself).",
    examples: ["sumDivisors(12) => 28", "sumDivisors(1) => 1"],
    constraints: ["1 <= n <= 10^9"],
    functionName: "sumDivisors",
    starterCode: `function sumDivisors(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "sumDivisors(1)" },
      { input: [12], expected: 28, label: "sumDivisors(12)" },
      { input: [6], expected: 12, label: "sumDivisors(6)" },
      { input: [28], expected: 56, label: "sumDivisors(28)" },
    ],
  },

  // 39 ── Mobius Function
  {
    id: "math-mobius",
    title: "Mobius Function",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 10-expert. Compute the Mobius function mu(n). mu(n) = 1 if n is a product of an even number of distinct primes, -1 if odd number of distinct primes, 0 if n has a squared prime factor.",
    examples: ["mobius(1) => 1", "mobius(6) => 1", "mobius(4) => 0", "mobius(30) => -1"],
    constraints: ["1 <= n <= 10^7"],
    functionName: "mobius",
    starterCode: `function mobius(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "mobius(1)" },
      { input: [6], expected: 1, label: "mobius(6)" },
      { input: [4], expected: 0, label: "mobius(4)" },
      { input: [30], expected: -1, label: "mobius(30)" },
      { input: [7], expected: -1, label: "mobius(7)" },
    ],
  },

  // 40 ── Josephus Problem
  {
    id: "math-josephus",
    title: "Josephus Problem",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. In the Josephus problem, n people stand in a circle and every kth person is eliminated. Return the 0-indexed position of the last survivor.",
    examples: ["josephus(5, 2) => 2", "josephus(7, 3) => 3"],
    constraints: ["1 <= n <= 10^6", "1 <= k <= 10^6"],
    functionName: "josephus",
    starterCode: `function josephus(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 2], expected: 2, label: "josephus(5,2)" },
      { input: [7, 3], expected: 3, label: "josephus(7,3)" },
      { input: [1, 1], expected: 0, label: "josephus(1,1)" },
      { input: [10, 1], expected: 9, label: "josephus(10,1)" },
    ],
  },

  // 41 ── Matrix Determinant
  {
    id: "math-determinant",
    title: "Matrix Determinant",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 11-challenging. Compute the determinant of an n x n matrix of integers.",
    examples: ["det([[1,2],[3,4]]) => -2", "det([[1]]) => 1"],
    constraints: ["1 <= n <= 10", "Matrix is n x n"],
    functionName: "det",
    starterCode: `function det(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: -2, label: "det 2x2" },
      { input: [[[1]]], expected: 1, label: "det 1x1" },
      { input: [[[6, 1, 1], [4, -2, 5], [2, 8, 7]]], expected: -306, label: "det 3x3" },
      { input: [[[1, 0], [0, 1]]], expected: 1, label: "det identity 2x2" },
    ],
  },

  // 42 ── N-th Permutation
  {
    id: "math-nth-permutation",
    title: "Nth Permutation Sequence",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 11-challenging. Given n and k, return the kth (1-indexed) permutation sequence of numbers 1 to n as a string.",
    examples: ["nthPermutation(3, 3) => '213'", "nthPermutation(4, 9) => '2314'"],
    constraints: ["1 <= n <= 9", "1 <= k <= n!"],
    functionName: "nthPermutation",
    starterCode: `function nthPermutation(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 3], expected: "213", label: "nthPermutation(3,3)" },
      { input: [4, 9], expected: "2314", label: "nthPermutation(4,9)" },
      { input: [1, 1], expected: "1", label: "nthPermutation(1,1)" },
      { input: [3, 6], expected: "321", label: "nthPermutation(3,6)" },
    ],
  },

  // 43 ── Power Set Size
  {
    id: "math-power-set",
    title: "Power Set Count",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. Return the size of the power set of a set with n elements (i.e., 2^n).",
    examples: ["powerSetSize(0) => 1", "powerSetSize(3) => 8"],
    constraints: ["0 <= n <= 30"],
    functionName: "powerSetSize",
    starterCode: `function powerSetSize(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "powerSetSize(0)" },
      { input: [3], expected: 8, label: "powerSetSize(3)" },
      { input: [10], expected: 1024, label: "powerSetSize(10)" },
      { input: [1], expected: 2, label: "powerSetSize(1)" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 13-16: HARD
  // ═══════════════════════════════════════════════════════

  // 44 ── Miller-Rabin Primality (simplified)
  {
    id: "math-miller-rabin",
    title: "Miller-Rabin Primality Test",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Implement a deterministic Miller-Rabin primality test for numbers up to 3,215,031,751. Use witnesses [2, 3, 5, 7]. Return true if n is prime.",
    examples: ["millerRabin(2) => true", "millerRabin(561) => false", "millerRabin(104729) => true"],
    constraints: ["2 <= n <= 3215031751"],
    functionName: "millerRabin",
    starterCode: `function millerRabin(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2], expected: true, label: "millerRabin(2)" },
      { input: [561], expected: false, label: "millerRabin(561) Carmichael" },
      { input: [104729], expected: true, label: "millerRabin(104729)" },
      { input: [4], expected: false, label: "millerRabin(4)" },
      { input: [7919], expected: true, label: "millerRabin(7919)" },
    ],
  },

  // 45 ── Pollard's Rho (simplified)
  {
    id: "math-pollard-rho",
    title: "Pollard's Rho Factorization",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Implement a simplified Pollard's rho algorithm to find a non-trivial factor of a composite number n > 1. If n is prime, return n. Return the smallest prime factor.",
    examples: ["pollardFactor(15) => 3", "pollardFactor(77) => 7"],
    constraints: ["2 <= n <= 10^9"],
    functionName: "pollardFactor",
    starterCode: `function pollardFactor(n) {\n  // Return the smallest prime factor of n\n}`,
    testCases: [
      { input: [15], expected: 3, label: "pollardFactor(15)" },
      { input: [77], expected: 7, label: "pollardFactor(77)" },
      { input: [13], expected: 13, label: "pollardFactor(13) prime" },
      { input: [100], expected: 2, label: "pollardFactor(100)" },
      { input: [221], expected: 13, label: "pollardFactor(221)" },
    ],
  },

  // 46 ── Continued Fraction of sqrt
  {
    id: "math-continued-fraction",
    title: "Continued Fraction of Square Root",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Compute the continued fraction representation of sqrt(n) for a non-perfect-square n. Return [a0, [periodic part]]. For example, sqrt(23) = [4; 1,3,1,8] where [1,3,1,8] repeats.",
    examples: ["continuedFracSqrt(2) => [1, [2]]", "continuedFracSqrt(23) => [4, [1,3,1,8]]"],
    constraints: ["2 <= n <= 1000", "n is not a perfect square"],
    functionName: "continuedFracSqrt",
    starterCode: `function continuedFracSqrt(n) {\n  // Return [a0, periodicPart]\n}`,
    testCases: [
      { input: [2], expected: [1, [2]], label: "continuedFracSqrt(2)" },
      { input: [3], expected: [1, [1, 2]], label: "continuedFracSqrt(3)" },
      { input: [23], expected: [4, [1, 3, 1, 8]], label: "continuedFracSqrt(23)" },
      { input: [7], expected: [2, [1, 1, 1, 4]], label: "continuedFracSqrt(7)" },
    ],
  },

  // 47 ── Egyptian Fractions
  {
    id: "math-egyptian-fractions",
    title: "Egyptian Fraction Decomposition",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Decompose a fraction p/q (0 < p/q < 1) into a sum of distinct unit fractions using the greedy algorithm. Return the denominators in increasing order.",
    examples: ["egyptianFraction(2, 3) => [2, 6]", "egyptianFraction(3, 7) => [3, 11, 231]"],
    constraints: ["1 <= p < q <= 1000"],
    functionName: "egyptianFraction",
    starterCode: `function egyptianFraction(p, q) {\n  // Return array of denominators\n}`,
    testCases: [
      { input: [2, 3], expected: [2, 6], label: "egyptianFraction(2,3)" },
      { input: [3, 7], expected: [3, 11, 231], label: "egyptianFraction(3,7)" },
      { input: [1, 5], expected: [5], label: "egyptianFraction(1,5)" },
      { input: [6, 7], expected: [2, 3, 42], label: "egyptianFraction(6,7)" },
    ],
  },

  // 48 ── nCr mod p (Lucas' Theorem)
  {
    id: "math-ncr-mod-p",
    title: "Binomial Coefficient mod Prime",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Compute C(n, r) mod p where p is a prime. Use Lucas' theorem or modular inverse for efficient computation.",
    examples: ["ncrModP(10, 3, 7) => 1", "ncrModP(5, 2, 13) => 10"],
    constraints: ["0 <= r <= n <= 10^6", "2 <= p <= 10^6, p is prime"],
    functionName: "ncrModP",
    starterCode: `function ncrModP(n, r, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 3, 7], expected: 1, label: "ncrModP(10,3,7)" },
      { input: [5, 2, 13], expected: 10, label: "ncrModP(5,2,13)" },
      { input: [100, 50, 97], expected: 6, label: "ncrModP(100,50,97)" },
      { input: [0, 0, 5], expected: 1, label: "ncrModP(0,0,5)" },
    ],
  },

  // 49 ── Stirling Numbers of Second Kind
  {
    id: "math-stirling",
    title: "Stirling Numbers (Second Kind)",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Compute S(n, k): the number of ways to partition a set of n elements into k non-empty subsets. S(n,k) = k*S(n-1,k) + S(n-1,k-1), S(n,0)=0 for n>0, S(0,0)=1.",
    examples: ["stirling(4, 2) => 7", "stirling(5, 3) => 25"],
    constraints: ["0 <= k <= n <= 20"],
    functionName: "stirling",
    starterCode: `function stirling(n, k) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 2], expected: 7, label: "stirling(4,2)" },
      { input: [5, 3], expected: 25, label: "stirling(5,3)" },
      { input: [0, 0], expected: 1, label: "stirling(0,0)" },
      { input: [3, 1], expected: 1, label: "stirling(3,1)" },
      { input: [5, 5], expected: 1, label: "stirling(5,5)" },
    ],
  },

  // 50 ── Integer Partition Function
  {
    id: "math-partition",
    title: "Integer Partition Function",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Compute p(n): the number of ways to write n as a sum of positive integers (order does not matter). p(0) = 1.",
    examples: ["partition(5) => 7", "partition(10) => 42"],
    constraints: ["0 <= n <= 200"],
    functionName: "partition",
    starterCode: `function partition(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "partition(0)" },
      { input: [5], expected: 7, label: "partition(5)" },
      { input: [10], expected: 42, label: "partition(10)" },
      { input: [20], expected: 627, label: "partition(20)" },
      { input: [50], expected: 204226, label: "partition(50)" },
    ],
  },

  // 51 ── Primitive Pythagorean Triples
  {
    id: "math-pythagorean-triples",
    title: "Primitive Pythagorean Triples",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Find all primitive Pythagorean triples (a, b, c) with a < b < c <= limit, where gcd(a,b,c)=1 and a^2+b^2=c^2. Return sorted by a then b.",
    examples: ["pythagoreanTriples(15) => [[3,4,5],[5,12,13]]"],
    constraints: ["5 <= limit <= 500"],
    functionName: "pythagoreanTriples",
    starterCode: `function pythagoreanTriples(limit) {\n  // Your code here\n}`,
    testCases: [
      { input: [15], expected: [[3, 4, 5], [5, 12, 13]], label: "pythagoreanTriples(15)" },
      { input: [5], expected: [[3, 4, 5]], label: "pythagoreanTriples(5)" },
      { input: [30], expected: [[3, 4, 5], [5, 12, 13], [7, 24, 25], [8, 15, 17], [20, 21, 29]], label: "pythagoreanTriples(30)" },
    ],
  },

  // 52 ── Modular Matrix Multiplication
  {
    id: "math-mod-matrix-mult",
    title: "Modular Matrix Multiplication",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Multiply two square matrices A and B modulo m. Return the result matrix.",
    examples: ["modMatMul([[1,2],[3,4]], [[5,6],[7,8]], 10) => [[9,2],[3,0]]"],
    constraints: ["1 <= n <= 100 (matrix size)", "1 <= m <= 10^9"],
    functionName: "modMatMul",
    starterCode: `function modMatMul(A, B, m) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]], 10], expected: [[9, 2], [3, 0]], label: "2x2 mod 10" },
      { input: [[[1, 0], [0, 1]], [[5, 6], [7, 8]], 100], expected: [[5, 6], [7, 8]], label: "identity mul" },
      { input: [[[2]], [[3]], 5], expected: [[1]], label: "1x1 mod 5" },
    ],
  },

  // 53 ── Legendre Symbol
  {
    id: "math-legendre",
    title: "Legendre Symbol",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Compute the Legendre symbol (a/p) for an odd prime p. Returns 1 if a is a quadratic residue mod p, -1 if not, and 0 if a is divisible by p. Use Euler's criterion: (a/p) = a^((p-1)/2) mod p.",
    examples: ["legendre(2, 7) => 1", "legendre(3, 7) => -1"],
    constraints: ["p is an odd prime", "0 <= a < p"],
    functionName: "legendre",
    starterCode: `function legendre(a, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 7], expected: 1, label: "legendre(2,7)" },
      { input: [3, 7], expected: -1, label: "legendre(3,7)" },
      { input: [0, 5], expected: 0, label: "legendre(0,5)" },
      { input: [4, 11], expected: 1, label: "legendre(4,11)" },
      { input: [2, 5], expected: -1, label: "legendre(2,5)" },
    ],
  },

  // 54 ── Derangements
  {
    id: "math-derangements",
    title: "Count Derangements",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 11-challenging. Count the number of derangements (permutations with no fixed points) of n elements. D(0)=1, D(1)=0, D(n)=(n-1)*(D(n-1)+D(n-2)).",
    examples: ["derangements(0) => 1", "derangements(3) => 2", "derangements(5) => 44"],
    constraints: ["0 <= n <= 20"],
    functionName: "derangements",
    starterCode: `function derangements(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "derangements(0)" },
      { input: [1], expected: 0, label: "derangements(1)" },
      { input: [3], expected: 2, label: "derangements(3)" },
      { input: [5], expected: 44, label: "derangements(5)" },
      { input: [10], expected: 1334961, label: "derangements(10)" },
    ],
  },

  // 55 ── Bell Numbers
  {
    id: "math-bell",
    title: "Bell Numbers",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Compute the nth Bell number B(n): the number of partitions of a set with n elements. B(0)=1. Use the Bell triangle.",
    examples: ["bell(0) => 1", "bell(3) => 5", "bell(5) => 52"],
    constraints: ["0 <= n <= 20"],
    functionName: "bell",
    starterCode: `function bell(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 1, label: "bell(0)" },
      { input: [3], expected: 5, label: "bell(3)" },
      { input: [5], expected: 52, label: "bell(5)" },
      { input: [10], expected: 115975, label: "bell(10)" },
    ],
  },

  // 56 ── Bernoulli Numbers (rational)
  {
    id: "math-bernoulli",
    title: "Bernoulli Numbers",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Compute the nth Bernoulli number B(n) as a fraction [numerator, denominator] in lowest terms. B(0)=1, B(1)=-1/2. For odd n>1, B(n)=0.",
    examples: ["bernoulli(0) => [1, 1]", "bernoulli(1) => [-1, 2]", "bernoulli(2) => [1, 6]"],
    constraints: ["0 <= n <= 20"],
    functionName: "bernoulli",
    starterCode: `function bernoulli(n) {\n  // Return [numerator, denominator]\n}`,
    testCases: [
      { input: [0], expected: [1, 1], label: "bernoulli(0)" },
      { input: [1], expected: [-1, 2], label: "bernoulli(1)" },
      { input: [2], expected: [1, 6], label: "bernoulli(2)" },
      { input: [4], expected: [-1, 30], label: "bernoulli(4)" },
      { input: [3], expected: [0, 1], label: "bernoulli(3)" },
    ],
  },

  // 57 ── Stern-Brocot Representation
  {
    id: "math-stern-brocot",
    title: "Stern-Brocot Path",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Given a positive fraction p/q in lowest terms, return the path in the Stern-Brocot tree as a string of 'L' and 'R' characters. For example, 3/5 => 'LRL'.",
    examples: ["sternBrocot(1, 1) => ''", "sternBrocot(3, 5) => 'LRL'"],
    constraints: ["1 <= p, q <= 10^6", "gcd(p,q) = 1"],
    functionName: "sternBrocot",
    starterCode: `function sternBrocot(p, q) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 1], expected: "", label: "sternBrocot(1,1)" },
      { input: [3, 5], expected: "LRL", label: "sternBrocot(3,5)" },
      { input: [2, 1], expected: "R", label: "sternBrocot(2,1)" },
      { input: [1, 3], expected: "LL", label: "sternBrocot(1,3)" },
    ],
  },

  // 58 ── Pell Numbers
  {
    id: "math-pell",
    title: "Pell Numbers",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. Compute the nth Pell number. P(0)=0, P(1)=1, P(n) = 2*P(n-1) + P(n-2).",
    examples: ["pell(0) => 0", "pell(5) => 29", "pell(7) => 169"],
    constraints: ["0 <= n <= 30"],
    functionName: "pell",
    starterCode: `function pell(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "pell(0)" },
      { input: [1], expected: 1, label: "pell(1)" },
      { input: [5], expected: 29, label: "pell(5)" },
      { input: [7], expected: 169, label: "pell(7)" },
    ],
  },

  // 59 ── Tribonacci
  {
    id: "math-tribonacci",
    title: "Tribonacci Number",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 4-novice. Return the nth Tribonacci number. T(0)=0, T(1)=1, T(2)=1, T(n)=T(n-1)+T(n-2)+T(n-3).",
    examples: ["tribonacci(0) => 0", "tribonacci(4) => 4", "tribonacci(7) => 24"],
    constraints: ["0 <= n <= 37"],
    functionName: "tribonacci",
    starterCode: `function tribonacci(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "tribonacci(0)" },
      { input: [1], expected: 1, label: "tribonacci(1)" },
      { input: [4], expected: 4, label: "tribonacci(4)" },
      { input: [7], expected: 24, label: "tribonacci(7)" },
    ],
  },

  // 60 ── Lucas Numbers
  {
    id: "math-lucas",
    title: "Lucas Numbers",
    difficulty: "easy",
    category: "Math",
    description:
      "Level 3-basic. The Lucas sequence is like Fibonacci but starts with L(0)=2, L(1)=1, L(n)=L(n-1)+L(n-2). Return L(n).",
    examples: ["lucas(0) => 2", "lucas(5) => 11", "lucas(10) => 123"],
    constraints: ["0 <= n <= 40"],
    functionName: "lucas",
    starterCode: `function lucas(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 2, label: "lucas(0)" },
      { input: [1], expected: 1, label: "lucas(1)" },
      { input: [5], expected: 11, label: "lucas(5)" },
      { input: [10], expected: 123, label: "lucas(10)" },
    ],
  },

  // 61 ── Totient Summatory Function
  {
    id: "math-totient-sum",
    title: "Totient Summatory Function",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 11-challenging. Compute the sum of Euler's totient function from 1 to n: sum of phi(k) for k=1..n.",
    examples: ["totientSum(1) => 1", "totientSum(5) => 10", "totientSum(10) => 32"],
    constraints: ["1 <= n <= 10000"],
    functionName: "totientSum",
    starterCode: `function totientSum(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "totientSum(1)" },
      { input: [5], expected: 10, label: "totientSum(5)" },
      { input: [10], expected: 32, label: "totientSum(10)" },
      { input: [100], expected: 3044, label: "totientSum(100)" },
    ],
  },

  // 62 ── Tonelli-Shanks (Square Root mod p)
  {
    id: "math-sqrt-mod-p",
    title: "Square Root Modulo Prime",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Find x such that x^2 = a (mod p) for an odd prime p. Return the smaller of the two solutions. Return -1 if no solution exists.",
    examples: ["sqrtModP(4, 7) => 2", "sqrtModP(2, 7) => 3"],
    constraints: ["1 <= a < p", "p is an odd prime <= 10^6"],
    functionName: "sqrtModP",
    starterCode: `function sqrtModP(a, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 7], expected: 2, label: "sqrtModP(4,7)" },
      { input: [2, 7], expected: 3, label: "sqrtModP(2,7)" },
      { input: [3, 7], expected: -1, label: "sqrtModP(3,7) no solution" },
      { input: [1, 5], expected: 1, label: "sqrtModP(1,5)" },
    ],
  },

  // 63 ── Primitive Root
  {
    id: "math-primitive-root",
    title: "Smallest Primitive Root",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Find the smallest primitive root modulo a prime p. A primitive root g has order p-1, meaning g^k mod p cycles through all values 1..p-1.",
    examples: ["primitiveRoot(7) => 3", "primitiveRoot(11) => 2"],
    constraints: ["2 <= p <= 10^5", "p is prime"],
    functionName: "primitiveRoot",
    starterCode: `function primitiveRoot(p) {\n  // Your code here\n}`,
    testCases: [
      { input: [7], expected: 3, label: "primitiveRoot(7)" },
      { input: [11], expected: 2, label: "primitiveRoot(11)" },
      { input: [2], expected: 1, label: "primitiveRoot(2)" },
      { input: [13], expected: 2, label: "primitiveRoot(13)" },
      { input: [23], expected: 5, label: "primitiveRoot(23)" },
    ],
  },

  // 64 ── Sum of Squares Representation
  {
    id: "math-sum-two-squares",
    title: "Sum of Two Squares",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 14-grandmaster. Given n, find a pair [a, b] with 0 <= a <= b such that a^2 + b^2 = n, or return null if impossible. Return the pair with smallest a.",
    examples: ["sumTwoSquares(5) => [1, 2]", "sumTwoSquares(3) => null"],
    constraints: ["1 <= n <= 10^6"],
    functionName: "sumTwoSquares",
    starterCode: `function sumTwoSquares(n) {\n  // Return [a, b] or null\n}`,
    testCases: [
      { input: [5], expected: [1, 2], label: "sumTwoSquares(5)" },
      { input: [3], expected: null, label: "sumTwoSquares(3)" },
      { input: [25], expected: [0, 5], label: "sumTwoSquares(25)" },
      { input: [50], expected: [1, 7], label: "sumTwoSquares(50)" },
      { input: [2], expected: [1, 1], label: "sumTwoSquares(2)" },
    ],
  },

  // ═══════════════════════════════════════════════════════
  // LEVEL 17-20: EXTREME / IMPOSSIBLE
  // ═══════════════════════════════════════════════════════

  // 65 ── FFT-based Polynomial Multiplication
  {
    id: "math-fft-poly-mult",
    title: "Polynomial Multiplication (FFT)",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 17-mythical. Multiply two polynomials represented as coefficient arrays using FFT. polyMul([1,2],[3,4]) means (1+2x)*(3+4x) = 3+10x+8x^2 => [3,10,8].",
    examples: ["polyMul([1,2],[3,4]) => [3,10,8]", "polyMul([1,1],[1,1]) => [1,2,1]"],
    constraints: ["Polynomials have at most 10000 terms", "Coefficients are integers"],
    functionName: "polyMul",
    starterCode: `function polyMul(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], [3, 4]], expected: [3, 10, 8], label: "polyMul([1,2],[3,4])" },
      { input: [[1, 1], [1, 1]], expected: [1, 2, 1], label: "polyMul([1,1],[1,1])" },
      { input: [[1, 0, 1], [1, 1]], expected: [1, 1, 1, 1], label: "polyMul([1,0,1],[1,1])" },
      { input: [[5], [3]], expected: [15], label: "polyMul([5],[3])" },
    ],
  },

  // 66 ── Number Theoretic Transform (NTT)
  {
    id: "math-ntt",
    title: "Number Theoretic Transform (NTT)",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 18-transcendent. Multiply two polynomials modulo 998244353 using NTT (Number Theoretic Transform). Return coefficient array mod 998244353.",
    examples: ["nttMul([1,2],[3,4], 998244353) => [3,10,8]"],
    constraints: ["Polynomials have at most 100000 terms", "Modulus is 998244353"],
    functionName: "nttMul",
    starterCode: `function nttMul(a, b, mod) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], [3, 4], 998244353], expected: [3, 10, 8], label: "nttMul basic" },
      { input: [[1, 1, 1], [1, 1], 998244353], expected: [1, 2, 2, 1], label: "nttMul three terms" },
      { input: [[1000000], [1000000], 998244353], expected: [49417], label: "nttMul large coeff" },
      { input: [[0], [1, 2, 3], 998244353], expected: [0, 0, 0], label: "nttMul with zero" },
    ],
  },

  // 67 ── Discrete Logarithm (Baby-Step Giant-Step)
  {
    id: "math-discrete-log",
    title: "Discrete Logarithm (BSGS)",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 17-mythical. Solve g^x = h (mod p) for x using the baby-step giant-step algorithm. Return the smallest non-negative x, or -1 if no solution exists.",
    examples: ["discreteLog(2, 8, 13) => 3", "discreteLog(3, 7, 11) => 8"],
    constraints: ["2 <= p <= 10^6, p is prime", "1 <= g, h < p"],
    functionName: "discreteLog",
    starterCode: `function discreteLog(g, h, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 8, 13], expected: 3, label: "discreteLog(2,8,13)" },
      { input: [3, 7, 11], expected: 8, label: "discreteLog(3,7,11)" },
      { input: [2, 1, 5], expected: 0, label: "discreteLog(2,1,5)" },
      { input: [5, 3, 7], expected: 5, label: "discreteLog(5,3,7)" },
    ],
  },

  // 68 ── Quadratic Sieve Simulation
  {
    id: "math-quadratic-sieve-sim",
    title: "Quadratic Sieve Factorization",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 19-impossible. Implement a simplified quadratic sieve to factor a semiprime (product of two primes). Given n = p*q, return [p, q] with p <= q. For simplicity, use trial division with sieved smooth numbers.",
    examples: ["quadraticSieve(15) => [3, 5]", "quadraticSieve(221) => [13, 17]"],
    constraints: ["4 <= n <= 10^9", "n is a semiprime"],
    functionName: "quadraticSieve",
    starterCode: `function quadraticSieve(n) {\n  // Return [p, q] with p <= q\n}`,
    testCases: [
      { input: [15], expected: [3, 5], label: "quadraticSieve(15)" },
      { input: [221], expected: [13, 17], label: "quadraticSieve(221)" },
      { input: [1073], expected: [29, 37], label: "quadraticSieve(1073)" },
      { input: [6], expected: [2, 3], label: "quadraticSieve(6)" },
    ],
  },

  // 69 ── Elliptic Curve Point Addition
  {
    id: "math-elliptic-curve",
    title: "Elliptic Curve Point Addition",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 20-impossible. Implement point addition on an elliptic curve y^2 = x^3 + ax + b over a prime field Fp. Points are [x, y] or null (point at infinity). Return the sum P + Q on the curve.",
    examples: ["ecAdd([0, 1], [1, 2], 0, 1, 5) => [4, 2]"],
    constraints: ["p is a prime <= 10^6", "Points are on the curve"],
    functionName: "ecAdd",
    starterCode: `function ecAdd(P, Q, a, b, p) {\n  // P, Q are [x,y] or null (infinity)\n  // curve: y^2 = x^3 + ax + b (mod p)\n  // Return [x, y] or null\n}`,
    testCases: [
      { input: [[0, 1], [1, 2], 0, 1, 5], expected: [4, 2], label: "ecAdd basic" },
      { input: [null, [1, 2], 0, 1, 5], expected: [1, 2], label: "ecAdd infinity + P" },
      { input: [[1, 2], null, 0, 1, 5], expected: [1, 2], label: "ecAdd P + infinity" },
      { input: [null, null, 0, 1, 5], expected: null, label: "ecAdd infinity + infinity" },
    ],
  },

  // 70 ── Elliptic Curve Scalar Multiplication
  {
    id: "math-ec-scalar-mul",
    title: "Elliptic Curve Scalar Multiplication",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 20-impossible. Compute k*P on elliptic curve y^2 = x^3 + ax + b mod p using double-and-add. P is [x,y] or null.",
    examples: ["ecMul(2, [0, 1], 0, 1, 5) => [4, 2]"],
    constraints: ["0 <= k <= 10^6", "p is prime"],
    functionName: "ecMul",
    starterCode: `function ecMul(k, P, a, b, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, [0, 1], 0, 1, 5], expected: null, label: "ecMul 0*P" },
      { input: [1, [0, 1], 0, 1, 5], expected: [0, 1], label: "ecMul 1*P" },
      { input: [2, [0, 1], 0, 1, 5], expected: [4, 2], label: "ecMul 2*P" },
      { input: [3, [0, 1], 0, 1, 5], expected: [1, 2], label: "ecMul 3*P" },
    ],
  },

  // 71 ── Zeckendorf Representation
  {
    id: "math-zeckendorf",
    title: "Zeckendorf Representation",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 8-skilled. Every positive integer has a unique representation as a sum of non-consecutive Fibonacci numbers (Zeckendorf's theorem). Return the Fibonacci numbers used in decreasing order.",
    examples: ["zeckendorf(10) => [8, 2]", "zeckendorf(100) => [89, 8, 3]"],
    constraints: ["1 <= n <= 10^9"],
    functionName: "zeckendorf",
    starterCode: `function zeckendorf(n) {\n  // Return array of Fibonacci numbers in decreasing order\n}`,
    testCases: [
      { input: [10], expected: [8, 2], label: "zeckendorf(10)" },
      { input: [100], expected: [89, 8, 3], label: "zeckendorf(100)" },
      { input: [1], expected: [1], label: "zeckendorf(1)" },
      { input: [42], expected: [34, 8], label: "zeckendorf(42)" },
    ],
  },

  // 72 ── Multiplicative Order
  {
    id: "math-mult-order",
    title: "Multiplicative Order",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 13-master. Find the multiplicative order of a modulo n: the smallest positive integer k such that a^k = 1 (mod n). gcd(a,n) must be 1.",
    examples: ["multOrder(2, 7) => 3", "multOrder(3, 7) => 6"],
    constraints: ["1 <= a, n <= 10^6", "gcd(a, n) = 1"],
    functionName: "multOrder",
    starterCode: `function multOrder(a, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 7], expected: 3, label: "multOrder(2,7)" },
      { input: [3, 7], expected: 6, label: "multOrder(3,7)" },
      { input: [1, 5], expected: 1, label: "multOrder(1,5)" },
      { input: [10, 7], expected: 6, label: "multOrder(10,7)" },
    ],
  },

  // 73 ── Farey Sequence
  {
    id: "math-farey",
    title: "Farey Sequence",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 12-formidable. Generate the Farey sequence of order n: the ascending sequence of all reduced fractions p/q with 0 <= p/q <= 1 and q <= n. Return as array of [p,q] pairs.",
    examples: ["farey(3) => [[0,1],[1,3],[1,2],[2,3],[1,1]]"],
    constraints: ["1 <= n <= 100"],
    functionName: "farey",
    starterCode: `function farey(n) {\n  // Return array of [p,q] pairs\n}`,
    testCases: [
      { input: [1], expected: [[0, 1], [1, 1]], label: "farey(1)" },
      { input: [3], expected: [[0, 1], [1, 3], [1, 2], [2, 3], [1, 1]], label: "farey(3)" },
      { input: [2], expected: [[0, 1], [1, 2], [1, 1]], label: "farey(2)" },
    ],
  },

  // 74 ── Cantor Pairing Function
  {
    id: "math-cantor-pair",
    title: "Cantor Pairing Function",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 8-skilled. Implement the Cantor pairing function and its inverse. cantorPair(a,b) maps two non-negative integers to a single non-negative integer. cantorUnpair(z) returns [a,b]. Return [cantorPair(a,b), cantorUnpair(cantorPair(a,b))].",
    examples: ["cantorPair(1, 2) => 8", "cantorUnpair(8) => [1, 2]"],
    constraints: ["0 <= a, b <= 1000"],
    functionName: "cantorPair",
    starterCode: `function cantorPair(a, b) {\n  // Return the Cantor pairing value\n}`,
    testCases: [
      { input: [0, 0], expected: 0, label: "cantorPair(0,0)" },
      { input: [1, 2], expected: 8, label: "cantorPair(1,2)" },
      { input: [2, 1], expected: 7, label: "cantorPair(2,1)" },
      { input: [3, 3], expected: 24, label: "cantorPair(3,3)" },
    ],
  },

  // 75 ── Gaussian Integer Norm
  {
    id: "math-gaussian-norm",
    title: "Gaussian Integer Multiplication",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 9-advanced. Multiply two Gaussian integers (a+bi) and (c+di). Return [real, imaginary] of the product.",
    examples: ["gaussMul([3, 2], [1, 4]) => [-5, 14]"],
    constraints: ["-10^6 <= a, b, c, d <= 10^6"],
    functionName: "gaussMul",
    starterCode: `function gaussMul(z1, z2) {\n  // z1 = [a, b] means a+bi\n  // Return [real, imag]\n}`,
    testCases: [
      { input: [[3, 2], [1, 4]], expected: [-5, 14], label: "gaussMul([3,2],[1,4])" },
      { input: [[1, 0], [0, 1]], expected: [0, 1], label: "gaussMul 1*i" },
      { input: [[0, 1], [0, 1]], expected: [-1, 0], label: "gaussMul i*i" },
      { input: [[2, 3], [2, -3]], expected: [13, 0], label: "gaussMul conjugates" },
    ],
  },

  // 76 ── Modular Fibonacci (Pisano Period)
  {
    id: "math-pisano",
    title: "Pisano Period",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 16-ethereal. The Pisano period pi(m) is the period of the Fibonacci sequence modulo m. Find pi(m).",
    examples: ["pisano(2) => 3", "pisano(3) => 8", "pisano(10) => 60"],
    constraints: ["1 <= m <= 10000"],
    functionName: "pisano",
    starterCode: `function pisano(m) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: 1, label: "pisano(1)" },
      { input: [2], expected: 3, label: "pisano(2)" },
      { input: [3], expected: 8, label: "pisano(3)" },
      { input: [10], expected: 60, label: "pisano(10)" },
    ],
  },

  // 77 ── Chinese Remainder Garner's Algorithm
  {
    id: "math-garner",
    title: "Garner's Algorithm",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 16-ethereal. Given a system of congruences x = r_i (mod m_i) where the moduli are pairwise coprime, use Garner's algorithm to find x mod (product of all moduli). Return x.",
    examples: ["garner([2, 3], [3, 5]) => 8"],
    constraints: ["1 <= number of moduli <= 10", "Moduli are pairwise coprime"],
    functionName: "garner",
    starterCode: `function garner(remainders, moduli) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 3], [3, 5]], expected: 8, label: "garner basic" },
      { input: [[1, 2, 3], [2, 3, 5]], expected: 23, label: "garner three mods" },
      { input: [[0], [7]], expected: 0, label: "garner single" },
      { input: [[1, 1], [2, 3]], expected: 1, label: "garner x=1" },
    ],
  },

  // 78 ── Stern's Diatomic Series
  {
    id: "math-stern-diatomic",
    title: "Stern's Diatomic Series",
    difficulty: "medium",
    category: "Math",
    description:
      "Level 10-expert. Compute the nth element of Stern's diatomic series: s(0)=0, s(1)=1, s(2n)=s(n), s(2n+1)=s(n)+s(n+1).",
    examples: ["stern(0) => 0", "stern(1) => 1", "stern(4) => 1", "stern(7) => 3"],
    constraints: ["0 <= n <= 10^6"],
    functionName: "stern",
    starterCode: `function stern(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: 0, label: "stern(0)" },
      { input: [1], expected: 1, label: "stern(1)" },
      { input: [4], expected: 1, label: "stern(4)" },
      { input: [7], expected: 3, label: "stern(7)" },
      { input: [100], expected: 7, label: "stern(100)" },
    ],
  },

  // 79 ── Lagrange Interpolation
  {
    id: "math-lagrange-interp",
    title: "Lagrange Interpolation",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 16-ethereal. Given n points (x_i, y_i), compute the value of the unique polynomial of degree <= n-1 passing through all points, evaluated at a target x. Return the result as a floating point number rounded to 6 decimal places.",
    examples: ["lagrange([[0,0],[1,1],[2,4]], 3) => 9"],
    constraints: ["2 <= n <= 20", "All x_i are distinct"],
    functionName: "lagrange",
    starterCode: `function lagrange(points, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[0, 0], [1, 1], [2, 4]], 3], expected: 9, label: "lagrange quadratic" },
      { input: [[[1, 1], [2, 4]], 3], expected: 7, label: "lagrange linear" },
      { input: [[[0, 1], [1, 0], [2, 1]], 0.5], expected: 0.375, label: "lagrange fractional" },
    ],
  },

  // 80 ── Discrete Fourier Transform
  {
    id: "math-dft",
    title: "Discrete Fourier Transform",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 18-transcendent. Compute the DFT of a sequence of real numbers. Return the magnitudes of each frequency component, rounded to 4 decimal places.",
    examples: ["dftMagnitudes([1, 0, 1, 0]) => [2, 0, 2, 0]"],
    constraints: ["1 <= n <= 1024"],
    functionName: "dftMagnitudes",
    starterCode: `function dftMagnitudes(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 0, 1, 0]], expected: [2, 0, 2, 0], label: "dftMagnitudes simple" },
      { input: [[1, 1, 1, 1]], expected: [4, 0, 0, 0], label: "dftMagnitudes constant" },
      { input: [[1, 0]], expected: [1, 1], label: "dftMagnitudes two" },
    ],
  },

  // 81 ── Pollard p-1 Factoring
  {
    id: "math-pollard-p1",
    title: "Pollard p-1 Factorization",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 17-mythical. Implement Pollard's p-1 algorithm to find a non-trivial factor of n. The method works well when p-1 has only small prime factors (B-smooth). Use B=1000. Return the smallest prime factor.",
    examples: ["pollardP1(299) => 13"],
    constraints: ["2 <= n <= 10^9", "n is composite"],
    functionName: "pollardP1",
    starterCode: `function pollardP1(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [299], expected: 13, label: "pollardP1(299)" },
      { input: [15], expected: 3, label: "pollardP1(15)" },
      { input: [1000003 * 2], expected: 2, label: "pollardP1 even" },
      { input: [91], expected: 7, label: "pollardP1(91)" },
    ],
  },

  // 82 ── Cornacchia's Algorithm
  {
    id: "math-cornacchia",
    title: "Cornacchia's Algorithm",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 19-impossible. Solve x^2 + d*y^2 = p for a prime p and positive d < p. Return [x, y] with x >= y >= 0, or null if no solution. Uses a modified Euclidean algorithm.",
    examples: ["cornacchia(1, 5) => [2, 1]", "cornacchia(1, 13) => [3, 2]"],
    constraints: ["1 <= d < p", "p is prime"],
    functionName: "cornacchia",
    starterCode: `function cornacchia(d, p) {\n  // Return [x, y] or null\n}`,
    testCases: [
      { input: [1, 5], expected: [2, 1], label: "cornacchia(1,5)" },
      { input: [1, 13], expected: [3, 2], label: "cornacchia(1,13)" },
      { input: [1, 2], expected: [1, 1], label: "cornacchia(1,2)" },
      { input: [2, 3], expected: [1, 1], label: "cornacchia(2,3)" },
    ],
  },

  // 83 ── Jacobi Symbol
  {
    id: "math-jacobi",
    title: "Jacobi Symbol",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 15-legendary. Compute the Jacobi symbol (a/n) for odd n > 0. This generalizes the Legendre symbol to composite odd moduli. Uses quadratic reciprocity.",
    examples: ["jacobi(2, 15) => 1", "jacobi(7, 15) => -1"],
    constraints: ["n is odd and > 0", "a >= 0"],
    functionName: "jacobi",
    starterCode: `function jacobi(a, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 15], expected: 1, label: "jacobi(2,15)" },
      { input: [7, 15], expected: -1, label: "jacobi(7,15)" },
      { input: [0, 1], expected: 1, label: "jacobi(0,1)" },
      { input: [1, 7], expected: 1, label: "jacobi(1,7)" },
      { input: [5, 21], expected: 1, label: "jacobi(5,21)" },
    ],
  },

  // 84 ── Modular Square Root (Cipolla's)
  {
    id: "math-cipolla",
    title: "Cipolla's Algorithm",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 19-impossible. Implement Cipolla's algorithm to find x such that x^2 = n (mod p) for an odd prime p. Return the smaller solution, or -1 if no solution exists.",
    examples: ["cipolla(10, 13) => 6"],
    constraints: ["1 <= n < p", "p is an odd prime"],
    functionName: "cipolla",
    starterCode: `function cipolla(n, p) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 13], expected: 6, label: "cipolla(10,13)" },
      { input: [4, 7], expected: 2, label: "cipolla(4,7)" },
      { input: [2, 7], expected: 3, label: "cipolla(2,7)" },
      { input: [3, 7], expected: -1, label: "cipolla(3,7) no solution" },
    ],
  },

  // 85 ── Linear Recurrence via Matrix Exp
  {
    id: "math-linear-recurrence",
    title: "Linear Recurrence Solver",
    difficulty: "hard",
    category: "Math",
    description:
      "Level 17-mythical. Given a linear recurrence defined by coefficients c and initial values init, compute the nth term mod 10^9+7. The recurrence is f(n) = c[0]*f(n-1) + c[1]*f(n-2) + ... Uses matrix exponentiation.",
    examples: ["linRec([1, 1], [0, 1], 10) => 55"],
    constraints: ["size of coeffs = size of init <= 10", "0 <= n <= 10^9"],
    functionName: "linRec",
    starterCode: `function linRec(coeffs, init, n) {\n  // coeffs: [c0, c1, ...], init: [f(0), f(1), ...]\n  // Return f(n) mod 10^9+7\n}`,
    testCases: [
      { input: [[1, 1], [0, 1], 10], expected: 55, label: "linRec fibonacci(10)" },
      { input: [[1, 1], [0, 1], 0], expected: 0, label: "linRec fibonacci(0)" },
      { input: [[2, 1], [0, 1], 5], expected: 29, label: "linRec pell(5)" },
      { input: [[1, 1, 1], [0, 1, 1], 7], expected: 24, label: "linRec tribonacci(7)" },
    ],
  },
];
