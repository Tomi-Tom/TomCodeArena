import type { TestCase } from "./challenges";

export interface StringChallenge {
  id: string;
  title: string;
  difficulty: string;
  category: "Strings";
  description: string;
  examples: string[];
  constraints: string[];
  functionName: string;
  starterCode: string;
  testCases: TestCase[];
  solution: string;
}

export const stringChallenges: StringChallenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1 — BEGINNER
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-reverse-string",
    title: "Reverse a String",
    difficulty: "1-beginner",
    category: "Strings",
    description:
      "Write a function that takes a string and returns it reversed.\n\nExamples:\n  reverseStr(\"hello\") => \"olleh\"\n  reverseStr(\"world\") => \"dlrow\"\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['reverseStr("hello") => "olleh"', 'reverseStr("world") => "dlrow"'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "reverseStr",
    starterCode: `function reverseStr(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: "olleh", label: '"hello"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: ["abcdef"], expected: "fedcba", label: '"abcdef"' },
      { input: ["racecar"], expected: "racecar", label: '"racecar"' },
    ],
    solution: `function reverseStr(s) {\n  return s.split('').reverse().join('');\n}`,
  },
  {
    id: "str-count-vowels",
    title: "Count Vowels",
    difficulty: "1-beginner",
    category: "Strings",
    description:
      "Return the number of vowels (a, e, i, o, u) in a string. Case-insensitive.\n\nExamples:\n  countVowels(\"hello\") => 2\n  countVowels(\"AEIOU\") => 5\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['countVowels("hello") => 2', 'countVowels("AEIOU") => 5'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "countVowels",
    starterCode: `function countVowels(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: 2, label: '"hello"' },
      { input: ["AEIOU"], expected: 5, label: '"AEIOU"' },
      { input: ["bcdfg"], expected: 0, label: '"bcdfg"' },
      { input: [""], expected: 0, label: "empty string" },
      { input: ["aEiOu"], expected: 5, label: '"aEiOu"' },
    ],
    solution: `function countVowels(s) {\n  return (s.match(/[aeiou]/gi) || []).length;\n}`,
  },
  {
    id: "str-capitalize-first",
    title: "Capitalize First Letter",
    difficulty: "1-beginner",
    category: "Strings",
    description:
      "Write a function that capitalizes the first letter of a string and lowercases the rest.\n\nExamples:\n  capitalizeFirst(\"hello\") => \"Hello\"\n  capitalizeFirst(\"WORLD\") => \"World\"\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['capitalizeFirst("hello") => "Hello"', 'capitalizeFirst("WORLD") => "World"'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "capitalizeFirst",
    starterCode: `function capitalizeFirst(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: "Hello", label: '"hello"' },
      { input: ["WORLD"], expected: "World", label: '"WORLD"' },
      { input: ["a"], expected: "A", label: '"a"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["javaScript"], expected: "Javascript", label: '"javaScript"' },
    ],
    solution: `function capitalizeFirst(s) {\n  if (!s) return '';\n  return s[0].toUpperCase() + s.slice(1).toLowerCase();\n}`,
  },
  {
    id: "str-is-palindrome",
    title: "Is Palindrome",
    difficulty: "1-beginner",
    category: "Strings",
    description:
      "Check if a string is a palindrome (reads the same forwards and backwards). Consider only alphanumeric characters and ignore case.\n\nExamples:\n  isPalindrome(\"racecar\") => true\n  isPalindrome(\"hello\") => false\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['isPalindrome("racecar") => true', 'isPalindrome("hello") => false'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "isPalindrome",
    starterCode: `function isPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["racecar"], expected: true, label: '"racecar"' },
      { input: ["hello"], expected: false, label: '"hello"' },
      { input: ["A man, a plan, a canal: Panama"], expected: true, label: '"A man, a plan, a canal: Panama"' },
      { input: [""], expected: true, label: "empty string" },
      { input: ["ab"], expected: false, label: '"ab"' },
    ],
    solution: `function isPalindrome(s) {\n  const cleaned = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();\n  return cleaned === cleaned.split('').reverse().join('');\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 2 — NOVICE
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-repeat-string",
    title: "Repeat String",
    difficulty: "2-novice",
    category: "Strings",
    description:
      "Write a function that repeats a string n times by building the result manually (without using any built-in string repetition function).\n\nExamples:\n  repeatStr(\"abc\", 3) => \"abcabcabc\"\n  repeatStr(\"x\", 5) => \"xxxxx\"\n\nConstraints:\n- 0 <= n <= 1000\n- 0 <= s.length <= 100",
    examples: ['repeatStr("abc", 3) => "abcabcabc"', 'repeatStr("x", 5) => "xxxxx"'],
    constraints: ["0 <= n <= 1000", "0 <= s.length <= 100"],
    functionName: "repeatStr",
    starterCode: `function repeatStr(s, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", 3], expected: "abcabcabc", label: '"abc", 3' },
      { input: ["x", 5], expected: "xxxxx", label: '"x", 5' },
      { input: ["hi", 0], expected: "", label: '"hi", 0' },
      { input: ["", 10], expected: "", label: '"", 10' },
      { input: ["ab", 1], expected: "ab", label: '"ab", 1' },
    ],
    solution: `function repeatStr(s, n) {\n  let result = '';\n  for (let i = 0; i < n; i++) result += s;\n  return result;\n}`,
  },
  {
    id: "str-truncate",
    title: "Truncate String",
    difficulty: "2-novice",
    category: "Strings",
    description:
      "Truncate a string to a given max length. If truncated, append '...' (the '...' counts toward the max length). If the string is shorter or equal to maxLen, return it as-is.\n\nExamples:\n  truncate(\"Hello World\", 8) => \"Hello...\"\n  truncate(\"Hi\", 10) => \"Hi\"\n\nConstraints:\n- maxLen >= 3",
    examples: ['truncate("Hello World", 8) => "Hello..."', 'truncate("Hi", 10) => "Hi"'],
    constraints: ["maxLen >= 3"],
    functionName: "truncate",
    starterCode: `function truncate(s, maxLen) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello World", 8], expected: "Hello...", label: '"Hello World", 8' },
      { input: ["Hi", 10], expected: "Hi", label: '"Hi", 10' },
      { input: ["abcdef", 6], expected: "abcdef", label: '"abcdef", 6' },
      { input: ["abcdef", 5], expected: "ab...", label: '"abcdef", 5' },
      { input: ["abc", 3], expected: "abc", label: '"abc", 3' },
    ],
    solution: `function truncate(s, maxLen) {\n  if (s.length <= maxLen) return s;\n  return s.slice(0, maxLen - 3) + '...';\n}`,
  },
  {
    id: "str-remove-spaces",
    title: "Remove All Spaces",
    difficulty: "2-novice",
    category: "Strings",
    description:
      "Write a function that removes all whitespace characters from a string.\n\nExamples:\n  removeSpaces(\"hello world\") => \"helloworld\"\n  removeSpaces(\"  a b  c  \") => \"abc\"\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['removeSpaces("hello world") => "helloworld"', 'removeSpaces("  a b  c  ") => "abc"'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "removeSpaces",
    starterCode: `function removeSpaces(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world"], expected: "helloworld", label: '"hello world"' },
      { input: ["  a b  c  "], expected: "abc", label: '"  a b  c  "' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["nospaces"], expected: "nospaces", label: '"nospaces"' },
      { input: ["   "], expected: "", label: '"   "' },
    ],
    solution: `function removeSpaces(s) {\n  return s.replace(/\\s/g, '');\n}`,
  },
  {
    id: "str-first-unique-char",
    title: "First Unique Character",
    difficulty: "2-novice",
    category: "Strings",
    description:
      "Given a string, find the first non-repeating character and return its index. If none exists, return -1.\n\nExamples:\n  firstUniqChar(\"leetcode\") => 0\n  firstUniqChar(\"aabb\") => -1\n\nConstraints:\n- s consists of lowercase English letters only\n- 0 <= s.length <= 10000",
    examples: ['firstUniqChar("leetcode") => 0', 'firstUniqChar("aabb") => -1'],
    constraints: ["s consists of lowercase English letters only", "0 <= s.length <= 10000"],
    functionName: "firstUniqChar",
    starterCode: `function firstUniqChar(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["leetcode"], expected: 0, label: '"leetcode"' },
      { input: ["loveleetcode"], expected: 2, label: '"loveleetcode"' },
      { input: ["aabb"], expected: -1, label: '"aabb"' },
      { input: [""], expected: -1, label: "empty string" },
      { input: ["z"], expected: 0, label: '"z"' },
    ],
    solution: `function firstUniqChar(s) {\n  const count = {};\n  for (const c of s) count[c] = (count[c] || 0) + 1;\n  for (let i = 0; i < s.length; i++) {\n    if (count[s[i]] === 1) return i;\n  }\n  return -1;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 3 — BASIC
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-count-words",
    title: "Count Words",
    difficulty: "3-basic",
    category: "Strings",
    description:
      "Count the number of words in a string. Words are separated by one or more spaces. Leading/trailing spaces should be ignored.\n\nExamples:\n  countWords(\"hello world\") => 2\n  countWords(\"  foo  bar  baz  \") => 3\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['countWords("hello world") => 2', 'countWords("  foo  bar  baz  ") => 3'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "countWords",
    starterCode: `function countWords(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world"], expected: 2, label: '"hello world"' },
      { input: ["  foo  bar  baz  "], expected: 3, label: '"  foo  bar  baz  "' },
      { input: [""], expected: 0, label: "empty string" },
      { input: ["   "], expected: 0, label: '"   "' },
      { input: ["single"], expected: 1, label: '"single"' },
    ],
    solution: `function countWords(s) {\n  const trimmed = s.trim();\n  if (!trimmed) return 0;\n  return trimmed.split(/\\s+/).length;\n}`,
  },
  {
    id: "str-reverse-words",
    title: "Reverse Words in String",
    difficulty: "3-basic",
    category: "Strings",
    description:
      "Given a string, reverse the order of words. Remove leading/trailing spaces and reduce multiple spaces to single space.\n\nExamples:\n  reverseWords(\"the sky is blue\") => \"blue is sky the\"\n  reverseWords(\"  hello world  \") => \"world hello\"\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['reverseWords("the sky is blue") => "blue is sky the"', 'reverseWords("  hello world  ") => "world hello"'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "reverseWords",
    starterCode: `function reverseWords(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["the sky is blue"], expected: "blue is sky the", label: '"the sky is blue"' },
      { input: ["  hello world  "], expected: "world hello", label: '"  hello world  "' },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: ["  Bob   Loves   Alice  "], expected: "Alice Loves Bob", label: '"  Bob   Loves   Alice  "' },
    ],
    solution: `function reverseWords(s) {\n  return s.trim().split(/\\s+/).reverse().join(' ');\n}`,
  },
  {
    id: "str-title-case",
    title: "Title Case",
    difficulty: "3-basic",
    category: "Strings",
    description:
      "Convert a string to title case: capitalize the first letter of each word, lowercase the rest.\n\nExamples:\n  titleCase(\"hello world\") => \"Hello World\"\n  titleCase(\"the QUICK brown FOX\") => \"The Quick Brown Fox\"\n\nConstraints:\n- Words are separated by single spaces",
    examples: ['titleCase("hello world") => "Hello World"', 'titleCase("the QUICK brown FOX") => "The Quick Brown Fox"'],
    constraints: ["Words are separated by single spaces"],
    functionName: "titleCase",
    starterCode: `function titleCase(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world"], expected: "Hello World", label: '"hello world"' },
      { input: ["the QUICK brown FOX"], expected: "The Quick Brown Fox", label: '"the QUICK brown FOX"' },
      { input: ["a"], expected: "A", label: '"a"' },
      { input: [""], expected: "", label: "empty string" },
    ],
    solution: `function titleCase(s) {\n  if (!s) return '';\n  return s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');\n}`,
  },
  {
    id: "str-char-frequency",
    title: "Character Frequency",
    difficulty: "3-basic",
    category: "Strings",
    description:
      "Return a map (key-value structure) with the frequency count of each character in the string. Case-sensitive.\n\nExamples:\n  charFreq(\"aab\") => {a:2, b:1}\n  charFreq(\"hello\") => {h:1, e:1, l:2, o:1}\n\nConstraints:\n- 0 <= s.length <= 10000",
    examples: ['charFreq("aab") => {a:2, b:1}', 'charFreq("hello") => {h:1, e:1, l:2, o:1}'],
    constraints: ["0 <= s.length <= 10000"],
    functionName: "charFreq",
    starterCode: `function charFreq(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: { a: 2, b: 1 }, label: '"aab"' },
      { input: ["hello"], expected: { h: 1, e: 1, l: 2, o: 1 }, label: '"hello"' },
      { input: [""], expected: {}, label: "empty string" },
      { input: ["aaa"], expected: { a: 3 }, label: '"aaa"' },
    ],
    solution: `function charFreq(s) {\n  const freq = {};\n  for (const c of s) freq[c] = (freq[c] || 0) + 1;\n  return freq;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 4 — EASY
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-is-subsequence",
    title: "Is Subsequence",
    difficulty: "4-easy",
    category: "Strings",
    description:
      "Given two strings s and t, check if s is a subsequence of t. A subsequence keeps relative order but not necessarily contiguous.\n\nExamples:\n  isSubsequence(\"ace\", \"abcde\") => true\n  isSubsequence(\"aec\", \"abcde\") => false\n\nConstraints:\n- 0 <= s.length <= 100\n- 0 <= t.length <= 10000",
    examples: ['isSubsequence("ace", "abcde") => true', 'isSubsequence("aec", "abcde") => false'],
    constraints: ["0 <= s.length <= 100", "0 <= t.length <= 10000"],
    functionName: "isSubsequence",
    starterCode: `function isSubsequence(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ace", "abcde"], expected: true, label: '"ace" in "abcde"' },
      { input: ["aec", "abcde"], expected: false, label: '"aec" in "abcde"' },
      { input: ["", "anything"], expected: true, label: 'empty s' },
      { input: ["abc", ""], expected: false, label: 'empty t' },
      { input: ["b", "abc"], expected: true, label: '"b" in "abc"' },
    ],
    solution: `function isSubsequence(s, t) {\n  let si = 0;\n  for (let ti = 0; ti < t.length && si < s.length; ti++) {\n    if (s[si] === t[ti]) si++;\n  }\n  return si === s.length;\n}`,
  },
  {
    id: "str-longest-word",
    title: "Longest Word",
    difficulty: "4-easy",
    category: "Strings",
    description:
      "Find the longest word in a sentence. If there are ties, return the first one. Words are separated by spaces and may contain only letters.\n\nExamples:\n  longestWord(\"The quick brown fox\") => \"quick\"\n  longestWord(\"hi\") => \"hi\"\n\nConstraints:\n- At least one word in the string",
    examples: ['longestWord("The quick brown fox") => "quick"', 'longestWord("hi") => "hi"'],
    constraints: ["At least one word in the string"],
    functionName: "longestWord",
    starterCode: `function longestWord(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["The quick brown fox"], expected: "quick", label: '"The quick brown fox"' },
      { input: ["hi"], expected: "hi", label: '"hi"' },
      { input: ["a bb ccc dd e"], expected: "ccc", label: '"a bb ccc dd e"' },
      { input: ["fun time"], expected: "time", label: '"fun time"' },
    ],
    solution: `function longestWord(s) {\n  const words = s.split(' ');\n  let longest = '';\n  for (const w of words) {\n    if (w.length > longest.length) longest = w;\n  }\n  return longest;\n}`,
  },
  {
    id: "str-compress-basic",
    title: "Basic String Compression",
    difficulty: "4-easy",
    category: "Strings",
    description:
      "Compress a string using counts of repeated characters. If the compressed string is not shorter, return the original.\n\nExamples:\n  compress(\"aabcccccaaa\") => \"a2b1c5a3\"\n  compress(\"abc\") => \"abc\"\n\nConstraints:\n- s consists of uppercase and lowercase letters\n- 0 <= s.length <= 10000",
    examples: ['compress("aabcccccaaa") => "a2b1c5a3"', 'compress("abc") => "abc"'],
    constraints: ["s consists of uppercase and lowercase letters", "0 <= s.length <= 10000"],
    functionName: "compress",
    starterCode: `function compress(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabcccccaaa"], expected: "a2b1c5a3", label: '"aabcccccaaa"' },
      { input: ["abc"], expected: "abc", label: '"abc"' },
      { input: ["aaa"], expected: "a3", label: '"aaa"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["aabb"], expected: "aabb", label: '"aabb"' },
    ],
    solution: `function compress(s) {\n  if (!s) return '';\n  let comp = '';\n  let count = 1;\n  for (let i = 1; i <= s.length; i++) {\n    if (i < s.length && s[i] === s[i-1]) {\n      count++;\n    } else {\n      comp += s[i-1] + count;\n      count = 1;\n    }\n  }\n  return comp.length < s.length ? comp : s;\n}`,
  },
  {
    id: "str-pangram",
    title: "Pangram Checker",
    difficulty: "4-easy",
    category: "Strings",
    description:
      "A pangram is a sentence that contains every letter of the alphabet at least once. Check if a string is a pangram. Case-insensitive.\n\nExamples:\n  isPangram(\"The quick brown fox jumps over the lazy dog\") => true\n  isPangram(\"Hello world\") => false\n\nConstraints:\n- s consists of printable ASCII characters",
    examples: ['isPangram("The quick brown fox jumps over the lazy dog") => true', 'isPangram("Hello world") => false'],
    constraints: ["s consists of printable ASCII characters"],
    functionName: "isPangram",
    starterCode: `function isPangram(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["The quick brown fox jumps over the lazy dog"], expected: true, label: "classic pangram" },
      { input: ["Hello world"], expected: false, label: '"Hello world"' },
      { input: ["abcdefghijklmnopqrstuvwxyz"], expected: true, label: "alphabet" },
      { input: [""], expected: false, label: "empty string" },
    ],
    solution: `function isPangram(s) {\n  const lower = s.toLowerCase();\n  for (let c = 97; c <= 122; c++) {\n    if (lower.indexOf(String.fromCharCode(c)) === -1) return false;\n  }\n  return true;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5 — ELEMENTARY
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-camel-case",
    title: "To camelCase",
    difficulty: "5-elementary",
    category: "Strings",
    description:
      "Convert a string with words separated by spaces or hyphens or underscores to camelCase.\n\nExamples:\n  toCamelCase(\"hello world\") => \"helloWorld\"\n  toCamelCase(\"foo-bar-baz\") => \"fooBarBaz\"\n  toCamelCase(\"my_var_name\") => \"myVarName\"\n\nConstraints:\n- Input contains only letters, spaces, hyphens, and underscores",
    examples: ['toCamelCase("hello world") => "helloWorld"', 'toCamelCase("foo-bar-baz") => "fooBarBaz"'],
    constraints: ["Input contains only letters, spaces, hyphens, and underscores"],
    functionName: "toCamelCase",
    starterCode: `function toCamelCase(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world"], expected: "helloWorld", label: '"hello world"' },
      { input: ["foo-bar-baz"], expected: "fooBarBaz", label: '"foo-bar-baz"' },
      { input: ["my_var_name"], expected: "myVarName", label: '"my_var_name"' },
      { input: ["already"], expected: "already", label: '"already"' },
      { input: [""], expected: "", label: "empty string" },
    ],
    solution: `function toCamelCase(s) {\n  if (!s) return '';\n  const words = s.split(/[\\s_-]+/);\n  return words[0].toLowerCase() + words.slice(1).map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join('');\n}`,
  },
  {
    id: "str-kebab-case",
    title: "To kebab-case",
    difficulty: "5-elementary",
    category: "Strings",
    description:
      "Convert a camelCase or PascalCase string to kebab-case (lowercase with hyphens).\n\nExamples:\n  toKebabCase(\"helloWorld\") => \"hello-world\"\n  toKebabCase(\"MyVarName\") => \"my-var-name\"\n\nConstraints:\n- Input contains only letters",
    examples: ['toKebabCase("helloWorld") => "hello-world"', 'toKebabCase("MyVarName") => "my-var-name"'],
    constraints: ["Input contains only letters"],
    functionName: "toKebabCase",
    starterCode: `function toKebabCase(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["helloWorld"], expected: "hello-world", label: '"helloWorld"' },
      { input: ["MyVarName"], expected: "my-var-name", label: '"MyVarName"' },
      { input: ["already"], expected: "already", label: '"already"' },
      { input: ["HTMLParser"], expected: "h-t-m-l-parser", label: '"HTMLParser"' },
      { input: [""], expected: "", label: "empty string" },
    ],
    solution: `function toKebabCase(s) {\n  return s.replace(/([A-Z])/g, '-$1').toLowerCase().replace(/^-/, '');\n}`,
  },
  {
    id: "str-caesar-cipher",
    title: "Caesar Cipher",
    difficulty: "5-elementary",
    category: "Strings",
    description:
      "Implement the Caesar cipher: shift each letter by a given number of positions in the alphabet. Wrap around from z to a. Preserve case and non-letter characters.\n\nExamples:\n  caesarCipher(\"abc\", 1) => \"bcd\"\n  caesarCipher(\"xyz\", 3) => \"abc\"\n  caesarCipher(\"Hello, World!\", 13) => \"Uryyb, Jbeyq!\"\n\nConstraints:\n- 0 <= shift <= 25",
    examples: ['caesarCipher("abc", 1) => "bcd"', 'caesarCipher("xyz", 3) => "abc"'],
    constraints: ["0 <= shift <= 25"],
    functionName: "caesarCipher",
    starterCode: `function caesarCipher(s, shift) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", 1], expected: "bcd", label: '"abc", shift=1' },
      { input: ["xyz", 3], expected: "abc", label: '"xyz", shift=3' },
      { input: ["Hello, World!", 13], expected: "Uryyb, Jbeyq!", label: '"Hello, World!", shift=13' },
      { input: ["abc", 0], expected: "abc", label: '"abc", shift=0' },
      { input: ["Z", 1], expected: "A", label: '"Z", shift=1' },
    ],
    solution: `function caesarCipher(s, shift) {\n  return s.replace(/[a-zA-Z]/g, c => {\n    const base = c >= 'a' ? 97 : 65;\n    return String.fromCharCode((c.charCodeAt(0) - base + shift) % 26 + base);\n  });\n}`,
  },
  {
    id: "str-valid-anagram",
    title: "Valid Anagram",
    difficulty: "5-elementary",
    category: "Strings",
    description:
      "Given two strings s and t, return true if t is an anagram of s (same characters, same frequencies). Case-sensitive.\n\nExamples:\n  validAnagram(\"anagram\", \"nagaram\") => true\n  validAnagram(\"rat\", \"car\") => false\n\nConstraints:\n- Strings contain only lowercase English letters",
    examples: ['validAnagram("anagram", "nagaram") => true', 'validAnagram("rat", "car") => false'],
    constraints: ["Strings contain only lowercase English letters"],
    functionName: "validAnagram",
    starterCode: `function validAnagram(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["anagram", "nagaram"], expected: true, label: '"anagram", "nagaram"' },
      { input: ["rat", "car"], expected: false, label: '"rat", "car"' },
      { input: ["", ""], expected: true, label: "both empty" },
      { input: ["a", "ab"], expected: false, label: "different lengths" },
      { input: ["listen", "silent"], expected: true, label: '"listen", "silent"' },
    ],
    solution: `function validAnagram(s, t) {\n  if (s.length !== t.length) return false;\n  const count = {};\n  for (const c of s) count[c] = (count[c] || 0) + 1;\n  for (const c of t) {\n    if (!count[c]) return false;\n    count[c]--;\n  }\n  return true;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 6 — INTERMEDIATE LOW
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-rot13",
    title: "ROT13 Cipher",
    difficulty: "6-intermediate-low",
    category: "Strings",
    description:
      "Implement ROT13 encoding: replace each letter with the letter 13 positions after it in the alphabet. Applying ROT13 twice returns the original string.\n\nExamples:\n  rot13(\"Hello\") => \"Uryyb\"\n  rot13(\"Uryyb\") => \"Hello\"\n\nConstraints:\n- Preserve case and non-letter characters",
    examples: ['rot13("Hello") => "Uryyb"', 'rot13("Uryyb") => "Hello"'],
    constraints: ["Preserve case and non-letter characters"],
    functionName: "rot13",
    starterCode: `function rot13(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello"], expected: "Uryyb", label: '"Hello"' },
      { input: ["Uryyb"], expected: "Hello", label: '"Uryyb"' },
      { input: ["Test 123!"], expected: "Grfg 123!", label: '"Test 123!"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["ABCxyz"], expected: "NOPklm", label: '"ABCxyz"' },
    ],
    solution: `function rot13(s) {\n  return s.replace(/[a-zA-Z]/g, c => {\n    const base = c >= 'a' ? 97 : 65;\n    return String.fromCharCode((c.charCodeAt(0) - base + 13) % 26 + base);\n  });\n}`,
  },
  {
    id: "str-run-length-encoding",
    title: "Run-Length Encoding",
    difficulty: "6-intermediate-low",
    category: "Strings",
    description:
      "Implement run-length encoding: compress consecutive identical characters to the character followed by its count. Single characters should still have count 1.\n\nExamples:\n  rle(\"aaabbc\") => \"a3b2c1\"\n  rle(\"wwwwaaadexxxxxx\") => \"w4a3d1e1x6\"\n\nConstraints:\n- s consists of lowercase letters only\n- 0 <= s.length <= 10000",
    examples: ['rle("aaabbc") => "a3b2c1"', 'rle("wwwwaaadexxxxxx") => "w4a3d1e1x6"'],
    constraints: ["s consists of lowercase letters only", "0 <= s.length <= 10000"],
    functionName: "rle",
    starterCode: `function rle(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aaabbc"], expected: "a3b2c1", label: '"aaabbc"' },
      { input: ["wwwwaaadexxxxxx"], expected: "w4a3d1e1x6", label: '"wwwwaaadexxxxxx"' },
      { input: ["a"], expected: "a1", label: '"a"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["abcd"], expected: "a1b1c1d1", label: '"abcd"' },
    ],
    solution: `function rle(s) {\n  if (!s) return '';\n  let result = '';\n  let count = 1;\n  for (let i = 1; i <= s.length; i++) {\n    if (i < s.length && s[i] === s[i-1]) {\n      count++;\n    } else {\n      result += s[i-1] + count;\n      count = 1;\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "str-run-length-decoding",
    title: "Run-Length Decoding",
    difficulty: "6-intermediate-low",
    category: "Strings",
    description:
      "Decode a run-length encoded string. The input format is pairs of (character, count).\n\nExamples:\n  rleDecode(\"a3b2c1\") => \"aaabbc\"\n  rleDecode(\"w4a3d1e1x6\") => \"wwwwaaadexxxxxx\"\n\nConstraints:\n- Valid RLE encoded string\n- Counts are single or multi-digit positive integers",
    examples: ['rleDecode("a3b2c1") => "aaabbc"', 'rleDecode("w4a3d1e1x6") => "wwwwaaadexxxxxx"'],
    constraints: ["Valid RLE encoded string", "Counts are positive integers"],
    functionName: "rleDecode",
    starterCode: `function rleDecode(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["a3b2c1"], expected: "aaabbc", label: '"a3b2c1"' },
      { input: ["w4a3d1e1x6"], expected: "wwwwaaadexxxxxx", label: '"w4a3d1e1x6"' },
      { input: ["z10"], expected: "zzzzzzzzzz", label: '"z10"' },
      { input: [""], expected: "", label: "empty string" },
    ],
    solution: `function rleDecode(s) {\n  let result = '';\n  let i = 0;\n  while (i < s.length) {\n    const char = s[i];\n    i++;\n    let numStr = '';\n    while (i < s.length && s[i] >= '0' && s[i] <= '9') {\n      numStr += s[i];\n      i++;\n    }\n    result += char.repeat(parseInt(numStr));\n  }\n  return result;\n}`,
  },
  {
    id: "str-longest-common-prefix",
    title: "Longest Common Prefix",
    difficulty: "6-intermediate-low",
    category: "Strings",
    description:
      "Find the longest common prefix string among an array of strings. Return empty string if no common prefix.\n\nExamples:\n  longestCommonPrefix([\"flower\",\"flow\",\"flight\"]) => \"fl\"\n  longestCommonPrefix([\"dog\",\"racecar\",\"car\"]) => \"\"\n\nConstraints:\n- 0 <= strs.length <= 200\n- 0 <= strs[i].length <= 200",
    examples: ['longestCommonPrefix(["flower","flow","flight"]) => "fl"', 'longestCommonPrefix(["dog","racecar","car"]) => ""'],
    constraints: ["0 <= strs.length <= 200", "0 <= strs[i].length <= 200"],
    functionName: "longestCommonPrefix",
    starterCode: `function longestCommonPrefix(strs) {\n  // Your code here\n}`,
    testCases: [
      { input: [["flower", "flow", "flight"]], expected: "fl", label: '["flower","flow","flight"]' },
      { input: [["dog", "racecar", "car"]], expected: "", label: '["dog","racecar","car"]' },
      { input: [[]], expected: "", label: "[]" },
      { input: [["alone"]], expected: "alone", label: '["alone"]' },
      { input: [["", "b"]], expected: "", label: '["","b"]' },
    ],
    solution: `function longestCommonPrefix(strs) {\n  if (!strs.length) return '';\n  let prefix = strs[0];\n  for (let i = 1; i < strs.length; i++) {\n    while (strs[i].indexOf(prefix) !== 0) {\n      prefix = prefix.slice(0, -1);\n      if (!prefix) return '';\n    }\n  }\n  return prefix;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 7 — INTERMEDIATE
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-group-anagrams",
    title: "Group Anagrams",
    difficulty: "7-intermediate",
    category: "Strings",
    description:
      "Given an array of strings, group anagrams together. Return an array of groups (each group sorted alphabetically). Groups can be in any order.\n\nExamples:\n  groupAnagrams([\"eat\",\"tea\",\"tan\",\"ate\",\"nat\",\"bat\"]) => [[\"ate\",\"eat\",\"tea\"],[\"bat\"],[\"nat\",\"tan\"]]\n\nConstraints:\n- All strings are lowercase\n- 1 <= strs.length <= 1000",
    examples: ['groupAnagrams(["eat","tea","tan","ate","nat","bat"]) => [["ate","eat","tea"],["bat"],["nat","tan"]]'],
    constraints: ["All strings are lowercase", "1 <= strs.length <= 1000"],
    functionName: "groupAnagrams",
    starterCode: `function groupAnagrams(strs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]],
        label: '["eat","tea","tan","ate","nat","bat"]',
      },
      { input: [[""]], expected: [[""]], label: '[""]' },
      { input: [["a"]], expected: [["a"]], label: '["a"]' },
      { input: [["abc", "bca", "xyz", "zyx"]], expected: [["abc", "bca"], ["xyz", "zyx"]], label: "two groups" },
    ],
    solution: `function groupAnagrams(strs) {\n  const map = {};\n  for (const s of strs) {\n    const key = s.split('').sort().join('');\n    if (!map[key]) map[key] = [];\n    map[key].push(s);\n  }\n  return Object.values(map).map(g => g.sort());\n}`,
  },
  {
    id: "str-string-compression",
    title: "String Compression with Counts",
    difficulty: "7-intermediate",
    category: "Strings",
    description:
      "Compress a string by replacing consecutive repeated characters with the character followed by the count. If count is 1, omit it. Return the compressed string.\n\nExamples:\n  compressStr(\"aaabbcdddd\") => \"a3b2cd4\"\n  compressStr(\"abc\") => \"abc\"\n\nConstraints:\n- s consists of lowercase letters only",
    examples: ['compressStr("aaabbcdddd") => "a3b2cd4"', 'compressStr("abc") => "abc"'],
    constraints: ["s consists of lowercase letters only"],
    functionName: "compressStr",
    starterCode: `function compressStr(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aaabbcdddd"], expected: "a3b2cd4", label: '"aaabbcdddd"' },
      { input: ["abc"], expected: "abc", label: '"abc"' },
      { input: ["aaa"], expected: "a3", label: '"aaa"' },
      { input: [""], expected: "", label: "empty string" },
      { input: ["aabb"], expected: "a2b2", label: '"aabb"' },
    ],
    solution: `function compressStr(s) {\n  if (!s) return '';\n  let result = '';\n  let count = 1;\n  for (let i = 1; i <= s.length; i++) {\n    if (i < s.length && s[i] === s[i-1]) {\n      count++;\n    } else {\n      result += s[i-1] + (count > 1 ? count : '');\n      count = 1;\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "str-longest-no-repeat",
    title: "Longest Substring Without Repeating",
    difficulty: "7-intermediate",
    category: "Strings",
    description:
      "Find the length of the longest substring without repeating characters.\n\nExamples:\n  lengthOfLongest(\"abcabcbb\") => 3\n  lengthOfLongest(\"bbbbb\") => 1\n  lengthOfLongest(\"pwwkew\") => 3\n\nConstraints:\n- 0 <= s.length <= 50000",
    examples: ['lengthOfLongest("abcabcbb") => 3', 'lengthOfLongest("bbbbb") => 1'],
    constraints: ["0 <= s.length <= 50000"],
    functionName: "lengthOfLongest",
    starterCode: `function lengthOfLongest(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcabcbb"], expected: 3, label: '"abcabcbb"' },
      { input: ["bbbbb"], expected: 1, label: '"bbbbb"' },
      { input: ["pwwkew"], expected: 3, label: '"pwwkew"' },
      { input: [""], expected: 0, label: "empty string" },
      { input: ["abcdef"], expected: 6, label: '"abcdef"' },
    ],
    solution: `function lengthOfLongest(s) {\n  const seen = new Map();\n  let start = 0, maxLen = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (seen.has(s[i]) && seen.get(s[i]) >= start) {\n      start = seen.get(s[i]) + 1;\n    }\n    seen.set(s[i], i);\n    maxLen = Math.max(maxLen, i - start + 1);\n  }\n  return maxLen;\n}`,
  },
  {
    id: "str-multiply-digit-strings",
    title: "Add Strings",
    difficulty: "7-intermediate",
    category: "Strings",
    description:
      "Given two non-negative integers represented as strings, return their sum as a string. Do not use any large-integer library or convert the entire string directly to a numeric type.\n\nExamples:\n  addStrings(\"11\", \"123\") => \"134\"\n  addStrings(\"456\", \"77\") => \"533\"\n\nConstraints:\n- Both strings consist of digits only\n- Neither has leading zeros (except \"0\" itself)",
    examples: ['addStrings("11", "123") => "134"', 'addStrings("456", "77") => "533"'],
    constraints: ["Both strings consist of digits only", "No leading zeros except '0'"],
    functionName: "addStrings",
    starterCode: `function addStrings(num1, num2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["11", "123"], expected: "134", label: '"11" + "123"' },
      { input: ["456", "77"], expected: "533", label: '"456" + "77"' },
      { input: ["0", "0"], expected: "0", label: '"0" + "0"' },
      { input: ["999", "1"], expected: "1000", label: '"999" + "1"' },
    ],
    solution: `function addStrings(num1, num2) {\n  let i = num1.length - 1, j = num2.length - 1, carry = 0;\n  let result = '';\n  while (i >= 0 || j >= 0 || carry) {\n    const d1 = i >= 0 ? parseInt(num1[i--]) : 0;\n    const d2 = j >= 0 ? parseInt(num2[j--]) : 0;\n    const sum = d1 + d2 + carry;\n    result = (sum % 10) + result;\n    carry = Math.floor(sum / 10);\n  }\n  return result;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 8 — INTERMEDIATE HIGH
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-zigzag-conversion",
    title: "Zigzag Conversion",
    difficulty: "8-intermediate-high",
    category: "Strings",
    description:
      "Write a string in a zigzag pattern on a given number of rows, then read it row by row.\n\nExamples:\n  zigzag(\"PAYPALISHIRING\", 3) => \"PAHNAPLSIIGYIR\"\n  zigzag(\"PAYPALISHIRING\", 4) => \"PINALSIGYAHRPI\"\n\nConstraints:\n- 1 <= numRows <= 1000\n- 1 <= s.length <= 1000",
    examples: ['zigzag("PAYPALISHIRING", 3) => "PAHNAPLSIIGYIR"', 'zigzag("PAYPALISHIRING", 4) => "PINALSIGYAHRPI"'],
    constraints: ["1 <= numRows <= 1000", "1 <= s.length <= 1000"],
    functionName: "zigzag",
    starterCode: `function zigzag(s, numRows) {\n  // Your code here\n}`,
    testCases: [
      { input: ["PAYPALISHIRING", 3], expected: "PAHNAPLSIIGYIR", label: '3 rows' },
      { input: ["PAYPALISHIRING", 4], expected: "PINALSIGYAHRPI", label: '4 rows' },
      { input: ["A", 1], expected: "A", label: "single char" },
      { input: ["AB", 1], expected: "AB", label: "1 row" },
    ],
    solution: `function zigzag(s, numRows) {\n  if (numRows === 1 || numRows >= s.length) return s;\n  const rows = Array.from({length: numRows}, () => '');\n  let row = 0, down = true;\n  for (const c of s) {\n    rows[row] += c;\n    if (row === 0) down = true;\n    else if (row === numRows - 1) down = false;\n    row += down ? 1 : -1;\n  }\n  return rows.join('');\n}`,
  },
  {
    id: "str-atoi",
    title: "String to Integer (atoi)",
    difficulty: "8-intermediate-high",
    category: "Strings",
    description:
      "Implement atoi which converts a string to a 32-bit signed integer. Rules:\n1. Discard leading whitespace\n2. Optional '+' or '-' sign\n3. Read digits until non-digit or end\n4. Clamp to [-2^31, 2^31-1]\n5. Return 0 if no valid conversion\n\nExamples:\n  myAtoi(\"42\") => 42\n  myAtoi(\"   -42\") => -42\n  myAtoi(\"4193 with words\") => 4193\n\nConstraints:\n- 0 <= s.length <= 200",
    examples: ['myAtoi("42") => 42', 'myAtoi("   -42") => -42', 'myAtoi("4193 with words") => 4193'],
    constraints: ["0 <= s.length <= 200"],
    functionName: "myAtoi",
    starterCode: `function myAtoi(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["42"], expected: 42, label: '"42"' },
      { input: ["   -42"], expected: -42, label: '"   -42"' },
      { input: ["4193 with words"], expected: 4193, label: '"4193 with words"' },
      { input: ["words and 987"], expected: 0, label: '"words and 987"' },
      { input: ["-91283472332"], expected: -2147483648, label: "underflow" },
    ],
    solution: `function myAtoi(s) {\n  const MIN = -(2**31), MAX = 2**31 - 1;\n  let i = 0;\n  while (i < s.length && s[i] === ' ') i++;\n  let sign = 1;\n  if (i < s.length && (s[i] === '+' || s[i] === '-')) {\n    sign = s[i] === '-' ? -1 : 1;\n    i++;\n  }\n  let result = 0;\n  while (i < s.length && s[i] >= '0' && s[i] <= '9') {\n    result = result * 10 + parseInt(s[i]);\n    i++;\n  }\n  result *= sign;\n  return Math.max(MIN, Math.min(MAX, result));\n}`,
  },
  {
    id: "str-count-and-say",
    title: "Count and Say",
    difficulty: "8-intermediate-high",
    category: "Strings",
    description:
      "The count-and-say sequence starts with \"1\" and each term is generated by describing the previous term's digit groups. countAndSay(1) = \"1\", countAndSay(2) = \"11\" (one 1), countAndSay(3) = \"21\" (two 1s), countAndSay(4) = \"1211\" (one 2, one 1).\n\nExamples:\n  countAndSay(1) => \"1\"\n  countAndSay(4) => \"1211\"\n\nConstraints:\n- 1 <= n <= 30",
    examples: ['countAndSay(1) => "1"', 'countAndSay(4) => "1211"'],
    constraints: ["1 <= n <= 30"],
    functionName: "countAndSay",
    starterCode: `function countAndSay(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1], expected: "1", label: "n=1" },
      { input: [2], expected: "11", label: "n=2" },
      { input: [3], expected: "21", label: "n=3" },
      { input: [4], expected: "1211", label: "n=4" },
      { input: [5], expected: "111221", label: "n=5" },
    ],
    solution: `function countAndSay(n) {\n  let s = '1';\n  for (let i = 1; i < n; i++) {\n    let next = '';\n    let count = 1;\n    for (let j = 1; j <= s.length; j++) {\n      if (j < s.length && s[j] === s[j-1]) {\n        count++;\n      } else {\n        next += count + s[j-1];\n        count = 1;\n      }\n    }\n    s = next;\n  }\n  return s;\n}`,
  },
  {
    id: "str-multiply-strings",
    title: "Multiply Strings",
    difficulty: "8-intermediate-high",
    category: "Strings",
    description:
      "Given two non-negative integers represented as strings, return their product as a string. Do not use any large-integer library.\n\nExamples:\n  multiply(\"2\", \"3\") => \"6\"\n  multiply(\"123\", \"456\") => \"56088\"\n\nConstraints:\n- 1 <= num1.length, num2.length <= 200\n- Both consist of digits only\n- No leading zeros except \"0\" itself",
    examples: ['multiply("2", "3") => "6"', 'multiply("123", "456") => "56088"'],
    constraints: ["1 <= num1.length, num2.length <= 200", "No leading zeros except '0'"],
    functionName: "multiply",
    starterCode: `function multiply(num1, num2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2", "3"], expected: "6", label: '"2" * "3"' },
      { input: ["123", "456"], expected: "56088", label: '"123" * "456"' },
      { input: ["0", "0"], expected: "0", label: '"0" * "0"' },
      { input: ["999", "999"], expected: "998001", label: '"999" * "999"' },
    ],
    solution: `function multiply(num1, num2) {\n  const m = num1.length, n = num2.length;\n  const pos = new Array(m + n).fill(0);\n  for (let i = m - 1; i >= 0; i--) {\n    for (let j = n - 1; j >= 0; j--) {\n      const mul = parseInt(num1[i]) * parseInt(num2[j]);\n      const p1 = i + j, p2 = i + j + 1;\n      const sum = mul + pos[p2];\n      pos[p2] = sum % 10;\n      pos[p1] += Math.floor(sum / 10);\n    }\n  }\n  const result = pos.join('').replace(/^0+/, '');\n  return result || '0';\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9 — ADVANCED LOW
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-longest-palindromic-substring",
    title: "Longest Palindromic Substring",
    difficulty: "9-advanced-low",
    category: "Strings",
    description:
      "Given a string, find the longest palindromic substring. If there are multiple of the same length, return the first one found.\n\nExamples:\n  longestPalindrome(\"babad\") => \"bab\" (or \"aba\")\n  longestPalindrome(\"cbbd\") => \"bb\"\n\nConstraints:\n- 1 <= s.length <= 1000",
    examples: ['longestPalindrome("babad") => "bab"', 'longestPalindrome("cbbd") => "bb"'],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "longestPalindrome",
    starterCode: `function longestPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["babad"], expected: "bab", label: '"babad"' },
      { input: ["cbbd"], expected: "bb", label: '"cbbd"' },
      { input: ["a"], expected: "a", label: '"a"' },
      { input: ["ac"], expected: "a", label: '"ac"' },
      { input: ["racecar"], expected: "racecar", label: '"racecar"' },
    ],
    solution: `function longestPalindrome(s) {\n  let start = 0, maxLen = 1;\n  function expand(l, r) {\n    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }\n    if (r - l - 1 > maxLen) {\n      maxLen = r - l - 1;\n      start = l + 1;\n    }\n  }\n  for (let i = 0; i < s.length; i++) {\n    expand(i, i);\n    expand(i, i + 1);\n  }\n  return s.substring(start, start + maxLen);\n}`,
  },
  {
    id: "str-decode-string",
    title: "Decode String",
    difficulty: "9-advanced-low",
    category: "Strings",
    description:
      "Given an encoded string in the form k[encoded_string], decode it. k is a positive integer and encoded_string is the string to repeat k times. Nesting is possible.\n\nExamples:\n  decodeString(\"3[a]2[bc]\") => \"aaabcbc\"\n  decodeString(\"3[a2[c]]\") => \"accaccacc\"\n\nConstraints:\n- 1 <= s.length <= 30\n- s consists of digits, letters, '[' and ']'\n- Input is always valid",
    examples: ['decodeString("3[a]2[bc]") => "aaabcbc"', 'decodeString("3[a2[c]]") => "accaccacc"'],
    constraints: ["1 <= s.length <= 30", "Input is always valid"],
    functionName: "decodeString",
    starterCode: `function decodeString(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["3[a]2[bc]"], expected: "aaabcbc", label: '"3[a]2[bc]"' },
      { input: ["3[a2[c]]"], expected: "accaccacc", label: '"3[a2[c]]"' },
      { input: ["2[abc]3[cd]ef"], expected: "abcabccdcdcdef", label: '"2[abc]3[cd]ef"' },
      { input: ["abc"], expected: "abc", label: '"abc"' },
    ],
    solution: `function decodeString(s) {\n  const stack = [];\n  let curStr = '';\n  let curNum = 0;\n  for (const c of s) {\n    if (c >= '0' && c <= '9') {\n      curNum = curNum * 10 + parseInt(c);\n    } else if (c === '[') {\n      stack.push([curStr, curNum]);\n      curStr = '';\n      curNum = 0;\n    } else if (c === ']') {\n      const [prevStr, num] = stack.pop();\n      curStr = prevStr + curStr.repeat(num);\n    } else {\n      curStr += c;\n    }\n  }\n  return curStr;\n}`,
  },
  {
    id: "str-word-break",
    title: "Word Break",
    difficulty: "9-advanced-low",
    category: "Strings",
    description:
      "Given a string s and a dictionary of words (array), return true if s can be segmented into a space-separated sequence of dictionary words.\n\nExamples:\n  wordBreak(\"leetcode\", [\"leet\",\"code\"]) => true\n  wordBreak(\"applepenapple\", [\"apple\",\"pen\"]) => true\n  wordBreak(\"catsandog\", [\"cats\",\"dog\",\"sand\",\"and\",\"cat\"]) => false\n\nConstraints:\n- 1 <= s.length <= 300\n- 1 <= wordDict.length <= 1000",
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
    solution: `function wordBreak(s, wordDict) {\n  const set = new Set(wordDict);\n  const dp = new Array(s.length + 1).fill(false);\n  dp[0] = true;\n  for (let i = 1; i <= s.length; i++) {\n    for (let j = 0; j < i; j++) {\n      if (dp[j] && set.has(s.substring(j, i))) {\n        dp[i] = true;\n        break;\n      }\n    }\n  }\n  return dp[s.length];\n}`,
  },
  {
    id: "str-letter-combinations",
    title: "Letter Combinations of Phone Number",
    difficulty: "9-advanced-low",
    category: "Strings",
    description:
      "Given a string containing digits from 2-9, return all possible letter combinations that the number could represent (like a phone keypad). Return empty array for empty input.\n\n2: abc, 3: def, 4: ghi, 5: jkl, 6: mno, 7: pqrs, 8: tuv, 9: wxyz\n\nExamples:\n  letterCombinations(\"23\") => [\"ad\",\"ae\",\"af\",\"bd\",\"be\",\"bf\",\"cd\",\"ce\",\"cf\"]\n  letterCombinations(\"\") => []\n\nConstraints:\n- 0 <= digits.length <= 4\n- digits[i] is between '2' and '9'",
    examples: ['letterCombinations("23") => ["ad","ae","af","bd","be","bf","cd","ce","cf"]'],
    constraints: ["0 <= digits.length <= 4", "digits[i] is between '2' and '9'"],
    functionName: "letterCombinations",
    starterCode: `function letterCombinations(digits) {\n  // Your code here\n}`,
    testCases: [
      { input: ["23"], expected: ["ad","ae","af","bd","be","bf","cd","ce","cf"], label: '"23"' },
      { input: [""], expected: [], label: "empty" },
      { input: ["2"], expected: ["a","b","c"], label: '"2"' },
      { input: ["79"], expected: ["pw","px","py","pz","qw","qx","qy","qz","rw","rx","ry","rz","sw","sx","sy","sz"], label: '"79"' },
    ],
    solution: `function letterCombinations(digits) {\n  if (!digits) return [];\n  const map = {'2':'abc','3':'def','4':'ghi','5':'jkl','6':'mno','7':'pqrs','8':'tuv','9':'wxyz'};\n  const result = [];\n  function bt(i, cur) {\n    if (i === digits.length) { result.push(cur); return; }\n    for (const c of map[digits[i]]) bt(i+1, cur+c);\n  }\n  bt(0, '');\n  return result;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 10 — ADVANCED
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-minimum-window-substring",
    title: "Minimum Window Substring",
    difficulty: "10-advanced",
    category: "Strings",
    description:
      "Given strings s and t, find the minimum window substring of s that contains all characters of t (including duplicates). Return empty string if no such window exists.\n\nExamples:\n  minWindow(\"ADOBECODEBANC\", \"ABC\") => \"BANC\"\n  minWindow(\"a\", \"a\") => \"a\"\n  minWindow(\"a\", \"aa\") => \"\"\n\nConstraints:\n- 1 <= s.length, t.length <= 10^5\n- s and t consist of English letters",
    examples: ['minWindow("ADOBECODEBANC", "ABC") => "BANC"', 'minWindow("a", "a") => "a"'],
    constraints: ["1 <= s.length, t.length <= 10^5"],
    functionName: "minWindow",
    starterCode: `function minWindow(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ADOBECODEBANC", "ABC"], expected: "BANC", label: '"ADOBECODEBANC", "ABC"' },
      { input: ["a", "a"], expected: "a", label: '"a", "a"' },
      { input: ["a", "aa"], expected: "", label: '"a", "aa"' },
      { input: ["aa", "aa"], expected: "aa", label: '"aa", "aa"' },
    ],
    solution: `function minWindow(s, t) {\n  const need = {};\n  for (const c of t) need[c] = (need[c] || 0) + 1;\n  let missing = t.length;\n  let left = 0, start = 0, minLen = Infinity;\n  for (let right = 0; right < s.length; right++) {\n    if (need[s[right]] > 0) missing--;\n    need[s[right]] = (need[s[right]] || 0) - 1;\n    while (missing === 0) {\n      if (right - left + 1 < minLen) {\n        minLen = right - left + 1;\n        start = left;\n      }\n      need[s[left]]++;\n      if (need[s[left]] > 0) missing++;\n      left++;\n    }\n  }\n  return minLen === Infinity ? '' : s.substring(start, start + minLen);\n}`,
  },
  {
    id: "str-wildcard-matching",
    title: "Wildcard Matching",
    difficulty: "10-advanced",
    category: "Strings",
    description:
      "Implement wildcard pattern matching. '?' matches any single character. '*' matches any sequence of characters (including empty). The matching should cover the entire input string.\n\nExamples:\n  isMatch(\"aa\", \"a\") => false\n  isMatch(\"aa\", \"*\") => true\n  isMatch(\"adceb\", \"*a*b\") => true\n\nConstraints:\n- 0 <= s.length, p.length <= 2000",
    examples: ['isMatch("aa", "a") => false', 'isMatch("aa", "*") => true', 'isMatch("adceb", "*a*b") => true'],
    constraints: ["0 <= s.length, p.length <= 2000"],
    functionName: "isMatch",
    starterCode: `function isMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa", "a"' },
      { input: ["aa", "*"], expected: true, label: '"aa", "*"' },
      { input: ["adceb", "*a*b"], expected: true, label: '"adceb", "*a*b"' },
      { input: ["acdcb", "a*c?b"], expected: false, label: '"acdcb", "a*c?b"' },
      { input: ["", ""], expected: true, label: 'both empty' },
    ],
    solution: `function isMatch(s, p) {\n  const m = s.length, n = p.length;\n  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(false));\n  dp[0][0] = true;\n  for (let j = 1; j <= n; j++) {\n    if (p[j-1] === '*') dp[0][j] = dp[0][j-1];\n  }\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (p[j-1] === '*') {\n        dp[i][j] = dp[i-1][j] || dp[i][j-1];\n      } else if (p[j-1] === '?' || s[i-1] === p[j-1]) {\n        dp[i][j] = dp[i-1][j-1];\n      }\n    }\n  }\n  return dp[m][n];\n}`,
  },
  {
    id: "str-palindrome-pairs",
    title: "Palindrome Pairs",
    difficulty: "10-advanced",
    category: "Strings",
    description:
      "Given a list of unique words, find all pairs of distinct indices (i, j) such that the concatenation of words[i] + words[j] is a palindrome. Return array of [i, j] pairs sorted.\n\nExamples:\n  palindromePairs([\"abcd\",\"dcba\",\"lls\",\"s\",\"sssll\"]) => [[0,1],[1,0],[2,4],[3,2]]\n\nConstraints:\n- 1 <= words.length <= 1000\n- 0 <= words[i].length <= 300",
    examples: ['palindromePairs(["abcd","dcba","lls","s","sssll"]) => [[0,1],[1,0],[2,4],[3,2]]'],
    constraints: ["1 <= words.length <= 1000", "0 <= words[i].length <= 300"],
    functionName: "palindromePairs",
    starterCode: `function palindromePairs(words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["abcd", "dcba", "lls", "s", "sssll"]],
        expected: [[0,1],[1,0],[2,4],[3,2]],
        label: '["abcd","dcba","lls","s","sssll"]',
      },
      { input: [["bat", "tab", ""]], expected: [[0,1],[1,0],[2,0],[2,1]], label: '["bat","tab",""]' },
      { input: [["a", ""]], expected: [[0,1],[1,0]], label: '["a",""]' },
    ],
    solution: `function palindromePairs(words) {\n  const map = new Map();\n  words.forEach((w, i) => map.set(w, i));\n  const result = [];\n  function isPalin(s) {\n    let l = 0, r = s.length - 1;\n    while (l < r) { if (s[l++] !== s[r--]) return false; }\n    return true;\n  }\n  for (let i = 0; i < words.length; i++) {\n    const word = words[i];\n    for (let j = 0; j <= word.length; j++) {\n      const left = word.substring(0, j);\n      const right = word.substring(j);\n      if (isPalin(right)) {\n        const rev = left.split('').reverse().join('');\n        if (map.has(rev) && map.get(rev) !== i) result.push([i, map.get(rev)]);\n      }\n      if (j > 0 && isPalin(left)) {\n        const rev = right.split('').reverse().join('');\n        if (map.has(rev) && map.get(rev) !== i) result.push([map.get(rev), i]);\n      }\n    }\n  }\n  result.sort((a,b) => a[0] - b[0] || a[1] - b[1]);\n  return result;\n}`,
  },
  {
    id: "str-generate-parentheses",
    title: "Generate Parentheses",
    difficulty: "10-advanced",
    category: "Strings",
    description:
      "Given n pairs of parentheses, generate all combinations of well-formed parentheses.\n\nExamples:\n  generateParenthesis(3) => [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]\n  generateParenthesis(1) => [\"()\"]\n\nConstraints:\n- 1 <= n <= 8",
    examples: ['generateParenthesis(3) => ["((()))","(()())","(())()","()(())","()()()"]'],
    constraints: ["1 <= n <= 8"],
    functionName: "generateParenthesis",
    starterCode: `function generateParenthesis(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3], expected: ["((()))","(()())","(())()","()(())","()()()"], label: "n=3" },
      { input: [1], expected: ["()"], label: "n=1" },
      { input: [2], expected: ["(())","()()"], label: "n=2" },
    ],
    solution: `function generateParenthesis(n) {\n  const result = [];\n  function bt(cur, open, close) {\n    if (cur.length === 2 * n) { result.push(cur); return; }\n    if (open < n) bt(cur + '(', open + 1, close);\n    if (close < open) bt(cur + ')', open, close + 1);\n  }\n  bt('', 0, 0);\n  return result;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 11 — ADVANCED HIGH
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-edit-distance",
    title: "Edit Distance",
    difficulty: "11-advanced-high",
    category: "Strings",
    description:
      "Given two strings word1 and word2, return the minimum number of operations to convert word1 to word2. Operations: insert, delete, or replace a character.\n\nExamples:\n  editDistance(\"horse\", \"ros\") => 3\n  editDistance(\"intention\", \"execution\") => 5\n\nConstraints:\n- 0 <= word1.length, word2.length <= 500",
    examples: ['editDistance("horse", "ros") => 3', 'editDistance("intention", "execution") => 5'],
    constraints: ["0 <= word1.length, word2.length <= 500"],
    functionName: "editDistance",
    starterCode: `function editDistance(word1, word2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["horse", "ros"], expected: 3, label: '"horse" -> "ros"' },
      { input: ["intention", "execution"], expected: 5, label: '"intention" -> "execution"' },
      { input: ["", "abc"], expected: 3, label: '"" -> "abc"' },
      { input: ["abc", "abc"], expected: 0, label: '"abc" -> "abc"' },
      { input: ["abc", ""], expected: 3, label: '"abc" -> ""' },
    ],
    solution: `function editDistance(word1, word2) {\n  const m = word1.length, n = word2.length;\n  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));\n  for (let i = 0; i <= m; i++) dp[i][0] = i;\n  for (let j = 0; j <= n; j++) dp[0][j] = j;\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (word1[i-1] === word2[j-1]) {\n        dp[i][j] = dp[i-1][j-1];\n      } else {\n        dp[i][j] = 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);\n      }\n    }\n  }\n  return dp[m][n];\n}`,
  },
  {
    id: "str-interleaving-string",
    title: "Interleaving String",
    difficulty: "11-advanced-high",
    category: "Strings",
    description:
      "Given strings s1, s2, and s3, determine whether s3 is formed by interleaving s1 and s2 while maintaining character order from both strings.\n\nExamples:\n  isInterleave(\"aabcc\", \"dbbca\", \"aadbbcbcac\") => true\n  isInterleave(\"aabcc\", \"dbbca\", \"aadbbbaccc\") => false\n\nConstraints:\n- 0 <= s1.length, s2.length <= 100\n- 0 <= s3.length <= 200",
    examples: [
      'isInterleave("aabcc", "dbbca", "aadbbcbcac") => true',
      'isInterleave("aabcc", "dbbca", "aadbbbaccc") => false',
    ],
    constraints: ["0 <= s1.length, s2.length <= 100", "0 <= s3.length <= 200"],
    functionName: "isInterleave",
    starterCode: `function isInterleave(s1, s2, s3) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabcc", "dbbca", "aadbbcbcac"], expected: true, label: "interleave true" },
      { input: ["aabcc", "dbbca", "aadbbbaccc"], expected: false, label: "interleave false" },
      { input: ["", "", ""], expected: true, label: "all empty" },
      { input: ["a", "b", "ab"], expected: true, label: '"a","b","ab"' },
      { input: ["a", "b", "ba"], expected: true, label: '"a","b","ba"' },
    ],
    solution: `function isInterleave(s1, s2, s3) {\n  if (s1.length + s2.length !== s3.length) return false;\n  const dp = Array.from({length: s1.length+1}, () => new Array(s2.length+1).fill(false));\n  dp[0][0] = true;\n  for (let i = 1; i <= s1.length; i++) dp[i][0] = dp[i-1][0] && s1[i-1] === s3[i-1];\n  for (let j = 1; j <= s2.length; j++) dp[0][j] = dp[0][j-1] && s2[j-1] === s3[j-1];\n  for (let i = 1; i <= s1.length; i++) {\n    for (let j = 1; j <= s2.length; j++) {\n      dp[i][j] = (dp[i-1][j] && s1[i-1] === s3[i+j-1]) || (dp[i][j-1] && s2[j-1] === s3[i+j-1]);\n    }\n  }\n  return dp[s1.length][s2.length];\n}`,
  },
  {
    id: "str-shortest-palindrome",
    title: "Shortest Palindrome",
    difficulty: "11-advanced-high",
    category: "Strings",
    description:
      "Given a string s, find the shortest palindrome you can create by adding characters only in front of s.\n\nExamples:\n  shortestPalindrome(\"aacecaaa\") => \"aaacecaaa\"\n  shortestPalindrome(\"abcd\") => \"dcbabcd\"\n\nConstraints:\n- 0 <= s.length <= 50000",
    examples: ['shortestPalindrome("aacecaaa") => "aaacecaaa"', 'shortestPalindrome("abcd") => "dcbabcd"'],
    constraints: ["0 <= s.length <= 50000"],
    functionName: "shortestPalindrome",
    starterCode: `function shortestPalindrome(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aacecaaa"], expected: "aaacecaaa", label: '"aacecaaa"' },
      { input: ["abcd"], expected: "dcbabcd", label: '"abcd"' },
      { input: [""], expected: "", label: "empty" },
      { input: ["a"], expected: "a", label: '"a"' },
    ],
    solution: `function shortestPalindrome(s) {\n  const rev = s.split('').reverse().join('');\n  const combined = s + '#' + rev;\n  const lps = new Array(combined.length).fill(0);\n  for (let i = 1; i < combined.length; i++) {\n    let j = lps[i-1];\n    while (j > 0 && combined[i] !== combined[j]) j = lps[j-1];\n    if (combined[i] === combined[j]) j++;\n    lps[i] = j;\n  }\n  const palLen = lps[combined.length - 1];\n  const suffix = s.substring(palLen).split('').reverse().join('');\n  return suffix + s;\n}`,
  },
  {
    id: "str-word-ladder",
    title: "Word Ladder Length",
    difficulty: "11-advanced-high",
    category: "Strings",
    description:
      "Given beginWord, endWord, and a wordList, find the length of the shortest transformation sequence from beginWord to endWord. Each step changes exactly one letter. Each transformed word must exist in wordList. Return 0 if no transformation is possible.\n\nExamples:\n  wordLadder(\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]) => 5\n  wordLadder(\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\"]) => 0\n\nConstraints:\n- 1 <= beginWord.length <= 10\n- All words have the same length\n- 1 <= wordList.length <= 5000",
    examples: [
      'wordLadder("hit", "cog", ["hot","dot","dog","lot","log","cog"]) => 5',
    ],
    constraints: ["1 <= beginWord.length <= 10", "1 <= wordList.length <= 5000"],
    functionName: "wordLadder",
    starterCode: `function wordLadder(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]], expected: 5, label: "hit->cog" },
      { input: ["hit", "cog", ["hot","dot","dog","lot","log"]], expected: 0, label: "no path" },
      { input: ["a", "c", ["a","b","c"]], expected: 2, label: "a->c" },
    ],
    solution: `function wordLadder(beginWord, endWord, wordList) {\n  const wordSet = new Set(wordList);\n  if (!wordSet.has(endWord)) return 0;\n  const queue = [[beginWord, 1]];\n  const visited = new Set([beginWord]);\n  while (queue.length) {\n    const [word, dist] = queue.shift();\n    for (let i = 0; i < word.length; i++) {\n      for (let c = 97; c <= 122; c++) {\n        const next = word.slice(0,i) + String.fromCharCode(c) + word.slice(i+1);\n        if (next === endWord) return dist + 1;\n        if (wordSet.has(next) && !visited.has(next)) {\n          visited.add(next);\n          queue.push([next, dist + 1]);\n        }\n      }\n    }\n  }\n  return 0;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 12 — EXPERT LOW
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-text-justification",
    title: "Text Justification",
    difficulty: "12-expert-low",
    category: "Strings",
    description:
      "Given an array of words and a maxWidth, format the text so that each line has exactly maxWidth characters and is fully justified (left and right). Pack as many words as you can per line. Extra spaces should be distributed left to right. The last line should be left-justified.\n\nExamples:\n  justify([\"This\",\"is\",\"an\",\"example\",\"of\",\"text\",\"justification.\"], 16) =>\n    [\"This    is    an\", \"example  of text\", \"justification.  \"]\n\nConstraints:\n- 1 <= words.length <= 300\n- 1 <= words[i].length <= maxWidth <= 100",
    examples: ['justify(["This","is","an","example","of","text","justification."], 16)'],
    constraints: ["1 <= words.length <= 300", "1 <= maxWidth <= 100"],
    functionName: "justify",
    starterCode: `function justify(words, maxWidth) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["This","is","an","example","of","text","justification."], 16],
        expected: ["This    is    an", "example  of text", "justification.  "],
        label: "basic justification",
      },
      {
        input: [["What","must","be","acknowledgment","shall","be"], 16],
        expected: ["What   must   be", "acknowledgment  ", "shall be        "],
        label: "single word line",
      },
      {
        input: [["a"], 1],
        expected: ["a"],
        label: "single word",
      },
    ],
    solution: `function justify(words, maxWidth) {\n  const result = [];\n  let i = 0;\n  while (i < words.length) {\n    let j = i, lineLen = 0;\n    while (j < words.length && lineLen + words[j].length + (j - i) <= maxWidth) {\n      lineLen += words[j].length;\n      j++;\n    }\n    const gaps = j - i - 1;\n    let line = '';\n    if (j === words.length || gaps === 0) {\n      line = words.slice(i, j).join(' ');\n      line += ' '.repeat(maxWidth - line.length);\n    } else {\n      const totalSpaces = maxWidth - lineLen;\n      const spacePerGap = Math.floor(totalSpaces / gaps);\n      const extraSpaces = totalSpaces % gaps;\n      for (let k = i; k < j; k++) {\n        line += words[k];\n        if (k < j - 1) {\n          line += ' '.repeat(spacePerGap + (k - i < extraSpaces ? 1 : 0));\n        }\n      }\n    }\n    result.push(line);\n    i = j;\n  }\n  return result;\n}`,
  },
  {
    id: "str-palindrome-partitioning",
    title: "Palindrome Partitioning",
    difficulty: "12-expert-low",
    category: "Strings",
    description:
      "Given a string s, partition it such that every substring in the partition is a palindrome. Return all possible palindrome partitions.\n\nExamples:\n  partitionPalin(\"aab\") => [[\"a\",\"a\",\"b\"],[\"aa\",\"b\"]]\n  partitionPalin(\"a\") => [[\"a\"]]\n\nConstraints:\n- 1 <= s.length <= 16",
    examples: ['partitionPalin("aab") => [["a","a","b"],["aa","b"]]'],
    constraints: ["1 <= s.length <= 16"],
    functionName: "partitionPalin",
    starterCode: `function partitionPalin(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: [["a","a","b"],["aa","b"]], label: '"aab"' },
      { input: ["a"], expected: [["a"]], label: '"a"' },
      { input: ["aba"], expected: [["a","b","a"],["aba"]], label: '"aba"' },
      { input: ["ab"], expected: [["a","b"]], label: '"ab"' },
    ],
    solution: `function partitionPalin(s) {\n  const result = [];\n  function isPalin(str) {\n    let l = 0, r = str.length - 1;\n    while (l < r) { if (str[l++] !== str[r--]) return false; }\n    return true;\n  }\n  function bt(start, path) {\n    if (start === s.length) { result.push([...path]); return; }\n    for (let end = start + 1; end <= s.length; end++) {\n      const sub = s.substring(start, end);\n      if (isPalin(sub)) {\n        path.push(sub);\n        bt(end, path);\n        path.pop();\n      }\n    }\n  }\n  bt(0, []);\n  return result;\n}`,
  },
  {
    id: "str-distinct-subsequences",
    title: "Distinct Subsequences",
    difficulty: "12-expert-low",
    category: "Strings",
    description:
      "Given two strings s and t, return the number of distinct subsequences of s which equal t.\n\nExamples:\n  numDistinct(\"rabbbit\", \"rabbit\") => 3\n  numDistinct(\"babgbag\", \"bag\") => 5\n\nConstraints:\n- 0 <= s.length, t.length <= 1000",
    examples: ['numDistinct("rabbbit", "rabbit") => 3', 'numDistinct("babgbag", "bag") => 5'],
    constraints: ["0 <= s.length, t.length <= 1000"],
    functionName: "numDistinct",
    starterCode: `function numDistinct(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["rabbbit", "rabbit"], expected: 3, label: '"rabbbit", "rabbit"' },
      { input: ["babgbag", "bag"], expected: 5, label: '"babgbag", "bag"' },
      { input: ["a", "a"], expected: 1, label: '"a", "a"' },
      { input: ["a", "b"], expected: 0, label: '"a", "b"' },
    ],
    solution: `function numDistinct(s, t) {\n  const m = s.length, n = t.length;\n  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(0));\n  for (let i = 0; i <= m; i++) dp[i][0] = 1;\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      dp[i][j] = dp[i-1][j];\n      if (s[i-1] === t[j-1]) dp[i][j] += dp[i-1][j-1];\n    }\n  }\n  return dp[m][n];\n}`,
  },
  {
    id: "str-scramble-string",
    title: "Scramble String",
    difficulty: "12-expert-low",
    category: "Strings",
    description:
      "Given two strings s1 and s2 of the same length, return true if s2 is a scrambled string of s1. A string can be scrambled by splitting it into two non-empty substrings and optionally swapping them, then recursively scrambling the parts.\n\nExamples:\n  isScramble(\"great\", \"rgeat\") => true\n  isScramble(\"abcde\", \"caebd\") => false\n\nConstraints:\n- s1.length === s2.length\n- 1 <= s1.length <= 30",
    examples: ['isScramble("great", "rgeat") => true', 'isScramble("abcde", "caebd") => false'],
    constraints: ["s1.length === s2.length", "1 <= s1.length <= 30"],
    functionName: "isScramble",
    starterCode: `function isScramble(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["great", "rgeat"], expected: true, label: '"great", "rgeat"' },
      { input: ["abcde", "caebd"], expected: false, label: '"abcde", "caebd"' },
      { input: ["a", "a"], expected: true, label: '"a", "a"' },
      { input: ["ab", "ba"], expected: true, label: '"ab", "ba"' },
    ],
    solution: `function isScramble(s1, s2) {\n  const memo = new Map();\n  function helper(a, b) {\n    const key = a + '|' + b;\n    if (memo.has(key)) return memo.get(key);\n    if (a === b) { memo.set(key, true); return true; }\n    if (a.length !== b.length) { memo.set(key, false); return false; }\n    const sorted1 = a.split('').sort().join('');\n    const sorted2 = b.split('').sort().join('');\n    if (sorted1 !== sorted2) { memo.set(key, false); return false; }\n    const n = a.length;\n    for (let i = 1; i < n; i++) {\n      if (helper(a.slice(0,i), b.slice(0,i)) && helper(a.slice(i), b.slice(i))) { memo.set(key, true); return true; }\n      if (helper(a.slice(0,i), b.slice(n-i)) && helper(a.slice(i), b.slice(0,n-i))) { memo.set(key, true); return true; }\n    }\n    memo.set(key, false);\n    return false;\n  }\n  return helper(s1, s2);\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13 — EXPERT
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-regex-matching",
    title: "Regular Expression Matching",
    difficulty: "13-expert",
    category: "Strings",
    description:
      "Implement regular expression matching with support for '.' (matches any single character) and '*' (matches zero or more of the preceding element). The matching should cover the entire input string.\n\nExamples:\n  regexMatch(\"aa\", \"a\") => false\n  regexMatch(\"aa\", \"a*\") => true\n  regexMatch(\"ab\", \".*\") => true\n\nConstraints:\n- 0 <= s.length <= 20\n- 0 <= p.length <= 30",
    examples: ['regexMatch("aa", "a") => false', 'regexMatch("aa", "a*") => true', 'regexMatch("ab", ".*") => true'],
    constraints: ["0 <= s.length <= 20", "0 <= p.length <= 30"],
    functionName: "regexMatch",
    starterCode: `function regexMatch(s, p) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aa", "a"], expected: false, label: '"aa", "a"' },
      { input: ["aa", "a*"], expected: true, label: '"aa", "a*"' },
      { input: ["ab", ".*"], expected: true, label: '"ab", ".*"' },
      { input: ["aab", "c*a*b"], expected: true, label: '"aab", "c*a*b"' },
      { input: ["mississippi", "mis*is*p*."], expected: false, label: '"mississippi"' },
    ],
    solution: `function regexMatch(s, p) {\n  const m = s.length, n = p.length;\n  const dp = Array.from({length: m+1}, () => new Array(n+1).fill(false));\n  dp[0][0] = true;\n  for (let j = 2; j <= n; j++) {\n    if (p[j-1] === '*') dp[0][j] = dp[0][j-2];\n  }\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (p[j-1] === '*') {\n        dp[i][j] = dp[i][j-2];\n        if (p[j-2] === '.' || p[j-2] === s[i-1]) {\n          dp[i][j] = dp[i][j] || dp[i-1][j];\n        }\n      } else if (p[j-1] === '.' || p[j-1] === s[i-1]) {\n        dp[i][j] = dp[i-1][j-1];\n      }\n    }\n  }\n  return dp[m][n];\n}`,
  },
  {
    id: "str-palindrome-min-cuts",
    title: "Palindrome Partitioning II (Min Cuts)",
    difficulty: "13-expert",
    category: "Strings",
    description:
      "Given a string s, return the minimum number of cuts needed to partition s such that every substring of the partition is a palindrome.\n\nExamples:\n  minCut(\"aab\") => 1\n  minCut(\"a\") => 0\n  minCut(\"ab\") => 1\n\nConstraints:\n- 1 <= s.length <= 2000",
    examples: ['minCut("aab") => 1', 'minCut("a") => 0'],
    constraints: ["1 <= s.length <= 2000"],
    functionName: "minCut",
    starterCode: `function minCut(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: 1, label: '"aab"' },
      { input: ["a"], expected: 0, label: '"a"' },
      { input: ["ab"], expected: 1, label: '"ab"' },
      { input: ["aba"], expected: 0, label: '"aba"' },
      { input: ["abcba"], expected: 0, label: '"abcba"' },
    ],
    solution: `function minCut(s) {\n  const n = s.length;\n  const isPalin = Array.from({length: n}, () => new Array(n).fill(false));\n  for (let len = 1; len <= n; len++) {\n    for (let i = 0; i <= n - len; i++) {\n      const j = i + len - 1;\n      if (s[i] === s[j] && (len <= 2 || isPalin[i+1][j-1])) isPalin[i][j] = true;\n    }\n  }\n  const dp = new Array(n).fill(Infinity);\n  for (let i = 0; i < n; i++) {\n    if (isPalin[0][i]) { dp[i] = 0; continue; }\n    for (let j = 1; j <= i; j++) {\n      if (isPalin[j][i]) dp[i] = Math.min(dp[i], dp[j-1] + 1);\n    }\n  }\n  return dp[n-1];\n}`,
  },
  {
    id: "str-word-break-ii",
    title: "Word Break II",
    difficulty: "13-expert",
    category: "Strings",
    description:
      "Given a string s and a dictionary, return all possible sentences where each word is a valid dictionary word. Return sentences in any order.\n\nExamples:\n  wordBreakII(\"catsanddog\", [\"cat\",\"cats\",\"and\",\"sand\",\"dog\"]) => [\"cat sand dog\",\"cats and dog\"]\n\nConstraints:\n- 1 <= s.length <= 20\n- 1 <= wordDict.length <= 1000",
    examples: ['wordBreakII("catsanddog", ["cat","cats","and","sand","dog"]) => ["cat sand dog","cats and dog"]'],
    constraints: ["1 <= s.length <= 20", "1 <= wordDict.length <= 1000"],
    functionName: "wordBreakII",
    starterCode: `function wordBreakII(s, wordDict) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["catsanddog", ["cat","cats","and","sand","dog"]],
        expected: ["cat sand dog", "cats and dog"],
        label: '"catsanddog"',
      },
      {
        input: ["pineapplepenapple", ["apple","pen","applepen","pine","pineapple"]],
        expected: ["pine apple pen apple", "pine applepen apple", "pineapple pen apple"],
        label: '"pineapplepenapple"',
      },
      { input: ["a", ["a"]], expected: ["a"], label: '"a"' },
    ],
    solution: `function wordBreakII(s, wordDict) {\n  const set = new Set(wordDict);\n  const memo = new Map();\n  function bt(start) {\n    if (memo.has(start)) return memo.get(start);\n    if (start === s.length) return [''];\n    const result = [];\n    for (let end = start + 1; end <= s.length; end++) {\n      const word = s.substring(start, end);\n      if (set.has(word)) {\n        const rest = bt(end);\n        for (const r of rest) {\n          result.push(r ? word + ' ' + r : word);\n        }\n      }\n    }\n    memo.set(start, result);\n    return result;\n  }\n  return bt(0).sort();\n}`,
  },
  {
    id: "str-valid-number",
    title: "Valid Number",
    difficulty: "13-expert",
    category: "Strings",
    description:
      "Determine if a given string is a valid number. Valid numbers include integers, decimals, and numbers with exponents (e/E). Optional leading +/-. Examples of valid: \"2\", \"0089\", \"-0.1\", \"+3.14\", \"-.9\", \"2e10\", \"-90E3\", \"3e+7\". Invalid: \"abc\", \"1a\", \"e3\", \"99e2.5\", \"--6\".\n\nExamples:\n  isNumber(\"0\") => true\n  isNumber(\"e\") => false\n\nConstraints:\n- 1 <= s.length <= 20",
    examples: ['isNumber("0") => true', 'isNumber("e") => false'],
    constraints: ["1 <= s.length <= 20"],
    functionName: "isNumber",
    starterCode: `function isNumber(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["0"], expected: true, label: '"0"' },
      { input: ["e"], expected: false, label: '"e"' },
      { input: ["-0.1"], expected: true, label: '"-0.1"' },
      { input: ["2e10"], expected: true, label: '"2e10"' },
      { input: ["99e2.5"], expected: false, label: '"99e2.5"' },
      { input: ["+3.14"], expected: true, label: '"+3.14"' },
    ],
    solution: `function isNumber(s) {\n  return /^[+-]?(\\d+\\.?\\d*|\\.\\d+)([eE][+-]?\\d+)?$/.test(s.trim());\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 14 — EXPERT HIGH
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-smallest-window-containing",
    title: "Smallest Window Containing All Characters",
    difficulty: "14-expert-high",
    category: "Strings",
    description:
      "Given two strings, find the smallest window in the first string that contains all distinct characters of the second string (including duplicates).\n\nExamples:\n  smallestWindow(\"ADOBECODEBANC\", \"ABC\") => \"BANC\"\n  smallestWindow(\"timetopractice\", \"toc\") => \"toprac\"\n\nConstraints:\n- 1 <= s.length, t.length <= 10^5",
    examples: ['smallestWindow("ADOBECODEBANC", "ABC") => "BANC"', 'smallestWindow("timetopractice", "toc") => "toprac"'],
    constraints: ["1 <= s.length, t.length <= 10^5"],
    functionName: "smallestWindow",
    starterCode: `function smallestWindow(s, t) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ADOBECODEBANC", "ABC"], expected: "BANC", label: "BANC" },
      { input: ["timetopractice", "toc"], expected: "toprac", label: "toprac" },
      { input: ["a", "a"], expected: "a", label: '"a"' },
      { input: ["a", "b"], expected: "", label: "no window" },
    ],
    solution: `function smallestWindow(s, t) {\n  const need = {};\n  for (const c of t) need[c] = (need[c] || 0) + 1;\n  let missing = t.length;\n  let left = 0, start = 0, minLen = Infinity;\n  for (let right = 0; right < s.length; right++) {\n    if (need[s[right]] > 0) missing--;\n    need[s[right]] = (need[s[right]] || 0) - 1;\n    while (missing === 0) {\n      if (right - left + 1 < minLen) {\n        minLen = right - left + 1;\n        start = left;\n      }\n      need[s[left]]++;\n      if (need[s[left]] > 0) missing++;\n      left++;\n    }\n  }\n  return minLen === Infinity ? '' : s.substring(start, start + minLen);\n}`,
  },
  {
    id: "str-longest-valid-parentheses",
    title: "Longest Valid Parentheses",
    difficulty: "14-expert-high",
    category: "Strings",
    description:
      "Given a string containing only '(' and ')', find the length of the longest valid (well-formed) parentheses substring.\n\nExamples:\n  longestValidParentheses(\"(()\") => 2\n  longestValidParentheses(\")()())\") => 4\n\nConstraints:\n- 0 <= s.length <= 30000",
    examples: ['longestValidParentheses("(()") => 2', 'longestValidParentheses(")()())") => 4'],
    constraints: ["0 <= s.length <= 30000"],
    functionName: "longestValidParentheses",
    starterCode: `function longestValidParentheses(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(()"], expected: 2, label: '"(()"' },
      { input: [")()())"], expected: 4, label: '")()())"' },
      { input: [""], expected: 0, label: "empty" },
      { input: ["()(()"], expected: 2, label: '"()(()' },
      { input: ["(()())"], expected: 6, label: '"(()())"' },
    ],
    solution: `function longestValidParentheses(s) {\n  const stack = [-1];\n  let max = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === '(') {\n      stack.push(i);\n    } else {\n      stack.pop();\n      if (stack.length === 0) {\n        stack.push(i);\n      } else {\n        max = Math.max(max, i - stack[stack.length - 1]);\n      }\n    }\n  }\n  return max;\n}`,
  },
  {
    id: "str-string-transforms-to-target",
    title: "String Transforms Into Another String",
    difficulty: "14-expert-high",
    category: "Strings",
    description:
      "Given two strings of equal length, determine if str1 can be transformed into str2 by performing a series of character mapping operations (each mapping replaces all occurrences of a character simultaneously). A character can only map to one target character.\n\nExamples:\n  canConvert(\"aabcc\", \"ccdee\") => true\n  canConvert(\"leetcode\", \"codeleet\") => false\n\nConstraints:\n- 1 <= str1.length == str2.length <= 10^4\n- Strings contain only lowercase English letters",
    examples: ['canConvert("aabcc", "ccdee") => true', 'canConvert("leetcode", "codeleet") => false'],
    constraints: ["1 <= str1.length == str2.length <= 10^4"],
    functionName: "canConvert",
    starterCode: `function canConvert(str1, str2) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabcc", "ccdee"], expected: true, label: '"aabcc" -> "ccdee"' },
      { input: ["leetcode", "codeleet"], expected: false, label: '"leetcode" -> "codeleet"' },
      { input: ["ab", "ba"], expected: true, label: '"ab" -> "ba"' },
      { input: ["abc", "abc"], expected: true, label: 'same string' },
    ],
    solution: `function canConvert(str1, str2) {\n  if (str1 === str2) return true;\n  const mapping = {};\n  for (let i = 0; i < str1.length; i++) {\n    if (mapping[str1[i]] && mapping[str1[i]] !== str2[i]) return false;\n    mapping[str1[i]] = str2[i];\n  }\n  return new Set(str2).size < 26;\n}`,
  },
  {
    id: "str-kmp-search",
    title: "KMP String Search",
    difficulty: "14-expert-high",
    category: "Strings",
    description:
      "Implement the Knuth-Morris-Pratt (KMP) string matching algorithm. Return all starting indices where the pattern occurs in the text.\n\nExamples:\n  kmpSearch(\"ababcababcabc\", \"abc\") => [2, 7, 10]\n  kmpSearch(\"aaaaaa\", \"aa\") => [0, 1, 2, 3, 4]\n\nConstraints:\n- 1 <= text.length <= 10^5\n- 1 <= pattern.length <= text.length",
    examples: ['kmpSearch("ababcababcabc", "abc") => [2, 7, 10]', 'kmpSearch("aaaaaa", "aa") => [0, 1, 2, 3, 4]'],
    constraints: ["1 <= text.length <= 10^5", "1 <= pattern.length <= text.length"],
    functionName: "kmpSearch",
    starterCode: `function kmpSearch(text, pattern) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ababcababcabc", "abc"], expected: [2, 7, 10], label: "multiple matches" },
      { input: ["aaaaaa", "aa"], expected: [0, 1, 2, 3, 4], label: "overlapping" },
      { input: ["hello", "world"], expected: [], label: "no match" },
      { input: ["abc", "abc"], expected: [0], label: "exact match" },
    ],
    solution: `function kmpSearch(text, pattern) {\n  const n = text.length, m = pattern.length;\n  const lps = new Array(m).fill(0);\n  let len = 0, i = 1;\n  while (i < m) {\n    if (pattern[i] === pattern[len]) { len++; lps[i] = len; i++; }\n    else if (len > 0) { len = lps[len - 1]; }\n    else { lps[i] = 0; i++; }\n  }\n  const result = [];\n  let ti = 0, pi = 0;\n  while (ti < n) {\n    if (text[ti] === pattern[pi]) { ti++; pi++; }\n    if (pi === m) { result.push(ti - m); pi = lps[pi - 1]; }\n    else if (ti < n && text[ti] !== pattern[pi]) {\n      if (pi > 0) pi = lps[pi - 1];\n      else ti++;\n    }\n  }\n  return result;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 15 — MASTER LOW
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-word-ladder-ii",
    title: "Word Ladder II (All Shortest Paths)",
    difficulty: "15-master-low",
    category: "Strings",
    description:
      "Given beginWord, endWord, and wordList, return all the shortest transformation sequences from beginWord to endWord. Each step changes exactly one letter and each transformed word must be in wordList.\n\nExamples:\n  wordLadderII(\"hit\", \"cog\", [\"hot\",\"dot\",\"dog\",\"lot\",\"log\",\"cog\"]) => [[\"hit\",\"hot\",\"dot\",\"dog\",\"cog\"],[\"hit\",\"hot\",\"lot\",\"log\",\"cog\"]]\n\nConstraints:\n- 1 <= beginWord.length <= 5\n- 1 <= wordList.length <= 500",
    examples: ['wordLadderII("hit", "cog", ["hot","dot","dog","lot","log","cog"])'],
    constraints: ["1 <= beginWord.length <= 5", "1 <= wordList.length <= 500"],
    functionName: "wordLadderII",
    starterCode: `function wordLadderII(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log","cog"]],
        expected: [["hit","hot","dot","dog","cog"],["hit","hot","lot","log","cog"]],
        label: "two paths",
      },
      {
        input: ["hit", "cog", ["hot","dot","dog","lot","log"]],
        expected: [],
        label: "no path",
      },
      {
        input: ["a", "c", ["a","b","c"]],
        expected: [["a","c"]],
        label: "direct",
      },
    ],
    solution: `function wordLadderII(beginWord, endWord, wordList) {\n  const wordSet = new Set(wordList);\n  if (!wordSet.has(endWord)) return [];\n  const parents = new Map();\n  let level = new Set([beginWord]);\n  let found = false;\n  while (level.size > 0 && !found) {\n    const nextLevel = new Set();\n    for (const w of level) wordSet.delete(w);\n    for (const word of level) {\n      for (let i = 0; i < word.length; i++) {\n        for (let c = 97; c <= 122; c++) {\n          const next = word.slice(0,i) + String.fromCharCode(c) + word.slice(i+1);\n          if (!wordSet.has(next)) continue;\n          nextLevel.add(next);\n          if (!parents.has(next)) parents.set(next, []);\n          parents.get(next).push(word);\n          if (next === endWord) found = true;\n        }\n      }\n    }\n    level = nextLevel;\n  }\n  if (!found) return [];\n  const result = [];\n  function bt(word, path) {\n    if (word === beginWord) { result.push([beginWord, ...path]); return; }\n    for (const p of (parents.get(word) || [])) bt(p, [word, ...path]);\n  }\n  bt(endWord, []);\n  return result.sort();\n}`,
  },
  {
    id: "str-longest-duplicate-substring",
    title: "Longest Duplicate Substring",
    difficulty: "15-master-low",
    category: "Strings",
    description:
      "Given a string s, find the longest substring that occurs at least twice. Return any one of them. If no duplicate exists, return empty string.\n\nExamples:\n  longestDupSubstring(\"banana\") => \"ana\"\n  longestDupSubstring(\"abcd\") => \"\"\n\nConstraints:\n- 2 <= s.length <= 30000\n- s consists of lowercase English letters",
    examples: ['longestDupSubstring("banana") => "ana"', 'longestDupSubstring("abcd") => ""'],
    constraints: ["2 <= s.length <= 30000"],
    functionName: "longestDupSubstring",
    starterCode: `function longestDupSubstring(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: "ana", label: '"banana"' },
      { input: ["abcd"], expected: "", label: '"abcd"' },
      { input: ["aa"], expected: "a", label: '"aa"' },
      { input: ["aaa"], expected: "aa", label: '"aaa"' },
    ],
    solution: `function longestDupSubstring(s) {\n  const n = s.length;\n  const BASE = 31, MOD = 1e9 + 7;\n  function check(len) {\n    let hash = 0, power = 1;\n    for (let i = 0; i < len; i++) {\n      hash = (hash * BASE + s.charCodeAt(i)) % MOD;\n      if (i > 0) power = (power * BASE) % MOD;\n    }\n    const seen = new Map();\n    seen.set(hash, [0]);\n    for (let i = 1; i <= n - len; i++) {\n      hash = ((hash - s.charCodeAt(i-1) * power % MOD + MOD) * BASE + s.charCodeAt(i+len-1)) % MOD;\n      if (seen.has(hash)) {\n        const sub = s.substring(i, i + len);\n        for (const j of seen.get(hash)) {\n          if (s.substring(j, j + len) === sub) return sub;\n        }\n        seen.get(hash).push(i);\n      } else {\n        seen.set(hash, [i]);\n      }\n    }\n    return '';\n  }\n  let lo = 1, hi = n - 1, result = '';\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    const dup = check(mid);\n    if (dup) { result = dup; lo = mid + 1; }\n    else hi = mid - 1;\n  }\n  return result;\n}`,
  },
  {
    id: "str-concatenated-words",
    title: "Concatenated Words",
    difficulty: "15-master-low",
    category: "Strings",
    description:
      "Given an array of strings, return all words that can be formed by concatenating at least two shorter words from the same array.\n\nExamples:\n  findAllConcatenatedWords([\"cat\",\"cats\",\"catsdogcats\",\"dog\",\"dogcatsdog\",\"hippopotamuses\",\"rat\",\"ratcatdogcat\"]) =>\n    [\"catsdogcats\",\"dogcatsdog\",\"ratcatdogcat\"]\n\nConstraints:\n- 1 <= words.length <= 10000\n- 0 <= words[i].length <= 30",
    examples: ['findAllConcatenatedWords(["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"])'],
    constraints: ["1 <= words.length <= 10000"],
    functionName: "findAllConcatenatedWords",
    starterCode: `function findAllConcatenatedWords(words) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["cat","cats","catsdogcats","dog","dogcatsdog","hippopotamuses","rat","ratcatdogcat"]],
        expected: ["catsdogcats","dogcatsdog","ratcatdogcat"],
        label: "basic test",
      },
      { input: [["a","b","ab","abc"]], expected: ["ab"], label: "simple" },
      { input: [["a"]], expected: [], label: "single word" },
    ],
    solution: `function findAllConcatenatedWords(words) {\n  const set = new Set(words);\n  function canForm(word) {\n    if (!word) return false;\n    const dp = new Array(word.length + 1).fill(false);\n    dp[0] = true;\n    for (let i = 1; i <= word.length; i++) {\n      for (let j = 0; j < i; j++) {\n        if (!dp[j]) continue;\n        const sub = word.substring(j, i);\n        if (sub !== word && set.has(sub)) { dp[i] = true; break; }\n      }\n    }\n    return dp[word.length];\n  }\n  return words.filter(w => canForm(w)).sort();\n}`,
  },
  {
    id: "str-minimum-insertion-palindrome",
    title: "Minimum Insertions to Make Palindrome",
    difficulty: "15-master-low",
    category: "Strings",
    description:
      "Given a string, find the minimum number of character insertions needed to make it a palindrome.\n\nExamples:\n  minInsertions(\"zzazz\") => 0\n  minInsertions(\"mbadm\") => 2\n  minInsertions(\"leetcode\") => 5\n\nConstraints:\n- 1 <= s.length <= 500",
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
    solution: `function minInsertions(s) {\n  const n = s.length;\n  const rev = s.split('').reverse().join('');\n  const dp = Array.from({length: n+1}, () => new Array(n+1).fill(0));\n  for (let i = 1; i <= n; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (s[i-1] === rev[j-1]) dp[i][j] = dp[i-1][j-1] + 1;\n      else dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);\n    }\n  }\n  return n - dp[n][n];\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 16 — MASTER
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-suffix-array",
    title: "Suffix Array Construction",
    difficulty: "16-master",
    category: "Strings",
    description:
      "Build the suffix array of a string. The suffix array is an array of indices representing the starting positions of all suffixes of the string, sorted in lexicographic order.\n\nExamples:\n  suffixArray(\"banana\") => [5, 3, 1, 0, 4, 2]\n  suffixArray(\"abc\") => [0, 1, 2]\n\nConstraints:\n- 1 <= s.length <= 10000\n- s consists of lowercase letters",
    examples: ['suffixArray("banana") => [5, 3, 1, 0, 4, 2]', 'suffixArray("abc") => [0, 1, 2]'],
    constraints: ["1 <= s.length <= 10000"],
    functionName: "suffixArray",
    starterCode: `function suffixArray(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: [5, 3, 1, 0, 4, 2], label: '"banana"' },
      { input: ["abc"], expected: [0, 1, 2], label: '"abc"' },
      { input: ["a"], expected: [0], label: '"a"' },
      { input: ["aab"], expected: [0, 1, 2], label: '"aab"' },
    ],
    solution: `function suffixArray(s) {\n  const n = s.length;\n  const sa = Array.from({length: n}, (_, i) => i);\n  sa.sort((a, b) => {\n    const sa1 = s.substring(a);\n    const sb1 = s.substring(b);\n    return sa1 < sb1 ? -1 : sa1 > sb1 ? 1 : 0;\n  });\n  return sa;\n}`,
  },
  {
    id: "str-burrows-wheeler",
    title: "Burrows-Wheeler Transform",
    difficulty: "16-master",
    category: "Strings",
    description:
      "Implement the Burrows-Wheeler Transform (BWT). Given a string, append '$' as the sentinel character, generate all rotations, sort them lexicographically, and return the last column.\n\nExamples:\n  bwt(\"banana\") => \"annb$aa\"\n  bwt(\"abracadabra\") => \"ard$rcaaaabb\"\n\nConstraints:\n- 1 <= s.length <= 1000\n- s consists of lowercase letters\n- '$' is smaller than any letter",
    examples: ['bwt("banana") => "annb$aa"', 'bwt("abracadabra") => "ard$rcaaaabb"'],
    constraints: ["1 <= s.length <= 1000", "'$' is smaller than any letter"],
    functionName: "bwt",
    starterCode: `function bwt(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: "annb$aa", label: '"banana"' },
      { input: ["abracadabra"], expected: "ard$rcaaaabb", label: '"abracadabra"' },
      { input: ["a"], expected: "a$", label: '"a"' },
      { input: ["ab"], expected: "b$a", label: '"ab"' },
    ],
    solution: `function bwt(s) {\n  s = s + '$';\n  const n = s.length;\n  const rotations = [];\n  for (let i = 0; i < n; i++) rotations.push(s.slice(i) + s.slice(0, i));\n  rotations.sort();\n  return rotations.map(r => r[n - 1]).join('');\n}`,
  },
  {
    id: "str-z-algorithm",
    title: "Z-Algorithm (Z-Array)",
    difficulty: "16-master",
    category: "Strings",
    description:
      "Implement the Z-algorithm. Given a string s, compute the Z-array where Z[i] is the length of the longest substring starting from s[i] that is also a prefix of s. Z[0] is defined as 0.\n\nExamples:\n  zFunction(\"aabxaa\") => [0, 1, 0, 0, 2, 1]\n  zFunction(\"aaaaa\") => [0, 4, 3, 2, 1]\n\nConstraints:\n- 1 <= s.length <= 10^5",
    examples: ['zFunction("aabxaa") => [0, 1, 0, 0, 2, 1]', 'zFunction("aaaaa") => [0, 4, 3, 2, 1]'],
    constraints: ["1 <= s.length <= 10^5"],
    functionName: "zFunction",
    starterCode: `function zFunction(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aabxaa"], expected: [0, 1, 0, 0, 2, 1], label: '"aabxaa"' },
      { input: ["aaaaa"], expected: [0, 4, 3, 2, 1], label: '"aaaaa"' },
      { input: ["abcabc"], expected: [0, 0, 0, 3, 0, 0], label: '"abcabc"' },
      { input: ["a"], expected: [0], label: '"a"' },
    ],
    solution: `function zFunction(s) {\n  const n = s.length;\n  const z = new Array(n).fill(0);\n  let l = 0, r = 0;\n  for (let i = 1; i < n; i++) {\n    if (i < r) z[i] = Math.min(r - i, z[i - l]);\n    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;\n    if (i + z[i] > r) { l = i; r = i + z[i]; }\n  }\n  return z;\n}`,
  },
  {
    id: "str-max-frequency-stack-string",
    title: "String Frequency Sort",
    difficulty: "16-master",
    category: "Strings",
    description:
      "Sort characters in a string by their frequency (descending). Characters with the same frequency should maintain their first-appearance order.\n\nExamples:\n  frequencySort(\"tree\") => \"eert\"\n  frequencySort(\"cccaaa\") => \"cccaaa\"\n  frequencySort(\"Aabb\") => \"bbAa\"\n\nConstraints:\n- 1 <= s.length <= 500000",
    examples: ['frequencySort("tree") => "eert"', 'frequencySort("cccaaa") => "cccaaa"'],
    constraints: ["1 <= s.length <= 500000"],
    functionName: "frequencySort",
    starterCode: `function frequencySort(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["tree"], expected: "eert", label: '"tree"' },
      { input: ["cccaaa"], expected: "cccaaa", label: '"cccaaa"' },
      { input: ["Aabb"], expected: "bbAa", label: '"Aabb"' },
      { input: ["a"], expected: "a", label: '"a"' },
    ],
    solution: `function frequencySort(s) {\n  const freq = {};\n  const order = {};\n  for (let i = 0; i < s.length; i++) {\n    freq[s[i]] = (freq[s[i]] || 0) + 1;\n    if (order[s[i]] === undefined) order[s[i]] = i;\n  }\n  const chars = Object.keys(freq);\n  chars.sort((a, b) => freq[b] - freq[a] || order[a] - order[b]);\n  return chars.map(c => c.repeat(freq[c])).join('');\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17 — MASTER HIGH
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-longest-repeated-substring",
    title: "Longest Repeated Substring",
    difficulty: "17-master-high",
    category: "Strings",
    description:
      "Find the longest substring that appears at least k times in the string. Return the substring (or the first one found if ties). Return empty string if none.\n\nExamples:\n  longestRepeatedK(\"abcabcabc\", 3) => \"abc\"\n  longestRepeatedK(\"abab\", 2) => \"ab\"\n  longestRepeatedK(\"abcd\", 2) => \"\"\n\nConstraints:\n- 1 <= s.length <= 10000\n- 2 <= k <= s.length",
    examples: ['longestRepeatedK("abcabcabc", 3) => "abc"', 'longestRepeatedK("abab", 2) => "ab"'],
    constraints: ["1 <= s.length <= 10000", "2 <= k <= s.length"],
    functionName: "longestRepeatedK",
    starterCode: `function longestRepeatedK(s, k) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abcabcabc", 3], expected: "abc", label: '"abcabcabc", k=3' },
      { input: ["abab", 2], expected: "ab", label: '"abab", k=2' },
      { input: ["abcd", 2], expected: "", label: '"abcd", k=2' },
      { input: ["aaaa", 3], expected: "aa", label: '"aaaa", k=3' },
    ],
    solution: `function longestRepeatedK(s, k) {\n  const n = s.length;\n  function check(len) {\n    const count = {};\n    for (let i = 0; i <= n - len; i++) {\n      const sub = s.substring(i, i + len);\n      count[sub] = (count[sub] || 0) + 1;\n      if (count[sub] >= k) return sub;\n    }\n    return '';\n  }\n  let lo = 1, hi = n - 1, result = '';\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    const found = check(mid);\n    if (found) { result = found; lo = mid + 1; }\n    else hi = mid - 1;\n  }\n  return result;\n}`,
  },
  {
    id: "str-shortest-superstring",
    title: "Shortest Superstring",
    difficulty: "17-master-high",
    category: "Strings",
    description:
      "Given an array of strings where no string is a substring of another, find the shortest string that contains each string as a substring. Return any valid shortest superstring.\n\nExamples:\n  shortestSuperstring([\"alex\",\"loves\",\"leetcode\"]) => \"alexlovesleetcode\"\n  shortestSuperstring([\"catg\",\"ctaagt\",\"gcta\",\"ttca\",\"atgcatc\"]) => \"gctaagttcatgcatc\"\n\nConstraints:\n- 1 <= words.length <= 12\n- 1 <= words[i].length <= 20",
    examples: ['shortestSuperstring(["alex","loves","leetcode"]) => "alexlovesleetcode"'],
    constraints: ["1 <= words.length <= 12", "1 <= words[i].length <= 20"],
    functionName: "shortestSuperstring",
    starterCode: `function shortestSuperstring(words) {\n  // Your code here\n}`,
    testCases: [
      { input: [["abc", "bcd", "cde"]], expected: "abcde", label: "overlapping" },
      { input: [["a", "b", "c"]], expected: "abc", label: "no overlap" },
      { input: [["ab", "bc"]], expected: "abc", label: "simple overlap" },
    ],
    solution: `function shortestSuperstring(words) {\n  const n = words.length;\n  const overlap = Array.from({length: n}, () => new Array(n).fill(0));\n  for (let i = 0; i < n; i++) {\n    for (let j = 0; j < n; j++) {\n      if (i === j) continue;\n      const maxOv = Math.min(words[i].length, words[j].length);\n      for (let k = maxOv; k >= 0; k--) {\n        if (words[i].endsWith(words[j].substring(0, k))) {\n          overlap[i][j] = k;\n          break;\n        }\n      }\n    }\n  }\n  const dp = Array.from({length: 1 << n}, () => new Array(n).fill(''));\n  const len = Array.from({length: 1 << n}, () => new Array(n).fill(Infinity));\n  for (let i = 0; i < n; i++) {\n    dp[1 << i][i] = words[i];\n    len[1 << i][i] = words[i].length;\n  }\n  for (let mask = 1; mask < (1 << n); mask++) {\n    for (let j = 0; j < n; j++) {\n      if (!(mask & (1 << j))) continue;\n      const prev = mask ^ (1 << j);\n      if (prev === 0) continue;\n      for (let k = 0; k < n; k++) {\n        if (!(prev & (1 << k))) continue;\n        const newLen = len[prev][k] + words[j].length - overlap[k][j];\n        if (newLen < len[mask][j]) {\n          len[mask][j] = newLen;\n          dp[mask][j] = dp[prev][k] + words[j].substring(overlap[k][j]);\n        }\n      }\n    }\n  }\n  const full = (1 << n) - 1;\n  let best = '', bestLen = Infinity;\n  for (let j = 0; j < n; j++) {\n    if (len[full][j] < bestLen) {\n      bestLen = len[full][j];\n      best = dp[full][j];\n    }\n  }\n  return best;\n}`,
  },
  {
    id: "str-count-palindromic-subsequences",
    title: "Count Different Palindromic Subsequences",
    difficulty: "17-master-high",
    category: "Strings",
    description:
      "Given a string s, return the number of different non-empty palindromic subsequences. Since the answer may be very large, return it modulo 10^9 + 7. The string only contains characters 'a', 'b', 'c', 'd'.\n\nExamples:\n  countPalindromicSubseq(\"bccb\") => 6\n  countPalindromicSubseq(\"abcdabcdabcdabcdabcdabcdabcdabcddcbadcbadcbadcbadcbadcbadcbadcba\") => 104860361\n\nConstraints:\n- 1 <= s.length <= 1000\n- s consists of 'a', 'b', 'c', 'd'",
    examples: ['countPalindromicSubseq("bccb") => 6'],
    constraints: ["1 <= s.length <= 1000", "s consists of 'a', 'b', 'c', 'd'"],
    functionName: "countPalindromicSubseq",
    starterCode: `function countPalindromicSubseq(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["bccb"], expected: 6, label: '"bccb"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["ab"], expected: 2, label: '"ab"' },
      { input: ["aab"], expected: 4, label: '"aab"' },
    ],
    solution: `function countPalindromicSubseq(s) {\n  const MOD = 1e9 + 7;\n  const n = s.length;\n  const dp = Array.from({length: n}, () => new Array(n).fill(0));\n  for (let i = 0; i < n; i++) dp[i][i] = 1;\n  for (let len = 2; len <= n; len++) {\n    for (let i = 0; i <= n - len; i++) {\n      const j = i + len - 1;\n      if (s[i] === s[j]) {\n        let lo = i + 1, hi = j - 1;\n        while (lo <= hi && s[lo] !== s[i]) lo++;\n        while (hi >= lo && s[hi] !== s[i]) hi--;\n        if (lo > hi) {\n          dp[i][j] = (dp[i+1][j-1] * 2 + 2) % MOD;\n        } else if (lo === hi) {\n          dp[i][j] = (dp[i+1][j-1] * 2 + 1) % MOD;\n        } else {\n          dp[i][j] = (dp[i+1][j-1] * 2 - dp[lo+1][hi-1] + MOD) % MOD;\n        }\n      } else {\n        dp[i][j] = (dp[i+1][j] + dp[i][j-1] - dp[i+1][j-1] + MOD) % MOD;\n      }\n    }\n  }\n  return dp[0][n-1];\n}`,
  },
  {
    id: "str-inverse-burrows-wheeler",
    title: "Inverse Burrows-Wheeler Transform",
    difficulty: "17-master-high",
    category: "Strings",
    description:
      "Given a BWT-encoded string (with '$' as sentinel), reconstruct the original string (without the '$').\n\nExamples:\n  inverseBWT(\"annb$aa\") => \"banana\"\n  inverseBWT(\"ard$rcaaaabb\") => \"abracadabra\"\n\nConstraints:\n- 1 <= s.length <= 1000\n- Exactly one '$' in the string",
    examples: ['inverseBWT("annb$aa") => "banana"', 'inverseBWT("ard$rcaaaabb") => "abracadabra"'],
    constraints: ["1 <= s.length <= 1000", "Exactly one '$' in the string"],
    functionName: "inverseBWT",
    starterCode: `function inverseBWT(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["annb$aa"], expected: "banana", label: '"annb$aa"' },
      { input: ["ard$rcaaaabb"], expected: "abracadabra", label: '"ard$rcaaaabb"' },
      { input: ["a$"], expected: "a", label: '"a$"' },
      { input: ["b$a"], expected: "ab", label: '"b$a"' },
    ],
    solution: `function inverseBWT(s) {\n  const n = s.length;\n  const indexed = s.split('').map((c, i) => [c, i]);\n  const sorted = [...indexed].sort((a, b) => a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]);\n  const T = new Array(n);\n  for (let i = 0; i < n; i++) T[sorted[i][1]] = i;\n  let idx = s.indexOf('$');\n  let result = '';\n  for (let i = 0; i < n - 1; i++) {\n    idx = T[idx];\n    result += s[idx];\n  }\n  return result;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 18 — GRANDMASTER
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-aho-corasick",
    title: "Aho-Corasick Multi-Pattern Search",
    difficulty: "18-grandmaster",
    category: "Strings",
    description:
      "Implement a simplified Aho-Corasick algorithm. Given a text and a list of pattern strings, return a map where each key is a pattern and the value is a list of starting indices where that pattern occurs in the text.\n\nExamples:\n  ahoCorasick(\"ahishers\", [\"he\",\"she\",\"his\",\"hers\"]) => {\"he\":[1,4],\"she\":[3],\"his\":[1],\"hers\":[4]}\n\nConstraints:\n- 1 <= text.length <= 10^5\n- 1 <= patterns.length <= 100\n- 1 <= patterns[i].length <= 100",
    examples: ['ahoCorasick("ahishers", ["he","she","his","hers"])'],
    constraints: ["1 <= text.length <= 10^5", "1 <= patterns.length <= 100"],
    functionName: "ahoCorasick",
    starterCode: `function ahoCorasick(text, patterns) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["ahishers", ["he", "she", "his", "hers"]],
        expected: { he: [1, 4], she: [3], his: [1], hers: [4] },
        label: "classic example",
      },
      {
        input: ["abcabc", ["abc", "bc"]],
        expected: { abc: [0, 3], bc: [1, 4] },
        label: "overlapping",
      },
      {
        input: ["xyz", ["a"]],
        expected: { a: [] },
        label: "no match",
      },
    ],
    solution: `function ahoCorasick(text, patterns) {\n  const result = {};\n  for (const p of patterns) result[p] = [];\n  // Build trie\n  const goto = [{}];\n  const fail = [0];\n  const output = [[]];\n  for (const p of patterns) {\n    let state = 0;\n    for (const c of p) {\n      if (!goto[state][c]) {\n        goto[state][c] = goto.length;\n        goto.push({});\n        fail.push(0);\n        output.push([]);\n      }\n      state = goto[state][c];\n    }\n    output[state].push(p);\n  }\n  // Build failure links via BFS\n  const queue = [];\n  for (const c in goto[0]) {\n    const s = goto[0][c];\n    fail[s] = 0;\n    queue.push(s);\n  }\n  while (queue.length) {\n    const r = queue.shift();\n    for (const c in goto[r]) {\n      const s = goto[r][c];\n      queue.push(s);\n      let state = fail[r];\n      while (state !== 0 && !goto[state][c]) state = fail[state];\n      fail[s] = goto[state][c] || 0;\n      if (fail[s] === s) fail[s] = 0;\n      output[s] = output[s].concat(output[fail[s]]);\n    }\n  }\n  // Search\n  let state = 0;\n  for (let i = 0; i < text.length; i++) {\n    while (state !== 0 && !goto[state][text[i]]) state = fail[state];\n    state = goto[state][text[i]] || 0;\n    for (const p of output[state]) {\n      result[p].push(i - p.length + 1);\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "str-suffix-automaton",
    title: "Suffix Automaton - Count Distinct Substrings",
    difficulty: "18-grandmaster",
    category: "Strings",
    description:
      "Build a suffix automaton for a string and use it to count the number of distinct non-empty substrings.\n\nExamples:\n  countDistinctSubstrings(\"abab\") => 7\n  countDistinctSubstrings(\"abc\") => 6\n\nExplanation for \"abab\": a, ab, aba, abab, b, ba, bab = 7 distinct substrings.\n\nConstraints:\n- 1 <= s.length <= 10000",
    examples: ['countDistinctSubstrings("abab") => 7', 'countDistinctSubstrings("abc") => 6'],
    constraints: ["1 <= s.length <= 10000"],
    functionName: "countDistinctSubstrings",
    starterCode: `function countDistinctSubstrings(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abab"], expected: 7, label: '"abab"' },
      { input: ["abc"], expected: 6, label: '"abc"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["aaa"], expected: 3, label: '"aaa"' },
    ],
    solution: `function countDistinctSubstrings(s) {\n  // Suffix automaton\n  const sa = [{len: 0, link: -1, next: {}}];\n  let last = 0;\n  function extend(c) {\n    const cur = sa.length;\n    sa.push({len: sa[last].len + 1, link: -1, next: {}});\n    let p = last;\n    while (p !== -1 && !sa[p].next[c]) {\n      sa[p].next[c] = cur;\n      p = sa[p].link;\n    }\n    if (p === -1) {\n      sa[cur].link = 0;\n    } else {\n      const q = sa[p].next[c];\n      if (sa[p].len + 1 === sa[q].len) {\n        sa[cur].link = q;\n      } else {\n        const clone = sa.length;\n        sa.push({len: sa[p].len + 1, link: sa[q].link, next: {...sa[q].next}});\n        while (p !== -1 && sa[p].next[c] === q) {\n          sa[p].next[c] = clone;\n          p = sa[p].link;\n        }\n        sa[q].link = clone;\n        sa[cur].link = clone;\n      }\n    }\n    last = cur;\n  }\n  for (const c of s) extend(c);\n  let count = 0;\n  for (let i = 1; i < sa.length; i++) {\n    count += sa[i].len - sa[sa[i].link].len;\n  }\n  return count;\n}`,
  },
  {
    id: "str-minimum-unique-substring-partition",
    title: "Minimum Cuts for Unique Substrings",
    difficulty: "18-grandmaster",
    category: "Strings",
    description:
      "Given a binary string, partition it into the minimum number of substrings such that each substring is unique (no two substrings are the same). Return the minimum number of parts.\n\nExamples:\n  minUniqueParts(\"0100110101\") => 4\n  minUniqueParts(\"111\") => 3\n\nConstraints:\n- 1 <= s.length <= 1000\n- s consists of '0' and '1'",
    examples: ['minUniqueParts("0100110101") => 4', 'minUniqueParts("111") => 3'],
    constraints: ["1 <= s.length <= 1000", "s consists of '0' and '1'"],
    functionName: "minUniqueParts",
    starterCode: `function minUniqueParts(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["0100110101"], expected: 4, label: '"0100110101"' },
      { input: ["111"], expected: 3, label: '"111"' },
      { input: ["0"], expected: 1, label: '"0"' },
      { input: ["01"], expected: 1, label: '"01"' },
    ],
    solution: `function minUniqueParts(s) {\n  const n = s.length;\n  const dp = new Array(n + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let i = 1; i <= n; i++) {\n    const seen = new Set();\n    for (let j = i; j >= 1; j--) {\n      const sub = s.substring(j - 1, i);\n      if (!seen.has(sub)) {\n        seen.add(sub);\n        if (dp[j - 1] !== Infinity) {\n          dp[i] = Math.min(dp[i], dp[j - 1] + 1);\n        }\n      }\n    }\n  }\n  return dp[n];\n}`,
  },
  {
    id: "str-lcp-array",
    title: "LCP Array from Suffix Array",
    difficulty: "18-grandmaster",
    category: "Strings",
    description:
      "Given a string, compute its suffix array and then build the LCP (Longest Common Prefix) array. The LCP array stores the length of the longest common prefix between consecutive suffixes in the sorted suffix array. LCP[0] is defined as 0.\n\nExamples:\n  lcpArray(\"banana\") => [0, 1, 3, 0, 0, 2]\n  lcpArray(\"abab\") => [0, 2, 0, 1]\n\nConstraints:\n- 1 <= s.length <= 10000",
    examples: ['lcpArray("banana") => [0, 1, 3, 0, 0, 2]', 'lcpArray("abab") => [0, 2, 0, 1]'],
    constraints: ["1 <= s.length <= 10000"],
    functionName: "lcpArray",
    starterCode: `function lcpArray(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["banana"], expected: [0, 1, 3, 0, 0, 2], label: '"banana"' },
      { input: ["abab"], expected: [0, 2, 0, 1], label: '"abab"' },
      { input: ["a"], expected: [0], label: '"a"' },
      { input: ["aa"], expected: [0, 1], label: '"aa"' },
    ],
    solution: `function lcpArray(s) {\n  const n = s.length;\n  const sa = Array.from({length: n}, (_, i) => i);\n  sa.sort((a, b) => {\n    const sa1 = s.substring(a);\n    const sb1 = s.substring(b);\n    return sa1 < sb1 ? -1 : sa1 > sb1 ? 1 : 0;\n  });\n  const rank = new Array(n);\n  for (let i = 0; i < n; i++) rank[sa[i]] = i;\n  const lcp = new Array(n).fill(0);\n  let k = 0;\n  for (let i = 0; i < n; i++) {\n    if (rank[i] === 0) { k = 0; continue; }\n    const j = sa[rank[i] - 1];\n    while (i + k < n && j + k < n && s[i + k] === s[j + k]) k++;\n    lcp[rank[i]] = k;\n    if (k > 0) k--;\n  }\n  return lcp;\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 19 — LEGENDARY
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-advanced-regex-engine",
    title: "Advanced Regex Engine",
    difficulty: "19-legendary",
    category: "Strings",
    description:
      "Build a simple regex engine supporting: literal characters, '.' (any char), '*' (zero or more of previous), '+' (one or more of previous), '?' (zero or one of previous), and character classes [abc]. The match must cover the entire string.\n\nExamples:\n  advancedRegex(\"hello\", \"hel+o\") => true\n  advancedRegex(\"color\", \"colou?r\") => true\n  advancedRegex(\"cat\", \"[cb]at\") => true\n  advancedRegex(\"bat\", \"[cb]at\") => true\n  advancedRegex(\"hat\", \"[cb]at\") => false\n\nConstraints:\n- 0 <= s.length <= 100\n- 0 <= pattern.length <= 100",
    examples: ['advancedRegex("hello", "hel+o") => true', 'advancedRegex("color", "colou?r") => true'],
    constraints: ["0 <= s.length <= 100", "0 <= pattern.length <= 100"],
    functionName: "advancedRegex",
    starterCode: `function advancedRegex(s, pattern) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "hel+o"], expected: true, label: '"hello", "hel+o"' },
      { input: ["color", "colou?r"], expected: true, label: '"color", "colou?r"' },
      { input: ["cat", "[cb]at"], expected: true, label: '"cat", "[cb]at"' },
      { input: ["hat", "[cb]at"], expected: false, label: '"hat", "[cb]at"' },
      { input: ["aab", "a*b"], expected: true, label: '"aab", "a*b"' },
      { input: ["", "a*"], expected: true, label: '"", "a*"' },
    ],
    solution: `function advancedRegex(s, pattern) {\n  // Parse pattern into tokens\n  const tokens = [];\n  let i = 0;\n  while (i < pattern.length) {\n    if (pattern[i] === '[') {\n      const end = pattern.indexOf(']', i);\n      const chars = pattern.substring(i + 1, end);\n      i = end + 1;\n      let quantifier = null;\n      if (i < pattern.length && '*+?'.includes(pattern[i])) { quantifier = pattern[i]; i++; }\n      tokens.push({ type: 'class', chars, quantifier });\n    } else if (pattern[i] === '.') {\n      i++;\n      let quantifier = null;\n      if (i < pattern.length && '*+?'.includes(pattern[i])) { quantifier = pattern[i]; i++; }\n      tokens.push({ type: 'dot', quantifier });\n    } else {\n      const ch = pattern[i]; i++;\n      let quantifier = null;\n      if (i < pattern.length && '*+?'.includes(pattern[i])) { quantifier = pattern[i]; i++; }\n      tokens.push({ type: 'literal', ch, quantifier });\n    }\n  }\n  function matches(token, c) {\n    if (token.type === 'dot') return true;\n    if (token.type === 'literal') return token.ch === c;\n    if (token.type === 'class') return token.chars.includes(c);\n    return false;\n  }\n  function solve(si, ti) {\n    if (ti === tokens.length) return si === s.length;\n    const token = tokens[ti];\n    if (!token.quantifier) {\n      if (si >= s.length) return false;\n      return matches(token, s[si]) && solve(si + 1, ti + 1);\n    }\n    if (token.quantifier === '?') {\n      if (solve(si, ti + 1)) return true;\n      if (si < s.length && matches(token, s[si]) && solve(si + 1, ti + 1)) return true;\n      return false;\n    }\n    if (token.quantifier === '*') {\n      let j = si;\n      if (solve(j, ti + 1)) return true;\n      while (j < s.length && matches(token, s[j])) {\n        j++;\n        if (solve(j, ti + 1)) return true;\n      }\n      return false;\n    }\n    if (token.quantifier === '+') {\n      let j = si;\n      while (j < s.length && matches(token, s[j])) {\n        j++;\n        if (solve(j, ti + 1)) return true;\n      }\n      return false;\n    }\n    return false;\n  }\n  return solve(0, 0);\n}`,
  },
  {
    id: "str-manacher",
    title: "Manacher's Algorithm",
    difficulty: "19-legendary",
    category: "Strings",
    description:
      "Implement Manacher's algorithm to find all palindromic substrings in O(n) time. Return an array where each element is the radius of the longest palindrome centered at that position (using the transformed string with separators). Alternatively, return the count of total palindromic substrings.\n\nExamples:\n  countPalindromes(\"abc\") => 3\n  countPalindromes(\"aaa\") => 6\n\nNote: \"aaa\" has palindromes: \"a\"(x3), \"aa\"(x2), \"aaa\"(x1) = 6 total.\n\nConstraints:\n- 1 <= s.length <= 10000",
    examples: ['countPalindromes("abc") => 3', 'countPalindromes("aaa") => 6'],
    constraints: ["1 <= s.length <= 10000"],
    functionName: "countPalindromes",
    starterCode: `function countPalindromes(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc"], expected: 3, label: '"abc"' },
      { input: ["aaa"], expected: 6, label: '"aaa"' },
      { input: ["abba"], expected: 6, label: '"abba"' },
      { input: ["a"], expected: 1, label: '"a"' },
    ],
    solution: `function countPalindromes(s) {\n  // Manacher's algorithm\n  const t = '#' + s.split('').join('#') + '#';\n  const n = t.length;\n  const p = new Array(n).fill(0);\n  let c = 0, r = 0;\n  for (let i = 0; i < n; i++) {\n    if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);\n    while (i + p[i] + 1 < n && i - p[i] - 1 >= 0 && t[i + p[i] + 1] === t[i - p[i] - 1]) p[i]++;\n    if (i + p[i] > r) { c = i; r = i + p[i]; }\n  }\n  let count = 0;\n  for (let i = 0; i < n; i++) {\n    // Each p[i] in the transformed string contributes ceil(p[i]/2) palindromic substrings\n    count += Math.ceil(p[i] / 2);\n  }\n  return count;\n}`,
  },
  {
    id: "str-rope-data-structure",
    title: "Rope Data Structure",
    difficulty: "19-legendary",
    category: "Strings",
    description:
      "Implement a simplified Rope data structure for efficient string operations. Support the following operations: create(string), concat(rope1, rope2), charAt(rope, index), substring(rope, start, end), and toString(rope). Return an object with these methods.\n\nExamples:\n  const r = createRope(\"Hello, \");\n  const r2 = createRope(\"World!\");\n  const r3 = r.concat(r2);\n  r3.charAt(0) => \"H\"\n  r3.toString() => \"Hello, World!\"\n  r3.substring(0, 5) => \"Hello\"\n\nConstraints:\n- Support strings up to length 10^5",
    examples: ['createRope("Hello").toString() => "Hello"'],
    constraints: ["Support strings up to length 10^5"],
    functionName: "createRope",
    starterCode: `function createRope(s) {\n  // Return object with concat, charAt, substring, toString\n}`,
    testCases: [
      {
        input: ["Hello, ", "World!", "concat_toString"],
        expected: "Hello, World!",
        label: "concat and toString",
      },
      {
        input: ["Hello", null, "charAt_0"],
        expected: "H",
        label: "charAt(0)",
      },
      {
        input: ["Hello, World!", null, "substring_0_5"],
        expected: "Hello",
        label: "substring(0,5)",
      },
      {
        input: ["abcdef", null, "length"],
        expected: 6,
        label: "length",
      },
    ],
    solution: `function createRope(s) {\n  function makeNode(str, left, right) {\n    if (str !== null) return { str, left: null, right: null, len: str.length };\n    return { str: null, left, right, len: left.len + right.len };\n  }\n  const root = makeNode(s, null, null);\n  function charAtNode(node, idx) {\n    if (node.str !== null) return node.str[idx];\n    if (idx < node.left.len) return charAtNode(node.left, idx);\n    return charAtNode(node.right, idx - node.left.len);\n  }\n  function toStringNode(node) {\n    if (node.str !== null) return node.str;\n    return toStringNode(node.left) + toStringNode(node.right);\n  }\n  function substringNode(node, start, end) {\n    return toStringNode(node).substring(start, end);\n  }\n  return {\n    _root: root,\n    concat(other) {\n      const newRoot = makeNode(null, this._root, other._root);\n      const rope = createRope('');\n      rope._root = newRoot;\n      return rope;\n    },\n    charAt(idx) { return charAtNode(this._root, idx); },\n    substring(start, end) { return substringNode(this._root, start, end); },\n    toString() { return toStringNode(this._root); },\n    get length() { return this._root.len; },\n  };\n}`,
  },
  {
    id: "str-all-palindrome-partitions-min",
    title: "Minimum Palindrome Factorization",
    difficulty: "19-legendary",
    category: "Strings",
    description:
      "Given a string, find the minimum number of palindromic substrings needed to partition the string. Use an efficient O(n log n) or O(n) algorithm approach using Eertree (palindromic tree) concepts.\n\nExamples:\n  minPalinFact(\"abacaba\") => 1\n  minPalinFact(\"abaab\") => 2\n  minPalinFact(\"abcd\") => 4\n\nConstraints:\n- 1 <= s.length <= 100000",
    examples: ['minPalinFact("abacaba") => 1', 'minPalinFact("abaab") => 2', 'minPalinFact("abcd") => 4'],
    constraints: ["1 <= s.length <= 100000"],
    functionName: "minPalinFact",
    starterCode: `function minPalinFact(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abacaba"], expected: 1, label: '"abacaba"' },
      { input: ["abaab"], expected: 2, label: '"abaab"' },
      { input: ["abcd"], expected: 4, label: '"abcd"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["aa"], expected: 1, label: '"aa"' },
    ],
    solution: `function minPalinFact(s) {\n  const n = s.length;\n  // Precompute palindrome info using Manacher's\n  const t = '#' + s.split('').join('#') + '#';\n  const tn = t.length;\n  const p = new Array(tn).fill(0);\n  let c = 0, r = 0;\n  for (let i = 0; i < tn; i++) {\n    if (i < r) p[i] = Math.min(r - i, p[2*c - i]);\n    while (i+p[i]+1 < tn && i-p[i]-1 >= 0 && t[i+p[i]+1] === t[i-p[i]-1]) p[i]++;\n    if (i + p[i] > r) { c = i; r = i + p[i]; }\n  }\n  function isPalin(l, r2) {\n    const center = l + r2 + 1; // center in transformed string\n    const radius = r2 - l; // radius in transformed string\n    return p[center] >= radius;\n  }\n  const dp = new Array(n + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let i = 0; i < n; i++) {\n    if (dp[i] === Infinity) continue;\n    for (let j = i; j < n; j++) {\n      if (isPalin(i, j)) {\n        dp[j + 1] = Math.min(dp[j + 1], dp[i] + 1);\n      }\n    }\n  }\n  return dp[n];\n}`,
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 20 — IMPOSSIBLE
  // ═══════════════════════════════════════════════════════════
  {
    id: "str-full-regex-engine",
    title: "Full Regex Engine with Groups",
    difficulty: "20-impossible",
    category: "Strings",
    description:
      "Build a regex engine that supports: literal chars, '.' (any char), '*' (zero or more), '+' (one or more), '?' (zero or one), character classes [abc], [a-z], negated classes [^abc], grouping with parentheses (), and alternation '|'. Return whether the pattern matches the entire string.\n\nExamples:\n  fullRegex(\"abc\", \"a(b|c)c\") => true\n  fullRegex(\"adc\", \"a(b|c)c\") => false\n  fullRegex(\"a3c\", \"a[0-9]c\") => true\n  fullRegex(\"aXc\", \"a[^0-9]c\") => true\n  fullRegex(\"a5c\", \"a[^0-9]c\") => false\n\nConstraints:\n- 0 <= s.length <= 200\n- 0 <= pattern.length <= 200",
    examples: ['fullRegex("abc", "a(b|c)c") => true', 'fullRegex("a3c", "a[0-9]c") => true'],
    constraints: ["0 <= s.length <= 200", "0 <= pattern.length <= 200"],
    functionName: "fullRegex",
    starterCode: `function fullRegex(s, pattern) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "a(b|c)c"], expected: true, label: '"abc", "a(b|c)c"' },
      { input: ["adc", "a(b|c)c"], expected: false, label: '"adc", "a(b|c)c"' },
      { input: ["a3c", "a[0-9]c"], expected: true, label: '"a3c", "a[0-9]c"' },
      { input: ["aXc", "a[^0-9]c"], expected: true, label: '"aXc", "a[^0-9]c"' },
      { input: ["a5c", "a[^0-9]c"], expected: false, label: '"a5c", "a[^0-9]c"' },
    ],
    solution: `function fullRegex(s, pattern) {\n  // Parse into AST\n  let pos = 0;\n  function parseExpr() {\n    let left = parseSeq();\n    while (pos < pattern.length && pattern[pos] === '|') {\n      pos++;\n      const right = parseSeq();\n      left = { type: 'alt', left, right };\n    }\n    return left;\n  }\n  function parseSeq() {\n    const items = [];\n    while (pos < pattern.length && pattern[pos] !== ')' && pattern[pos] !== '|') {\n      items.push(parseAtom());\n    }\n    if (items.length === 0) return { type: 'empty' };\n    if (items.length === 1) return items[0];\n    return { type: 'seq', items };\n  }\n  function parseAtom() {\n    let node;\n    if (pattern[pos] === '(') {\n      pos++;\n      node = parseExpr();\n      pos++; // skip ')'\n    } else if (pattern[pos] === '[') {\n      pos++;\n      let negated = false;\n      if (pos < pattern.length && pattern[pos] === '^') { negated = true; pos++; }\n      const chars = new Set();\n      while (pos < pattern.length && pattern[pos] !== ']') {\n        const c = pattern[pos]; pos++;\n        if (pos < pattern.length && pattern[pos] === '-' && pos + 1 < pattern.length && pattern[pos+1] !== ']') {\n          pos++;\n          const end = pattern[pos]; pos++;\n          for (let i = c.charCodeAt(0); i <= end.charCodeAt(0); i++) chars.add(String.fromCharCode(i));\n        } else {\n          chars.add(c);\n        }\n      }\n      pos++; // skip ']'\n      node = { type: 'class', chars, negated };\n    } else if (pattern[pos] === '.') {\n      pos++;\n      node = { type: 'dot' };\n    } else {\n      node = { type: 'literal', ch: pattern[pos] };\n      pos++;\n    }\n    if (pos < pattern.length && '*+?'.includes(pattern[pos])) {\n      const q = pattern[pos]; pos++;\n      node = { type: 'quantifier', q, child: node };\n    }\n    return node;\n  }\n  const ast = parseExpr();\n  function matchNode(node, si) {\n    if (node.type === 'empty') return [si];\n    if (node.type === 'literal') {\n      if (si < s.length && s[si] === node.ch) return [si + 1];\n      return [];\n    }\n    if (node.type === 'dot') {\n      if (si < s.length) return [si + 1];\n      return [];\n    }\n    if (node.type === 'class') {\n      if (si < s.length) {\n        const has = node.chars.has(s[si]);\n        if (node.negated ? !has : has) return [si + 1];\n      }\n      return [];\n    }\n    if (node.type === 'seq') {\n      let positions = [si];\n      for (const item of node.items) {\n        const next = new Set();\n        for (const p of positions) {\n          for (const np of matchNode(item, p)) next.add(np);\n        }\n        positions = [...next];\n        if (positions.length === 0) return [];\n      }\n      return positions;\n    }\n    if (node.type === 'alt') {\n      return [...new Set([...matchNode(node.left, si), ...matchNode(node.right, si)])];\n    }\n    if (node.type === 'quantifier') {\n      const { q, child } = node;\n      const results = new Set();\n      if (q === '*' || q === '?') results.add(si);\n      let current = new Set([si]);\n      const maxIter = q === '?' ? 1 : s.length + 1;\n      for (let iter = 0; iter < maxIter; iter++) {\n        const next = new Set();\n        for (const p of current) {\n          for (const np of matchNode(child, p)) {\n            if (!results.has(np) || iter === 0) next.add(np);\n          }\n        }\n        if (next.size === 0) break;\n        for (const np of next) results.add(np);\n        current = next;\n      }\n      if (q === '+') results.delete(si);\n      return [...results];\n    }\n    return [];\n  }\n  return matchNode(ast, 0).includes(s.length);\n}`,
  },
  {
    id: "str-string-hashing-rabin-karp",
    title: "Rabin-Karp Multi-Pattern Match with Collision Handling",
    difficulty: "20-impossible",
    category: "Strings",
    description:
      "Implement Rabin-Karp rolling hash to find all occurrences of multiple patterns in a text. Use double hashing to minimize collisions. Return a map associating each pattern with a list of starting indices.\n\nExamples:\n  rabinKarp(\"abcabcabcabc\", [\"abc\", \"cab\", \"bca\"]) => {\"abc\":[0,3,6,9], \"cab\":[2,5,8], \"bca\":[1,4,7]}\n\nConstraints:\n- 1 <= text.length <= 10^5\n- 1 <= patterns.length <= 100\n- All patterns have length >= 1",
    examples: ['rabinKarp("abcabcabcabc", ["abc","cab","bca"])'],
    constraints: ["1 <= text.length <= 10^5", "1 <= patterns.length <= 100"],
    functionName: "rabinKarp",
    starterCode: `function rabinKarp(text, patterns) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["abcabcabcabc", ["abc", "cab", "bca"]],
        expected: { abc: [0, 3, 6, 9], cab: [2, 5, 8], bca: [1, 4, 7] },
        label: "overlapping patterns",
      },
      {
        input: ["aaaa", ["a", "aa"]],
        expected: { a: [0, 1, 2, 3], aa: [0, 1, 2] },
        label: "overlapping matches",
      },
      {
        input: ["hello", ["xyz"]],
        expected: { xyz: [] },
        label: "no match",
      },
    ],
    solution: `function rabinKarp(text, patterns) {\n  const result = {};\n  for (const p of patterns) result[p] = [];\n  const byLen = {};\n  for (const p of patterns) {\n    const len = p.length;\n    if (!byLen[len]) byLen[len] = [];\n    byLen[len].push(p);\n  }\n  const BASE1 = 31, MOD1 = 1e9 + 7;\n  const BASE2 = 37, MOD2 = 1e9 + 9;\n  for (const lenStr in byLen) {\n    const len = parseInt(lenStr);\n    const pats = byLen[lenStr];\n    if (len > text.length) continue;\n    const patHashes = new Map();\n    for (const p of pats) {\n      let h1 = 0, h2 = 0;\n      for (let i = 0; i < len; i++) {\n        h1 = (h1 * BASE1 + p.charCodeAt(i)) % MOD1;\n        h2 = (h2 * BASE2 + p.charCodeAt(i)) % MOD2;\n      }\n      const key = h1 + ',' + h2;\n      if (!patHashes.has(key)) patHashes.set(key, []);\n      patHashes.get(key).push(p);\n    }\n    let pow1 = 1, pow2 = 1;\n    for (let i = 0; i < len - 1; i++) {\n      pow1 = (pow1 * BASE1) % MOD1;\n      pow2 = (pow2 * BASE2) % MOD2;\n    }\n    let h1 = 0, h2 = 0;\n    for (let i = 0; i < len; i++) {\n      h1 = (h1 * BASE1 + text.charCodeAt(i)) % MOD1;\n      h2 = (h2 * BASE2 + text.charCodeAt(i)) % MOD2;\n    }\n    for (let i = 0; i <= text.length - len; i++) {\n      if (i > 0) {\n        h1 = ((h1 - text.charCodeAt(i-1) * pow1 % MOD1 + MOD1) * BASE1 + text.charCodeAt(i+len-1)) % MOD1;\n        h2 = ((h2 - text.charCodeAt(i-1) * pow2 % MOD2 + MOD2) * BASE2 + text.charCodeAt(i+len-1)) % MOD2;\n      }\n      const key = h1 + ',' + h2;\n      if (patHashes.has(key)) {\n        const sub = text.substring(i, i + len);\n        for (const p of patHashes.get(key)) {\n          if (sub === p) result[p].push(i);\n        }\n      }\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "str-palindromic-tree",
    title: "Eertree (Palindromic Tree)",
    difficulty: "20-impossible",
    category: "Strings",
    description:
      "Build an Eertree (palindromic tree / palindrome automaton) for a given string. The Eertree stores all distinct palindromic substrings efficiently. Return the count of distinct palindromic substrings.\n\nExamples:\n  eertreeCount(\"eertree\") => 7\n  eertreeCount(\"aabaa\") => 5\n\nNote for \"aabaa\": palindromes are \"a\", \"aa\", \"aabaa\", \"aba\", \"b\" = 5 distinct.\n\nConstraints:\n- 1 <= s.length <= 100000",
    examples: ['eertreeCount("eertree") => 7', 'eertreeCount("aabaa") => 5'],
    constraints: ["1 <= s.length <= 100000"],
    functionName: "eertreeCount",
    starterCode: `function eertreeCount(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["eertree"], expected: 7, label: '"eertree"' },
      { input: ["aabaa"], expected: 5, label: '"aabaa"' },
      { input: ["a"], expected: 1, label: '"a"' },
      { input: ["abc"], expected: 3, label: '"abc"' },
      { input: ["abacaba"], expected: 7, label: '"abacaba"' },
    ],
    solution: `function eertreeCount(s) {\n  // Palindromic tree (Eertree)\n  const nodes = [\n    { len: -1, link: 0, next: {} },  // root1 (imaginary, len=-1)\n    { len: 0, link: 0, next: {} },   // root2 (empty string)\n  ];\n  let suf = 1; // current longest palindromic suffix node\n  let count = 0;\n  for (let i = 0; i < s.length; i++) {\n    const c = s[i];\n    let cur = suf;\n    while (true) {\n      const curLen = nodes[cur].len;\n      if (i - curLen - 1 >= 0 && s[i - curLen - 1] === c) break;\n      cur = nodes[cur].link;\n    }\n    if (nodes[cur].next[c] !== undefined) {\n      suf = nodes[cur].next[c];\n      continue;\n    }\n    const newNode = nodes.length;\n    const newLen = nodes[cur].len + 2;\n    nodes.push({ len: newLen, link: 0, next: {} });\n    count++;\n    // Find suffix link\n    let tmp = nodes[cur].link;\n    while (true) {\n      const tmpLen = nodes[tmp].len;\n      if (i - tmpLen - 1 >= 0 && s[i - tmpLen - 1] === c) break;\n      tmp = nodes[tmp].link;\n    }\n    nodes[newNode].link = nodes[tmp].next[c] !== undefined ? nodes[tmp].next[c] : 1;\n    nodes[cur].next[c] = newNode;\n    suf = newNode;\n  }\n  return count;\n}`,
  },
  {
    id: "str-lempel-ziv-compress",
    title: "LZ77 Compression Simulation",
    difficulty: "20-impossible",
    category: "Strings",
    description:
      "Implement a simplified LZ77 compression algorithm. Given a string and a window size, produce an array of tokens (offset, length, nextChar). Each token represents: go back 'offset' positions, copy 'length' characters, then append 'nextChar'. If no match is found in the window, output (0, 0, char).\n\nExamples:\n  lz77(\"aabcaabcaabc\", 8) => [[0,0,\"a\"],[1,1,\"b\"],[0,0,\"c\"],[4,4,\"a\"],[4,3,\"c\"]]\n\nConstraints:\n- 1 <= s.length <= 10000\n- 1 <= windowSize <= 1000",
    examples: ['lz77("aabcaabcaabc", 8)'],
    constraints: ["1 <= s.length <= 10000", "1 <= windowSize <= 1000"],
    functionName: "lz77",
    starterCode: `function lz77(s, windowSize) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["aabcaabcaabc", 8],
        expected: [[0,0,"a"],[1,1,"b"],[0,0,"c"],[4,4,"a"],[4,3,"c"]],
        label: '"aabcaabcaabc"',
      },
      {
        input: ["abc", 4],
        expected: [[0,0,"a"],[0,0,"b"],[0,0,"c"]],
        label: '"abc" no matches',
      },
      {
        input: ["aaa", 4],
        expected: [[0,0,"a"],[1,1,"a"]],
        label: '"aaa"',
      },
    ],
    solution: `function lz77(s, windowSize) {\n  const tokens = [];\n  let i = 0;\n  while (i < s.length) {\n    let bestOff = 0, bestLen = 0;\n    const searchStart = Math.max(0, i - windowSize);\n    for (let j = searchStart; j < i; j++) {\n      let len = 0;\n      while (i + len < s.length - 1 && s[j + len] === s[i + len]) {\n        len++;\n        if (j + len >= i) break;\n      }\n      if (len > bestLen) {\n        bestLen = len;\n        bestOff = i - j;\n      }\n    }\n    if (i + bestLen < s.length) {\n      tokens.push([bestOff, bestLen, s[i + bestLen]]);\n      i += bestLen + 1;\n    } else {\n      // Edge case: match goes to end\n      if (bestLen > 0) bestLen--;\n      tokens.push([bestLen > 0 ? bestOff : 0, bestLen, s[i + bestLen]]);\n      i += bestLen + 1;\n    }\n  }\n  return tokens;\n}`,
  },
];
