import type { Challenge } from "./challenges";

export const cChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 2 – NOVICE: Overflow detection
  // ══════════════════════════════════════════════════════════
  {
    id: "c-integer-overflow",
    title: "Detect Integer Overflow",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "Given two integers, return their sum if it fits in a 32-bit signed integer range [-2147483648, 2147483647]. If the sum would exceed this range, return the string 'overflow' instead.",
    examples: [
      'addSafe(2147483640, 10) => "overflow"',
      "addSafe(100, 200) => 300",
    ],
    constraints: ["Inputs are valid JavaScript numbers"],
    functionName: "addSafe",
    starterCode: `function addSafe(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, 200], expected: 300, label: "no overflow" },
      { input: [2147483640, 10], expected: "overflow", label: "positive overflow" },
      { input: [-2147483640, -10], expected: "overflow", label: "negative overflow" },
      { input: [2147483647, 0], expected: 2147483647, label: "max int" },
      { input: [0, 0], expected: 0, label: "zeros" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 – ELEMENTARY: Sentinel-terminated arrays
  // ══════════════════════════════════════════════════════════
  {
    id: "c-strlen",
    title: "Count Elements Before Sentinel",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "Given an array of integers ending with a sentinel value `0`, count and return the number of elements before the sentinel.",
    examples: ["myStrlen([72, 105, 0]) => 2"],
    constraints: ["Array always ends with 0"],
    functionName: "myStrlen",
    starterCode: `function myStrlen(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[72, 105, 0]], expected: 2, label: "strlen('Hi')" },
      { input: [[0]], expected: 0, label: "strlen('')" },
      { input: [[65, 0]], expected: 1, label: "strlen('A')" },
      { input: [[72, 101, 108, 108, 111, 0]], expected: 5, label: "strlen('Hello')" },
    ],
  },
  {
    id: "c-strcmp",
    title: "Lexicographic Array Comparison",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "Compare two sentinel-terminated integer arrays lexicographically, element by element. Return -1 if the first array is less, 0 if equal, or 1 if the first array is greater.",
    examples: [
      "myStrcmp([65, 0], [66, 0]) => -1",
      "myStrcmp([65, 0], [65, 0]) => 0",
    ],
    constraints: ["Both arrays are terminated with 0"],
    functionName: "myStrcmp",
    starterCode: `function myStrcmp(s1, s2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[65, 0], [66, 0]], expected: -1, label: "'A' < 'B'" },
      { input: [[65, 0], [65, 0]], expected: 0, label: "'A' == 'A'" },
      { input: [[66, 0], [65, 0]], expected: 1, label: "'B' > 'A'" },
      { input: [[65, 66, 0], [65, 67, 0]], expected: -1, label: "'AB' < 'AC'" },
      { input: [[65, 0], [65, 66, 0]], expected: -1, label: "'A' < 'AB'" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 6 – INTERMEDIATE LOW: Array operations, string parsing
  // ══════════════════════════════════════════════════════════
  {
    id: "c-strcat",
    title: "Concatenate Sentinel-Terminated Arrays",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "Concatenate two sentinel-terminated integer arrays. Remove the sentinel (0) from the end of the first array, append all elements of the second array (including its sentinel), and return the result.",
    examples: ["myStrcat([72,105,0], [33,0]) => [72,105,33,0]"],
    constraints: ["Both arrays are terminated with 0"],
    functionName: "myStrcat",
    starterCode: `function myStrcat(dest, src) {\n  // Your code here\n}`,
    testCases: [
      { input: [[72, 105, 0], [33, 0]], expected: [72, 105, 33, 0], label: "'Hi' + '!'" },
      { input: [[0], [65, 0]], expected: [65, 0], label: "'' + 'A'" },
      { input: [[65, 0], [0]], expected: [65, 0], label: "'A' + ''" },
      { input: [[65, 66, 0], [67, 68, 0]], expected: [65, 66, 67, 68, 0], label: "'AB' + 'CD'" },
    ],
  },
  {
    id: "c-strstr",
    title: "Find Substring Index",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "Find the first occurrence of a substring (needle) within a string (haystack). Return the index of the first match, or -1 if the needle is not found. An empty needle should return 0.",
    examples: [
      'myStrstr("hello world", "world") => 6',
      'myStrstr("hello", "xyz") => -1',
    ],
    constraints: ["Both strings are valid"],
    functionName: "myStrstr",
    starterCode: `function myStrstr(haystack, needle) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world", "world"], expected: 6, label: "found 'world'" },
      { input: ["hello", "xyz"], expected: -1, label: "not found" },
      { input: ["abcabc", "cab"], expected: 2, label: "found 'cab'" },
      { input: ["test", ""], expected: 0, label: "empty needle" },
      { input: ["aaa", "aaaa"], expected: -1, label: "needle longer" },
    ],
  },
  {
    id: "c-strncpy",
    title: "Bounded Copy with Zero Padding",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "Copy at most n characters from a string into an array of character codes. If the string is shorter than n, pad the remaining positions with 0. Return an array of exactly n integer character codes.",
    examples: [
      'myStrncpy("Hello", 3) => [72, 101, 108]',
      'myStrncpy("Hi", 5) => [72, 105, 0, 0, 0]',
    ],
    constraints: ["n >= 0"],
    functionName: "myStrncpy",
    starterCode: `function myStrncpy(src, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello", 3], expected: [72, 101, 108], label: "truncate" },
      { input: ["Hi", 5], expected: [72, 105, 0, 0, 0], label: "pad with nulls" },
      { input: ["", 3], expected: [0, 0, 0], label: "empty source" },
      { input: ["AB", 2], expected: [65, 66], label: "exact fit" },
    ],
  },
  {
    id: "c-atoi",
    title: "String to Integer",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "Convert a string to an integer. Skip leading whitespace, handle an optional '+' or '-' sign, then convert consecutive digits until a non-digit character is encountered. Return 0 if no valid digits are found.",
    examples: [
      'myAtoi("  -42") => -42',
      'myAtoi("123abc") => 123',
    ],
    constraints: ["Input may contain whitespace, signs, digits, and other characters"],
    functionName: "myAtoi",
    starterCode: `function myAtoi(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["  -42"], expected: -42, label: "negative with spaces" },
      { input: ["123abc"], expected: 123, label: "digits then letters" },
      { input: ["+99"], expected: 99, label: "positive sign" },
      { input: ["   0"], expected: 0, label: "zero" },
      { input: ["abc"], expected: 0, label: "no digits" },
      { input: ["  +0 123"], expected: 0, label: "stops at space" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8 – INTERMEDIATE HIGH: Alignment, nested access, type resolution, bitfields
  // ══════════════════════════════════════════════════════════
  {
    id: "c-sizeof-struct",
    title: "Calculate Data Layout Size with Alignment Padding",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "Calculate the total size of a data structure with alignment padding. Fields are laid out in order, and each field must be aligned to a boundary equal to its own size. The total size must be a multiple of the largest field's alignment. Field sizes: char=1, short=2, int=4, double=8. Return the total size in bytes.",
    examples: [
      'sizeofStruct(["char","int"]) => 8  // 1 byte char + 3 padding + 4 byte int',
    ],
    constraints: ["Types are char, short, int, or double"],
    functionName: "sizeofStruct",
    starterCode: `function sizeofStruct(fieldTypes) {\n  // Your code here\n}`,
    testCases: [
      { input: [["char", "int"]], expected: 8, label: "char + int" },
      { input: [["int", "char"]], expected: 8, label: "int + char (trailing pad)" },
      { input: [["char", "char", "short"]], expected: 4, label: "char+char+short" },
      { input: [["double", "char"]], expected: 16, label: "double + char" },
      { input: [["int", "int"]], expected: 8, label: "int + int, no padding" },
      { input: [["char"]], expected: 1, label: "single char" },
    ],
  },
  {
    id: "c-nested-struct",
    title: "Nested Object Access by Path",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "Given a nested object and a dot-separated path string (like 'topLeft.x'), traverse the object and return the value at that path. Support arbitrary nesting depth.",
    examples: [
      'nestedAccess({ topLeft: { x: 0, y: 0 }, bottomRight: { x: 10, y: 5 } }, "bottomRight.x") => 10',
    ],
    constraints: ["Path is valid and exists in the object"],
    functionName: "nestedAccess",
    starterCode: `function nestedAccess(obj, path) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ topLeft: { x: 0, y: 0 }, bottomRight: { x: 10, y: 5 } }, "bottomRight.x"], expected: 10, label: "rect.bottomRight.x" },
      { input: [{ topLeft: { x: 1, y: 2 }, bottomRight: { x: 3, y: 4 } }, "topLeft.y"], expected: 2, label: "rect.topLeft.y" },
      { input: [{ a: { b: { c: 42 } } }, "a.b.c"], expected: 42, label: "deep nesting" },
      { input: [{ val: 99 }, "val"], expected: 99, label: "single level" },
    ],
  },
  {
    id: "c-typedef-sim",
    title: "Resolve Type Alias Chains",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "Given a list of [alias, originalType] pairs defining type aliases, resolve a given type name by following the alias chain until no further alias is found. Return the final resolved type. If the name has no alias, return it as-is.",
    examples: [
      'resolveTypedef([["size_t","unsigned long"],["uint","unsigned int"]], "size_t") => "unsigned long"',
    ],
    constraints: ["No circular aliases"],
    functionName: "resolveTypedef",
    starterCode: `function resolveTypedef(typedefs, name) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["size_t", "unsigned long"], ["uint", "unsigned int"]], "size_t"], expected: "unsigned long", label: "size_t" },
      { input: [[["myint", "int32"], ["int32", "int"]], "myint"], expected: "int", label: "chained typedef" },
      { input: [[["byte", "unsigned char"]], "int"], expected: "int", label: "not aliased" },
      { input: [[["A", "B"], ["B", "C"], ["C", "int"]], "A"], expected: "int", label: "triple chain" },
    ],
  },
  {
    id: "c-bitfield",
    title: "Extract Bitfields from Integer",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "Given a single integer and an array of [fieldName, bitWidth] pairs (ordered from least significant bit), extract each field's value by masking and shifting the appropriate bits. Return an object mapping field names to their extracted values.",
    examples: [
      'extractBitfields(0b110101, [["a",2],["b",2],["c",2]]) => { a: 1, b: 1, c: 3 }',
    ],
    constraints: ["Total bit widths <= 32"],
    functionName: "extractBitfields",
    starterCode: `function extractBitfields(value, fields) {\n  // Your code here\n}`,
    testCases: [
      { input: [53, [["a", 2], ["b", 2], ["c", 2]]], expected: { a: 1, b: 1, c: 3 }, label: "0b110101" },
      { input: [255, [["low", 4], ["high", 4]]], expected: { low: 15, high: 15 }, label: "0xFF nibbles" },
      { input: [5, [["x", 1], ["y", 1], ["z", 1]]], expected: { x: 1, y: 0, z: 1 }, label: "0b101" },
      { input: [0, [["a", 8]]], expected: { a: 0 }, label: "all zeros" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9 – ADVANCED LOW: Allocation tracking
  // ══════════════════════════════════════════════════════════
  {
    id: "c-malloc-sim",
    title: "Simulate Memory Allocator",
    difficulty: "9-advanced-low",
    category: "C Language",
    description:
      "Simulate a simple memory allocator. Given a sequence of operations like 'malloc:4' (allocate 4 bytes) and 'free:0' (free allocation at index 0), track allocations and return the final state as an array of {addr, size, freed} objects. Addresses start at 1000 and increment by each allocation's size.",
    examples: [
      'memSim(["malloc:4","free:0"]) => [{ addr: 1000, size: 4, freed: true }]',
    ],
    constraints: ["Operations are valid", "free references a valid allocation index"],
    functionName: "memSim",
    starterCode: `function memSim(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["malloc:4", "free:0"]], expected: [{ addr: 1000, size: 4, freed: true }], label: "alloc then free" },
      { input: [["malloc:4", "malloc:8"]], expected: [{ addr: 1000, size: 4, freed: false }, { addr: 1004, size: 8, freed: false }], label: "two allocs" },
      { input: [["malloc:10", "malloc:20", "free:0"]], expected: [{ addr: 1000, size: 10, freed: true }, { addr: 1010, size: 20, freed: false }], label: "free first" },
    ],
  },
  {
    id: "c-memory-leak",
    title: "Detect Memory Leaks",
    difficulty: "9-advanced-low",
    category: "C Language",
    description:
      "Given a list of allocation and deallocation operations ('malloc:N' allocates N bytes, 'free:I' frees allocation at index I), return the total number of bytes that were allocated but never freed.",
    examples: [
      'detectLeaks(["malloc:4","malloc:8","free:0"]) => 8',
    ],
    constraints: ["Operations are valid"],
    functionName: "detectLeaks",
    starterCode: `function detectLeaks(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["malloc:4", "malloc:8", "free:0"]], expected: 8, label: "8 bytes leaked" },
      { input: [["malloc:4", "free:0"]], expected: 0, label: "no leak" },
      { input: [["malloc:10", "malloc:20", "malloc:30"]], expected: 60, label: "all leaked" },
      { input: [["malloc:4", "malloc:4", "free:0", "free:1"]], expected: 0, label: "all freed" },
    ],
  },
  {
    id: "c-double-free",
    title: "Detect Double Free",
    difficulty: "9-advanced-low",
    category: "C Language",
    description:
      "Freeing the same allocation twice is a common bug. Given a list of 'malloc:N' and 'free:I' operations, return true if any allocation is freed more than once. Return false if all frees are valid (each allocation freed at most once).",
    examples: [
      'detectDoubleFree(["malloc:4","free:0","free:0"]) => true',
    ],
    constraints: ["free index always refers to a valid malloc index"],
    functionName: "detectDoubleFree",
    starterCode: `function detectDoubleFree(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["malloc:4", "free:0", "free:0"]], expected: true, label: "double free" },
      { input: [["malloc:4", "free:0"]], expected: false, label: "single free" },
      { input: [["malloc:4", "malloc:8", "free:0", "free:1"]], expected: false, label: "both freed once" },
      { input: [["malloc:4", "malloc:8", "free:1", "free:1"]], expected: true, label: "second freed twice" },
    ],
  },
  {
    id: "c-use-after-free",
    title: "Detect Use After Free",
    difficulty: "9-advanced-low",
    category: "C Language",
    description:
      "Accessing memory after it has been freed is a dangerous bug. Given a list of operations ('malloc:N', 'free:I', 'read:I', 'write:I' where I is the allocation index), detect if any read or write occurs on an already-freed allocation. Return true if such an access is detected, false otherwise.",
    examples: [
      'detectUAF(["malloc:4","free:0","read:0"]) => true',
    ],
    constraints: ["Operations reference valid allocation indices"],
    functionName: "detectUAF",
    starterCode: `function detectUAF(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["malloc:4", "free:0", "read:0"]], expected: true, label: "read after free" },
      { input: [["malloc:4", "read:0", "free:0"]], expected: false, label: "read before free" },
      { input: [["malloc:4", "free:0", "write:0"]], expected: true, label: "write after free" },
      { input: [["malloc:4", "write:0", "read:0", "free:0"]], expected: false, label: "valid usage" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 10 – ADVANCED: Array operations
  // ══════════════════════════════════════════════════════════
  {
    id: "c-realloc-sim",
    title: "Resize Array with Padding",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "Resize an array to a new length. If the new length is larger, pad with zeros. If smaller, truncate. If the same, return a copy.",
    examples: [
      "myRealloc([1,2,3], 5) => [1,2,3,0,0]",
      "myRealloc([1,2,3,4,5], 3) => [1,2,3]",
    ],
    constraints: ["newLen >= 0"],
    functionName: "myRealloc",
    starterCode: `function myRealloc(arr, newLen) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 5], expected: [1, 2, 3, 0, 0], label: "grow" },
      { input: [[1, 2, 3, 4, 5], 3], expected: [1, 2, 3], label: "shrink" },
      { input: [[1, 2, 3], 3], expected: [1, 2, 3], label: "same size" },
      { input: [[], 3], expected: [0, 0, 0], label: "from empty" },
      { input: [[1, 2], 0], expected: [], label: "to zero" },
    ],
  },

  {
    id: "c-memcpy-sim",
    title: "Block Copy into Array",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "Copy a block of elements from a source array into a destination array at a given offset. Given a destination array, a source array, a destination offset, and a count, copy `count` elements from the source (starting at index 0) into the destination starting at the offset. Return the modified destination.",
    examples: [
      'myMemcpy([0,0,0,0,0], [10,20,30], 1, 3) => [0,10,20,30,0]',
    ],
    constraints: ["Copy region fits in destination"],
    functionName: "myMemcpy",
    starterCode: `function myMemcpy(dest, src, destOffset, count) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 0, 0, 0], [10, 20, 30], 1, 3], expected: [0, 10, 20, 30, 0], label: "copy to middle" },
      { input: [[0, 0, 0], [1, 2, 3], 0, 3], expected: [1, 2, 3], label: "copy all" },
      { input: [[1, 2, 3, 4], [9, 8], 2, 2], expected: [1, 2, 9, 8], label: "copy to end" },
      { input: [[5, 5, 5], [1], 0, 1], expected: [1, 5, 5], label: "copy one" },
    ],
  },
  {
    id: "c-memset-sim",
    title: "Fill Array Region",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "Fill a region of an array with a given value. Given an array, a fill value, a start offset, and a count, set `count` elements starting at the offset to the fill value. Return the modified array.",
    examples: [
      'myMemset([1,2,3,4,5], 0, 1, 3) => [1,0,0,0,5]',
    ],
    constraints: ["Fill region fits in array"],
    functionName: "myMemset",
    starterCode: `function myMemset(arr, value, offset, count) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 0, 1, 3], expected: [1, 0, 0, 0, 5], label: "zero middle" },
      { input: [[0, 0, 0], 9, 0, 3], expected: [9, 9, 9], label: "fill all" },
      { input: [[1, 2, 3], 7, 2, 1], expected: [1, 2, 7], label: "fill last" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 11 – ADVANCED HIGH: Buffered I/O
  // ══════════════════════════════════════════════════════════
  {
    id: "c-buffered-io",
    title: "Simulate Buffered Output",
    difficulty: "11-advanced-high",
    category: "C Language",
    description:
      "Simulate buffered output. Data is accumulated in a buffer and 'flushed' when the accumulated data reaches or exceeds the buffer size, or when a 'flush' command is given. Given a buffer size and a list of write strings (or 'flush' commands), return an array of the flushed outputs in order.",
    examples: [
      'bufferedIO(5, ["ab","cd","efg","flush"]) => ["abcde","fg"]',
    ],
    constraints: ["Buffer size > 0"],
    functionName: "bufferedIO",
    starterCode: `function bufferedIO(bufSize, writes) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, ["ab", "cd", "efg", "flush"]], expected: ["abcde", "fg"], label: "overflow + flush" },
      { input: [3, ["a", "b", "c", "d"]], expected: ["abc"], label: "exact fill" },
      { input: [10, ["hello", "flush"]], expected: ["hello"], label: "manual flush" },
      { input: [2, ["abcdef"]], expected: ["ab", "cd", "ef"], label: "multi overflow" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12 – EXPERT LOW: Line processing
  // ══════════════════════════════════════════════════════════
  {
    id: "c-stdin-lines",
    title: "Process Lines with Buffer Limit",
    difficulty: "12-expert-low",
    category: "C Language",
    description:
      "Given a multi-line string and a buffer size, split the input into lines and truncate each line to at most (bufSize - 1) characters (simulating a fixed-size read buffer that reserves one position for a terminator). Return the array of (possibly truncated) lines.",
    examples: [
      'readStdin("hello\\nworld", 4) => ["hel", "wor"]',
    ],
    constraints: ["bufSize >= 2"],
    functionName: "readStdin",
    starterCode: `function readStdin(input, bufSize) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello\nworld", 4], expected: ["hel", "wor"], label: "truncated lines" },
      { input: ["abc\ndef", 10], expected: ["abc", "def"], label: "no truncation" },
      { input: ["one", 5], expected: ["one"], label: "single line" },
      { input: ["ab\ncd\nef", 3], expected: ["ab", "cd", "ef"], label: "exact fit" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13 – EXPERT: Linked lists
  // ══════════════════════════════════════════════════════════
  {
    id: "c-linked-list-create",
    title: "Create a Linked List",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "Given an array of values, build a singly linked list represented as nested objects: `{ data: value, next: ... }`. The last node's `next` is null. Return the head node.",
    examples: [
      'createLinkedList([1,2,3]) => { data: 1, next: { data: 2, next: { data: 3, next: null } } }',
    ],
    constraints: ["Array is non-empty"],
    functionName: "createLinkedList",
    starterCode: `function createLinkedList(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: { data: 1, next: { data: 2, next: { data: 3, next: null } } }, label: "[1,2,3]" },
      { input: [[42]], expected: { data: 42, next: null }, label: "single node" },
      { input: [[1, 2]], expected: { data: 1, next: { data: 2, next: null } }, label: "[1,2]" },
    ],
  },
  {
    id: "c-linked-list-insert",
    title: "Insert into Linked List at Position",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "Given a singly linked list (nested objects with data/next), a value, and a 0-indexed position, insert a new node at that position and return the modified list head.",
    examples: [
      'insertNode({ data: 1, next: { data: 3, next: null } }, 2, 1) => { data: 1, next: { data: 2, next: { data: 3, next: null } } }',
    ],
    constraints: ["0 <= position <= list length"],
    functionName: "insertNode",
    starterCode: `function insertNode(head, value, position) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: 1, next: { data: 3, next: null } }, 2, 1], expected: { data: 1, next: { data: 2, next: { data: 3, next: null } } }, label: "insert middle" },
      { input: [{ data: 2, next: null }, 1, 0], expected: { data: 1, next: { data: 2, next: null } }, label: "insert head" },
      { input: [{ data: 1, next: null }, 2, 1], expected: { data: 1, next: { data: 2, next: null } }, label: "insert tail" },
    ],
  },
  {
    id: "c-linked-list-reverse",
    title: "Reverse a Linked List",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "Given a singly linked list represented as nested objects (with data/next fields), reverse it and return the new head. Iterate through the list and reverse the link direction of each node.",
    examples: [
      'reverseList({ data: 1, next: { data: 2, next: { data: 3, next: null } } }) => { data: 3, next: { data: 2, next: { data: 1, next: null } } }',
    ],
    constraints: ["List has at least one node"],
    functionName: "reverseList",
    starterCode: `function reverseList(head) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: 1, next: { data: 2, next: { data: 3, next: null } } }], expected: { data: 3, next: { data: 2, next: { data: 1, next: null } } }, label: "reverse 3 nodes" },
      { input: [{ data: 42, next: null }], expected: { data: 42, next: null }, label: "single node" },
      { input: [{ data: 1, next: { data: 2, next: null } }], expected: { data: 2, next: { data: 1, next: null } }, label: "reverse 2 nodes" },
    ],
  },
  {
    id: "c-free-list",
    title: "Count Linked List Nodes",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "Given a singly linked list (nested objects with data/next), traverse it and count the total number of nodes. A null input represents an empty list with 0 nodes.",
    examples: [
      'freeListCount({ data: 1, next: { data: 2, next: { data: 3, next: null } } }) => 3',
    ],
    constraints: ["List may be null (0 nodes)"],
    functionName: "freeListCount",
    starterCode: `function freeListCount(head) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: 1, next: { data: 2, next: { data: 3, next: null } } }], expected: 3, label: "3 nodes" },
      { input: [null], expected: 0, label: "null list" },
      { input: [{ data: 42, next: null }], expected: 1, label: "1 node" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 14 – EXPERT HIGH: Stack/Queue, binary tree
  // ══════════════════════════════════════════════════════════
  {
    id: "c-stack-malloc",
    title: "Stack Operations",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Implement a stack. Given a list of operations ('push:N' pushes N, 'pop' removes and returns top, 'peek' returns top without removing), execute them and return the results of pop and peek operations as an array.",
    examples: [
      'stackOps(["push:5","push:3","pop","peek"]) => [3, 5]',
    ],
    constraints: ["Pop/peek on non-empty stack only"],
    functionName: "stackOps",
    starterCode: `function stackOps(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["push:5", "push:3", "pop", "peek"]], expected: [3, 5], label: "pop and peek" },
      { input: [["push:1", "push:2", "push:3", "pop", "pop", "pop"]], expected: [3, 2, 1], label: "LIFO order" },
      { input: [["push:42", "peek", "peek"]], expected: [42, 42], label: "peek twice" },
    ],
  },
  {
    id: "c-queue-malloc",
    title: "Queue Operations",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Implement a queue. Given a list of operations ('enqueue:N' adds N to back, 'dequeue' removes and returns front), execute them and return the dequeue results as an array.",
    examples: [
      'queueOps(["enqueue:5","enqueue:3","dequeue"]) => [5]',
    ],
    constraints: ["Dequeue on non-empty queue only"],
    functionName: "queueOps",
    starterCode: `function queueOps(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["enqueue:5", "enqueue:3", "dequeue"]], expected: [5], label: "FIFO dequeue" },
      { input: [["enqueue:1", "enqueue:2", "enqueue:3", "dequeue", "dequeue", "dequeue"]], expected: [1, 2, 3], label: "FIFO order" },
      { input: [["enqueue:10", "dequeue", "enqueue:20", "dequeue"]], expected: [10, 20], label: "interleaved" },
    ],
  },
  {
    id: "c-bst-insert",
    title: "BST Insert",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Given a binary search tree (nested objects with data/left/right fields, where null represents an empty subtree) and a value, insert the value while maintaining the BST property (left < parent < right). Return the updated tree.",
    examples: [
      'bstInsert({ data: 5, left: null, right: null }, 3) => { data: 5, left: { data: 3, left: null, right: null }, right: null }',
    ],
    constraints: ["No duplicate values"],
    functionName: "bstInsert",
    starterCode: `function bstInsert(root, val) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: 5, left: null, right: null }, 3], expected: { data: 5, left: { data: 3, left: null, right: null }, right: null }, label: "insert left" },
      { input: [{ data: 5, left: null, right: null }, 7], expected: { data: 5, left: null, right: { data: 7, left: null, right: null } }, label: "insert right" },
      { input: [null, 10], expected: { data: 10, left: null, right: null }, label: "insert into empty" },
    ],
  },
  {
    id: "c-bst-search",
    title: "BST Search",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Given a binary search tree (nested objects with data/left/right) and a target value, search for the value using the BST property to guide the search direction. Return true if found, false otherwise.",
    examples: [
      'bstSearch({ data: 5, left: { data: 3, left: null, right: null }, right: { data: 7, left: null, right: null } }, 3) => true',
    ],
    constraints: ["BST property holds"],
    functionName: "bstSearch",
    starterCode: `function bstSearch(root, val) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: 5, left: { data: 3, left: null, right: null }, right: { data: 7, left: null, right: null } }, 3], expected: true, label: "found left" },
      { input: [{ data: 5, left: { data: 3, left: null, right: null }, right: { data: 7, left: null, right: null } }, 7], expected: true, label: "found right" },
      { input: [{ data: 5, left: { data: 3, left: null, right: null }, right: { data: 7, left: null, right: null } }, 4], expected: false, label: "not found" },
      { input: [null, 1], expected: false, label: "empty tree" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 15 – MASTER LOW: Sorting, searching, batch dispatch
  // ══════════════════════════════════════════════════════════
  {
    id: "c-qsort-sim",
    title: "Sort with Comparator",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "Sort an array using a named comparator. Given an array of numbers and a comparator name ('asc' for ascending, 'desc' for descending), return the sorted array.",
    examples: [
      'myQsort([3,1,2], "asc") => [1,2,3]',
    ],
    constraints: ["Comparator is 'asc' or 'desc'"],
    functionName: "myQsort",
    starterCode: `function myQsort(arr, comparator) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 2], "asc"], expected: [1, 2, 3], label: "ascending" },
      { input: [[3, 1, 2], "desc"], expected: [3, 2, 1], label: "descending" },
      { input: [[1], "asc"], expected: [1], label: "single element" },
      { input: [[5, 5, 5], "asc"], expected: [5, 5, 5], label: "all equal" },
    ],
  },
  {
    id: "c-bsearch-sim",
    title: "Binary Search",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "Perform binary search on a sorted array. Given a sorted array of numbers and a target value, return the index of the target or -1 if not found. Use an iterative approach.",
    examples: [
      'myBsearch([1,3,5,7,9], 5) => 2',
    ],
    constraints: ["Array is sorted in ascending order"],
    functionName: "myBsearch",
    starterCode: `function myBsearch(arr, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 3, 5, 7, 9], 5], expected: 2, label: "found middle" },
      { input: [[1, 3, 5, 7, 9], 1], expected: 0, label: "found first" },
      { input: [[1, 3, 5, 7, 9], 9], expected: 4, label: "found last" },
      { input: [[1, 3, 5, 7, 9], 4], expected: -1, label: "not found" },
      { input: [[], 1], expected: -1, label: "empty array" },
    ],
  },
  {
    id: "c-fn-ptr-array",
    title: "Batch Operation Dispatch",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "Given an array of operation names and an array of corresponding [a, b] argument pairs, apply each named operation to its arguments and return the results. Supported operations: 'add', 'sub', 'mul', 'max', 'min'.",
    examples: [
      'fnPtrArray(["add","mul"], [[1,2],[3,4]]) => [3, 12]',
    ],
    constraints: ["Operations and args arrays have equal length"],
    functionName: "fnPtrArray",
    starterCode: `function fnPtrArray(ops, argPairs) {\n  // Your code here\n}`,
    testCases: [
      { input: [["add", "mul"], [[1, 2], [3, 4]]], expected: [3, 12], label: "add and mul" },
      { input: [["max", "min", "sub"], [[5, 3], [2, 8], [10, 4]]], expected: [5, 2, 6], label: "mixed ops" },
      { input: [["add"], [[0, 0]]], expected: [0], label: "single op" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16 – MASTER: Reduce/fold
  // ══════════════════════════════════════════════════════════
  {
    id: "c-generic-reduce",
    title: "Generic Reduce",
    difficulty: "16-master",
    category: "C Language",
    description:
      "Reduce an array to a single value using a named operation. Given an array, an initial accumulator value, and an operation name ('sum', 'product', 'max', 'min'), fold the array from left to right and return the result.",
    examples: [
      'genericReduce([1,2,3,4], 0, "sum") => 10',
    ],
    constraints: ["Array is non-empty", "Op is sum, product, max, or min"],
    functionName: "genericReduce",
    starterCode: `function genericReduce(arr, init, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 0, "sum"], expected: 10, label: "sum" },
      { input: [[1, 2, 3, 4], 1, "product"], expected: 24, label: "product" },
      { input: [[3, 1, 4, 1, 5], -Infinity, "max"], expected: 5, label: "max" },
      { input: [[3, 1, 4, 1, 5], Infinity, "min"], expected: 1, label: "min" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 17 – MASTER HIGH: Text preprocessing
  // ══════════════════════════════════════════════════════════
  {
    id: "c-define-replace",
    title: "Whole-Word Text Replacement",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "Given a list of [name, value] replacement pairs and a text string, replace all whole-word occurrences of each name with its value. Replacements should not chain (a replaced value should not be subject to further replacement). Replace whole words only (not substrings within other words).",
    examples: [
      'preprocess([["PI","3.14"],["TWO","2"]], "area = PI * r * TWO") => "area = 3.14 * r * 2"',
    ],
    constraints: ["Names are uppercase identifiers"],
    functionName: "preprocess",
    starterCode: `function preprocess(defines, code) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["PI", "3.14"], ["TWO", "2"]], "area = PI * r * TWO"], expected: "area = 3.14 * r * 2", label: "two defines" },
      { input: [[["MAX", "100"]], "if x > MAX return MAX"], expected: "if x > 100 return 100", label: "multiple occurrences" },
      { input: [[], "no defines here"], expected: "no defines here", label: "no defines" },
      { input: [[["A", "B"], ["B", "C"]], "A B"], expected: "B C", label: "no chained replacement" },
    ],
  },
  {
    id: "c-ifdef-sim",
    title: "Conditional Code Inclusion",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "Given a list of defined flags and an array of code lines containing conditional directives (#ifdef FLAG / #else / #endif), return only the lines that would be included. If the flag is defined, include lines between #ifdef and #else (or #endif). If not defined, include lines between #else and #endif. Lines that are directives themselves are never included in the output.",
    examples: [
      'processIfdef(["DEBUG"], ["a","#ifdef DEBUG","b","#endif","c"]) => ["a","b","c"]',
    ],
    constraints: ["Directives are well-formed", "No nesting"],
    functionName: "processIfdef",
    starterCode: `function processIfdef(defined, lines) {\n  // Your code here\n}`,
    testCases: [
      { input: [["DEBUG"], ["a", "#ifdef DEBUG", "b", "#endif", "c"]], expected: ["a", "b", "c"], label: "DEBUG defined" },
      { input: [[], ["a", "#ifdef DEBUG", "b", "#endif", "c"]], expected: ["a", "c"], label: "DEBUG not defined" },
      { input: [[], ["a", "#ifdef X", "b", "#else", "c", "#endif", "d"]], expected: ["a", "c", "d"], label: "else branch" },
      { input: [["X"], ["#ifdef X", "yes", "#else", "no", "#endif"]], expected: ["yes"], label: "if branch" },
    ],
  },
  {
    id: "c-macro-function",
    title: "Macro Expansion (Textual Substitution)",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "Perform textual parameter substitution in an expression template. Given parameter names, a body expression containing those parameter names, and actual argument strings, replace each parameter name in the body with its corresponding argument. Return the expanded string.",
    examples: [
      'expandMacro("MAX", ["a","b"], "((a)>(b)?(a):(b))", ["x+1","y"]) => "((x+1)>(y)?(x+1):(y))"',
    ],
    constraints: ["Parameter count matches argument count"],
    functionName: "expandMacro",
    starterCode: `function expandMacro(name, params, body, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["MAX", ["a", "b"], "((a)>(b)?(a):(b))", ["x+1", "y"]], expected: "((x+1)>(y)?(x+1):(y))", label: "MAX macro" },
      { input: ["SQUARE", ["x"], "((x)*(x))", ["3"]], expected: "((3)*(3))", label: "SQUARE macro" },
      { input: ["ADD", ["a", "b"], "(a+b)", ["1", "2"]], expected: "(1+2)", label: "ADD macro" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18 – GRANDMASTER: Bit manipulation, include tracking
  // ══════════════════════════════════════════════════════════
  {
    id: "c-include-guard",
    title: "Track Include/Import Counts",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "Given a list of file include/import operations (filenames) and a list of files that have include guards (meaning they should only be processed once), return an object mapping each filename to the number of times it was actually processed. Files with guards are processed at most once; files without guards are processed every time they appear.",
    examples: [
      'includeGuard(["a.h","b.h","a.h"], ["a.h"]) => { "a.h": 1, "b.h": 2 }',
    ],
    constraints: ["File names are strings"],
    functionName: "includeGuard",
    starterCode: `function includeGuard(includes, guarded) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a.h", "b.h", "a.h"], ["a.h"]], expected: { "a.h": 1, "b.h": 2 }, label: "a.h guarded" },
      { input: [["x.h", "x.h", "x.h"], []], expected: { "x.h": 3 }, label: "no guards" },
      { input: [["x.h", "x.h", "x.h"], ["x.h"]], expected: { "x.h": 1 }, label: "all guarded" },
      { input: [["a.h", "b.h"], ["a.h", "b.h"]], expected: { "a.h": 1, "b.h": 1 }, label: "both guarded" },
    ],
  },
  {
    id: "c-bit-pack",
    title: "Pack Values into Bitfields",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "Pack multiple small integer values into a single number using bit manipulation. Given an array of [value, bitWidth] pairs, pack them into a single integer from LSB to MSB. Each value occupies its specified number of bits, and subsequent values are placed in higher bit positions.",
    examples: [
      'bitPack([[1,2],[3,2],[2,2]]) => 45  // binary: 101101',
    ],
    constraints: ["Each value fits in its bitWidth", "Total bits <= 32"],
    functionName: "bitPack",
    starterCode: `function bitPack(fields) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 2], [2, 2]]], expected: 45, label: "3 fields" },
      { input: [[[255, 8]]], expected: 255, label: "single byte" },
      { input: [[[1, 1], [0, 1], [1, 1]]], expected: 5, label: "3 bits" },
      { input: [[[15, 4], [15, 4]]], expected: 255, label: "two nibbles" },
    ],
  },
  {
    id: "c-bit-unpack",
    title: "Unpack Bitfields from Integer",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "Extract multiple values from a packed integer using bit manipulation. Given a packed integer and an array of [fieldName, bitWidth] pairs (ordered from LSB), extract each field's value by masking and shifting. Return an object mapping field names to their values.",
    examples: [
      'bitUnpack(45, [["a",2],["b",2],["c",2]]) => { a: 1, b: 3, c: 2 }',
    ],
    constraints: ["Total bits <= 32"],
    functionName: "bitUnpack",
    starterCode: `function bitUnpack(packed, fields) {\n  // Your code here\n}`,
    testCases: [
      { input: [45, [["a", 2], ["b", 2], ["c", 2]]], expected: { a: 1, b: 3, c: 2 }, label: "3 fields" },
      { input: [255, [["low", 4], ["high", 4]]], expected: { low: 15, high: 15 }, label: "nibbles" },
      { input: [5, [["x", 1], ["y", 1], ["z", 1]]], expected: { x: 1, y: 0, z: 1 }, label: "3 bits" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19 – LEGENDARY: Signal handling, process trees
  // ══════════════════════════════════════════════════════════
  {
    id: "c-signal-handler",
    title: "Signal Handler Dispatch",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "Simulate a signal handling system. Given a list of [signalName, handlerAction] registrations and a list of signals received, determine the action taken for each signal. If a handler is registered, return that handler's action. Otherwise return 'terminate' (the default). Special rule: 'SIGKILL' always results in 'terminate' regardless of any registered handler.",
    examples: [
      'signalSim([["SIGINT","ignore"],["SIGTERM","cleanup"]], ["SIGINT","SIGTERM","SIGKILL"]) => ["ignore","cleanup","terminate"]',
    ],
    constraints: ["SIGKILL cannot be caught (always terminate)"],
    functionName: "signalSim",
    starterCode: `function signalSim(handlers, signals) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["SIGINT", "ignore"], ["SIGTERM", "cleanup"]], ["SIGINT", "SIGTERM", "SIGKILL"]], expected: ["ignore", "cleanup", "terminate"], label: "mixed signals" },
      { input: [[], ["SIGINT"]], expected: ["terminate"], label: "no handler" },
      { input: [[["SIGINT", "handle"]], ["SIGKILL"]], expected: ["terminate"], label: "SIGKILL uncatchable" },
      { input: [[["SIGUSR1", "custom"]], ["SIGUSR1", "SIGUSR1"]], expected: ["custom", "custom"], label: "repeated signal" },
    ],
  },
  {
    id: "c-wait-sim",
    title: "Process Tree Parent Lookup",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "Given a process tree as nested objects `{ pid, children: [...] }` and an array of child PIDs that exit, determine each child's immediate parent. Return an array of `{ childPid, parentPid }` objects for each exiting child.",
    examples: [
      'simWait({ pid: 1, children: [{ pid: 2, children: [] }, { pid: 3, children: [] }] }, [2, 3]) => [{ childPid: 2, parentPid: 1 }, { childPid: 3, parentPid: 1 }]',
    ],
    constraints: ["Exit order contains valid child PIDs"],
    functionName: "simWait",
    starterCode: `function simWait(procTree, exitOrder) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ pid: 1, children: [{ pid: 2, children: [] }, { pid: 3, children: [] }] }, [2, 3]], expected: [{ childPid: 2, parentPid: 1 }, { childPid: 3, parentPid: 1 }], label: "two children exit" },
      { input: [{ pid: 1, children: [{ pid: 2, children: [{ pid: 3, children: [] }] }] }, [3]], expected: [{ childPid: 3, parentPid: 2 }], label: "grandchild exits" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 20 – IMPOSSIBLE: Shared memory, concurrency primitives
  // ══════════════════════════════════════════════════════════
  {
    id: "c-shared-memory",
    title: "Simulate Shared Memory",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "Simulate shared memory between two processes. Given a shared buffer (array) and a list of operations from two 'processes' ('P1:write:index:value', 'P2:read:index', etc.), execute them sequentially and return all read results in order.",
    examples: [
      'sharedMem([0,0], ["P1:write:0:42","P2:read:0"]) => [42]',
    ],
    constraints: ["Operations are valid", "Indices are within buffer bounds"],
    functionName: "sharedMem",
    starterCode: `function sharedMem(buffer, ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], ["P1:write:0:42", "P2:read:0"]], expected: [42], label: "write then read" },
      { input: [[0, 0, 0], ["P1:write:0:1", "P2:write:1:2", "P1:read:1", "P2:read:0"]], expected: [2, 1], label: "cross reads" },
      { input: [[0], ["P1:write:0:10", "P1:write:0:20", "P2:read:0"]], expected: [20], label: "overwrite" },
    ],
  },
  {
    id: "c-semaphore",
    title: "Simulate Semaphore",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "Simulate a counting semaphore. Given an initial value and a list of operations ('wait' attempts to decrement -- succeeds with 'ok' if value > 0, returns 'blocked' if value is 0; 'post' increments the value), return an array of operation results ('ok' for successful waits, 'blocked' for failed waits) followed by the final semaphore value as the last element.",
    examples: [
      'semSim(1, ["wait","post","wait","wait"]) => ["ok","ok","ok","blocked",0]',
    ],
    constraints: ["Initial value >= 0"],
    functionName: "semSim",
    starterCode: `function semSim(initial, ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, ["wait", "post", "wait", "wait"]], expected: ["ok", "ok", "ok", "blocked", 0], label: "basic semaphore" },
      { input: [2, ["wait", "wait", "wait"]], expected: ["ok", "ok", "blocked", 0], label: "exhaust semaphore" },
      { input: [0, ["post", "wait"]], expected: ["ok", 0], label: "post then wait" },
      { input: [3, ["wait", "wait", "wait"]], expected: ["ok", "ok", "ok", 0], label: "exact count" },
    ],
  },
  {
    id: "c-message-queue",
    title: "Typed Message Queue",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "Simulate a typed message queue. Each message has a type (positive integer) and data string. 'send:type:data' enqueues a message. 'recv:type' dequeues and returns the first message of the given type. If type is 0, receive the first message of any type. Return all received message data values as an array.",
    examples: [
      'msgQueue(["send:1:hello","send:2:world","recv:1"]) => ["hello"]',
    ],
    constraints: ["recv type 0 matches any message"],
    functionName: "msgQueue",
    starterCode: `function msgQueue(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["send:1:hello", "send:2:world", "recv:1"]], expected: ["hello"], label: "recv by type" },
      { input: [["send:1:a", "send:1:b", "recv:1", "recv:1"]], expected: ["a", "b"], label: "FIFO within type" },
      { input: [["send:1:x", "send:2:y", "recv:0"]], expected: ["x"], label: "recv any (type 0)" },
      { input: [["send:1:a", "send:2:b", "send:3:c", "recv:2"]], expected: ["b"], label: "skip to type 2" },
    ],
  },
  {
    id: "c-mmap-sim",
    title: "Simulate Memory-Mapped Buffer I/O",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "Simulate memory-mapped buffer I/O where contents can be read and written through direct offset-based operations. Given a content string and a list of operations ('read:offset:length' extracts a substring, 'write:offset:data' replaces characters at the given offset), execute them in order and return all read results as an array.",
    examples: [
      'mmapSim("hello world", ["read:0:5","write:6:earth","read:6:5"]) => ["hello","earth"]',
    ],
    constraints: ["Offsets and lengths are valid"],
    functionName: "mmapSim",
    starterCode: `function mmapSim(fileContent, ops) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world", ["read:0:5", "write:6:earth", "read:6:5"]], expected: ["hello", "earth"], label: "read-write-read" },
      { input: ["abcdef", ["read:0:6"]], expected: ["abcdef"], label: "read all" },
      { input: ["test", ["write:0:BEST", "read:0:4"]], expected: ["BEST"], label: "overwrite" },
    ],
  },
];
