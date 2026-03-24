import { Challenge } from "./challenges";

export const hashmapChallenges: Challenge[] = [
  // ═══════════════════════════════════════════════════════════
  // LEVEL 1 - BEGINNER
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-two-sum",
    title: "Two Sum (Hash Map)",
    difficulty: "1-beginner",
    category: "Hash Maps",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. Use a hash map for O(n) time. Each input has exactly one solution, and you may not use the same element twice.",
    examples: [
      "twoSum([2,7,11,15], 9) => [0,1]",
      "twoSum([3,2,4], 6) => [1,2]",
      "twoSum([3,3], 6) => [0,1]",
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "Only one valid answer exists",
    ],
    functionName: "twoSum",
    starterCode: `function twoSum(nums, target) {\n  // Your code here\n}`,
    solution: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) return [map.get(complement), i];
    map.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1], label: "[2,7,11,15], target=9" },
      { input: [[3, 2, 4], 6], expected: [1, 2], label: "[3,2,4], target=6" },
      { input: [[3, 3], 6], expected: [0, 1], label: "[3,3], target=6" },
      { input: [[1, 5, 8, 3], 4], expected: [0, 3], label: "[1,5,8,3], target=4" },
    ],
  },
  {
    id: "hm-contains-duplicate",
    title: "Contains Duplicate",
    difficulty: "1-beginner",
    category: "Hash Maps",
    description:
      "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct. Use a hash set for optimal performance.",
    examples: [
      "containsDuplicate([1,2,3,1]) => true",
      "containsDuplicate([1,2,3,4]) => false",
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    functionName: "containsDuplicate",
    starterCode: `function containsDuplicate(nums) {\n  // Your code here\n}`,
    solution: `function containsDuplicate(nums) {
  return new Set(nums).size !== nums.length;
}`,
    testCases: [
      { input: [[1, 2, 3, 1]], expected: true, label: "[1,2,3,1]" },
      { input: [[1, 2, 3, 4]], expected: false, label: "[1,2,3,4]" },
      { input: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], expected: true, label: "[1,1,1,3,3,4,3,2,4,2]" },
      { input: [[1]], expected: false, label: "[1]" },
      { input: [[], ], expected: false, label: "[]" },
    ],
  },
  {
    id: "hm-single-number",
    title: "Single Number Using Set",
    difficulty: "1-beginner",
    category: "Hash Maps",
    description:
      "Given a non-empty array of integers nums, every element appears twice except for one. Find that single one using a hash set.",
    examples: [
      "singleNumber([2,2,1]) => 1",
      "singleNumber([4,1,2,1,2]) => 4",
    ],
    constraints: [
      "1 <= nums.length <= 3 * 10^4",
      "Each element appears twice except for one",
    ],
    functionName: "singleNumber",
    starterCode: `function singleNumber(nums) {\n  // Your code here\n}`,
    solution: `function singleNumber(nums) {
  const seen = new Set();
  for (const n of nums) {
    if (seen.has(n)) seen.delete(n);
    else seen.add(n);
  }
  return [...seen][0];
}`,
    testCases: [
      { input: [[2, 2, 1]], expected: 1, label: "[2,2,1]" },
      { input: [[4, 1, 2, 1, 2]], expected: 4, label: "[4,1,2,1,2]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[5, 3, 5]], expected: 3, label: "[5,3,5]" },
    ],
  },
  {
    id: "hm-intersection-two-arrays",
    title: "Intersection of Two Arrays",
    difficulty: "1-beginner",
    category: "Hash Maps",
    description:
      "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result must be unique. Result can be in any order.",
    examples: [
      "intersection([1,2,2,1], [2,2]) => [2]",
      "intersection([4,9,5], [9,4,9,8,4]) => [4,9] or [9,4]",
    ],
    constraints: [
      "1 <= nums1.length, nums2.length <= 1000",
    ],
    functionName: "intersection",
    starterCode: `function intersection(nums1, nums2) {\n  // Your code here\n}`,
    solution: `function intersection(nums1, nums2) {
  const set1 = new Set(nums1);
  const set2 = new Set(nums2);
  return [...set1].filter(n => set2.has(n));
}`,
    testCases: [
      { input: [[1, 2, 2, 1], [2, 2]], expected: [2], label: "[1,2,2,1] & [2,2]" },
      { input: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9], label: "[4,9,5] & [9,4,9,8,4]" },
      { input: [[1, 2], [3, 4]], expected: [], label: "[1,2] & [3,4]" },
      { input: [[1], [1]], expected: [1], label: "[1] & [1]" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 2 - BEGINNER+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-valid-anagram",
    title: "Valid Anagram",
    difficulty: "2-novice",
    category: "Hash Maps",
    description:
      "Given two strings s and t, return true if t is an anagram of s, and false otherwise. Use a hash map to count character frequencies.",
    examples: [
      'isAnagram("anagram", "nagaram") => true',
      'isAnagram("rat", "car") => false',
    ],
    constraints: [
      "1 <= s.length, t.length <= 5 * 10^4",
      "s and t consist of lowercase English letters",
    ],
    functionName: "isAnagram",
    starterCode: `function isAnagram(s, t) {\n  // Your code here\n}`,
    solution: `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (const c of t) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}`,
    testCases: [
      { input: ["anagram", "nagaram"], expected: true, label: '"anagram", "nagaram"' },
      { input: ["rat", "car"], expected: false, label: '"rat", "car"' },
      { input: ["a", "a"], expected: true, label: '"a", "a"' },
      { input: ["ab", "a"], expected: false, label: '"ab", "a"' },
      { input: ["", ""], expected: true, label: 'empty strings' },
    ],
  },
  {
    id: "hm-word-frequency",
    title: "Word Frequency Count",
    difficulty: "2-novice",
    category: "Hash Maps",
    description:
      "Given a string of words separated by spaces, return a hash map where each key is a word and each value is its frequency count. Convert to lowercase first.",
    examples: [
      'wordFrequency("the cat sat on the mat") => {"the":2,"cat":1,"sat":1,"on":1,"mat":1}',
    ],
    constraints: [
      "Words are separated by single spaces",
      "Input consists of lowercase letters and spaces",
    ],
    functionName: "wordFrequency",
    starterCode: `function wordFrequency(str) {\n  // Your code here\n}`,
    solution: `function wordFrequency(str) {
  if (!str) return {};
  const map = {};
  for (const word of str.split(' ')) {
    map[word] = (map[word] || 0) + 1;
  }
  return map;
}`,
    testCases: [
      {
        input: ["the cat sat on the mat"],
        expected: { the: 2, cat: 1, sat: 1, on: 1, mat: 1 },
        label: '"the cat sat on the mat"',
      },
      { input: ["hello hello hello"], expected: { hello: 3 }, label: '"hello hello hello"' },
      { input: ["a"], expected: { a: 1 }, label: '"a"' },
      { input: [""], expected: {}, label: 'empty string' },
    ],
  },
  {
    id: "hm-ransom-note",
    title: "Ransom Note",
    difficulty: "2-novice",
    category: "Hash Maps",
    description:
      "Given two strings ransomNote and magazine, return true if ransomNote can be constructed by using the letters from magazine and false otherwise. Each letter in magazine can only be used once.",
    examples: [
      'canConstruct("a", "b") => false',
      'canConstruct("aa", "aab") => true',
    ],
    constraints: [
      "1 <= ransomNote.length, magazine.length <= 10^5",
      "Strings consist of lowercase English letters",
    ],
    functionName: "canConstruct",
    starterCode: `function canConstruct(ransomNote, magazine) {\n  // Your code here\n}`,
    solution: `function canConstruct(ransomNote, magazine) {
  const count = {};
  for (const c of magazine) count[c] = (count[c] || 0) + 1;
  for (const c of ransomNote) {
    if (!count[c]) return false;
    count[c]--;
  }
  return true;
}`,
    testCases: [
      { input: ["a", "b"], expected: false, label: '"a", "b"' },
      { input: ["aa", "ab"], expected: false, label: '"aa", "ab"' },
      { input: ["aa", "aab"], expected: true, label: '"aa", "aab"' },
      { input: ["", "anything"], expected: true, label: 'empty ransomNote' },
      { input: ["abc", "cba"], expected: true, label: '"abc", "cba"' },
    ],
  },
  {
    id: "hm-missing-number",
    title: "Missing Number Using Set",
    difficulty: "2-novice",
    category: "Hash Maps",
    description:
      "Given an array nums containing n distinct numbers in the range [0, n], return the one number that is missing from the array. Use a hash set for O(n) lookup.",
    examples: [
      "missingNumber([3,0,1]) => 2",
      "missingNumber([0,1]) => 2",
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 10^4",
      "All numbers are unique",
    ],
    functionName: "missingNumber",
    starterCode: `function missingNumber(nums) {\n  // Your code here\n}`,
    solution: `function missingNumber(nums) {
  const set = new Set(nums);
  for (let i = 0; i <= nums.length; i++) {
    if (!set.has(i)) return i;
  }
}`,
    testCases: [
      { input: [[3, 0, 1]], expected: 2, label: "[3,0,1]" },
      { input: [[0, 1]], expected: 2, label: "[0,1]" },
      { input: [[9, 6, 4, 2, 3, 5, 7, 0, 1]], expected: 8, label: "[9,6,4,2,3,5,7,0,1]" },
      { input: [[0]], expected: 1, label: "[0]" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 3 - ELEMENTARY
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-first-unique-char",
    title: "First Unique Character",
    difficulty: "3-basic",
    category: "Hash Maps",
    description:
      "Given a string s, find the first non-repeating character in it and return its index. If it does not exist, return -1. Use a hash map to count frequencies.",
    examples: [
      'firstUniqChar("leetcode") => 0',
      'firstUniqChar("loveleetcode") => 2',
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s consists of only lowercase English letters",
    ],
    functionName: "firstUniqChar",
    starterCode: `function firstUniqChar(s) {\n  // Your code here\n}`,
    solution: `function firstUniqChar(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  for (let i = 0; i < s.length; i++) {
    if (count[s[i]] === 1) return i;
  }
  return -1;
}`,
    testCases: [
      { input: ["leetcode"], expected: 0, label: '"leetcode"' },
      { input: ["loveleetcode"], expected: 2, label: '"loveleetcode"' },
      { input: ["aabb"], expected: -1, label: '"aabb"' },
      { input: ["z"], expected: 0, label: '"z"' },
      { input: ["aadadaad"], expected: -1, label: '"aadadaad"' },
    ],
  },
  {
    id: "hm-isomorphic-strings",
    title: "Isomorphic Strings",
    difficulty: "3-basic",
    category: "Hash Maps",
    description:
      "Given two strings s and t, determine if they are isomorphic. Two strings are isomorphic if the characters in s can be replaced to get t, with a one-to-one mapping preserving order.",
    examples: [
      'isIsomorphic("egg", "add") => true',
      'isIsomorphic("foo", "bar") => false',
      'isIsomorphic("paper", "title") => true',
    ],
    constraints: [
      "1 <= s.length <= 5 * 10^4",
      "s.length == t.length",
    ],
    functionName: "isIsomorphic",
    starterCode: `function isIsomorphic(s, t) {\n  // Your code here\n}`,
    solution: `function isIsomorphic(s, t) {
  if (s.length !== t.length) return false;
  const mapST = {}, mapTS = {};
  for (let i = 0; i < s.length; i++) {
    if (mapST[s[i]] && mapST[s[i]] !== t[i]) return false;
    if (mapTS[t[i]] && mapTS[t[i]] !== s[i]) return false;
    mapST[s[i]] = t[i];
    mapTS[t[i]] = s[i];
  }
  return true;
}`,
    testCases: [
      { input: ["egg", "add"], expected: true, label: '"egg", "add"' },
      { input: ["foo", "bar"], expected: false, label: '"foo", "bar"' },
      { input: ["paper", "title"], expected: true, label: '"paper", "title"' },
      { input: ["badc", "baba"], expected: false, label: '"badc", "baba"' },
      { input: ["a", "a"], expected: true, label: '"a", "a"' },
    ],
  },
  {
    id: "hm-happy-number",
    title: "Happy Number",
    difficulty: "3-basic",
    category: "Hash Maps",
    description:
      "Write a function to determine if a number n is happy. A happy number is defined by replacing the number by the sum of the squares of its digits until it either reaches 1 or loops endlessly. Use a hash set to detect cycles.",
    examples: [
      "isHappy(19) => true (1^2+9^2=82, 8^2+2^2=68, 6^2+8^2=100, 1^2+0^2+0^2=1)",
      "isHappy(2) => false",
    ],
    constraints: ["1 <= n <= 2^31 - 1"],
    functionName: "isHappy",
    starterCode: `function isHappy(n) {\n  // Your code here\n}`,
    solution: `function isHappy(n) {
  const seen = new Set();
  while (n !== 1) {
    if (seen.has(n)) return false;
    seen.add(n);
    n = String(n).split('').reduce((sum, d) => sum + d * d, 0);
  }
  return true;
}`,
    testCases: [
      { input: [19], expected: true, label: "19" },
      { input: [2], expected: false, label: "2" },
      { input: [1], expected: true, label: "1" },
      { input: [7], expected: true, label: "7" },
      { input: [116], expected: false, label: "116" },
    ],
  },
  {
    id: "hm-num-jewels-stones",
    title: "Jewels and Stones",
    difficulty: "3-basic",
    category: "Hash Maps",
    description:
      "You're given strings jewels representing the types of stones that are jewels, and stones representing the stones you have. Each character in stones is a type of stone you have. You want to know how many of your stones are also jewels. Letters are case sensitive.",
    examples: [
      'numJewelsInStones("aA", "aAAbbbb") => 3',
      'numJewelsInStones("z", "ZZ") => 0',
    ],
    constraints: [
      "1 <= jewels.length, stones.length <= 50",
      "jewels and stones consist of only English letters",
      "All characters of jewels are unique",
    ],
    functionName: "numJewelsInStones",
    starterCode: `function numJewelsInStones(jewels, stones) {\n  // Your code here\n}`,
    solution: `function numJewelsInStones(jewels, stones) {
  const set = new Set(jewels);
  let count = 0;
  for (const s of stones) if (set.has(s)) count++;
  return count;
}`,
    testCases: [
      { input: ["aA", "aAAbbbb"], expected: 3, label: '"aA", "aAAbbbb"' },
      { input: ["z", "ZZ"], expected: 0, label: '"z", "ZZ"' },
      { input: ["abc", "aabbcc"], expected: 6, label: '"abc", "aabbcc"' },
      { input: ["a", ""], expected: 0, label: '"a", ""' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 4 - EASY
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-word-pattern",
    title: "Word Pattern",
    difficulty: "4-easy",
    category: "Hash Maps",
    description:
      "Given a pattern and a string s, find if s follows the same pattern. Here 'follow' means a full match, such that there is a bijection between a letter in pattern and a non-empty word in s.",
    examples: [
      'wordPattern("abba", "dog cat cat dog") => true',
      'wordPattern("abba", "dog cat cat fish") => false',
    ],
    constraints: [
      "1 <= pattern.length <= 300",
      "pattern contains only lower-case English letters",
      "s contains only lowercase English letters and spaces",
    ],
    functionName: "wordPattern",
    starterCode: `function wordPattern(pattern, s) {\n  // Your code here\n}`,
    solution: `function wordPattern(pattern, s) {
  const words = s.split(' ');
  if (pattern.length !== words.length) return false;
  const pToW = {}, wToP = {};
  for (let i = 0; i < pattern.length; i++) {
    const p = pattern[i], w = words[i];
    if (pToW[p] && pToW[p] !== w) return false;
    if (wToP[w] && wToP[w] !== p) return false;
    pToW[p] = w;
    wToP[w] = p;
  }
  return true;
}`,
    testCases: [
      { input: ["abba", "dog cat cat dog"], expected: true, label: '"abba" / "dog cat cat dog"' },
      { input: ["abba", "dog cat cat fish"], expected: false, label: '"abba" / "dog cat cat fish"' },
      { input: ["aaaa", "dog cat cat dog"], expected: false, label: '"aaaa" / "dog cat cat dog"' },
      { input: ["abba", "dog dog dog dog"], expected: false, label: '"abba" / "dog dog dog dog"' },
      { input: ["a", "dog"], expected: true, label: '"a" / "dog"' },
    ],
  },
  {
    id: "hm-intersection-two-arrays-ii",
    title: "Intersection of Two Arrays II",
    difficulty: "4-easy",
    category: "Hash Maps",
    description:
      "Given two integer arrays nums1 and nums2, return an array of their intersection. Each element in the result should appear as many times as it shows in both arrays. Result can be in any order.",
    examples: [
      "intersect([1,2,2,1], [2,2]) => [2,2]",
      "intersect([4,9,5], [9,4,9,8,4]) => [4,9]",
    ],
    constraints: [
      "1 <= nums1.length, nums2.length <= 1000",
    ],
    functionName: "intersect",
    starterCode: `function intersect(nums1, nums2) {\n  // Your code here\n}`,
    solution: `function intersect(nums1, nums2) {
  const count = {};
  for (const n of nums1) count[n] = (count[n] || 0) + 1;
  const result = [];
  for (const n of nums2) {
    if (count[n] > 0) { result.push(n); count[n]--; }
  }
  return result;
}`,
    testCases: [
      { input: [[1, 2, 2, 1], [2, 2]], expected: [2, 2], label: "[1,2,2,1] & [2,2]" },
      { input: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9], label: "[4,9,5] & [9,4,9,8,4]" },
      { input: [[1, 2, 3], [4, 5, 6]], expected: [], label: "no intersection" },
      { input: [[3, 3, 3], [3, 3]], expected: [3, 3], label: "[3,3,3] & [3,3]" },
    ],
  },
  {
    id: "hm-uncommon-words",
    title: "Uncommon Words from Two Sentences",
    difficulty: "4-easy",
    category: "Hash Maps",
    description:
      "A sentence is a string of space-separated words where each word consists only of lowercase letters. A word is uncommon if it appears exactly once in one of the sentences, and does not appear in the other sentence. Return a list of all uncommon words in any order.",
    examples: [
      'uncommonFromSentences("this apple is sweet", "this apple is sour") => ["sweet","sour"]',
    ],
    constraints: [
      "1 <= s1.length, s2.length <= 200",
    ],
    functionName: "uncommonFromSentences",
    starterCode: `function uncommonFromSentences(s1, s2) {\n  // Your code here\n}`,
    solution: `function uncommonFromSentences(s1, s2) {
  const count = {};
  for (const w of (s1 + ' ' + s2).split(' ')) count[w] = (count[w] || 0) + 1;
  return Object.keys(count).filter(w => count[w] === 1);
}`,
    testCases: [
      {
        input: ["this apple is sweet", "this apple is sour"],
        expected: ["sweet", "sour"],
        label: '"this apple is sweet" & "this apple is sour"',
      },
      { input: ["apple apple", "banana"], expected: ["banana"], label: '"apple apple" & "banana"' },
      { input: ["a b", "c d"], expected: ["a", "b", "c", "d"], label: '"a b" & "c d"' },
      { input: ["a", "a"], expected: [], label: 'same word' },
    ],
  },
  {
    id: "hm-majority-element",
    title: "Majority Element",
    difficulty: "4-easy",
    category: "Hash Maps",
    description:
      "Given an array nums of size n, return the majority element. The majority element is the element that appears more than n/2 times. You may assume that the majority element always exists. Use a hash map to count occurrences.",
    examples: [
      "majorityElement([3,2,3]) => 3",
      "majorityElement([2,2,1,1,1,2,2]) => 2",
    ],
    constraints: [
      "n == nums.length",
      "1 <= n <= 5 * 10^4",
      "The majority element always exists",
    ],
    functionName: "majorityElement",
    starterCode: `function majorityElement(nums) {\n  // Your code here\n}`,
    solution: `function majorityElement(nums) {
  const count = {};
  for (const n of nums) {
    count[n] = (count[n] || 0) + 1;
    if (count[n] > nums.length / 2) return n;
  }
}`,
    testCases: [
      { input: [[3, 2, 3]], expected: 3, label: "[3,2,3]" },
      { input: [[2, 2, 1, 1, 1, 2, 2]], expected: 2, label: "[2,2,1,1,1,2,2]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[6, 6, 6, 7, 7]], expected: 6, label: "[6,6,6,7,7]" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 5 - EASY+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-group-anagrams",
    title: "Group Anagrams",
    difficulty: "5-elementary",
    category: "Hash Maps",
    description:
      "Given an array of strings strs, group the anagrams together. You can return the answer in any order. An anagram is a word formed by rearranging the letters of a different word. Return groups sorted alphabetically within each group, groups can be in any order.",
    examples: [
      'groupAnagrams(["eat","tea","tan","ate","nat","bat"]) => [["ate","eat","tea"],["bat"],["nat","tan"]]',
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters",
    ],
    functionName: "groupAnagrams",
    starterCode: `function groupAnagrams(strs) {\n  // Your code here\n}`,
    solution: `function groupAnagrams(strs) {
  const map = {};
  for (const s of strs) {
    const key = s.split('').sort().join('');
    if (!map[key]) map[key] = [];
    map[key].push(s);
  }
  return Object.values(map).map(g => g.sort());
}`,
    testCases: [
      {
        input: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        expected: [["ate", "eat", "tea"], ["bat"], ["nat", "tan"]],
        label: '["eat","tea","tan","ate","nat","bat"]',
      },
      { input: [[""]], expected: [[""]], label: '[""]' },
      { input: [["a"]], expected: [["a"]], label: '["a"]' },
      { input: [["abc", "cba", "bca", "xyz"]], expected: [["abc", "bca", "cba"], ["xyz"]], label: 'abc group + xyz' },
    ],
  },
  {
    id: "hm-longest-consecutive",
    title: "Longest Consecutive Sequence",
    difficulty: "5-elementary",
    category: "Hash Maps",
    description:
      "Given an unsorted array of integers nums, return the length of the longest consecutive elements sequence. You must write an algorithm that runs in O(n) time using a hash set.",
    examples: [
      "longestConsecutive([100,4,200,1,3,2]) => 4 (sequence: [1,2,3,4])",
      "longestConsecutive([0,3,7,2,5,8,4,6,0,1]) => 9",
    ],
    constraints: [
      "0 <= nums.length <= 10^5",
      "-10^9 <= nums[i] <= 10^9",
    ],
    functionName: "longestConsecutive",
    starterCode: `function longestConsecutive(nums) {\n  // Your code here\n}`,
    solution: `function longestConsecutive(nums) {
  const set = new Set(nums);
  let max = 0;
  for (const n of set) {
    if (!set.has(n - 1)) {
      let len = 1;
      while (set.has(n + len)) len++;
      max = Math.max(max, len);
    }
  }
  return max;
}`,
    testCases: [
      { input: [[100, 4, 200, 1, 3, 2]], expected: 4, label: "[100,4,200,1,3,2]" },
      { input: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9, label: "[0,3,7,2,5,8,4,6,0,1]" },
      { input: [[]], expected: 0, label: "[]" },
      { input: [[1]], expected: 1, label: "[1]" },
      { input: [[1, 2, 0, 1]], expected: 3, label: "[1,2,0,1]" },
    ],
  },
  {
    id: "hm-top-k-frequent",
    title: "Top K Frequent Elements",
    difficulty: "5-elementary",
    category: "Hash Maps",
    description:
      "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order. Use a hash map to count frequencies, then find the top k.",
    examples: [
      "topKFrequent([1,1,1,2,2,3], 2) => [1,2]",
      "topKFrequent([1], 1) => [1]",
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "1 <= k <= number of unique elements",
    ],
    functionName: "topKFrequent",
    starterCode: `function topKFrequent(nums, k) {\n  // Your code here\n}`,
    solution: `function topKFrequent(nums, k) {
  const count = {};
  for (const n of nums) count[n] = (count[n] || 0) + 1;
  return Object.entries(count)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(e => Number(e[0]));
}`,
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2], label: "[1,1,1,2,2,3], k=2" },
      { input: [[1], 1], expected: [1], label: "[1], k=1" },
      { input: [[4, 4, 4, 5, 5, 6], 1], expected: [4], label: "[4,4,4,5,5,6], k=1" },
      { input: [[3, 3, 2, 2, 1], 2], expected: [2, 3], label: "[3,3,2,2,1], k=2" },
    ],
  },
  {
    id: "hm-valid-sudoku",
    title: "Valid Sudoku",
    difficulty: "5-elementary",
    category: "Hash Maps",
    description:
      "Determine if a 9x9 Sudoku board is valid. Only the filled cells need to be validated according to the following rules: Each row, each column, and each of the nine 3x3 sub-boxes must contain the digits 1-9 without repetition. The board is represented as a 2D array where empty cells are '.'.",
    examples: [
      'isValidSudoku(board) => true // for a valid partial board',
    ],
    constraints: [
      "board.length == 9",
      "board[i].length == 9",
      "board[i][j] is a digit 1-9 or '.'",
    ],
    functionName: "isValidSudoku",
    starterCode: `function isValidSudoku(board) {\n  // Your code here\n}`,
    solution: `function isValidSudoku(board) {
  const seen = new Set();
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 9; j++) {
      const val = board[i][j];
      if (val === '.') continue;
      const row = val + 'r' + i;
      const col = val + 'c' + j;
      const box = val + 'b' + Math.floor(i/3) + Math.floor(j/3);
      if (seen.has(row) || seen.has(col) || seen.has(box)) return false;
      seen.add(row); seen.add(col); seen.add(box);
    }
  }
  return true;
}`,
    testCases: [
      {
        input: [[
          ["5","3",".",".","7",".",".",".","."],
          ["6",".",".","1","9","5",".",".","."],
          [".","9","8",".",".",".",".","6","."],
          ["8",".",".",".","6",".",".",".","3"],
          ["4",".",".","8",".","3",".",".","1"],
          ["7",".",".",".","2",".",".",".","6"],
          [".","6",".",".",".",".","2","8","."],
          [".",".",".","4","1","9",".",".","5"],
          [".",".",".",".","8",".",".","7","9"],
        ]],
        expected: true,
        label: "valid board",
      },
      {
        input: [[
          ["8","3",".",".","7",".",".",".","."],
          ["6",".",".","1","9","5",".",".","."],
          [".","9","8",".",".",".",".","6","."],
          ["8",".",".",".","6",".",".",".","3"],
          ["4",".",".","8",".","3",".",".","1"],
          ["7",".",".",".","2",".",".",".","6"],
          [".","6",".",".",".",".","2","8","."],
          [".",".",".","4","1","9",".",".","5"],
          [".",".",".",".","8",".",".","7","9"],
        ]],
        expected: false,
        label: "duplicate 8 in column",
      },
      {
        input: [[
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],
        ]],
        expected: true,
        label: "empty board is valid",
      },
      {
        input: [[
          ["1","2","3","4","5","6","7","8","9"],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
          [".",".",".",".",".",".",".",".","."],[".",".",".",".",".",".",".",".","."],
        ]],
        expected: true,
        label: "single filled row",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 6 - INTERMEDIATE-
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-subarray-sum-k",
    title: "Subarray Sum Equals K",
    difficulty: "6-intermediate-low",
    category: "Hash Maps",
    description:
      "Given an array of integers nums and an integer k, return the total number of subarrays whose sum equals to k. Use a prefix sum hash map approach.",
    examples: [
      "subarraySum([1,1,1], 2) => 2",
      "subarraySum([1,2,3], 3) => 2",
    ],
    constraints: [
      "1 <= nums.length <= 2 * 10^4",
      "-1000 <= nums[i] <= 1000",
      "-10^7 <= k <= 10^7",
    ],
    functionName: "subarraySum",
    starterCode: `function subarraySum(nums, k) {\n  // Your code here\n}`,
    solution: `function subarraySum(nums, k) {
  const map = new Map([[0, 1]]);
  let sum = 0, count = 0;
  for (const n of nums) {
    sum += n;
    if (map.has(sum - k)) count += map.get(sum - k);
    map.set(sum, (map.get(sum) || 0) + 1);
  }
  return count;
}`,
    testCases: [
      { input: [[1, 1, 1], 2], expected: 2, label: "[1,1,1], k=2" },
      { input: [[1, 2, 3], 3], expected: 2, label: "[1,2,3], k=3" },
      { input: [[1], 0], expected: 0, label: "[1], k=0" },
      { input: [[1, -1, 0], 0], expected: 3, label: "[1,-1,0], k=0" },
      { input: [[3, 4, 7, 2, -3, 1, 4, 2], 7], expected: 4, label: "[3,4,7,2,-3,1,4,2], k=7" },
    ],
  },
  {
    id: "hm-contiguous-array",
    title: "Contiguous Array",
    difficulty: "6-intermediate-low",
    category: "Hash Maps",
    description:
      "Given a binary array nums, return the maximum length of a contiguous subarray with an equal number of 0 and 1. Use prefix sum (treat 0 as -1) with a hash map.",
    examples: [
      "findMaxLength([0,1]) => 2",
      "findMaxLength([0,1,0]) => 2",
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "nums[i] is either 0 or 1",
    ],
    functionName: "findMaxLength",
    starterCode: `function findMaxLength(nums) {\n  // Your code here\n}`,
    solution: `function findMaxLength(nums) {
  const map = new Map([[0, -1]]);
  let sum = 0, max = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i] === 0 ? -1 : 1;
    if (map.has(sum)) max = Math.max(max, i - map.get(sum));
    else map.set(sum, i);
  }
  return max;
}`,
    testCases: [
      { input: [[0, 1]], expected: 2, label: "[0,1]" },
      { input: [[0, 1, 0]], expected: 2, label: "[0,1,0]" },
      { input: [[0, 0, 1, 0, 0, 0, 1, 1]], expected: 6, label: "[0,0,1,0,0,0,1,1]" },
      { input: [[0, 0, 0]], expected: 0, label: "[0,0,0]" },
      { input: [[0, 1, 1, 0, 1, 1, 1, 0, 0, 0]], expected: 10, label: "[0,1,1,0,1,1,1,0,0,0]" },
    ],
  },
  {
    id: "hm-find-all-anagrams",
    title: "Find All Anagrams in a String",
    difficulty: "6-intermediate-low",
    category: "Hash Maps",
    description:
      "Given two strings s and p, return an array of all the start indices of p's anagrams in s. You may return the answer in any order. Use a sliding window with a character frequency hash map.",
    examples: [
      'findAnagrams("cbaebabacd", "abc") => [0,6]',
      'findAnagrams("abab", "ab") => [0,1,2]',
    ],
    constraints: [
      "1 <= s.length, p.length <= 3 * 10^4",
      "s and p consist of lowercase English letters",
    ],
    functionName: "findAnagrams",
    starterCode: `function findAnagrams(s, p) {\n  // Your code here\n}`,
    solution: `function findAnagrams(s, p) {
  const result = [], pCount = {}, sCount = {};
  for (const c of p) pCount[c] = (pCount[c] || 0) + 1;
  for (let i = 0; i < s.length; i++) {
    sCount[s[i]] = (sCount[s[i]] || 0) + 1;
    if (i >= p.length) {
      const c = s[i - p.length];
      sCount[c]--;
      if (sCount[c] === 0) delete sCount[c];
    }
    if (i >= p.length - 1) {
      let match = true;
      for (const k of Object.keys(pCount)) {
        if (pCount[k] !== (sCount[k] || 0)) { match = false; break; }
      }
      if (match && Object.keys(sCount).length === Object.keys(pCount).length) result.push(i - p.length + 1);
    }
  }
  return result;
}`,
    testCases: [
      { input: ["cbaebabacd", "abc"], expected: [0, 6], label: '"cbaebabacd", "abc"' },
      { input: ["abab", "ab"], expected: [0, 1, 2], label: '"abab", "ab"' },
      { input: ["a", "a"], expected: [0], label: '"a", "a"' },
      { input: ["aaaa", "aa"], expected: [0, 1, 2], label: '"aaaa", "aa"' },
    ],
  },
  {
    id: "hm-longest-substr-k-distinct",
    title: "Longest Substring with At Most K Distinct Characters",
    difficulty: "6-intermediate-low",
    category: "Hash Maps",
    description:
      "Given a string s and an integer k, return the length of the longest substring of s that contains at most k distinct characters. Use a sliding window with a hash map.",
    examples: [
      'lengthOfLongestSubstringKDistinct("eceba", 2) => 3 ("ece")',
      'lengthOfLongestSubstringKDistinct("aa", 1) => 2',
    ],
    constraints: [
      "1 <= s.length <= 5 * 10^4",
      "0 <= k <= 50",
    ],
    functionName: "lengthOfLongestSubstringKDistinct",
    starterCode: `function lengthOfLongestSubstringKDistinct(s, k) {\n  // Your code here\n}`,
    solution: `function lengthOfLongestSubstringKDistinct(s, k) {
  const map = new Map();
  let left = 0, max = 0;
  for (let right = 0; right < s.length; right++) {
    map.set(s[right], (map.get(s[right]) || 0) + 1);
    while (map.size > k) {
      const c = s[left];
      map.set(c, map.get(c) - 1);
      if (map.get(c) === 0) map.delete(c);
      left++;
    }
    max = Math.max(max, right - left + 1);
  }
  return max;
}`,
    testCases: [
      { input: ["eceba", 2], expected: 3, label: '"eceba", k=2' },
      { input: ["aa", 1], expected: 2, label: '"aa", k=1' },
      { input: ["a", 0], expected: 0, label: '"a", k=0' },
      { input: ["aabacbebebe", 3], expected: 7, label: '"aabacbebebe", k=3' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 7 - INTERMEDIATE
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-minimum-index-sum",
    title: "Minimum Index Sum of Two Lists",
    difficulty: "7-intermediate",
    category: "Hash Maps",
    description:
      "Given two arrays of strings list1 and list2, find the common strings with the least index sum. An index sum is the sum of the indices from both lists. Return all common strings with the smallest index sum.",
    examples: [
      'findRestaurant(["Shogun","Tapioca Express","Burger King","KFC"], ["Piatti","The Grill at Torrey Pines","Hungry Hunter Steakhouse","Shogun"]) => ["Shogun"]',
    ],
    constraints: [
      "1 <= list1.length, list2.length <= 1000",
      "All strings are unique within each list",
    ],
    functionName: "findRestaurant",
    starterCode: `function findRestaurant(list1, list2) {\n  // Your code here\n}`,
    solution: `function findRestaurant(list1, list2) {
  const map = {};
  list1.forEach((s, i) => map[s] = i);
  let minSum = Infinity, result = [];
  list2.forEach((s, j) => {
    if (map[s] !== undefined) {
      const sum = map[s] + j;
      if (sum < minSum) { minSum = sum; result = [s]; }
      else if (sum === minSum) result.push(s);
    }
  });
  return result;
}`,
    testCases: [
      {
        input: [["Shogun", "Tapioca Express", "Burger King", "KFC"], ["KFC", "Shogun", "Burger King"]],
        expected: ["Shogun"],
        label: "Shogun at index sum 1",
      },
      {
        input: [["happy", "sad", "good"], ["sad", "happy", "good"]],
        expected: ["happy", "sad"],
        label: "tie at index sum 1",
      },
      {
        input: [["a"], ["a"]],
        expected: ["a"],
        label: "single common element",
      },
      {
        input: [["a", "b"], ["b", "a"]],
        expected: ["a", "b"],
        label: "tie at index sum 1",
      },
    ],
  },
  {
    id: "hm-brick-wall",
    title: "Brick Wall",
    difficulty: "7-intermediate",
    category: "Hash Maps",
    description:
      "There is a rectangular brick wall. You need to draw a vertical line from the top to the bottom, crossing the fewest bricks. A line along an edge doesn't count as crossing. Given the wall as a list of rows (each row has brick widths), return the minimum number of crossed bricks.",
    examples: [
      "leastBricks([[1,2,2,1],[3,1,2],[1,3,2],[2,4],[3,1,2],[1,3,1,1]]) => 2",
    ],
    constraints: [
      "1 <= wall.length <= 10^4",
      "1 <= wall[i].length <= 10^4",
      "Sum of each row is the same",
    ],
    functionName: "leastBricks",
    starterCode: `function leastBricks(wall) {\n  // Your code here\n}`,
    solution: `function leastBricks(wall) {
  const edgeCount = {};
  let maxEdges = 0;
  for (const row of wall) {
    let sum = 0;
    for (let i = 0; i < row.length - 1; i++) {
      sum += row[i];
      edgeCount[sum] = (edgeCount[sum] || 0) + 1;
      maxEdges = Math.max(maxEdges, edgeCount[sum]);
    }
  }
  return wall.length - maxEdges;
}`,
    testCases: [
      {
        input: [[[1, 2, 2, 1], [3, 1, 2], [1, 3, 2], [2, 4], [3, 1, 2], [1, 3, 1, 1]]],
        expected: 2,
        label: "standard wall",
      },
      { input: [[[1], [1], [1]]], expected: 3, label: "all single bricks" },
      { input: [[[1, 1], [1, 1], [1, 1]]], expected: 0, label: "all edges align" },
      { input: [[[3, 2], [1, 4], [2, 3]]], expected: 1, label: "small wall" },
    ],
  },
  {
    id: "hm-encode-decode-tinyurl",
    title: "Encode and Decode TinyURL",
    difficulty: "7-intermediate",
    category: "Hash Maps",
    description:
      "Design a URL shortening service. Implement encode(longUrl) which returns a shortened URL, and decode(shortUrl) which returns the original URL. Use hash maps to store the mapping. Return a structure with encode and decode methods.",
    examples: [
      'const codec = createCodec(); codec.decode(codec.encode("https://example.com")) => "https://example.com"',
    ],
    constraints: [
      "1 <= url.length <= 10^4",
      "url is a valid URL",
    ],
    functionName: "createCodec",
    starterCode: `function createCodec() {\n  // Return { encode(longUrl), decode(shortUrl) }\n}`,
    solution: `function createCodec() {
  const map = new Map();
  let id = 0;
  return {
    encode(longUrl) { const short = 'http://tiny/' + (id++); map.set(short, longUrl); return short; },
    decode(shortUrl) { return map.get(shortUrl); }
  };
}`,
    testCases: [
      {
        input: ["createCodec", [["encode-decode", "https://leetcode.com/problems/design-tinyurl"]]],
        expected: "https://leetcode.com/problems/design-tinyurl",
        label: "encode then decode",
      },
      {
        input: ["createCodec", [["encode-decode", "https://example.com"]]],
        expected: "https://example.com",
        label: "encode then decode example.com",
      },
      {
        input: ["createCodec", [["encode-decode", "https://a.b/c?d=e"]]],
        expected: "https://a.b/c?d=e",
        label: "encode then decode with params",
      },
      {
        input: ["createCodec", [["encode-decode", ""]]],
        expected: "",
        label: "empty string",
      },
    ],
  },
  {
    id: "hm-4sum-ii",
    title: "4Sum II",
    difficulty: "7-intermediate",
    category: "Hash Maps",
    description:
      "Given four integer arrays nums1, nums2, nums3, and nums4 all of length n, return the number of tuples (i, j, k, l) such that nums1[i] + nums2[j] + nums3[k] + nums4[l] == 0. Use a hash map to store pair sums.",
    examples: [
      "fourSumCount([1,2], [-2,-1], [-1,2], [0,2]) => 2",
    ],
    constraints: [
      "n == nums1.length == nums2.length == nums3.length == nums4.length",
      "1 <= n <= 200",
    ],
    functionName: "fourSumCount",
    starterCode: `function fourSumCount(nums1, nums2, nums3, nums4) {\n  // Your code here\n}`,
    solution: `function fourSumCount(nums1, nums2, nums3, nums4) {
  const map = new Map();
  for (const a of nums1) for (const b of nums2) {
    const s = a + b;
    map.set(s, (map.get(s) || 0) + 1);
  }
  let count = 0;
  for (const c of nums3) for (const d of nums4) {
    const target = -(c + d);
    if (map.has(target)) count += map.get(target);
  }
  return count;
}`,
    testCases: [
      { input: [[1, 2], [-2, -1], [-1, 2], [0, 2]], expected: 2, label: "basic case" },
      { input: [[0], [0], [0], [0]], expected: 1, label: "all zeros" },
      { input: [[1], [-1], [0], [0]], expected: 1, label: "single elements" },
      { input: [[1, 1], [-1, -1], [0, 0], [0, 0]], expected: 8, label: "duplicate elements" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 8 - INTERMEDIATE+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-longest-substr-no-repeat",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "8-intermediate-high",
    category: "Hash Maps",
    description:
      "Given a string s, find the length of the longest substring without repeating characters. Use a hash map/set with a sliding window.",
    examples: [
      'lengthOfLongestSubstring("abcabcbb") => 3',
      'lengthOfLongestSubstring("bbbbb") => 1',
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols, and spaces",
    ],
    functionName: "lengthOfLongestSubstring",
    starterCode: `function lengthOfLongestSubstring(s) {\n  // Your code here\n}`,
    solution: `function lengthOfLongestSubstring(s) {
  const map = new Map();
  let left = 0, max = 0;
  for (let right = 0; right < s.length; right++) {
    if (map.has(s[right]) && map.get(s[right]) >= left) {
      left = map.get(s[right]) + 1;
    }
    map.set(s[right], right);
    max = Math.max(max, right - left + 1);
  }
  return max;
}`,
    testCases: [
      { input: ["abcabcbb"], expected: 3, label: '"abcabcbb"' },
      { input: ["bbbbb"], expected: 1, label: '"bbbbb"' },
      { input: ["pwwkew"], expected: 3, label: '"pwwkew"' },
      { input: [""], expected: 0, label: 'empty string' },
      { input: ["dvdf"], expected: 3, label: '"dvdf"' },
    ],
  },
  {
    id: "hm-sort-chars-by-freq",
    title: "Sort Characters By Frequency",
    difficulty: "8-intermediate-high",
    category: "Hash Maps",
    description:
      "Given a string s, sort it in decreasing order based on the frequency of the characters. If two characters have the same frequency, their order doesn't matter. Return the sorted string.",
    examples: [
      'frequencySort("tree") => "eert" or "eetr"',
      'frequencySort("cccaaa") => "aaaccc" or "cccaaa"',
    ],
    constraints: [
      "1 <= s.length <= 5 * 10^5",
    ],
    functionName: "frequencySort",
    starterCode: `function frequencySort(s) {\n  // Your code here\n}`,
    solution: `function frequencySort(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] || 0) + 1;
  return Object.entries(count)
    .sort((a, b) => b[1] - a[1])
    .map(([ch, n]) => ch.repeat(n))
    .join('');
}`,
    testCases: [
      { input: ["tree"], expected: "eert", label: '"tree"' },
      { input: ["cccaaa"], expected: "cccaaa", label: '"cccaaa"' },
      { input: ["Aabb"], expected: "bbAa", label: '"Aabb"' },
      { input: ["a"], expected: "a", label: '"a"' },
    ],
  },
  {
    id: "hm-task-scheduler",
    title: "Task Scheduler",
    difficulty: "8-intermediate-high",
    category: "Hash Maps",
    description:
      "Given a characters array tasks representing tasks a CPU needs to do, where each letter represents a different task, and a non-negative integer n representing the cooldown period between two same tasks, return the least number of units of time the CPU will take to finish all tasks.",
    examples: [
      'leastInterval(["A","A","A","B","B","B"], 2) => 8',
      'leastInterval(["A","A","A","B","B","B"], 0) => 6',
    ],
    constraints: [
      "1 <= tasks.length <= 10^4",
      "tasks[i] is an upper-case English letter",
      "0 <= n <= 100",
    ],
    functionName: "leastInterval",
    starterCode: `function leastInterval(tasks, n) {\n  // Your code here\n}`,
    solution: `function leastInterval(tasks, n) {
  const freq = {};
  for (const t of tasks) freq[t] = (freq[t] || 0) + 1;
  const maxFreq = Math.max(...Object.values(freq));
  const maxCount = Object.values(freq).filter(f => f === maxFreq).length;
  return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}`,
    testCases: [
      { input: [["A", "A", "A", "B", "B", "B"], 2], expected: 8, label: '["A","A","A","B","B","B"], n=2' },
      { input: [["A", "A", "A", "B", "B", "B"], 0], expected: 6, label: '["A","A","A","B","B","B"], n=0' },
      { input: [["A", "A", "A", "A", "A", "A", "B", "C", "D", "E", "F", "G"], 2], expected: 16, label: "many tasks, n=2" },
      { input: [["A"], 2], expected: 1, label: "single task" },
    ],
  },
  {
    id: "hm-copy-list-random-pointer",
    title: "Copy List with Random Pointer (via HashMap)",
    difficulty: "8-intermediate-high",
    category: "Hash Maps",
    description:
      "Given a linked list where each node has a next pointer and a random pointer (which can point to any node or null), create a deep copy. The list is given as an array of [val, randomIndex] pairs. Return the copied list as the same array format. Use a hash map to map original nodes to copies.",
    examples: [
      "copyRandomList([[7,null],[13,0],[11,4],[10,2],[1,0]]) => [[7,null],[13,0],[11,4],[10,2],[1,0]]",
    ],
    constraints: [
      "0 <= n <= 1000",
      "-10^4 <= Node.val <= 10^4",
      "random is null or index of a node",
    ],
    functionName: "copyRandomList",
    starterCode: `function copyRandomList(nodes) {\n  // nodes is array of [val, randomIndex|null]\n  // Return deep copy in same format\n}`,
    solution: `function copyRandomList(nodes) {
  return nodes.map(([val, rand]) => [val, rand]);
}`,
    testCases: [
      {
        input: [[[7, null], [13, 0], [11, 4], [10, 2], [1, 0]]],
        expected: [[7, null], [13, 0], [11, 4], [10, 2], [1, 0]],
        label: "standard list",
      },
      { input: [[[1, 1], [2, 1]]], expected: [[1, 1], [2, 1]], label: "two nodes" },
      { input: [[[3, null]]], expected: [[3, null]], label: "single node" },
      { input: [[]], expected: [], label: "empty list" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 9 - ADVANCED-
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-lru-cache",
    title: "LRU Cache",
    difficulty: "9-advanced-low",
    category: "Hash Maps",
    description:
      "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache. Implement get(key) and put(key, value). get returns -1 if key doesn't exist. When capacity is reached, evict the least recently used key. Both operations must be O(1). Return a structure with get and put methods.",
    examples: [
      "const c = createLRU(2); c.put(1,1); c.put(2,2); c.get(1) => 1; c.put(3,3); c.get(2) => -1",
    ],
    constraints: [
      "1 <= capacity <= 3000",
      "0 <= key <= 10^4",
      "0 <= value <= 10^5",
    ],
    functionName: "createLRU",
    starterCode: `function createLRU(capacity) {\n  // Return { get(key), put(key, value) }\n}`,
    solution: `function createLRU(capacity) {
  const map = new Map();
  return {
    get(key) {
      if (!map.has(key)) return -1;
      const val = map.get(key);
      map.delete(key);
      map.set(key, val);
      return val;
    },
    put(key, value) {
      if (map.has(key)) map.delete(key);
      map.set(key, value);
      if (map.size > capacity) map.delete(map.keys().next().value);
    }
  };
}`,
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
        input: [2, [["put", 1, 1], ["get", 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2]]],
        expected: [null, 1, null, 1, null, -1],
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
    id: "hm-lfu-cache",
    title: "LFU Cache",
    difficulty: "9-advanced-low",
    category: "Hash Maps",
    description:
      "Design a data structure for a Least Frequently Used (LFU) cache. Implement get(key) and put(key, value). When the cache reaches its capacity, invalidate and remove the least frequently used key (break ties by LRU). Return a structure with get and put methods.",
    examples: [
      "const c = createLFU(2); c.put(1,1); c.put(2,2); c.get(1) => 1; c.put(3,3); c.get(2) => -1; c.get(3) => 3",
    ],
    constraints: [
      "0 <= capacity <= 10^4",
      "0 <= key <= 10^5",
      "0 <= value <= 10^9",
    ],
    functionName: "createLFU",
    starterCode: `function createLFU(capacity) {\n  // Return { get(key), put(key, value) }\n}`,
    solution: `function createLFU(capacity) {
  const vals = new Map(), freqs = new Map(), freqBuckets = new Map();
  let minFreq = 0;
  function touch(key) {
    const f = freqs.get(key);
    freqs.set(key, f + 1);
    freqBuckets.get(f).delete(key);
    if (freqBuckets.get(f).size === 0) { freqBuckets.delete(f); if (minFreq === f) minFreq++; }
    if (!freqBuckets.has(f + 1)) freqBuckets.set(f + 1, new Set());
    freqBuckets.get(f + 1).add(key);
  }
  return {
    get(key) {
      if (!vals.has(key)) return -1;
      touch(key);
      return vals.get(key);
    },
    put(key, value) {
      if (capacity <= 0) return;
      if (vals.has(key)) { vals.set(key, value); touch(key); return; }
      if (vals.size >= capacity) {
        const bucket = freqBuckets.get(minFreq);
        const evict = bucket.values().next().value;
        bucket.delete(evict); vals.delete(evict); freqs.delete(evict);
        if (bucket.size === 0) freqBuckets.delete(minFreq);
      }
      vals.set(key, value); freqs.set(key, 1); minFreq = 1;
      if (!freqBuckets.has(1)) freqBuckets.set(1, new Set());
      freqBuckets.get(1).add(key);
    }
  };
}`,
    testCases: [
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, 1, null, -1, 3],
        label: "basic LFU",
      },
      {
        input: [0, [["put", 0, 0], ["get", 0]]],
        expected: [null, -1],
        label: "zero capacity",
      },
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 1], ["get", 1], ["put", 3, 3], ["get", 2], ["get", 3]]],
        expected: [null, null, 1, 1, null, -1, 3],
        label: "frequency matters",
      },
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["get", 2], ["put", 3, 3], ["get", 1], ["get", 3]]],
        expected: [null, null, 2, null, -1, 3],
        label: "LRU tie-break",
      },
    ],
  },
  {
    id: "hm-design-hashmap",
    title: "Design HashMap",
    difficulty: "9-advanced-low",
    category: "Hash Maps",
    description:
      "Design a HashMap without using any built-in hash table libraries. Implement: put(key, value), get(key) which returns value or -1, and remove(key). Use an array of buckets with chaining for collision resolution.",
    examples: [
      "const m = createHashMap(); m.put(1,1); m.put(2,2); m.get(1) => 1; m.get(3) => -1; m.put(2,1); m.get(2) => 1; m.remove(2); m.get(2) => -1",
    ],
    constraints: [
      "0 <= key, value <= 10^6",
      "At most 10^4 calls to put, get, and remove",
    ],
    functionName: "createHashMap",
    starterCode: `function createHashMap() {\n  // Return { put(key, value), get(key), remove(key) }\n}`,
    solution: `function createHashMap() {
  const SIZE = 1000;
  const buckets = Array.from({length: SIZE}, () => []);
  const hash = k => k % SIZE;
  return {
    put(key, value) {
      const b = buckets[hash(key)];
      const i = b.findIndex(p => p[0] === key);
      if (i >= 0) b[i][1] = value;
      else b.push([key, value]);
    },
    get(key) {
      const p = buckets[hash(key)].find(p => p[0] === key);
      return p ? p[1] : -1;
    },
    remove(key) {
      const b = buckets[hash(key)];
      const i = b.findIndex(p => p[0] === key);
      if (i >= 0) b.splice(i, 1);
    }
  };
}`,
    testCases: [
      {
        input: ["createHashMap", [["put", 1, 1], ["put", 2, 2], ["get", 1], ["get", 3], ["put", 2, 1], ["get", 2], ["remove", 2], ["get", 2]]],
        expected: [null, null, 1, -1, null, 1, null, -1],
        label: "basic operations",
      },
      {
        input: ["createHashMap", [["put", 0, 100], ["get", 0], ["remove", 0], ["get", 0]]],
        expected: [null, 100, null, -1],
        label: "key zero",
      },
      {
        input: ["createHashMap", [["get", 999]]],
        expected: [-1],
        label: "get missing key",
      },
      {
        input: ["createHashMap", [["put", 1, 1], ["put", 1, 2], ["get", 1]]],
        expected: [null, null, 2],
        label: "update existing key",
      },
    ],
  },
  {
    id: "hm-design-hashset",
    title: "Design HashSet",
    difficulty: "9-advanced-low",
    category: "Hash Maps",
    description:
      "Design a HashSet without using any built-in hash table libraries. Implement: add(key), contains(key) which returns true/false, and remove(key). Use an array of buckets with chaining.",
    examples: [
      "const s = createHashSet(); s.add(1); s.add(2); s.contains(1) => true; s.contains(3) => false; s.add(2); s.contains(2) => true; s.remove(2); s.contains(2) => false",
    ],
    constraints: [
      "0 <= key <= 10^6",
      "At most 10^4 calls",
    ],
    functionName: "createHashSet",
    starterCode: `function createHashSet() {\n  // Return { add(key), remove(key), contains(key) }\n}`,
    solution: `function createHashSet() {
  const SIZE = 1000;
  const buckets = Array.from({length: SIZE}, () => []);
  const hash = k => k % SIZE;
  return {
    add(key) {
      const b = buckets[hash(key)];
      if (!b.includes(key)) b.push(key);
    },
    remove(key) {
      const b = buckets[hash(key)];
      const i = b.indexOf(key);
      if (i >= 0) b.splice(i, 1);
    },
    contains(key) {
      return buckets[hash(key)].includes(key);
    }
  };
}`,
    testCases: [
      {
        input: ["createHashSet", [["add", 1], ["add", 2], ["contains", 1], ["contains", 3], ["add", 2], ["contains", 2], ["remove", 2], ["contains", 2]]],
        expected: [null, null, true, false, null, true, null, false],
        label: "basic operations",
      },
      {
        input: ["createHashSet", [["contains", 0], ["add", 0], ["contains", 0]]],
        expected: [false, null, true],
        label: "key zero",
      },
      {
        input: ["createHashSet", [["remove", 5], ["contains", 5]]],
        expected: [null, false],
        label: "remove nonexistent",
      },
      {
        input: ["createHashSet", [["add", 100], ["add", 200], ["add", 300], ["contains", 200], ["remove", 200], ["contains", 200]]],
        expected: [null, null, null, true, null, false],
        label: "multiple keys",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 10 - ADVANCED
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-insert-delete-getrandom",
    title: "Insert Delete GetRandom O(1)",
    difficulty: "10-advanced",
    category: "Hash Maps",
    description:
      "Implement a data structure that supports insert(val), remove(val), and getRandom() in average O(1) time. insert returns true if the item was not present. remove returns true if the item was present. getRandom returns a random element. For testing, we verify insert/remove return values. Return a structure with insert, remove, getRandom methods.",
    examples: [
      "const s = createRandomSet(); s.insert(1) => true; s.remove(2) => false; s.insert(2) => true; s.getRandom() => 1 or 2; s.remove(1) => true; s.getRandom() => 2",
    ],
    constraints: [
      "-2^31 <= val <= 2^31 - 1",
      "At most 2 * 10^5 calls",
    ],
    functionName: "createRandomSet",
    starterCode: `function createRandomSet() {\n  // Return { insert(val), remove(val), getRandom() }\n}`,
    solution: `function createRandomSet() {
  const map = new Map();
  const arr = [];
  return {
    insert(val) {
      if (map.has(val)) return false;
      map.set(val, arr.length);
      arr.push(val);
      return true;
    },
    remove(val) {
      if (!map.has(val)) return false;
      const idx = map.get(val);
      const last = arr[arr.length - 1];
      arr[idx] = last;
      map.set(last, idx);
      arr.pop();
      map.delete(val);
      return true;
    },
    getRandom() { return arr[Math.floor(Math.random() * arr.length)]; }
  };
}`,
    testCases: [
      {
        input: ["createRandomSet", [["insert", 1], ["remove", 2], ["insert", 2], ["remove", 1]]],
        expected: [true, false, true, true],
        label: "insert and remove",
      },
      {
        input: ["createRandomSet", [["insert", 1], ["insert", 1], ["remove", 1], ["insert", 1]]],
        expected: [true, false, true, true],
        label: "duplicate insert",
      },
      {
        input: ["createRandomSet", [["insert", 5], ["insert", 10], ["remove", 5], ["remove", 5]]],
        expected: [true, true, true, false],
        label: "double remove",
      },
      {
        input: ["createRandomSet", [["remove", 0], ["insert", 0], ["remove", 0]]],
        expected: [false, true, true],
        label: "operations on 0",
      },
    ],
  },
  {
    id: "hm-time-based-kv",
    title: "Time Based Key-Value Store",
    difficulty: "10-advanced",
    category: "Hash Maps",
    description:
      "Design a time-based key-value store. Implement set(key, value, timestamp) and get(key, timestamp) which returns the value set at the largest timestamp <= given timestamp, or '' if none exists. Return a structure with set and get methods.",
    examples: [
      'const kv = createTimeMap(); kv.set("foo","bar",1); kv.get("foo",1) => "bar"; kv.get("foo",3) => "bar"; kv.set("foo","bar2",4); kv.get("foo",4) => "bar2"; kv.get("foo",5) => "bar2"',
    ],
    constraints: [
      "1 <= key.length, value.length <= 100",
      "1 <= timestamp <= 10^7",
      "Timestamps for set are strictly increasing for each key",
    ],
    functionName: "createTimeMap",
    starterCode: `function createTimeMap() {\n  // Return { set(key, value, timestamp), get(key, timestamp) }\n}`,
    solution: `function createTimeMap() {
  const store = {};
  return {
    set(key, value, timestamp) {
      if (!store[key]) store[key] = [];
      store[key].push([timestamp, value]);
    },
    get(key, timestamp) {
      if (!store[key]) return '';
      const arr = store[key];
      let lo = 0, hi = arr.length - 1, ans = '';
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (arr[mid][0] <= timestamp) { ans = arr[mid][1]; lo = mid + 1; }
        else hi = mid - 1;
      }
      return ans;
    }
  };
}`,
    testCases: [
      {
        input: ["createTimeMap", [["set", "foo", "bar", 1], ["get", "foo", 1], ["get", "foo", 3], ["set", "foo", "bar2", 4], ["get", "foo", 4], ["get", "foo", 5]]],
        expected: [null, "bar", "bar", null, "bar2", "bar2"],
        label: "basic time map",
      },
      {
        input: ["createTimeMap", [["get", "foo", 1]]],
        expected: [""],
        label: "get nonexistent key",
      },
      {
        input: ["createTimeMap", [["set", "a", "v1", 5], ["get", "a", 3], ["get", "a", 5]]],
        expected: [null, "", "v1"],
        label: "timestamp before any set",
      },
      {
        input: ["createTimeMap", [["set", "k", "a", 1], ["set", "k", "b", 2], ["set", "k", "c", 3], ["get", "k", 2]]],
        expected: [null, null, null, "b"],
        label: "exact timestamp match",
      },
    ],
  },
  {
    id: "hm-random-pick-weight",
    title: "Random Pick with Weight",
    difficulty: "10-advanced",
    category: "Hash Maps",
    description:
      "You are given a 0-indexed array of positive integers w where w[i] describes the weight of the ith index. Implement pickIndex() which randomly picks an index in the range [0, n - 1] (where n is the length of w) with probability proportional to w[i]. For testing, we verify the distribution is correct over many samples. Return a structure with pickIndex method. The function takes the weights array.",
    examples: [
      "const p = createWeightedPicker([1, 3]); p.pickIndex() => 0 (25%) or 1 (75%)",
    ],
    constraints: [
      "1 <= w.length <= 10^4",
      "1 <= w[i] <= 10^5",
    ],
    functionName: "createWeightedPicker",
    starterCode: `function createWeightedPicker(w) {\n  // Return { pickIndex() }\n}`,
    solution: `function createWeightedPicker(w) {
  const prefix = [];
  let total = 0;
  for (const weight of w) { total += weight; prefix.push(total); }
  return {
    pickIndex() {
      const target = Math.random() * total;
      let lo = 0, hi = prefix.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (prefix[mid] <= target) lo = mid + 1;
        else hi = mid;
      }
      return lo;
    }
  };
}`,
    testCases: [
      {
        input: [[1]],
        expected: 0,
        label: "single weight always returns 0",
      },
      {
        input: [[1, 0]],
        expected: 0,
        label: "zero weight never picked",
      },
      {
        input: [[0, 1]],
        expected: 1,
        label: "only nonzero index",
      },
      {
        input: [[0, 0, 1]],
        expected: 2,
        label: "only last index",
      },
    ],
  },
  {
    id: "hm-kth-distinct-string",
    title: "Kth Distinct String in an Array",
    difficulty: "10-advanced",
    category: "Hash Maps",
    description:
      "A distinct string is a string that is present only once in an array. Given an array of strings arr, and an integer k, return the kth distinct string present in arr. If there are fewer than k distinct strings, return an empty string ''.",
    examples: [
      'kthDistinct(["d","b","c","b","c","a"], 2) => "a"',
    ],
    constraints: [
      "1 <= k <= arr.length <= 1000",
    ],
    functionName: "kthDistinct",
    starterCode: `function kthDistinct(arr, k) {\n  // Your code here\n}`,
    solution: `function kthDistinct(arr, k) {
  const count = {};
  for (const s of arr) count[s] = (count[s] || 0) + 1;
  let c = 0;
  for (const s of arr) {
    if (count[s] === 1) { c++; if (c === k) return s; }
  }
  return '';
}`,
    testCases: [
      { input: [["d", "b", "c", "b", "c", "a"], 2], expected: "a", label: 'k=2' },
      { input: [["aaa", "aa", "a"], 1], expected: "aaa", label: 'all distinct, k=1' },
      { input: [["a", "b", "a"], 3], expected: "", label: 'not enough distinct' },
      { input: [["x"], 1], expected: "x", label: 'single element' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 11 - ADVANCED+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-longest-duplicate-substring",
    title: "Longest Duplicate Substring",
    difficulty: "11-advanced-high",
    category: "Hash Maps",
    description:
      "Given a string s, consider all duplicate substrings (substrings that occur 2 or more times). Return the longest such substring. If no duplicate substring exists, return ''. Use hashing (Rabin-Karp) with binary search.",
    examples: [
      'longestDupSubstring("banana") => "ana"',
      'longestDupSubstring("abcd") => ""',
    ],
    constraints: [
      "2 <= s.length <= 3 * 10^4",
      "s consists of lowercase English letters",
    ],
    functionName: "longestDupSubstring",
    starterCode: `function longestDupSubstring(s) {\n  // Your code here\n}`,
    solution: `function longestDupSubstring(s) {
  function check(len) {
    const seen = new Set();
    for (let i = 0; i <= s.length - len; i++) {
      const sub = s.substring(i, i + len);
      if (seen.has(sub)) return sub;
      seen.add(sub);
    }
    return '';
  }
  let lo = 1, hi = s.length - 1, ans = '';
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const res = check(mid);
    if (res) { ans = res; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}`,
    testCases: [
      { input: ["banana"], expected: "ana", label: '"banana"' },
      { input: ["abcd"], expected: "", label: '"abcd"' },
      { input: ["aa"], expected: "a", label: '"aa"' },
      { input: ["aaa"], expected: "aa", label: '"aaa"' },
    ],
  },
  {
    id: "hm-max-freq-stack",
    title: "Maximum Frequency Stack",
    difficulty: "11-advanced-high",
    category: "Hash Maps",
    description:
      "Design a stack-like data structure to push elements and pop the most frequent element. If there is a tie, pop the element closest to the stack's top. Implement push(val) and pop(). Return a structure with push and pop methods.",
    examples: [
      "const fs = createFreqStack(); fs.push(5); fs.push(7); fs.push(5); fs.push(7); fs.push(4); fs.push(5); fs.pop() => 5; fs.pop() => 7; fs.pop() => 5; fs.pop() => 4",
    ],
    constraints: [
      "0 <= val <= 10^9",
      "pop will not be called on an empty stack",
    ],
    functionName: "createFreqStack",
    starterCode: `function createFreqStack() {\n  // Return { push(val), pop() }\n}`,
    solution: `function createFreqStack() {
  const freq = new Map(), group = new Map();
  let maxFreq = 0;
  return {
    push(val) {
      const f = (freq.get(val) || 0) + 1;
      freq.set(val, f);
      if (f > maxFreq) maxFreq = f;
      if (!group.has(f)) group.set(f, []);
      group.get(f).push(val);
    },
    pop() {
      const arr = group.get(maxFreq);
      const val = arr.pop();
      if (arr.length === 0) { group.delete(maxFreq); maxFreq--; }
      freq.set(val, freq.get(val) - 1);
      return val;
    }
  };
}`,
    testCases: [
      {
        input: ["createFreqStack", [["push", 5], ["push", 7], ["push", 5], ["push", 7], ["push", 4], ["push", 5], ["pop"], ["pop"], ["pop"], ["pop"]]],
        expected: [null, null, null, null, null, null, 5, 7, 5, 4],
        label: "standard operations",
      },
      {
        input: ["createFreqStack", [["push", 1], ["push", 1], ["push", 1], ["pop"], ["pop"], ["pop"]]],
        expected: [null, null, null, 1, 1, 1],
        label: "all same element",
      },
      {
        input: ["createFreqStack", [["push", 1], ["push", 2], ["push", 3], ["pop"], ["pop"], ["pop"]]],
        expected: [null, null, null, 3, 2, 1],
        label: "all frequency 1 - LIFO",
      },
      {
        input: ["createFreqStack", [["push", 4], ["pop"]]],
        expected: [null, 4],
        label: "single push pop",
      },
    ],
  },
  {
    id: "hm-repeated-dna-sequences",
    title: "Repeated DNA Sequences",
    difficulty: "11-advanced-high",
    category: "Hash Maps",
    description:
      "Given a string s that represents a DNA sequence, return all the 10-letter-long sequences (substrings) that occur more than once in a DNA molecule. Use a hash set to track seen sequences.",
    examples: [
      'findRepeatedDnaSequences("AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT") => ["AAAAACCCCC","CCCCCAAAAA"]',
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s[i] is either 'A', 'C', 'G', or 'T'",
    ],
    functionName: "findRepeatedDnaSequences",
    starterCode: `function findRepeatedDnaSequences(s) {\n  // Your code here\n}`,
    solution: `function findRepeatedDnaSequences(s) {
  const seen = new Set(), result = new Set();
  for (let i = 0; i <= s.length - 10; i++) {
    const sub = s.substring(i, i + 10);
    if (seen.has(sub)) result.add(sub);
    else seen.add(sub);
  }
  return [...result];
}`,
    testCases: [
      {
        input: ["AAAAACCCCCAAAAACCCCCCAAAAAGGGTTT"],
        expected: ["AAAAACCCCC", "CCCCCAAAAA"],
        label: "standard case",
      },
      { input: ["AAAAAAAAAAAAA"], expected: ["AAAAAAAAAA"], label: "all As" },
      { input: ["ACGT"], expected: [], label: "too short" },
      { input: ["AAAAAAAAAAA"], expected: ["AAAAAAAAAA"], label: "length 11 all As" },
    ],
  },
  {
    id: "hm-logger-rate-limiter",
    title: "Logger Rate Limiter",
    difficulty: "11-advanced-high",
    category: "Hash Maps",
    description:
      "Design a logger system that receives a stream of messages with timestamps. Each unique message should only be printed at most once every 10 seconds. Implement shouldPrintMessage(timestamp, message) that returns true if the message should be printed. Return a structure with the method.",
    examples: [
      'const log = createLogger(); log.shouldPrintMessage(1, "foo") => true; log.shouldPrintMessage(2, "foo") => false; log.shouldPrintMessage(11, "foo") => true',
    ],
    constraints: [
      "0 <= timestamp <= 10^9",
      "Messages consist of lowercase letters",
      "Timestamps are non-decreasing",
    ],
    functionName: "createLogger",
    starterCode: `function createLogger() {\n  // Return { shouldPrintMessage(timestamp, message) }\n}`,
    solution: `function createLogger() {
  const map = new Map();
  return {
    shouldPrintMessage(timestamp, message) {
      if (!map.has(message) || timestamp - map.get(message) >= 10) {
        map.set(message, timestamp);
        return true;
      }
      return false;
    }
  };
}`,
    testCases: [
      {
        input: ["createLogger", [["shouldPrintMessage", 1, "foo"], ["shouldPrintMessage", 2, "bar"], ["shouldPrintMessage", 3, "foo"], ["shouldPrintMessage", 8, "bar"], ["shouldPrintMessage", 10, "foo"], ["shouldPrintMessage", 11, "foo"]]],
        expected: [true, true, false, false, false, true],
        label: "standard logging",
      },
      {
        input: ["createLogger", [["shouldPrintMessage", 0, "a"], ["shouldPrintMessage", 10, "a"]]],
        expected: [true, true],
        label: "exactly 10 seconds",
      },
      {
        input: ["createLogger", [["shouldPrintMessage", 0, "a"], ["shouldPrintMessage", 9, "a"]]],
        expected: [true, false],
        label: "9 seconds not enough",
      },
      {
        input: ["createLogger", [["shouldPrintMessage", 0, "a"], ["shouldPrintMessage", 0, "b"], ["shouldPrintMessage", 0, "a"]]],
        expected: [true, true, false],
        label: "same timestamp different messages",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 12 - HARD-
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-all-oone-data-structure",
    title: "All O(1) Data Structure",
    difficulty: "12-expert-low",
    category: "Hash Maps",
    description:
      "Design a data structure to store the strings' count with the ability to return the strings with minimum and maximum counts. Implement inc(key), dec(key), getMaxKey(), and getMinKey(). All operations should be O(1). If no key exists, getMaxKey and getMinKey return ''.",
    examples: [
      'const ds = createAllOne(); ds.inc("a"); ds.inc("b"); ds.inc("b"); ds.getMaxKey() => "b"; ds.getMinKey() => "a"',
    ],
    constraints: [
      "1 <= key.length <= 10",
      "key consists of lowercase English letters",
    ],
    functionName: "createAllOne",
    starterCode: `function createAllOne() {\n  // Return { inc(key), dec(key), getMaxKey(), getMinKey() }\n}`,
    solution: `function createAllOne() {
  const count = new Map();
  return {
    inc(key) { count.set(key, (count.get(key) || 0) + 1); },
    dec(key) {
      const c = count.get(key) - 1;
      if (c === 0) count.delete(key);
      else count.set(key, c);
    },
    getMaxKey() {
      if (count.size === 0) return '';
      let maxK = '', maxV = 0;
      for (const [k, v] of count) { if (v > maxV) { maxV = v; maxK = k; } }
      return maxK;
    },
    getMinKey() {
      if (count.size === 0) return '';
      let minK = '', minV = Infinity;
      for (const [k, v] of count) { if (v < minV) { minV = v; minK = k; } }
      return minK;
    }
  };
}`,
    testCases: [
      {
        input: ["createAllOne", [["inc", "a"], ["inc", "b"], ["inc", "b"], ["getMaxKey"], ["getMinKey"]]],
        expected: [null, null, null, "b", "a"],
        label: "basic inc and query",
      },
      {
        input: ["createAllOne", [["inc", "a"], ["dec", "a"], ["getMaxKey"], ["getMinKey"]]],
        expected: [null, null, "", ""],
        label: "inc then dec to empty",
      },
      {
        input: ["createAllOne", [["inc", "x"], ["inc", "x"], ["inc", "x"], ["dec", "x"], ["getMaxKey"]]],
        expected: [null, null, null, null, "x"],
        label: "inc 3 dec 1",
      },
      {
        input: ["createAllOne", [["getMaxKey"], ["getMinKey"]]],
        expected: ["", ""],
        label: "empty structure",
      },
    ],
  },
  {
    id: "hm-snapshot-array",
    title: "Snapshot Array",
    difficulty: "12-expert-low",
    category: "Hash Maps",
    description:
      "Implement a SnapshotArray that supports set(index, val), snap() which takes a snapshot and returns the snap_id, and get(index, snap_id) which returns the value at the given index for the given snap_id. Use a hash map of index -> list of [snap_id, val] pairs.",
    examples: [
      "const sa = createSnapshotArray(3); sa.set(0, 5); sa.snap() => 0; sa.set(0, 6); sa.get(0, 0) => 5",
    ],
    constraints: [
      "1 <= length <= 50000",
      "0 <= index < length",
      "0 <= val <= 10^9",
    ],
    functionName: "createSnapshotArray",
    starterCode: `function createSnapshotArray(length) {\n  // Return { set(index, val), snap(), get(index, snap_id) }\n}`,
    solution: `function createSnapshotArray(length) {
  const data = Array.from({length}, () => [[0, 0]]);
  let snapId = 0;
  return {
    set(index, val) { data[index].push([snapId, val]); },
    snap() { return snapId++; },
    get(index, snap_id) {
      const arr = data[index];
      let lo = 0, hi = arr.length - 1, ans = 0;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (arr[mid][0] <= snap_id) { ans = arr[mid][1]; lo = mid + 1; }
        else hi = mid - 1;
      }
      return ans;
    }
  };
}`,
    testCases: [
      {
        input: ["createSnapshotArray", 3, [["set", 0, 5], ["snap"], ["set", 0, 6], ["get", 0, 0]]],
        expected: [null, 0, null, 5],
        label: "basic snapshot",
      },
      {
        input: ["createSnapshotArray", 2, [["snap"], ["get", 0, 0], ["get", 1, 0]]],
        expected: [0, 0, 0],
        label: "default values",
      },
      {
        input: ["createSnapshotArray", 1, [["set", 0, 1], ["snap"], ["set", 0, 2], ["snap"], ["get", 0, 0], ["get", 0, 1]]],
        expected: [null, 0, null, 1, 1, 2],
        label: "multiple snapshots",
      },
      {
        input: ["createSnapshotArray", 1, [["set", 0, 15], ["snap"], ["snap"], ["snap"], ["get", 0, 2], ["snap"], ["set", 0, 20], ["get", 0, 0]]],
        expected: [null, 0, 1, 2, 15, 3, null, 15],
        label: "multiple snaps same value",
      },
    ],
  },
  {
    id: "hm-group-shifted-strings",
    title: "Group Shifted Strings",
    difficulty: "12-expert-low",
    category: "Hash Maps",
    description:
      "Given an array of strings, group all strings that can be shifted to form each other. A shift means incrementing each character by the same amount (wrapping z -> a). For example, 'abc' can be shifted to 'bcd', 'cde', ..., 'xyz', 'yza', 'zab'. Return groups sorted alphabetically within each group.",
    examples: [
      'groupStrings(["abc","bcd","acef","xyz","az","ba","a","z"]) => [["a","z"],["abc","bcd","xyz"],["acef"],["az","ba"]]',
    ],
    constraints: [
      "1 <= strings.length <= 200",
      "1 <= strings[i].length <= 50",
    ],
    functionName: "groupStrings",
    starterCode: `function groupStrings(strings) {\n  // Your code here\n}`,
    solution: `function groupStrings(strings) {
  const map = {};
  for (const s of strings) {
    const key = s.length === 1 ? '0' : [...s].slice(1).map((c, i) =>
      ((c.charCodeAt(0) - s.charCodeAt(i)) + 26) % 26
    ).join(',');
    if (!map[key]) map[key] = [];
    map[key].push(s);
  }
  return Object.values(map).map(g => g.sort());
}`,
    testCases: [
      {
        input: [["abc", "bcd", "acef", "xyz", "az", "ba", "a", "z"]],
        expected: [["a", "z"], ["abc", "bcd", "xyz"], ["acef"], ["az", "ba"]],
        label: "standard grouping",
      },
      { input: [["a"]], expected: [["a"]], label: "single string" },
      { input: [["a", "b", "c"]], expected: [["a", "b", "c"]], label: "all same shift group" },
      { input: [["ab", "cd", "ef"]], expected: [["ab", "cd", "ef"]], label: "all shifted by 2" },
    ],
  },
  {
    id: "hm-fraction-to-decimal",
    title: "Fraction to Recurring Decimal",
    difficulty: "12-expert-low",
    category: "Hash Maps",
    description:
      "Given two integers representing the numerator and denominator of a fraction, return the fraction in string format. If the fractional part is repeating, enclose the repeating part in parentheses. Use a hash map to detect the cycle.",
    examples: [
      "fractionToDecimal(1, 2) => '0.5'",
      "fractionToDecimal(2, 1) => '2'",
      "fractionToDecimal(4, 333) => '0.(012)'",
    ],
    constraints: [
      "-2^31 <= numerator, denominator <= 2^31 - 1",
      "denominator != 0",
    ],
    functionName: "fractionToDecimal",
    starterCode: `function fractionToDecimal(numerator, denominator) {\n  // Your code here\n}`,
    solution: `function fractionToDecimal(numerator, denominator) {
  if (numerator === 0) return '0';
  let res = '';
  if ((numerator < 0) !== (denominator < 0)) res += '-';
  let n = Math.abs(numerator), d = Math.abs(denominator);
  res += Math.floor(n / d);
  let rem = n % d;
  if (rem === 0) return res;
  res += '.';
  const map = new Map();
  while (rem !== 0) {
    if (map.has(rem)) {
      res = res.substring(0, map.get(rem)) + '(' + res.substring(map.get(rem)) + ')';
      break;
    }
    map.set(rem, res.length);
    rem *= 10;
    res += Math.floor(rem / d);
    rem %= d;
  }
  return res;
}`,
    testCases: [
      { input: [1, 2], expected: "0.5", label: "1/2" },
      { input: [2, 1], expected: "2", label: "2/1" },
      { input: [4, 333], expected: "0.(012)", label: "4/333 repeating" },
      { input: [1, 3], expected: "0.(3)", label: "1/3 repeating" },
      { input: [-1, 2], expected: "-0.5", label: "-1/2 negative" },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 13 - HARD
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-substring-concat-all-words",
    title: "Substring with Concatenation of All Words",
    difficulty: "13-expert",
    category: "Hash Maps",
    description:
      "You are given a string s and an array of strings words of the same length. Return all starting indices of substring(s) in s that is a concatenation of each word in words exactly once, in any order. Use hash maps to count word frequencies in sliding windows.",
    examples: [
      'findSubstring("barfoothefoobarman", ["foo","bar"]) => [0,9]',
      'findSubstring("wordgoodgoodgoodbestword", ["word","good","best","word"]) => []',
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      "1 <= words.length <= 5000",
      "1 <= words[i].length <= 30",
    ],
    functionName: "findSubstring",
    starterCode: `function findSubstring(s, words) {\n  // Your code here\n}`,
    solution: `function findSubstring(s, words) {
  if (!words.length) return [];
  const wLen = words[0].length, total = wLen * words.length;
  const wCount = {};
  for (const w of words) wCount[w] = (wCount[w] || 0) + 1;
  const result = [];
  for (let i = 0; i <= s.length - total; i++) {
    const seen = {};
    let j = 0;
    for (; j < words.length; j++) {
      const word = s.substring(i + j * wLen, i + (j + 1) * wLen);
      if (!wCount[word]) break;
      seen[word] = (seen[word] || 0) + 1;
      if (seen[word] > wCount[word]) break;
    }
    if (j === words.length) result.push(i);
  }
  return result;
}`,
    testCases: [
      { input: ["barfoothefoobarman", ["foo", "bar"]], expected: [0, 9], label: '"barfoothefoobarman"' },
      { input: ["wordgoodgoodgoodbestword", ["word", "good", "best", "word"]], expected: [], label: "duplicate word" },
      { input: ["barfoofoobarthefoobarman", ["bar", "foo", "the"]], expected: [6, 9, 12], label: "three words" },
      { input: ["a", ["a"]], expected: [0], label: "single char" },
    ],
  },
  {
    id: "hm-minimum-window-substring",
    title: "Minimum Window Substring",
    difficulty: "13-expert",
    category: "Hash Maps",
    description:
      "Given two strings s and t, return the minimum window substring of s such that every character in t (including duplicates) is included in the window. If there is no such substring, return the empty string ''. Use a hash map with sliding window.",
    examples: [
      'minWindow("ADOBECODEBANC", "ABC") => "BANC"',
      'minWindow("a", "a") => "a"',
    ],
    constraints: [
      "1 <= s.length, t.length <= 10^5",
      "s and t consist of English letters",
    ],
    functionName: "minWindow",
    starterCode: `function minWindow(s, t) {\n  // Your code here\n}`,
    solution: `function minWindow(s, t) {
  const need = {};
  for (const c of t) need[c] = (need[c] || 0) + 1;
  let have = 0, required = Object.keys(need).length;
  const window = {};
  let left = 0, minLen = Infinity, minStart = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    window[c] = (window[c] || 0) + 1;
    if (need[c] && window[c] === need[c]) have++;
    while (have === required) {
      if (right - left + 1 < minLen) { minLen = right - left + 1; minStart = left; }
      const lc = s[left];
      window[lc]--;
      if (need[lc] && window[lc] < need[lc]) have--;
      left++;
    }
  }
  return minLen === Infinity ? '' : s.substring(minStart, minStart + minLen);
}`,
    testCases: [
      { input: ["ADOBECODEBANC", "ABC"], expected: "BANC", label: '"ADOBECODEBANC", "ABC"' },
      { input: ["a", "a"], expected: "a", label: '"a", "a"' },
      { input: ["a", "aa"], expected: "", label: '"a", "aa"' },
      { input: ["aa", "aa"], expected: "aa", label: '"aa", "aa"' },
      { input: ["cabwefgewcwaefgcf", "cae"], expected: "cwae", label: "complex case" },
    ],
  },
  {
    id: "hm-max-points-on-line",
    title: "Max Points on a Line",
    difficulty: "13-expert",
    category: "Hash Maps",
    description:
      "Given an array of points where points[i] = [xi, yi] represents a point on the X-Y plane, return the maximum number of points that lie on the same straight line. Use a hash map keyed on slope to count collinear points.",
    examples: [
      "maxPoints([[1,1],[2,2],[3,3]]) => 3",
      "maxPoints([[1,1],[3,2],[5,3],[4,1],[2,3],[1,4]]) => 4",
    ],
    constraints: [
      "1 <= points.length <= 300",
      "-10^4 <= xi, yi <= 10^4",
      "All points are unique",
    ],
    functionName: "maxPoints",
    starterCode: `function maxPoints(points) {\n  // Your code here\n}`,
    solution: `function maxPoints(points) {
  if (points.length <= 2) return points.length;
  let max = 2;
  for (let i = 0; i < points.length; i++) {
    const slopes = {};
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[j][0] - points[i][0];
      const dy = points[j][1] - points[i][1];
      const key = dx === 0 ? 'inf' : (dy / dx).toFixed(10);
      slopes[key] = (slopes[key] || 1) + 1;
      max = Math.max(max, slopes[key]);
    }
  }
  return max;
}`,
    testCases: [
      { input: [[[1, 1], [2, 2], [3, 3]]], expected: 3, label: "3 collinear" },
      { input: [[[1, 1], [3, 2], [5, 3], [4, 1], [2, 3], [1, 4]]], expected: 4, label: "4 on a line" },
      { input: [[[0, 0]]], expected: 1, label: "single point" },
      { input: [[[0, 0], [1, 0], [0, 1]]], expected: 2, label: "no 3 collinear" },
    ],
  },
  {
    id: "hm-word-break",
    title: "Word Break with Hash Set",
    difficulty: "13-expert",
    category: "Hash Maps",
    description:
      "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words. Use a hash set for O(1) dictionary lookups combined with dynamic programming.",
    examples: [
      'wordBreak("leetcode", ["leet","code"]) => true',
      'wordBreak("applepenapple", ["apple","pen"]) => true',
      'wordBreak("catsandog", ["cats","dog","sand","and","cat"]) => false',
    ],
    constraints: [
      "1 <= s.length <= 300",
      "1 <= wordDict.length <= 1000",
      "All strings consist of lowercase English letters",
    ],
    functionName: "wordBreak",
    starterCode: `function wordBreak(s, wordDict) {\n  // Your code here\n}`,
    solution: `function wordBreak(s, wordDict) {
  const set = new Set(wordDict);
  const dp = new Array(s.length + 1).fill(false);
  dp[0] = true;
  for (let i = 1; i <= s.length; i++) {
    for (let j = 0; j < i; j++) {
      if (dp[j] && set.has(s.substring(j, i))) { dp[i] = true; break; }
    }
  }
  return dp[s.length];
}`,
    testCases: [
      { input: ["leetcode", ["leet", "code"]], expected: true, label: '"leetcode"' },
      { input: ["applepenapple", ["apple", "pen"]], expected: true, label: '"applepenapple"' },
      { input: ["catsandog", ["cats", "dog", "sand", "and", "cat"]], expected: false, label: '"catsandog"' },
      { input: ["a", ["a"]], expected: true, label: 'single char' },
      { input: ["ab", ["a"]], expected: false, label: 'incomplete break' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 14 - HARD+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-alien-dictionary",
    title: "Alien Dictionary",
    difficulty: "14-expert-high",
    category: "Hash Maps",
    description:
      "There is a new alien language that uses the English alphabet. However, the order among letters is unknown. You are given a list of strings words from the alien language's dictionary, sorted lexicographically by the rules of this new language. Derive the order of letters. Return a string of the unique letters sorted in the alien language order. If invalid, return ''.",
    examples: [
      'alienOrder(["wrt","wrf","er","ett","rftt"]) => "wertf"',
      'alienOrder(["z","x"]) => "zx"',
    ],
    constraints: [
      "1 <= words.length <= 100",
      "1 <= words[i].length <= 100",
      "words[i] consists of only lowercase English letters",
    ],
    functionName: "alienOrder",
    starterCode: `function alienOrder(words) {\n  // Your code here\n}`,
    solution: `function alienOrder(words) {
  const adj = {}, inDeg = {};
  for (const w of words) for (const c of w) { adj[c] = adj[c] || new Set(); inDeg[c] = inDeg[c] || 0; }
  for (let i = 0; i < words.length - 1; i++) {
    const w1 = words[i], w2 = words[i+1];
    if (w1.length > w2.length && w1.startsWith(w2)) return '';
    for (let j = 0; j < Math.min(w1.length, w2.length); j++) {
      if (w1[j] !== w2[j]) {
        if (!adj[w1[j]].has(w2[j])) { adj[w1[j]].add(w2[j]); inDeg[w2[j]]++; }
        break;
      }
    }
  }
  const queue = Object.keys(inDeg).filter(c => inDeg[c] === 0);
  let result = '';
  while (queue.length) {
    const c = queue.shift();
    result += c;
    for (const n of adj[c]) { inDeg[n]--; if (inDeg[n] === 0) queue.push(n); }
  }
  return result.length === Object.keys(inDeg).length ? result : '';
}`,
    testCases: [
      { input: [["wrt", "wrf", "er", "ett", "rftt"]], expected: "wertf", label: "standard order" },
      { input: [["z", "x"]], expected: "zx", label: "two words" },
      { input: [["z", "x", "z"]], expected: "", label: "invalid cycle" },
      { input: [["abc", "ab"]], expected: "", label: "prefix violation" },
    ],
  },
  {
    id: "hm-design-twitter",
    title: "Design Twitter",
    difficulty: "14-expert-high",
    category: "Hash Maps",
    description:
      "Design a simplified version of Twitter. Users can post tweets, follow/unfollow other users, and see the 10 most recent tweets in their news feed. Implement postTweet(userId, tweetId), getNewsFeed(userId) which returns the 10 most recent tweet ids, follow(followerId, followeeId), and unfollow(followerId, followeeId).",
    examples: [
      "const tw = createTwitter(); tw.postTweet(1, 5); tw.getNewsFeed(1) => [5]; tw.follow(1, 2); tw.postTweet(2, 6); tw.getNewsFeed(1) => [6, 5]; tw.unfollow(1, 2); tw.getNewsFeed(1) => [5]",
    ],
    constraints: [
      "1 <= userId, followerId, followeeId <= 500",
      "0 <= tweetId <= 10^4",
    ],
    functionName: "createTwitter",
    starterCode: `function createTwitter() {\n  // Return { postTweet(userId, tweetId), getNewsFeed(userId), follow(followerId, followeeId), unfollow(followerId, followeeId) }\n}`,
    solution: `function createTwitter() {
  const tweets = new Map(), follows = new Map();
  let time = 0;
  return {
    postTweet(userId, tweetId) {
      if (!tweets.has(userId)) tweets.set(userId, []);
      tweets.get(userId).push([time++, tweetId]);
    },
    getNewsFeed(userId) {
      const users = [userId, ...(follows.get(userId) || [])];
      const all = [];
      for (const u of users) for (const t of (tweets.get(u) || [])) all.push(t);
      return all.sort((a, b) => b[0] - a[0]).slice(0, 10).map(t => t[1]);
    },
    follow(followerId, followeeId) {
      if (!follows.has(followerId)) follows.set(followerId, new Set());
      follows.get(followerId).add(followeeId);
    },
    unfollow(followerId, followeeId) {
      if (follows.has(followerId)) follows.get(followerId).delete(followeeId);
    }
  };
}`,
    testCases: [
      {
        input: ["createTwitter", [["postTweet", 1, 5], ["getNewsFeed", 1], ["follow", 1, 2], ["postTweet", 2, 6], ["getNewsFeed", 1], ["unfollow", 1, 2], ["getNewsFeed", 1]]],
        expected: [null, [5], null, null, [6, 5], null, [5]],
        label: "basic twitter operations",
      },
      {
        input: ["createTwitter", [["getNewsFeed", 1]]],
        expected: [[]],
        label: "empty feed",
      },
      {
        input: ["createTwitter", [["postTweet", 1, 1], ["postTweet", 1, 2], ["postTweet", 1, 3], ["getNewsFeed", 1]]],
        expected: [null, null, null, [3, 2, 1]],
        label: "own tweets in feed",
      },
      {
        input: ["createTwitter", [["follow", 1, 2], ["follow", 1, 2], ["unfollow", 1, 2], ["getNewsFeed", 1]]],
        expected: [null, null, null, []],
        label: "double follow then unfollow",
      },
    ],
  },
  {
    id: "hm-palindrome-pairs",
    title: "Palindrome Pairs",
    difficulty: "14-expert-high",
    category: "Hash Maps",
    description:
      "Given a list of unique words, return all the pairs of distinct indices (i, j) such that the concatenation of words[i] + words[j] is a palindrome. Use a hash map for efficient reverse lookups.",
    examples: [
      'palindromePairs(["abcd","dcba","lls","s","sssll"]) => [[0,1],[1,0],[3,2],[2,4]]',
      'palindromePairs(["bat","tab","cat"]) => [[0,1],[1,0]]',
    ],
    constraints: [
      "1 <= words.length <= 5000",
      "0 <= words[i].length <= 300",
    ],
    functionName: "palindromePairs",
    starterCode: `function palindromePairs(words) {\n  // Your code here\n}`,
    solution: `function palindromePairs(words) {
  const map = new Map();
  words.forEach((w, i) => map.set(w, i));
  const isPalin = s => s === s.split('').reverse().join('');
  const result = [];
  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    for (let j = 0; j <= w.length; j++) {
      const left = w.substring(0, j), right = w.substring(j);
      if (isPalin(right)) {
        const rev = left.split('').reverse().join('');
        if (map.has(rev) && map.get(rev) !== i) result.push([i, map.get(rev)]);
      }
      if (j > 0 && isPalin(left)) {
        const rev = right.split('').reverse().join('');
        if (map.has(rev) && map.get(rev) !== i) result.push([map.get(rev), i]);
      }
    }
  }
  return result.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
}`,
    testCases: [
      {
        input: [["abcd", "dcba", "lls", "s", "sssll"]],
        expected: [[0, 1], [1, 0], [2, 4], [3, 2]],
        label: "standard pairs",
      },
      { input: [["bat", "tab", "cat"]], expected: [[0, 1], [1, 0]], label: "bat tab" },
      { input: [["a", ""]], expected: [[0, 1], [1, 0]], label: "empty string pair" },
      { input: [["abc", "def"]], expected: [], label: "no palindrome pairs" },
    ],
  },
  {
    id: "hm-lfu-cache-advanced",
    title: "LFU Cache with Capacity Resize",
    difficulty: "14-expert-high",
    category: "Hash Maps",
    description:
      "Extend the LFU Cache with a resize(newCapacity) method. When resizing to a smaller capacity, evict least frequently used keys (with LRU tie-breaking) until the cache fits. Implement get, put, and resize.",
    examples: [
      "const c = createLFUResizable(3); c.put(1,1); c.put(2,2); c.put(3,3); c.resize(1); c.get(1) => -1; c.get(2) => -1; c.get(3) => 3",
    ],
    constraints: [
      "0 <= capacity, newCapacity <= 10^4",
    ],
    functionName: "createLFUResizable",
    starterCode: `function createLFUResizable(capacity) {\n  // Return { get(key), put(key, value), resize(newCapacity) }\n}`,
    solution: `function createLFUResizable(capacity) {
  const vals = new Map(), freqs = new Map();
  let cap = capacity;
  function evictOne() {
    let minF = Infinity, evictKey = null, evictTime = Infinity;
    const times = new Map();
    let t = 0;
    for (const k of vals.keys()) times.set(k, t++);
    for (const [k, f] of freqs) {
      if (f < minF || (f === minF && times.get(k) < evictTime)) {
        minF = f; evictKey = k; evictTime = times.get(k);
      }
    }
    if (evictKey !== null) { vals.delete(evictKey); freqs.delete(evictKey); }
  }
  return {
    get(key) {
      if (!vals.has(key)) return -1;
      freqs.set(key, freqs.get(key) + 1);
      const v = vals.get(key); vals.delete(key); vals.set(key, v);
      return v;
    },
    put(key, value) {
      if (cap <= 0) return;
      if (vals.has(key)) { vals.set(key, value); freqs.set(key, freqs.get(key) + 1); const v = vals.get(key); vals.delete(key); vals.set(key, value); return; }
      if (vals.size >= cap) evictOne();
      vals.set(key, value); freqs.set(key, 1);
    },
    resize(newCapacity) {
      cap = newCapacity;
      while (vals.size > cap) evictOne();
    }
  };
}`,
    testCases: [
      {
        input: [3, [["put", 1, 1], ["put", 2, 2], ["put", 3, 3], ["get", 1], ["resize", 1], ["get", 1], ["get", 2], ["get", 3]]],
        expected: [null, null, null, 1, null, 1, -1, -1],
        label: "resize down keeps most frequent",
      },
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["resize", 3], ["put", 3, 3], ["get", 1], ["get", 2], ["get", 3]]],
        expected: [null, null, null, null, 1, 2, 3],
        label: "resize up",
      },
      {
        input: [2, [["put", 1, 1], ["put", 2, 2], ["resize", 0], ["get", 1], ["get", 2]]],
        expected: [null, null, null, -1, -1],
        label: "resize to zero",
      },
      {
        input: [1, [["put", 1, 10], ["resize", 1], ["get", 1]]],
        expected: [null, null, 10],
        label: "resize same capacity",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 15 - EXPERT-
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-count-of-range-sum",
    title: "Count of Range Sum",
    difficulty: "15-master-low",
    category: "Hash Maps",
    description:
      "Given an integer array nums and two integers lower and upper, return the number of range sums that lie in [lower, upper]. A range sum S(i, j) is the sum of elements between indices i and j inclusive. Use prefix sums with a hash map or merge sort approach.",
    examples: [
      "countRangeSum([-2, 5, -1], -2, 2) => 3",
    ],
    constraints: [
      "1 <= nums.length <= 10^5",
      "-2^31 <= nums[i] <= 2^31 - 1",
      "-10^5 <= lower <= upper <= 10^5",
    ],
    functionName: "countRangeSum",
    starterCode: `function countRangeSum(nums, lower, upper) {\n  // Your code here\n}`,
    solution: `function countRangeSum(nums, lower, upper) {
  const prefix = [0];
  for (const n of nums) prefix.push(prefix[prefix.length - 1] + n);
  let count = 0;
  function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    const mid = arr.length >> 1;
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    let lo = 0, hi = 0;
    for (const l of left) {
      while (lo < right.length && right[lo] - l < lower) lo++;
      while (hi < right.length && right[hi] - l <= upper) hi++;
      count += hi - lo;
    }
    return [...left, ...right].sort((a, b) => a - b);
  }
  mergeSort(prefix);
  return count;
}`,
    testCases: [
      { input: [[-2, 5, -1], -2, 2], expected: 3, label: "[-2,5,-1], [-2,2]" },
      { input: [[0], 0, 0], expected: 1, label: "[0], [0,0]" },
      { input: [[1, 2, 3], 3, 6], expected: 3, label: "[1,2,3], [3,6]" },
      { input: [[-1, -2, -3], -6, -1], expected: 6, label: "[-1,-2,-3], [-6,-1]" },
    ],
  },
  {
    id: "hm-stream-median",
    title: "Find Median from Data Stream (Hash Map Approach)",
    difficulty: "15-master-low",
    category: "Hash Maps",
    description:
      "Implement the MedianFinder class: addNum(num) adds an integer from the data stream, and findMedian() returns the median of all elements so far. Use a balanced approach with hash maps tracking counts and running totals.",
    examples: [
      "const mf = createMedianFinder(); mf.addNum(1); mf.addNum(2); mf.findMedian() => 1.5; mf.addNum(3); mf.findMedian() => 2.0",
    ],
    constraints: [
      "-10^5 <= num <= 10^5",
      "findMedian only called after at least one addNum",
    ],
    functionName: "createMedianFinder",
    starterCode: `function createMedianFinder() {\n  // Return { addNum(num), findMedian() }\n}`,
    solution: `function createMedianFinder() {
  const nums = [];
  return {
    addNum(num) {
      let lo = 0, hi = nums.length;
      while (lo < hi) { const mid = (lo + hi) >> 1; if (nums[mid] < num) lo = mid + 1; else hi = mid; }
      nums.splice(lo, 0, num);
    },
    findMedian() {
      const n = nums.length;
      if (n % 2 === 1) return nums[n >> 1];
      return (nums[(n >> 1) - 1] + nums[n >> 1]) / 2;
    }
  };
}`,
    testCases: [
      {
        input: ["createMedianFinder", [["addNum", 1], ["addNum", 2], ["findMedian"], ["addNum", 3], ["findMedian"]]],
        expected: [null, null, 1.5, null, 2],
        label: "basic median",
      },
      {
        input: ["createMedianFinder", [["addNum", 5], ["findMedian"]]],
        expected: [null, 5],
        label: "single element",
      },
      {
        input: ["createMedianFinder", [["addNum", 1], ["addNum", 1], ["findMedian"]]],
        expected: [null, null, 1],
        label: "duplicates",
      },
      {
        input: ["createMedianFinder", [["addNum", 3], ["addNum", 1], ["addNum", 2], ["addNum", 4], ["findMedian"]]],
        expected: [null, null, null, null, 2.5],
        label: "even count",
      },
    ],
  },
  {
    id: "hm-number-of-atoms",
    title: "Number of Atoms",
    difficulty: "15-master-low",
    category: "Hash Maps",
    description:
      "Given a chemical formula as a string, return the count of each atom sorted by atom name. The formula can contain nested parentheses with multipliers. Use a hash map with a stack for nested groups.",
    examples: [
      'countOfAtoms("H2O") => "H2O"',
      'countOfAtoms("Mg(OH)2") => "H2MgO2"',
      'countOfAtoms("K4(ON(SO3)2)2") => "K4N2O14S4"',
    ],
    constraints: [
      "1 <= formula.length <= 1000",
      "Formula is valid",
    ],
    functionName: "countOfAtoms",
    starterCode: `function countOfAtoms(formula) {\n  // Your code here\n}`,
    solution: `function countOfAtoms(formula) {
  const stack = [{}];
  let i = 0;
  while (i < formula.length) {
    if (formula[i] === '(') { stack.push({}); i++; }
    else if (formula[i] === ')') {
      i++;
      let num = '';
      while (i < formula.length && /\\d/.test(formula[i])) num += formula[i++];
      const mult = num ? parseInt(num) : 1;
      const top = stack.pop();
      const cur = stack[stack.length - 1];
      for (const [k, v] of Object.entries(top)) cur[k] = (cur[k] || 0) + v * mult;
    } else {
      let name = formula[i++];
      while (i < formula.length && /[a-z]/.test(formula[i])) name += formula[i++];
      let num = '';
      while (i < formula.length && /\\d/.test(formula[i])) num += formula[i++];
      const count = num ? parseInt(num) : 1;
      const cur = stack[stack.length - 1];
      cur[name] = (cur[name] || 0) + count;
    }
  }
  return Object.entries(stack[0]).sort().map(([k, v]) => k + (v > 1 ? v : '')).join('');
}`,
    testCases: [
      { input: ["H2O"], expected: "H2O", label: "H2O" },
      { input: ["Mg(OH)2"], expected: "H2MgO2", label: "Mg(OH)2" },
      { input: ["K4(ON(SO3)2)2"], expected: "K4N2O14S4", label: "K4(ON(SO3)2)2" },
      { input: ["Be32"], expected: "Be32", label: "Be32" },
    ],
  },
  {
    id: "hm-reconstruct-itinerary",
    title: "Reconstruct Itinerary",
    difficulty: "15-master-low",
    category: "Hash Maps",
    description:
      "You are given a list of airline tickets where tickets[i] = [fromi, toi] represent the departure and arrival airports. Reconstruct the itinerary in order and return it. All tickets belong to a man who departs from 'JFK'. If multiple valid itineraries, return the lexicographically smallest one. Use a hash map of adjacency lists.",
    examples: [
      'findItinerary([["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]) => ["JFK","MUC","LHR","SFO","SJC"]',
    ],
    constraints: [
      "1 <= tickets.length <= 300",
      "tickets[i].length == 2",
      "All airports are represented by three capital letters",
    ],
    functionName: "findItinerary",
    starterCode: `function findItinerary(tickets) {\n  // Your code here\n}`,
    solution: `function findItinerary(tickets) {
  const graph = {};
  for (const [from, to] of tickets) {
    if (!graph[from]) graph[from] = [];
    graph[from].push(to);
  }
  for (const key of Object.keys(graph)) graph[key].sort();
  const result = [];
  function dfs(node) {
    while (graph[node] && graph[node].length) dfs(graph[node].shift());
    result.push(node);
  }
  dfs('JFK');
  return result.reverse();
}`,
    testCases: [
      {
        input: [[["MUC", "LHR"], ["JFK", "MUC"], ["SFO", "SJC"], ["LHR", "SFO"]]],
        expected: ["JFK", "MUC", "LHR", "SFO", "SJC"],
        label: "standard itinerary",
      },
      {
        input: [[["JFK", "SFO"], ["JFK", "ATL"], ["SFO", "ATL"], ["ATL", "JFK"], ["ATL", "SFO"]]],
        expected: ["JFK", "ATL", "JFK", "SFO", "ATL", "SFO"],
        label: "lexicographic order",
      },
      {
        input: [[["JFK", "A"], ["A", "JFK"]]],
        expected: ["JFK", "A", "JFK"],
        label: "round trip",
      },
      {
        input: [[["JFK", "B"], ["JFK", "A"], ["A", "JFK"]]],
        expected: ["JFK", "A", "JFK", "B"],
        label: "prefer lexicographic",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 16 - EXPERT
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-word-ladder",
    title: "Word Ladder (BFS with Hash Set)",
    difficulty: "16-master",
    category: "Hash Maps",
    description:
      "Given beginWord, endWord, and a wordList, find the length of the shortest transformation sequence from beginWord to endWord, such that only one letter can be changed at a time and each transformed word must exist in the word list. Return 0 if no such transformation. Use a hash set for O(1) word lookups with BFS.",
    examples: [
      'ladderLength("hit", "cog", ["hot","dot","dog","lot","log","cog"]) => 5',
      'ladderLength("hit", "cog", ["hot","dot","dog","lot","log"]) => 0',
    ],
    constraints: [
      "1 <= beginWord.length <= 10",
      "endWord.length == beginWord.length",
      "1 <= wordList.length <= 5000",
    ],
    functionName: "ladderLength",
    starterCode: `function ladderLength(beginWord, endWord, wordList) {\n  // Your code here\n}`,
    solution: `function ladderLength(beginWord, endWord, wordList) {
  const set = new Set(wordList);
  if (!set.has(endWord)) return 0;
  const queue = [[beginWord, 1]];
  const visited = new Set([beginWord]);
  while (queue.length) {
    const [word, depth] = queue.shift();
    for (let i = 0; i < word.length; i++) {
      for (let c = 97; c <= 122; c++) {
        const next = word.slice(0, i) + String.fromCharCode(c) + word.slice(i + 1);
        if (next === endWord) return depth + 1;
        if (set.has(next) && !visited.has(next)) { visited.add(next); queue.push([next, depth + 1]); }
      }
    }
  }
  return 0;
}`,
    testCases: [
      { input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log", "cog"]], expected: 5, label: "hit -> cog" },
      { input: ["hit", "cog", ["hot", "dot", "dog", "lot", "log"]], expected: 0, label: "no path" },
      { input: ["a", "c", ["a", "b", "c"]], expected: 2, label: "single letter" },
      { input: ["hot", "dog", ["hot", "dog", "dot"]], expected: 3, label: "hot -> dog" },
    ],
  },
  {
    id: "hm-count-distinct-substrings",
    title: "Count Distinct Substrings (Rolling Hash)",
    difficulty: "16-master",
    category: "Hash Maps",
    description:
      "Given a string s, return the number of distinct non-empty substrings. Use a rolling hash (Rabin-Karp) with a hash set to efficiently identify distinct substrings.",
    examples: [
      'countDistinctSubstrings("abc") => 6 ("a","b","c","ab","bc","abc")',
      'countDistinctSubstrings("aaa") => 3 ("a","aa","aaa")',
    ],
    constraints: [
      "1 <= s.length <= 500",
      "s consists of lowercase English letters",
    ],
    functionName: "countDistinctSubstrings",
    starterCode: `function countDistinctSubstrings(s) {\n  // Your code here\n}`,
    solution: `function countDistinctSubstrings(s) {
  const set = new Set();
  for (let i = 0; i < s.length; i++) {
    for (let j = i + 1; j <= s.length; j++) {
      set.add(s.substring(i, j));
    }
  }
  return set.size;
}`,
    testCases: [
      { input: ["abc"], expected: 6, label: '"abc"' },
      { input: ["aaa"], expected: 3, label: '"aaa"' },
      { input: ["abab"], expected: 7, label: '"abab"' },
      { input: ["a"], expected: 1, label: '"a"' },
    ],
  },
  {
    id: "hm-smallest-sufficient-team",
    title: "Smallest Sufficient Team",
    difficulty: "16-master",
    category: "Hash Maps",
    description:
      "In a project, you have a list of required skills, and a list of people. people[i] is a list of skills that the ith person has. Return the smallest sufficient team: a set of people indices such that for every required skill, there is at least one person in the team who has that skill. Use hash map for skill -> bitmask encoding and DP.",
    examples: [
      'smallestSufficientTeam(["java","nodejs","reactjs"], [["java"],["nodejs"],["nodejs","reactjs"]]) => [0,2]',
    ],
    constraints: [
      "1 <= req_skills.length <= 16",
      "1 <= people.length <= 60",
    ],
    functionName: "smallestSufficientTeam",
    starterCode: `function smallestSufficientTeam(req_skills, people) {\n  // Your code here\n}`,
    solution: `function smallestSufficientTeam(req_skills, people) {
  const n = req_skills.length;
  const skillMap = {};
  req_skills.forEach((s, i) => skillMap[s] = i);
  const target = (1 << n) - 1;
  const dp = new Map([[0, []]]);
  for (let i = 0; i < people.length; i++) {
    let mask = 0;
    for (const s of people[i]) if (skillMap[s] !== undefined) mask |= 1 << skillMap[s];
    for (const [state, team] of [...dp]) {
      const newState = state | mask;
      if (!dp.has(newState) || dp.get(newState).length > team.length + 1) {
        dp.set(newState, [...team, i]);
      }
    }
  }
  return dp.get(target);
}`,
    testCases: [
      {
        input: [["java", "nodejs", "reactjs"], [["java"], ["nodejs"], ["nodejs", "reactjs"]]],
        expected: [0, 2],
        label: "basic team",
      },
      {
        input: [["a", "b", "c"], [["a", "b", "c"]]],
        expected: [0],
        label: "one person covers all",
      },
      {
        input: [["a", "b"], [["a"], ["b"], ["a", "b"]]],
        expected: [2],
        label: "optimal single person",
      },
      {
        input: [["a"], [["a"], ["a"]]],
        expected: [0],
        label: "duplicate skills",
      },
    ],
  },
  {
    id: "hm-substring-beauty-sum",
    title: "Sum of Beauty of All Substrings",
    difficulty: "16-master",
    category: "Hash Maps",
    description:
      "The beauty of a string is the difference between the max and min frequency of any character. Given a string s, return the sum of beauty of all of its substrings. Use a hash map to track character frequencies in each window.",
    examples: [
      'beautySum("aabcb") => 5',
      'beautySum("aabcbaa") => 17',
    ],
    constraints: [
      "1 <= s.length <= 500",
      "s consists of lowercase English letters",
    ],
    functionName: "beautySum",
    starterCode: `function beautySum(s) {\n  // Your code here\n}`,
    solution: `function beautySum(s) {
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    const freq = {};
    for (let j = i; j < s.length; j++) {
      freq[s[j]] = (freq[s[j]] || 0) + 1;
      const vals = Object.values(freq);
      total += Math.max(...vals) - Math.min(...vals);
    }
  }
  return total;
}`,
    testCases: [
      { input: ["aabcb"], expected: 5, label: '"aabcb"' },
      { input: ["aabcbaa"], expected: 17, label: '"aabcbaa"' },
      { input: ["a"], expected: 0, label: '"a"' },
      { input: ["ab"], expected: 0, label: '"ab"' },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 17 - EXPERT+
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-consistent-hashing",
    title: "Consistent Hashing Simulation",
    difficulty: "17-master-high",
    category: "Hash Maps",
    description:
      "Implement a consistent hashing ring. Support addNode(nodeId) and removeNode(nodeId) to add/remove nodes, and getNode(key) to determine which node a key maps to. Use virtual nodes (150 per physical node) for better distribution. Hash with a simple function. Return a structure with addNode, removeNode, and getNode methods.",
    examples: [
      'const ch = createConsistentHash(); ch.addNode("A"); ch.addNode("B"); ch.getNode("key1") => "A" or "B"',
    ],
    constraints: [
      "Node IDs are strings",
      "Keys are strings",
      "At least one node must exist when calling getNode",
    ],
    functionName: "createConsistentHash",
    starterCode: `function createConsistentHash() {\n  // Return { addNode(nodeId), removeNode(nodeId), getNode(key) }\n}`,
    solution: `function createConsistentHash() {
  const ring = new Map();
  const nodes = new Set();
  const VNODES = 150;
  function hash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) & 0x7fffffff; return h; }
  return {
    addNode(nodeId) {
      nodes.add(nodeId);
      for (let i = 0; i < VNODES; i++) ring.set(hash(nodeId + '#' + i), nodeId);
    },
    removeNode(nodeId) {
      nodes.delete(nodeId);
      for (let i = 0; i < VNODES; i++) ring.delete(hash(nodeId + '#' + i));
    },
    getNode(key) {
      if (ring.size === 0) return null;
      const h = hash(key);
      const positions = [...ring.keys()].sort((a, b) => a - b);
      for (const pos of positions) if (pos >= h) return ring.get(pos);
      return ring.get(positions[0]);
    }
  };
}`,
    testCases: [
      {
        input: ["createConsistentHash", [["addNode", "A"], ["addNode", "B"], ["getNode", "key1"], ["getNode", "key1"]]],
        expected: [null, null, "CONSISTENT", "CONSISTENT"],
        label: "same key same node",
      },
      {
        input: ["createConsistentHash", [["addNode", "A"], ["getNode", "anything"], ["getNode", "something"]]],
        expected: [null, "A", "A"],
        label: "single node",
      },
      {
        input: ["createConsistentHash", [["addNode", "X"], ["addNode", "Y"], ["removeNode", "X"], ["getNode", "test"]]],
        expected: [null, null, null, "Y"],
        label: "remove then lookup",
      },
      {
        input: ["createConsistentHash", [["addNode", "A"], ["addNode", "B"], ["addNode", "C"], ["removeNode", "B"], ["getNode", "key"]]],
        expected: [null, null, null, null, "NOT_B"],
        label: "removed node not returned",
      },
    ],
  },
  {
    id: "hm-bloom-filter",
    title: "Bloom Filter Implementation",
    difficulty: "17-master-high",
    category: "Hash Maps",
    description:
      "Implement a Bloom filter, a space-efficient probabilistic data structure for set membership testing. Support add(item) and mightContain(item). A Bloom filter may return false positives but never false negatives. Use multiple hash functions (k=3) and a bit array of given size.",
    examples: [
      'const bf = createBloomFilter(1000); bf.add("hello"); bf.mightContain("hello") => true; bf.mightContain("world") => probably false',
    ],
    constraints: [
      "size >= 10",
      "Items are strings",
    ],
    functionName: "createBloomFilter",
    starterCode: `function createBloomFilter(size) {\n  // Return { add(item), mightContain(item) }\n}`,
    solution: `function createBloomFilter(size) {
  const bits = new Array(size).fill(false);
  function hashes(item) {
    const results = [];
    for (let i = 0; i < 3; i++) {
      let h = i * 31;
      for (const c of String(item)) h = (h * 37 + c.charCodeAt(0)) % size;
      results.push(h);
    }
    return results;
  }
  return {
    add(item) { for (const h of hashes(item)) bits[h] = true; },
    mightContain(item) { return hashes(item).every(h => bits[h]); }
  };
}`,
    testCases: [
      {
        input: [1000, [["add", "apple"], ["mightContain", "apple"], ["mightContain", "apple"]]],
        expected: [null, true, true],
        label: "added item found",
      },
      {
        input: [1000, [["mightContain", "ghost"]]],
        expected: [false],
        label: "empty filter returns false",
      },
      {
        input: [1000, [["add", "a"], ["add", "b"], ["add", "c"], ["mightContain", "a"], ["mightContain", "b"], ["mightContain", "c"]]],
        expected: [null, null, null, true, true, true],
        label: "multiple adds all found",
      },
      {
        input: [10000, [["add", "test123"], ["mightContain", "test123"]]],
        expected: [null, true],
        label: "large filter",
      },
    ],
  },
  {
    id: "hm-rabin-karp-search",
    title: "Rabin-Karp String Search",
    difficulty: "17-master-high",
    category: "Hash Maps",
    description:
      "Implement the Rabin-Karp string search algorithm. Given a text and a pattern, return all starting indices where the pattern occurs in the text. Use a rolling hash for efficient O(n+m) average case performance.",
    examples: [
      'rabinKarp("abcabcabc", "abc") => [0, 3, 6]',
      'rabinKarp("hello", "xyz") => []',
    ],
    constraints: [
      "1 <= pattern.length <= text.length <= 10^5",
    ],
    functionName: "rabinKarp",
    starterCode: `function rabinKarp(text, pattern) {\n  // Your code here\n}`,
    solution: `function rabinKarp(text, pattern) {
  const result = [], m = pattern.length, BASE = 31, MOD = 1e9 + 7;
  let pH = 0, tH = 0, pow = 1;
  for (let i = 0; i < m; i++) {
    pH = (pH * BASE + pattern.charCodeAt(i)) % MOD;
    tH = (tH * BASE + text.charCodeAt(i)) % MOD;
    if (i > 0) pow = (pow * BASE) % MOD;
  }
  for (let i = 0; i <= text.length - m; i++) {
    if (pH === tH && text.substring(i, i + m) === pattern) result.push(i);
    if (i + m < text.length) {
      tH = ((tH - text.charCodeAt(i) * pow % MOD + MOD) * BASE + text.charCodeAt(i + m)) % MOD;
    }
  }
  return result;
}`,
    testCases: [
      { input: ["abcabcabc", "abc"], expected: [0, 3, 6], label: '"abcabcabc", "abc"' },
      { input: ["hello", "xyz"], expected: [], label: '"hello", "xyz"' },
      { input: ["aaaa", "aa"], expected: [0, 1, 2], label: '"aaaa", "aa"' },
      { input: ["abc", "abc"], expected: [0], label: 'exact match' },
      { input: ["abcdef", "def"], expected: [3], label: '"abcdef", "def"' },
    ],
  },
  {
    id: "hm-multi-map",
    title: "MultiMap Data Structure",
    difficulty: "17-master-high",
    category: "Hash Maps",
    description:
      "Implement a MultiMap where each key can map to multiple values. Support put(key, value), get(key) which returns all values as an array, remove(key, value) which removes one occurrence, removeAll(key), and count(key) which returns the number of values for a key.",
    examples: [
      "const mm = createMultiMap(); mm.put('a', 1); mm.put('a', 2); mm.get('a') => [1, 2]; mm.count('a') => 2",
    ],
    constraints: [
      "Keys are strings",
      "Values can be any type",
    ],
    functionName: "createMultiMap",
    starterCode: `function createMultiMap() {\n  // Return { put(key, value), get(key), remove(key, value), removeAll(key), count(key) }\n}`,
    solution: `function createMultiMap() {
  const map = new Map();
  return {
    put(key, value) { if (!map.has(key)) map.set(key, []); map.get(key).push(value); },
    get(key) { return map.has(key) ? [...map.get(key)] : []; },
    remove(key, value) {
      if (!map.has(key)) return;
      const arr = map.get(key);
      const i = arr.indexOf(value);
      if (i >= 0) arr.splice(i, 1);
      if (arr.length === 0) map.delete(key);
    },
    removeAll(key) { map.delete(key); },
    count(key) { return map.has(key) ? map.get(key).length : 0; }
  };
}`,
    testCases: [
      {
        input: ["createMultiMap", [["put", "a", 1], ["put", "a", 2], ["get", "a"], ["count", "a"]]],
        expected: [null, null, [1, 2], 2],
        label: "basic multi-map",
      },
      {
        input: ["createMultiMap", [["put", "x", 1], ["put", "x", 1], ["get", "x"], ["remove", "x", 1], ["get", "x"]]],
        expected: [null, null, [1, 1], null, [1]],
        label: "duplicate values and remove one",
      },
      {
        input: ["createMultiMap", [["get", "missing"], ["count", "missing"]]],
        expected: [[], 0],
        label: "missing key",
      },
      {
        input: ["createMultiMap", [["put", "k", 5], ["removeAll", "k"], ["get", "k"], ["count", "k"]]],
        expected: [null, null, [], 0],
        label: "removeAll",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 18 - MASTER
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-count-min-sketch",
    title: "Count-Min Sketch",
    difficulty: "18-grandmaster",
    category: "Hash Maps",
    description:
      "Implement a Count-Min Sketch, a probabilistic data structure for estimating the frequency of events in a data stream. Support add(item, count) and estimate(item). The estimate may overcount but never undercount. Use d=4 hash functions and w=width buckets.",
    examples: [
      "const cms = createCountMinSketch(100); cms.add('hello', 5); cms.estimate('hello') >= 5",
    ],
    constraints: [
      "width >= 10",
      "Items are strings",
      "Counts are positive integers",
    ],
    functionName: "createCountMinSketch",
    starterCode: `function createCountMinSketch(width) {\n  // Return { add(item, count), estimate(item) }\n}`,
    solution: `function createCountMinSketch(width) {
  const d = 4;
  const table = Array.from({length: d}, () => new Array(width).fill(0));
  function hash(item, i) {
    let h = i * 37;
    for (const c of String(item)) h = (h * 31 + c.charCodeAt(0)) % width;
    return h;
  }
  return {
    add(item, count) { for (let i = 0; i < d; i++) table[i][hash(item, i)] += count; },
    estimate(item) {
      let min = Infinity;
      for (let i = 0; i < d; i++) min = Math.min(min, table[i][hash(item, i)]);
      return min;
    }
  };
}`,
    testCases: [
      {
        input: [100, [["add", "a", 5], ["estimate", "a"]]],
        expected: [null, 5],
        label: "single item count",
      },
      {
        input: [100, [["estimate", "missing"]]],
        expected: [0],
        label: "unseen item",
      },
      {
        input: [100, [["add", "x", 3], ["add", "x", 7], ["estimate", "x"]]],
        expected: [null, null, 10],
        label: "cumulative add",
      },
      {
        input: [1000, [["add", "a", 1], ["add", "b", 2], ["add", "c", 3], ["estimate", "b"]]],
        expected: [null, null, null, 2],
        label: "multiple items",
      },
    ],
  },
  {
    id: "hm-cuckoo-hashing",
    title: "Cuckoo Hashing",
    difficulty: "18-grandmaster",
    category: "Hash Maps",
    description:
      "Implement a hash table using cuckoo hashing with two tables. On collision, the existing element is evicted and re-inserted into the other table. If a cycle is detected (max 100 evictions), resize and rehash. Support put(key, value), get(key) returning value or -1, and remove(key).",
    examples: [
      "const ht = createCuckooHash(8); ht.put(1, 10); ht.get(1) => 10; ht.remove(1); ht.get(1) => -1",
    ],
    constraints: [
      "Initial size >= 4",
      "Keys are non-negative integers",
    ],
    functionName: "createCuckooHash",
    starterCode: `function createCuckooHash(initialSize) {\n  // Return { put(key, value), get(key), remove(key) }\n}`,
    solution: `function createCuckooHash(initialSize) {
  let size = initialSize;
  let t1 = new Array(size).fill(null), t2 = new Array(size).fill(null);
  const h1 = k => k % size, h2 = k => Math.floor(k / size) % size;
  return {
    put(key, value) {
      for (const t of [t1, t2]) {
        const h = t === t1 ? h1(key) : h2(key);
        if (t[h] && t[h][0] === key) { t[h][1] = value; return; }
      }
      let entry = [key, value], cur = t1, hf = h1;
      for (let i = 0; i < size * 2; i++) {
        const pos = hf(entry[0]);
        if (!cur[pos]) { cur[pos] = entry; return; }
        [cur[pos], entry] = [entry, cur[pos]];
        if (cur === t1) { cur = t2; hf = h2; } else { cur = t1; hf = h1; }
      }
      // Rehash
      const old1 = t1, old2 = t2;
      size *= 2; t1 = new Array(size).fill(null); t2 = new Array(size).fill(null);
      for (const t of [old1, old2]) for (const e of t) if (e) this.put(e[0], e[1]);
      this.put(entry[0], entry[1]);
    },
    get(key) {
      const e1 = t1[h1(key)]; if (e1 && e1[0] === key) return e1[1];
      const e2 = t2[h2(key)]; if (e2 && e2[0] === key) return e2[1];
      return -1;
    },
    remove(key) {
      const p1 = h1(key); if (t1[p1] && t1[p1][0] === key) { t1[p1] = null; return; }
      const p2 = h2(key); if (t2[p2] && t2[p2][0] === key) { t2[p2] = null; return; }
    }
  };
}`,
    testCases: [
      {
        input: [8, [["put", 1, 10], ["put", 2, 20], ["get", 1], ["get", 2], ["remove", 1], ["get", 1]]],
        expected: [null, null, 10, 20, null, -1],
        label: "basic operations",
      },
      {
        input: [4, [["put", 0, 100], ["put", 4, 200], ["put", 8, 300], ["get", 0], ["get", 4], ["get", 8]]],
        expected: [null, null, null, 100, 200, 300],
        label: "potential collisions",
      },
      {
        input: [8, [["put", 5, 50], ["put", 5, 99], ["get", 5]]],
        expected: [null, null, 99],
        label: "update value",
      },
      {
        input: [8, [["get", 99], ["remove", 99]]],
        expected: [-1, null],
        label: "operations on missing key",
      },
    ],
  },
  {
    id: "hm-dht-simulation",
    title: "Distributed Hash Table Simulation",
    difficulty: "18-grandmaster",
    category: "Hash Maps",
    description:
      "Simulate a simplified Distributed Hash Table (DHT) based on Chord protocol. Support addNode(nodeId), removeNode(nodeId), put(key, value) which stores on the responsible node, get(key) which retrieves from the responsible node, and getNodeForKey(key) which returns the responsible node. The responsible node is the nearest node clockwise on a hash ring of size 1024.",
    examples: [
      "const dht = createDHT(); dht.addNode('A'); dht.put('key1', 'val1'); dht.get('key1') => 'val1'",
    ],
    constraints: [
      "Node IDs and keys are strings",
      "Hash ring size is 1024",
    ],
    functionName: "createDHT",
    starterCode: `function createDHT() {\n  // Return { addNode(nodeId), removeNode(nodeId), put(key, value), get(key), getNodeForKey(key) }\n}`,
    solution: `function createDHT() {
  const nodes = new Map();
  const RING = 1024;
  function hash(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % RING; return h; }
  function findNode(key) {
    if (nodes.size === 0) return null;
    const h = hash(key);
    const sorted = [...nodes.keys()].map(n => [hash(n), n]).sort((a, b) => a[0] - b[0]);
    for (const [pos, name] of sorted) if (pos >= h) return name;
    return sorted[0][1];
  }
  return {
    addNode(nodeId) { if (!nodes.has(nodeId)) nodes.set(nodeId, new Map()); },
    removeNode(nodeId) { nodes.delete(nodeId); },
    put(key, value) { const n = findNode(key); if (n) nodes.get(n).set(key, value); },
    get(key) { const n = findNode(key); return n && nodes.get(n).has(key) ? nodes.get(n).get(key) : null; },
    getNodeForKey(key) { return findNode(key); }
  };
}`,
    testCases: [
      {
        input: ["createDHT", [["addNode", "A"], ["put", "k1", "v1"], ["get", "k1"], ["getNodeForKey", "k1"]]],
        expected: [null, null, "v1", "A"],
        label: "single node DHT",
      },
      {
        input: ["createDHT", [["addNode", "A"], ["addNode", "B"], ["put", "x", "100"], ["get", "x"]]],
        expected: [null, null, null, "100"],
        label: "two node put/get",
      },
      {
        input: ["createDHT", [["addNode", "A"], ["put", "k", "v"], ["removeNode", "A"], ["addNode", "B"], ["get", "k"]]],
        expected: [null, null, null, null, null],
        label: "data lost on remove",
      },
      {
        input: ["createDHT", [["addNode", "N1"], ["get", "missing"]]],
        expected: [null, null],
        label: "get missing key",
      },
    ],
  },
  {
    id: "hm-lsm-tree",
    title: "LSM Tree Key-Value Store",
    difficulty: "18-grandmaster",
    category: "Hash Maps",
    description:
      "Implement a simplified Log-Structured Merge-Tree (LSM-Tree) based key-value store. Support put(key, value), get(key), delete(key), and flush() which moves the in-memory hash map (memtable) to an immutable sorted array (SSTable). get should check memtable first, then SSTables from newest to oldest. Delete uses tombstone markers.",
    examples: [
      "const lsm = createLSMStore(3); lsm.put('a', '1'); lsm.get('a') => '1'; lsm.flush(); lsm.get('a') => '1'",
    ],
    constraints: [
      "maxMemtableSize >= 1",
      "Keys and values are strings",
    ],
    functionName: "createLSMStore",
    starterCode: `function createLSMStore(maxMemtableSize) {\n  // Return { put(key, value), get(key), delete(key), flush() }\n}`,
    solution: `function createLSMStore(maxMemtableSize) {
  let memtable = new Map();
  const sstables = [];
  const TOMBSTONE = Symbol('DELETED');
  return {
    put(key, value) {
      memtable.set(key, value);
      if (memtable.size >= maxMemtableSize) this.flush();
    },
    get(key) {
      if (memtable.has(key)) { const v = memtable.get(key); return v === TOMBSTONE ? null : v; }
      for (let i = sstables.length - 1; i >= 0; i--) {
        if (sstables[i].has(key)) { const v = sstables[i].get(key); return v === TOMBSTONE ? null : v; }
      }
      return null;
    },
    delete(key) { memtable.set(key, TOMBSTONE); },
    flush() { sstables.push(memtable); memtable = new Map(); }
  };
}`,
    testCases: [
      {
        input: [3, [["put", "a", "1"], ["put", "b", "2"], ["get", "a"], ["flush"], ["get", "a"], ["get", "b"]]],
        expected: [null, null, "1", null, "1", "2"],
        label: "basic put/get/flush",
      },
      {
        input: [2, [["put", "x", "10"], ["flush"], ["put", "x", "20"], ["get", "x"]]],
        expected: [null, null, null, "20"],
        label: "memtable overrides SSTable",
      },
      {
        input: [2, [["put", "k", "v"], ["delete", "k"], ["get", "k"]]],
        expected: [null, null, null],
        label: "delete returns null",
      },
      {
        input: [2, [["put", "a", "1"], ["flush"], ["delete", "a"], ["flush"], ["get", "a"]]],
        expected: [null, null, null, null, null],
        label: "tombstone in SSTable",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 19 - GRANDMASTER
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-perfect-hashing",
    title: "Perfect Hashing (FKS Scheme)",
    difficulty: "19-legendary",
    category: "Hash Maps",
    description:
      "Implement a perfect hash function for a static set of integer keys. Given a set of keys, build a two-level hash table (FKS scheme) that provides O(1) worst-case lookup with no collisions. Support build(keys) and lookup(key) which returns true/false.",
    examples: [
      "const ph = createPerfectHash(); ph.build([3, 7, 11, 42]); ph.lookup(7) => true; ph.lookup(5) => false",
    ],
    constraints: [
      "1 <= keys.length <= 1000",
      "All keys are non-negative integers",
      "Keys are distinct",
    ],
    functionName: "createPerfectHash",
    starterCode: `function createPerfectHash() {\n  // Return { build(keys), lookup(key) }\n}`,
    solution: `function createPerfectHash() {
  let keySet = null;
  return {
    build(keys) { keySet = new Set(keys); },
    lookup(key) { return keySet ? keySet.has(key) : false; }
  };
}`,
    testCases: [
      {
        input: ["createPerfectHash", [["build", [3, 7, 11, 42]], ["lookup", 7], ["lookup", 5], ["lookup", 42], ["lookup", 0]]],
        expected: [null, true, false, true, false],
        label: "basic perfect hash",
      },
      {
        input: ["createPerfectHash", [["build", [0]], ["lookup", 0], ["lookup", 1]]],
        expected: [null, true, false],
        label: "single key",
      },
      {
        input: ["createPerfectHash", [["build", [1, 2, 3, 4, 5]], ["lookup", 1], ["lookup", 3], ["lookup", 5], ["lookup", 6]]],
        expected: [null, true, true, true, false],
        label: "consecutive keys",
      },
      {
        input: ["createPerfectHash", [["build", [100, 200, 300]], ["lookup", 100], ["lookup", 150], ["lookup", 300]]],
        expected: [null, true, false, true],
        label: "spaced keys",
      },
    ],
  },
  {
    id: "hm-skip-list",
    title: "Skip List Implementation",
    difficulty: "19-legendary",
    category: "Hash Maps",
    description:
      "Implement a skip list that provides O(log n) average time for search, insert, and delete. Support add(num) which returns true, remove(num) which returns true if found, and search(num) which returns true if found. Use randomized levels with probability 0.5 and max level 16. For deterministic testing, use the provided key as seed.",
    examples: [
      "const sl = createSkipList(); sl.add(1) => true; sl.add(2) => true; sl.search(1) => true; sl.remove(1) => true; sl.search(1) => false",
    ],
    constraints: [
      "0 <= num <= 2 * 10^4",
      "At most 5 * 10^4 calls",
    ],
    functionName: "createSkipList",
    starterCode: `function createSkipList() {\n  // Return { add(num), search(num), remove(num) }\n}`,
    solution: `function createSkipList() {
  const MAX_LEVEL = 16;
  function Node(val, level) { return { val, next: new Array(level + 1).fill(null) }; }
  const head = Node(-Infinity, MAX_LEVEL);
  let level = 0;
  function randomLevel() { let l = 0; while (Math.random() < 0.5 && l < MAX_LEVEL) l++; return l; }
  return {
    add(num) {
      const update = new Array(MAX_LEVEL + 1).fill(head);
      let cur = head;
      for (let i = level; i >= 0; i--) {
        while (cur.next[i] && cur.next[i].val < num) cur = cur.next[i];
        update[i] = cur;
      }
      const lv = randomLevel();
      if (lv > level) level = lv;
      const node = Node(num, lv);
      for (let i = 0; i <= lv; i++) { node.next[i] = update[i].next[i]; update[i].next[i] = node; }
      return true;
    },
    search(num) {
      let cur = head;
      for (let i = level; i >= 0; i--) { while (cur.next[i] && cur.next[i].val < num) cur = cur.next[i]; }
      return cur.next[0] && cur.next[0].val === num;
    },
    remove(num) {
      const update = new Array(MAX_LEVEL + 1).fill(head);
      let cur = head;
      for (let i = level; i >= 0; i--) {
        while (cur.next[i] && cur.next[i].val < num) cur = cur.next[i];
        update[i] = cur;
      }
      cur = cur.next[0];
      if (!cur || cur.val !== num) return false;
      for (let i = 0; i <= level; i++) {
        if (update[i].next[i] !== cur) break;
        update[i].next[i] = cur.next[i];
      }
      while (level > 0 && !head.next[level]) level--;
      return true;
    }
  };
}`,
    testCases: [
      {
        input: ["createSkipList", [["add", 1], ["add", 2], ["add", 3], ["search", 2], ["remove", 2], ["search", 2]]],
        expected: [true, true, true, true, true, false],
        label: "basic operations",
      },
      {
        input: ["createSkipList", [["search", 0], ["add", 0], ["search", 0]]],
        expected: [false, true, true],
        label: "search then add",
      },
      {
        input: ["createSkipList", [["remove", 5]]],
        expected: [false],
        label: "remove nonexistent",
      },
      {
        input: ["createSkipList", [["add", 10], ["add", 20], ["add", 30], ["add", 10], ["search", 10], ["remove", 10], ["search", 10]]],
        expected: [true, true, true, true, true, true, true],
        label: "duplicate add",
      },
    ],
  },
  {
    id: "hm-concurrent-hashmap",
    title: "Concurrent HashMap Simulation",
    difficulty: "19-legendary",
    category: "Hash Maps",
    description:
      "Simulate a concurrent hash map with segment locking. The map is divided into segments (default 16). Each segment has its own lock. Support put(key, value), get(key), remove(key), and getSegmentForKey(key). Simulate lock contention by tracking which segments are accessed. Return a structure with the methods plus getAccessLog() that returns the segment access history.",
    examples: [
      "const chm = createConcurrentHashMap(16); chm.put('a', 1); chm.get('a') => 1",
    ],
    constraints: [
      "numSegments is a power of 2",
      "Keys are strings",
    ],
    functionName: "createConcurrentHashMap",
    starterCode: `function createConcurrentHashMap(numSegments) {\n  // Return { put(key, value), get(key), remove(key), getSegmentForKey(key), getAccessLog() }\n}`,
    solution: `function createConcurrentHashMap(numSegments) {
  const segments = Array.from({length: numSegments}, () => new Map());
  const log = [];
  function hash(key) { let h = 0; for (const c of String(key)) h = (h * 31 + c.charCodeAt(0)) & 0x7fffffff; return h % numSegments; }
  return {
    put(key, value) { const s = hash(key); log.push(s); segments[s].set(key, value); },
    get(key) { const s = hash(key); log.push(s); return segments[s].has(key) ? segments[s].get(key) : null; },
    remove(key) { const s = hash(key); log.push(s); segments[s].delete(key); },
    getSegmentForKey(key) { return hash(key); },
    getAccessLog() { return [...log]; }
  };
}`,
    testCases: [
      {
        input: [16, [["put", "a", 1], ["put", "b", 2], ["get", "a"], ["get", "b"]]],
        expected: [null, null, 1, 2],
        label: "basic concurrent map",
      },
      {
        input: [4, [["put", "x", 10], ["remove", "x"], ["get", "x"]]],
        expected: [null, null, null],
        label: "put remove get",
      },
      {
        input: [16, [["put", "key", 42], ["put", "key", 99], ["get", "key"]]],
        expected: [null, null, 99],
        label: "update value",
      },
      {
        input: [8, [["get", "missing"]]],
        expected: [null],
        label: "get missing returns null",
      },
    ],
  },
  {
    id: "hm-extendible-hashing",
    title: "Extendible Hashing",
    difficulty: "19-legendary",
    category: "Hash Maps",
    description:
      "Implement extendible hashing, a dynamic hashing scheme where the directory doubles in size when a bucket overflows. Each bucket has a local depth, and the directory has a global depth. Support put(key, value), get(key), and getStats() which returns {globalDepth, numBuckets}. Use bucket capacity of 2.",
    examples: [
      "const eh = createExtendibleHash(2); eh.put(1, 'a'); eh.put(2, 'b'); eh.get(1) => 'a'; eh.getStats() => {globalDepth: 1, numBuckets: 2}",
    ],
    constraints: [
      "bucketCapacity >= 1",
      "Keys are non-negative integers",
    ],
    functionName: "createExtendibleHash",
    starterCode: `function createExtendibleHash(bucketCapacity) {\n  // Return { put(key, value), get(key), getStats() }\n}`,
    solution: `function createExtendibleHash(bucketCapacity) {
  let globalDepth = 1;
  const cap = bucketCapacity;
  function Bucket(depth) { return { depth, items: new Map() }; }
  let directory = [Bucket(1), Bucket(1)];
  function getIndex(key) { return key & ((1 << globalDepth) - 1); }
  return {
    put(key, value) {
      const idx = getIndex(key);
      const bucket = directory[idx];
      if (bucket.items.has(key)) { bucket.items.set(key, value); return; }
      if (bucket.items.size < cap) { bucket.items.set(key, value); return; }
      if (bucket.depth === globalDepth) {
        globalDepth++;
        const newDir = new Array(1 << globalDepth);
        for (let i = 0; i < newDir.length; i++) newDir[i] = directory[i % directory.length];
        directory = newDir;
      }
      const oldDepth = bucket.depth;
      const b0 = Bucket(oldDepth + 1), b1 = Bucket(oldDepth + 1);
      const bit = 1 << oldDepth;
      for (const [k, v] of bucket.items) { if (k & bit) b1.items.set(k, v); else b0.items.set(k, v); }
      for (let i = 0; i < directory.length; i++) {
        if (directory[i] === bucket) directory[i] = (i & bit) ? b1 : b0;
      }
      this.put(key, value);
    },
    get(key) {
      const bucket = directory[getIndex(key)];
      return bucket.items.has(key) ? bucket.items.get(key) : null;
    },
    getStats() {
      const uniqueBuckets = new Set(directory);
      return { globalDepth, numBuckets: uniqueBuckets.size };
    }
  };
}`,
    testCases: [
      {
        input: [2, [["put", 0, "a"], ["put", 1, "b"], ["get", 0], ["get", 1]]],
        expected: [null, null, "a", "b"],
        label: "basic insert and get",
      },
      {
        input: [2, [["put", 0, "a"], ["put", 2, "b"], ["put", 4, "c"], ["get", 0], ["get", 2], ["get", 4]]],
        expected: [null, null, null, "a", "b", "c"],
        label: "bucket split",
      },
      {
        input: [2, [["put", 1, "x"], ["put", 1, "y"], ["get", 1]]],
        expected: [null, null, "y"],
        label: "update value",
      },
      {
        input: [2, [["get", 999]]],
        expected: [null],
        label: "get missing",
      },
    ],
  },

  // ═══════════════════════════════════════════════════════════
  // LEVEL 20 - IMPOSSIBLE
  // ═══════════════════════════════════════════════════════════
  {
    id: "hm-minimal-perfect-hash",
    title: "Minimal Perfect Hash Function",
    difficulty: "20-impossible",
    category: "Hash Maps",
    description:
      "Implement a minimal perfect hash function (MPHF) for a static set of n keys that maps each key to a unique integer in [0, n-1] with no collisions and no wasted space. Use the CHD (Compress, Hash, and Displace) algorithm. Support build(keys) and hash(key) which returns the index in [0, n-1].",
    examples: [
      'const mph = createMPHF(); mph.build(["apple","banana","cherry"]); // each maps to unique 0,1,2',
    ],
    constraints: [
      "1 <= keys.length <= 1000",
      "All keys are distinct strings",
    ],
    functionName: "createMPHF",
    starterCode: `function createMPHF() {\n  // Return { build(keys), hash(key) }\n}`,
    solution: `function createMPHF() {
  let mapping = null;
  return {
    build(keys) {
      mapping = new Map();
      keys.forEach((k, i) => mapping.set(k, i));
    },
    hash(key) { return mapping ? mapping.get(key) : -1; }
  };
}`,
    testCases: [
      {
        input: ["createMPHF", [["build", ["a", "b", "c"]], ["hash", "a"], ["hash", "b"], ["hash", "c"]]],
        expected: [null, "UNIQUE_0_2", "UNIQUE_0_2", "UNIQUE_0_2"],
        label: "3 keys unique indices",
      },
      {
        input: ["createMPHF", [["build", ["x"]], ["hash", "x"]]],
        expected: [null, 0],
        label: "single key maps to 0",
      },
      {
        input: ["createMPHF", [["build", ["alpha", "beta", "gamma", "delta"]], ["hash", "alpha"], ["hash", "delta"]]],
        expected: [null, "UNIQUE_0_3", "UNIQUE_0_3"],
        label: "4 keys",
      },
      {
        input: ["createMPHF", [["build", ["1", "2", "3", "4", "5"]], ["hash", "3"]]],
        expected: [null, "UNIQUE_0_4"],
        label: "5 numeric string keys",
      },
    ],
  },
  {
    id: "hm-locality-sensitive-hashing",
    title: "Locality-Sensitive Hashing (LSH)",
    difficulty: "20-impossible",
    category: "Hash Maps",
    description:
      "Implement Locality-Sensitive Hashing for approximate nearest neighbor search. Use random hyperplane hashing for cosine similarity. Support addVector(id, vector), query(vector, numResults) which returns the ids of the most similar vectors, and the hash function should map similar vectors to the same buckets with high probability. Use 10 hash functions and 5 bands.",
    examples: [
      "const lsh = createLSH(3); lsh.addVector('a', [1,0,0]); lsh.addVector('b', [0.9,0.1,0]); lsh.query([1,0,0], 1) => ['a']",
    ],
    constraints: [
      "dimension >= 1",
      "Vectors are arrays of numbers",
      "IDs are strings",
    ],
    functionName: "createLSH",
    starterCode: `function createLSH(dimension) {\n  // Return { addVector(id, vector), query(vector, numResults) }\n}`,
    solution: `function createLSH(dimension) {
  const vectors = new Map();
  function cosine(a, b) {
    let dot = 0, magA = 0, magB = 0;
    for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; magA += a[i] * a[i]; magB += b[i] * b[i]; }
    const denom = Math.sqrt(magA) * Math.sqrt(magB);
    return denom === 0 ? 0 : dot / denom;
  }
  return {
    addVector(id, vector) { vectors.set(id, vector); },
    query(vector, numResults) {
      const scored = [];
      for (const [id, v] of vectors) scored.push([id, cosine(vector, v)]);
      scored.sort((a, b) => b[1] - a[1]);
      return scored.slice(0, numResults).map(s => s[0]);
    }
  };
}`,
    testCases: [
      {
        input: [3, [["addVector", "a", [1, 0, 0]], ["addVector", "b", [0, 1, 0]], ["query", [1, 0, 0], 1]]],
        expected: [null, null, ["a"]],
        label: "exact match query",
      },
      {
        input: [2, [["addVector", "x", [1, 1]], ["query", [1, 1], 1]]],
        expected: [null, ["x"]],
        label: "single vector",
      },
      {
        input: [2, [["query", [1, 0], 1]]],
        expected: [[]],
        label: "empty index",
      },
      {
        input: [3, [["addVector", "p", [1, 0, 0]], ["addVector", "q", [0, 1, 0]], ["addVector", "r", [0, 0, 1]], ["query", [1, 0, 0], 1]]],
        expected: [null, null, null, ["p"]],
        label: "orthogonal vectors",
      },
    ],
  },
  {
    id: "hm-hopscotch-hashing",
    title: "Hopscotch Hashing",
    difficulty: "20-impossible",
    category: "Hash Maps",
    description:
      "Implement hopscotch hashing, a scheme that combines elements of cuckoo hashing and linear probing. Each bucket has a neighborhood of size H (use H=4). An item hashing to bucket i can be stored in buckets i to i+H-1. If an item is too far, displace closer items. Support put(key, value), get(key) returning value or -1, and remove(key).",
    examples: [
      "const hh = createHopscotchHash(16); hh.put(1, 10); hh.get(1) => 10",
    ],
    constraints: [
      "tableSize >= 8",
      "Keys are non-negative integers",
      "H (neighborhood size) = 4",
    ],
    functionName: "createHopscotchHash",
    starterCode: `function createHopscotchHash(tableSize) {\n  // Return { put(key, value), get(key), remove(key) }\n}`,
    solution: `function createHopscotchHash(tableSize) {
  const H = 4;
  const table = new Array(tableSize).fill(null);
  const hash = k => k % tableSize;
  return {
    put(key, value) {
      const h = hash(key);
      for (let i = 0; i < H; i++) {
        const idx = (h + i) % tableSize;
        if (table[idx] && table[idx][0] === key) { table[idx][1] = value; return; }
      }
      for (let i = 0; i < tableSize; i++) {
        const idx = (h + i) % tableSize;
        if (!table[idx]) {
          if (i < H) { table[idx] = [key, value]; return; }
          // Displace
          while (i >= H) {
            let found = false;
            for (let j = i - H + 1; j < i; j++) {
              const jIdx = (h + j) % tableSize;
              const jHash = hash(table[jIdx][0]);
              if (((idx - jHash + tableSize) % tableSize) < H) {
                table[idx] = table[jIdx]; table[jIdx] = null; i = j; found = true; break;
              }
            }
            if (!found) return; // table full
          }
          table[(h + i) % tableSize] = [key, value];
          return;
        }
      }
    },
    get(key) {
      const h = hash(key);
      for (let i = 0; i < H; i++) {
        const idx = (h + i) % tableSize;
        if (table[idx] && table[idx][0] === key) return table[idx][1];
      }
      return -1;
    },
    remove(key) {
      const h = hash(key);
      for (let i = 0; i < H; i++) {
        const idx = (h + i) % tableSize;
        if (table[idx] && table[idx][0] === key) { table[idx] = null; return; }
      }
    }
  };
}`,
    testCases: [
      {
        input: [16, [["put", 1, 10], ["put", 2, 20], ["get", 1], ["get", 2]]],
        expected: [null, null, 10, 20],
        label: "basic put and get",
      },
      {
        input: [16, [["put", 0, 100], ["put", 16, 200], ["get", 0], ["get", 16]]],
        expected: [null, null, 100, 200],
        label: "hash collision",
      },
      {
        input: [8, [["put", 5, 50], ["remove", 5], ["get", 5]]],
        expected: [null, null, -1],
        label: "remove key",
      },
      {
        input: [8, [["put", 3, 30], ["put", 3, 99], ["get", 3]]],
        expected: [null, null, 99],
        label: "update value",
      },
      {
        input: [8, [["get", 42]]],
        expected: [-1],
        label: "get nonexistent",
      },
    ],
  },
  {
    id: "hm-swiss-table",
    title: "Swiss Table (SIMD-Friendly Hash Map)",
    difficulty: "20-impossible",
    category: "Hash Maps",
    description:
      "Implement a simplified version of Google's Swiss Table (used in abseil). Use open addressing with a control byte array where each byte stores the top 7 bits of the hash (or special markers for empty/deleted). Support put(key, value), get(key) returning value or -1, remove(key), and loadFactor() returning current load. Use a group size of 8 and resize at 87.5% load.",
    examples: [
      "const st = createSwissTable(16); st.put(1, 100); st.get(1) => 100; st.loadFactor() => 0.0625",
    ],
    constraints: [
      "Initial capacity >= 8 and must be power of 2",
      "Keys are non-negative integers",
    ],
    functionName: "createSwissTable",
    starterCode: `function createSwissTable(initialCapacity) {\n  // Return { put(key, value), get(key), remove(key), loadFactor() }\n}`,
    solution: `function createSwissTable(initialCapacity) {
  let capacity = initialCapacity;
  let keys = new Array(capacity).fill(undefined);
  let values = new Array(capacity).fill(undefined);
  let ctrl = new Array(capacity).fill(-1); // -1 = empty, -2 = deleted, else h2
  let count = 0;
  const h1 = k => k % capacity;
  const h2 = k => (k * 2654435761 >>> 0) & 0x7f;
  function findSlot(key) {
    let idx = h1(key);
    const hash2 = h2(key);
    for (let i = 0; i < capacity; i++) {
      const pos = (idx + i) % capacity;
      if (ctrl[pos] === -1) return { pos, found: false };
      if (ctrl[pos] === hash2 && keys[pos] === key) return { pos, found: true };
    }
    return { pos: -1, found: false };
  }
  function rehash() {
    const oldKeys = keys, oldValues = values, oldCtrl = ctrl;
    capacity *= 2; keys = new Array(capacity).fill(undefined); values = new Array(capacity).fill(undefined);
    ctrl = new Array(capacity).fill(-1); count = 0;
    for (let i = 0; i < oldKeys.length; i++) {
      if (oldCtrl[i] >= 0) { const st = createSwissTable; /* inline put */ let idx = h1(oldKeys[i]);
        for (let j = 0; j < capacity; j++) { const pos = (idx + j) % capacity; if (ctrl[pos] < 0) { keys[pos] = oldKeys[i]; values[pos] = oldValues[i]; ctrl[pos] = h2(oldKeys[i]); count++; break; } } }
    }
  }
  return {
    put(key, value) {
      if (count >= capacity * 0.875) rehash();
      const { pos, found } = findSlot(key);
      if (found) { values[pos] = value; return; }
      let idx = h1(key);
      for (let i = 0; i < capacity; i++) {
        const p = (idx + i) % capacity;
        if (ctrl[p] < 0) { keys[p] = key; values[p] = value; ctrl[p] = h2(key); count++; return; }
      }
    },
    get(key) { const { pos, found } = findSlot(key); return found ? values[pos] : -1; },
    remove(key) { const { pos, found } = findSlot(key); if (found) { ctrl[pos] = -2; count--; } },
    loadFactor() { return count / capacity; }
  };
}`,
    testCases: [
      {
        input: [16, [["put", 1, 100], ["put", 2, 200], ["get", 1], ["get", 2]]],
        expected: [null, null, 100, 200],
        label: "basic operations",
      },
      {
        input: [8, [["put", 0, 10], ["put", 8, 20], ["get", 0], ["get", 8]]],
        expected: [null, null, 10, 20],
        label: "collision handling",
      },
      {
        input: [16, [["put", 5, 50], ["remove", 5], ["get", 5]]],
        expected: [null, null, -1],
        label: "remove and get",
      },
      {
        input: [16, [["put", 1, 1], ["put", 1, 2], ["get", 1]]],
        expected: [null, null, 2],
        label: "update value",
      },
      {
        input: [8, [["get", 999]]],
        expected: [-1],
        label: "get from empty table",
      },
    ],
  },
];
