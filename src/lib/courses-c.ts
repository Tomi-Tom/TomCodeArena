import type { Challenge } from "./challenges";

export const cChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1 – BEGINNER: Variables, printf simulation, basic types
  // ══════════════════════════════════════════════════════════
  {
    id: "c-declare-int",
    title: "Declare an Integer Variable",
    difficulty: "1-beginner",
    category: "C Language",
    description:
      "In C, you declare variables with a type: `int x = 42;`. Simulate this by writing a function that takes a value and returns an object `{ type: 'int', value: n }` representing a C-style typed variable. If the value is not an integer, truncate it (like C's implicit cast from float to int).",
    examples: [
      'declareInt(42) => { type: "int", value: 42 }',
      'declareInt(3.7) => { type: "int", value: 3 }',
    ],
    constraints: ["-2^31 <= n <= 2^31 - 1"],
    functionName: "declareInt",
    starterCode: `function declareInt(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: { type: "int", value: 42 }, label: "declareInt(42)" },
      { input: [3.7], expected: { type: "int", value: 3 }, label: "declareInt(3.7)" },
      { input: [-5.9], expected: { type: "int", value: -5 }, label: "declareInt(-5.9)" },
      { input: [0], expected: { type: "int", value: 0 }, label: "declareInt(0)" },
    ],
  },
  {
    id: "c-declare-float",
    title: "Declare a Float Variable",
    difficulty: "1-beginner",
    category: "C Language",
    description:
      "In C, `float f = 3.14f;` declares a single-precision floating point. Simulate by returning `{ type: 'float', value: n }`. Round to 6 decimal places to simulate float precision loss.",
    examples: [
      'declareFloat(3.14) => { type: "float", value: 3.14 }',
      'declareFloat(1/3) => { type: "float", value: 0.333333 }',
    ],
    constraints: ["Any numeric value"],
    functionName: "declareFloat",
    starterCode: `function declareFloat(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [3.14], expected: { type: "float", value: 3.14 }, label: "declareFloat(3.14)" },
      { input: [0.3333333333], expected: { type: "float", value: 0.333333 }, label: "declareFloat(1/3 approx)" },
      { input: [0], expected: { type: "float", value: 0 }, label: "declareFloat(0)" },
      { input: [-2.718281828], expected: { type: "float", value: -2.718282 }, label: "declareFloat(-e)" },
    ],
  },
  {
    id: "c-declare-char",
    title: "Declare a Char Variable",
    difficulty: "1-beginner",
    category: "C Language",
    description:
      "In C, `char c = 'A';` stores a character as its ASCII code (65). Given a single character string, return `{ type: 'char', value: <ascii_code> }`. This mirrors how C stores chars as small integers.",
    examples: ['declareChar("A") => { type: "char", value: 65 }'],
    constraints: ["Input is a single printable ASCII character"],
    functionName: "declareChar",
    starterCode: `function declareChar(ch) {\n  // Your code here\n}`,
    testCases: [
      { input: ["A"], expected: { type: "char", value: 65 }, label: 'declareChar("A")' },
      { input: ["a"], expected: { type: "char", value: 97 }, label: 'declareChar("a")' },
      { input: ["0"], expected: { type: "char", value: 48 }, label: 'declareChar("0")' },
      { input: [" "], expected: { type: "char", value: 32 }, label: 'declareChar(" ")' },
    ],
  },
  {
    id: "c-printf-basic",
    title: "Simulate printf with %d",
    difficulty: "1-beginner",
    category: "C Language",
    description:
      "In C, `printf(\"Value: %d\", 42)` prints formatted output. Simulate printf by replacing `%d` (integer), `%s` (string), and `%f` (float with 6 decimals) placeholders in a format string with the provided arguments. Only handle one placeholder per call for now.",
    examples: [
      'cPrintf("Value: %d", 42) => "Value: 42"',
      'cPrintf("Name: %s", "Alice") => "Name: Alice"',
    ],
    constraints: ["Format string contains exactly one placeholder"],
    functionName: "cPrintf",
    starterCode: `function cPrintf(fmt, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Value: %d", 42], expected: "Value: 42", label: "cPrintf %d" },
      { input: ["Name: %s", "Alice"], expected: "Name: Alice", label: "cPrintf %s" },
      { input: ["Pi: %f", 3.14], expected: "Pi: 3.140000", label: "cPrintf %f" },
      { input: ["Char: %d", 65], expected: "Char: 65", label: "cPrintf %d for char" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2 – NOVICE: scanf simulation, type casting, arithmetic
  // ══════════════════════════════════════════════════════════
  {
    id: "c-printf-multi",
    title: "Printf with Multiple Arguments",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "Extend printf to handle multiple format specifiers. Given a format string and an array of arguments, replace each `%d`, `%s`, or `%f` placeholder in order. In C, `printf(\"%s is %d years old\", name, age)` processes arguments left to right.",
    examples: [
      'cPrintfMulti("%s is %d", ["Alice", 30]) => "Alice is 30"',
    ],
    constraints: ["Number of placeholders equals number of arguments"],
    functionName: "cPrintfMulti",
    starterCode: `function cPrintfMulti(fmt, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["%s is %d", ["Alice", 30]], expected: "Alice is 30", label: "name and age" },
      { input: ["%d + %d = %d", [1, 2, 3]], expected: "1 + 2 = 3", label: "addition" },
      { input: ["%s: %f", ["pi", 3.14]], expected: "pi: 3.140000", label: "label and float" },
      { input: ["no format", []], expected: "no format", label: "no placeholders" },
    ],
  },
  {
    id: "c-scanf-sim",
    title: "Simulate scanf Parsing",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "In C, `scanf(\"%d %d\", &a, &b)` reads formatted input from a string. Given a format string and an input string, parse values according to `%d` (integer) and `%s` (word) specifiers. Return an array of parsed values. This simulates how scanf extracts typed data from text.",
    examples: [
      'cScanf("%d %d", "10 20") => [10, 20]',
      'cScanf("%s %d", "hello 42") => ["hello", 42]',
    ],
    constraints: ["Input is well-formed and matches the format"],
    functionName: "cScanf",
    starterCode: `function cScanf(fmt, input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["%d %d", "10 20"], expected: [10, 20], label: "two ints" },
      { input: ["%s %d", "hello 42"], expected: ["hello", 42], label: "string and int" },
      { input: ["%d %s %d", "5 test 10"], expected: [5, "test", 10], label: "mixed" },
      { input: ["%s", "word"], expected: ["word"], label: "single string" },
    ],
  },
  {
    id: "c-type-cast",
    title: "C-Style Type Casting",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "In C, casting changes a value's type: `(int)3.7` gives `3`, `(float)5` gives `5.0`, `(char)65` gives `'A'`. Implement a function that takes a value and a target type string ('int', 'float', 'char') and returns the cast result. For 'char', return the character string. For 'int', truncate. For 'float', keep as number.",
    examples: [
      'typeCast(3.7, "int") => 3',
      'typeCast(65, "char") => "A"',
    ],
    constraints: ["Target type is 'int', 'float', or 'char'"],
    functionName: "typeCast",
    starterCode: `function typeCast(value, targetType) {\n  // Your code here\n}`,
    testCases: [
      { input: [3.7, "int"], expected: 3, label: "float to int" },
      { input: [65, "char"], expected: "A", label: "int to char" },
      { input: [5, "float"], expected: 5.0, label: "int to float" },
      { input: [-3.9, "int"], expected: -3, label: "negative float to int" },
      { input: [97, "char"], expected: "a", label: "97 to char" },
    ],
  },
  {
    id: "c-sizeof-sim",
    title: "Simulate sizeof Operator",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "In C, `sizeof(int)` returns the number of bytes a type occupies. Simulate sizeof for common C types: char=1, short=2, int=4, long=8, float=4, double=8, pointer=8 (64-bit). Given a type name string, return its size in bytes.",
    examples: [
      'sizeofType("int") => 4',
      'sizeofType("char") => 1',
    ],
    constraints: ["Type is one of: char, short, int, long, float, double, pointer"],
    functionName: "sizeofType",
    starterCode: `function sizeofType(typeName) {\n  // Your code here\n}`,
    testCases: [
      { input: ["int"], expected: 4, label: "sizeof(int)" },
      { input: ["char"], expected: 1, label: "sizeof(char)" },
      { input: ["double"], expected: 8, label: "sizeof(double)" },
      { input: ["short"], expected: 2, label: "sizeof(short)" },
      { input: ["pointer"], expected: 8, label: "sizeof(pointer)" },
      { input: ["float"], expected: 4, label: "sizeof(float)" },
      { input: ["long"], expected: 8, label: "sizeof(long)" },
    ],
  },

  {
    id: "c-integer-overflow",
    title: "Detect Integer Overflow",
    difficulty: "2-novice",
    category: "C Language",
    description:
      "In C, signed integer overflow is undefined behavior. For a 32-bit int, values wrap around at 2^31 - 1 (2147483647). Given two integers, return their sum if it fits in a 32-bit signed int, or the string 'overflow' if it would exceed the range [-2147483648, 2147483647].",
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
  // LEVEL 3 – BASIC: Pointers simulation, address-of, dereference
  // ══════════════════════════════════════════════════════════
  {
    id: "c-pointer-create",
    title: "Create a Pointer",
    difficulty: "3-basic",
    category: "C Language",
    description:
      "In C, `int x = 10; int *p = &x;` creates a pointer `p` that stores the address of `x`. Simulate pointers using objects. Given a variable name and value, return a 'memory' object: `{ [name]: value, [name+'_ptr']: name }`. The pointer stores the 'address' (variable name) it points to.",
    examples: [
      'createPointer("x", 10) => { x: 10, x_ptr: "x" }',
    ],
    constraints: ["Variable name is a valid identifier"],
    functionName: "createPointer",
    starterCode: `function createPointer(name, value) {\n  // Your code here\n}`,
    testCases: [
      { input: ["x", 10], expected: { x: 10, x_ptr: "x" }, label: "pointer to x" },
      { input: ["count", 0], expected: { count: 0, count_ptr: "count" }, label: "pointer to count" },
      { input: ["val", -5], expected: { val: -5, val_ptr: "val" }, label: "pointer to val" },
    ],
  },
  {
    id: "c-dereference",
    title: "Dereference a Pointer",
    difficulty: "3-basic",
    category: "C Language",
    description:
      "In C, `*p` dereferences a pointer to get the value it points to. Given a memory object (like `{ x: 10, x_ptr: 'x' }`) and a pointer name (like 'x_ptr'), return the value the pointer points to. This simulates the `*` dereference operator.",
    examples: [
      'deref({ x: 10, x_ptr: "x" }, "x_ptr") => 10',
    ],
    constraints: ["Pointer exists in memory and points to a valid variable"],
    functionName: "deref",
    starterCode: `function deref(memory, ptrName) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 10, x_ptr: "x" }, "x_ptr"], expected: 10, label: "deref x_ptr" },
      { input: [{ a: 42, b: 99, a_ptr: "a" }, "a_ptr"], expected: 42, label: "deref a_ptr" },
      { input: [{ val: -7, val_ptr: "val" }, "val_ptr"], expected: -7, label: "deref val_ptr" },
    ],
  },
  {
    id: "c-pointer-assign",
    title: "Assign Through a Pointer",
    difficulty: "3-basic",
    category: "C Language",
    description:
      "In C, `*p = 20;` changes the value at the address the pointer holds. Given a memory object, a pointer name, and a new value, modify the pointed-to variable and return the updated memory object. This simulates writing through a pointer.",
    examples: [
      'ptrAssign({ x: 10, x_ptr: "x" }, "x_ptr", 20) => { x: 20, x_ptr: "x" }',
    ],
    constraints: ["Pointer and target variable exist in memory"],
    functionName: "ptrAssign",
    starterCode: `function ptrAssign(memory, ptrName, newVal) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 10, x_ptr: "x" }, "x_ptr", 20], expected: { x: 20, x_ptr: "x" }, label: "*p = 20" },
      { input: [{ a: 0, a_ptr: "a" }, "a_ptr", 99], expected: { a: 99, a_ptr: "a" }, label: "*p = 99" },
      { input: [{ v: 5, v_ptr: "v" }, "v_ptr", -1], expected: { v: -1, v_ptr: "v" }, label: "*p = -1" },
    ],
  },
  {
    id: "c-swap-pointers",
    title: "Swap via Pointers",
    difficulty: "3-basic",
    category: "C Language",
    description:
      "In C, swapping two variables requires pointers: `void swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }`. Given an array of two numbers (simulating two variables passed by pointer), swap them and return the array. This demonstrates why C needs pointers for swap.",
    examples: ["swapViaPtr([3, 7]) => [7, 3]"],
    constraints: ["Array has exactly 2 elements"],
    functionName: "swapViaPtr",
    starterCode: `function swapViaPtr(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 7]], expected: [7, 3], label: "swap 3,7" },
      { input: [[0, 0]], expected: [0, 0], label: "swap 0,0" },
      { input: [[-1, 1]], expected: [1, -1], label: "swap -1,1" },
      { input: [[100, 200]], expected: [200, 100], label: "swap 100,200" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4 – EASY: Pointer arithmetic, arrays vs pointers
  // ══════════════════════════════════════════════════════════
  {
    id: "c-ptr-arithmetic",
    title: "Pointer Arithmetic",
    difficulty: "4-easy",
    category: "C Language",
    description:
      "In C, if `int *p` points to `arr[0]`, then `*(p+2)` accesses `arr[2]`. Pointer arithmetic accounts for type size: adding 1 to an `int*` advances by `sizeof(int)` bytes. Given an array and an offset, return the element at that offset (simulating `*(arr + offset)`).",
    examples: ["ptrArith([10,20,30,40], 2) => 30"],
    constraints: ["0 <= offset < array length"],
    functionName: "ptrArith",
    starterCode: `function ptrArith(arr, offset) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30, 40], 2], expected: 30, label: "*(arr+2)" },
      { input: [[5, 10, 15], 0], expected: 5, label: "*(arr+0)" },
      { input: [[1, 2, 3, 4, 5], 4], expected: 5, label: "*(arr+4)" },
      { input: [[99], 0], expected: 99, label: "single element" },
    ],
  },
  {
    id: "c-ptr-diff",
    title: "Pointer Difference",
    difficulty: "4-easy",
    category: "C Language",
    description:
      "In C, subtracting two pointers gives the number of elements between them: `ptrdiff_t d = p2 - p1;`. Given an array and two indices (simulating pointer positions), return the difference `idx2 - idx1`. This is useful for calculating distances in arrays.",
    examples: ["ptrDiff([10,20,30,40,50], 1, 4) => 3"],
    constraints: ["Both indices are valid"],
    functionName: "ptrDiff",
    starterCode: `function ptrDiff(arr, idx1, idx2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30, 40, 50], 1, 4], expected: 3, label: "diff 4-1" },
      { input: [[1, 2, 3], 0, 2], expected: 2, label: "diff 2-0" },
      { input: [[1, 2, 3, 4], 2, 2], expected: 0, label: "same position" },
      { input: [[1, 2, 3, 4, 5], 3, 0], expected: -3, label: "negative diff" },
    ],
  },
  {
    id: "c-array-decay",
    title: "Array to Pointer Decay",
    difficulty: "4-easy",
    category: "C Language",
    description:
      "In C, when you pass an array to a function, it 'decays' to a pointer to its first element. The function loses knowledge of the array's size. Simulate this: given an array, return an object `{ ptr: firstElement, size: 'unknown' }`. Then write a version that also receives the size (like C functions often require).",
    examples: [
      'arrayDecay([1,2,3]) => { ptr: 1, size: "unknown" }',
    ],
    constraints: ["Array is non-empty"],
    functionName: "arrayDecay",
    starterCode: `function arrayDecay(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: { ptr: 1, size: "unknown" }, label: "3-element array" },
      { input: [[42]], expected: { ptr: 42, size: "unknown" }, label: "single element" },
      { input: [[10, 20]], expected: { ptr: 10, size: "unknown" }, label: "2-element array" },
    ],
  },
  {
    id: "c-array-bracket-to-ptr",
    title: "Array Subscript as Pointer Arithmetic",
    difficulty: "4-easy",
    category: "C Language",
    description:
      "In C, `arr[i]` is equivalent to `*(arr + i)`, and amazingly, `i[arr]` also works! Given an array and an index, implement a function that returns the value using this equivalence. Also handle negative indices by wrapping (undefined behavior in C, but let's be safe).",
    examples: ["arrSubscript([10,20,30], 1) => 20"],
    constraints: ["0 <= index < array length"],
    functionName: "arrSubscript",
    starterCode: `function arrSubscript(arr, i) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30], 1], expected: 20, label: "arr[1]" },
      { input: [[5, 10, 15, 20], 3], expected: 20, label: "arr[3]" },
      { input: [[99], 0], expected: 99, label: "arr[0]" },
      { input: [[1, 2, 3, 4, 5], 2], expected: 3, label: "arr[2]" },
    ],
  },

  {
    id: "c-null-ptr-check",
    title: "NULL Pointer Check",
    difficulty: "4-easy",
    category: "C Language",
    description:
      "In C, dereferencing a NULL pointer is undefined behavior (usually a segfault). Given an array of values where null represents a NULL pointer, filter out the NULLs and return only valid (non-null) values. This simulates defensive C programming: always check for NULL before dereferencing.",
    examples: [
      'filterNull([1, null, 3, null, 5]) => [1, 3, 5]',
    ],
    constraints: ["Array may contain any mix of values and nulls"],
    functionName: "filterNull",
    starterCode: `function filterNull(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, null, 3, null, 5]], expected: [1, 3, 5], label: "mixed" },
      { input: [[null, null]], expected: [], label: "all null" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "no nulls" },
      { input: [[]], expected: [], label: "empty" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 – ELEMENTARY: Null-terminated strings
  // ══════════════════════════════════════════════════════════
  {
    id: "c-str-null-term",
    title: "Create Null-Terminated String",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "In C, strings are arrays of chars terminated by a null character '\\0'. Given a string, return an array of character codes with 0 appended at the end (simulating a null-terminated char array). `\"Hi\"` becomes `[72, 105, 0]`.",
    examples: ['toNullTerminated("Hi") => [72, 105, 0]'],
    constraints: ["Input is a valid ASCII string"],
    functionName: "toNullTerminated",
    starterCode: `function toNullTerminated(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hi"], expected: [72, 105, 0], label: '"Hi"' },
      { input: [""], expected: [0], label: 'empty string' },
      { input: ["A"], expected: [65, 0], label: '"A"' },
      { input: ["abc"], expected: [97, 98, 99, 0], label: '"abc"' },
    ],
  },
  {
    id: "c-strlen",
    title: "Implement strlen",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "In C, `strlen(s)` counts characters until it hits '\\0'. Given a null-terminated array (array of char codes ending with 0), return the length (not counting the null terminator). This is how C determines string length at runtime — there's no stored length field.",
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
    id: "c-strcpy",
    title: "Implement strcpy",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "In C, `strcpy(dest, src)` copies a null-terminated string from src to dest (including the null terminator). Given a source null-terminated array, return a new array that is a copy. This simulates the most dangerous function in C — no bounds checking!",
    examples: ["myStrcpy([72, 105, 0]) => [72, 105, 0]"],
    constraints: ["Source array is null-terminated"],
    functionName: "myStrcpy",
    starterCode: `function myStrcpy(src) {\n  // Your code here\n}`,
    testCases: [
      { input: [[72, 105, 0]], expected: [72, 105, 0], label: "strcpy('Hi')" },
      { input: [[0]], expected: [0], label: "strcpy('')" },
      { input: [[65, 66, 67, 0]], expected: [65, 66, 67, 0], label: "strcpy('ABC')" },
    ],
  },
  {
    id: "c-strcmp",
    title: "Implement strcmp",
    difficulty: "5-elementary",
    category: "C Language",
    description:
      "In C, `strcmp(s1, s2)` compares two strings lexicographically. Returns negative if s1 < s2, 0 if equal, positive if s1 > s2. Given two null-terminated arrays, compare them character by character. Return -1, 0, or 1.",
    examples: [
      "myStrcmp([65, 0], [66, 0]) => -1",
      "myStrcmp([65, 0], [65, 0]) => 0",
    ],
    constraints: ["Both arrays are null-terminated"],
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
  // LEVEL 6 – INTERMEDIATE LOW: More string.h functions
  // ══════════════════════════════════════════════════════════
  {
    id: "c-strcat",
    title: "Implement strcat",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "In C, `strcat(dest, src)` appends src to dest. It finds the null terminator in dest, then copies src there. Given two null-terminated arrays, return a new concatenated null-terminated array. In real C, dest must have enough space — buffer overflows are a classic security bug.",
    examples: ["myStrcat([72,105,0], [33,0]) => [72,105,33,0]"],
    constraints: ["Both arrays are null-terminated"],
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
    title: "Implement strstr",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "In C, `strstr(haystack, needle)` finds the first occurrence of needle in haystack, returning a pointer to it (or NULL). Given two strings, return the index of the first occurrence of needle in haystack, or -1 if not found. This simulates the pointer offset.",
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
    title: "Implement strncpy",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "In C, `strncpy(dest, src, n)` copies at most n characters from src. If src is shorter than n, the rest is filled with null characters. Given a string and n, return an array of exactly n character codes (padded with 0s if needed). This is the 'safer' version of strcpy.",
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
    title: "Implement atoi",
    difficulty: "6-intermediate-low",
    category: "C Language",
    description:
      "In C, `atoi(str)` converts a string to an integer. It skips leading whitespace, handles an optional +/- sign, then converts digits until a non-digit is found. Given a string, implement this behavior. Return 0 for invalid input (like C's atoi).",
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
  // LEVEL 7 – INTERMEDIATE: Structs, typedef
  // ══════════════════════════════════════════════════════════
  {
    id: "c-struct-create",
    title: "Create a Struct",
    difficulty: "7-intermediate",
    category: "C Language",
    description:
      "In C, `struct Point { int x; int y; };` defines a composite type. Simulate struct creation: given field names and values, return an object. Also include a `_type` field with the struct name. This simulates `struct Point p = {3, 4};`.",
    examples: [
      'createStruct("Point", ["x","y"], [3,4]) => { _type: "Point", x: 3, y: 4 }',
    ],
    constraints: ["Field names and values arrays have equal length"],
    functionName: "createStruct",
    starterCode: `function createStruct(name, fields, values) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Point", ["x", "y"], [3, 4]], expected: { _type: "Point", x: 3, y: 4 }, label: "Point struct" },
      { input: ["Person", ["name", "age"], ["Alice", 30]], expected: { _type: "Person", name: "Alice", age: 30 }, label: "Person struct" },
      { input: ["Single", ["val"], [42]], expected: { _type: "Single", val: 42 }, label: "one field" },
    ],
  },
  {
    id: "c-struct-access",
    title: "Struct Member Access (dot vs arrow)",
    difficulty: "7-intermediate",
    category: "C Language",
    description:
      "In C, `p.x` accesses a struct member directly, while `ptr->x` dereferences a pointer then accesses (equivalent to `(*ptr).x`). Given a struct object and a field name, return the field value. Given an object with a `_ptr` key pointing to a struct, resolve the indirection first. The access mode is specified as 'dot' or 'arrow'.",
    examples: [
      'structAccess({ _type: "Point", x: 3, y: 4 }, "x", "dot") => 3',
    ],
    constraints: ["Field exists in struct"],
    functionName: "structAccess",
    starterCode: `function structAccess(obj, field, mode) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ _type: "Point", x: 3, y: 4 }, "x", "dot"], expected: 3, label: "p.x" },
      { input: [{ _type: "Point", x: 3, y: 4 }, "y", "dot"], expected: 4, label: "p.y" },
      { input: [{ _ptr: { _type: "Point", x: 10, y: 20 } }, "x", "arrow"], expected: 10, label: "ptr->x" },
      { input: [{ _ptr: { _type: "Point", x: 10, y: 20 } }, "y", "arrow"], expected: 20, label: "ptr->y" },
    ],
  },
  {
    id: "c-enum-define",
    title: "Define an Enum",
    difficulty: "7-intermediate",
    category: "C Language",
    description:
      "In C, `enum Color { RED, GREEN, BLUE };` assigns sequential integers starting from 0. Given an array of enum names, return an object mapping each name to its integer value. Optionally, a starting value can be specified for the first element.",
    examples: [
      'defineEnum(["RED","GREEN","BLUE"], 0) => { RED: 0, GREEN: 1, BLUE: 2 }',
    ],
    constraints: ["Names array is non-empty", "Start value is an integer"],
    functionName: "defineEnum",
    starterCode: `function defineEnum(names, start) {\n  // Your code here\n}`,
    testCases: [
      { input: [["RED", "GREEN", "BLUE"], 0], expected: { RED: 0, GREEN: 1, BLUE: 2 }, label: "colors from 0" },
      { input: [["OFF", "ON"], 0], expected: { OFF: 0, ON: 1 }, label: "boolean-like" },
      { input: [["A", "B", "C"], 5], expected: { A: 5, B: 6, C: 7 }, label: "start from 5" },
      { input: [["ONLY"], 10], expected: { ONLY: 10 }, label: "single value" },
    ],
  },
  {
    id: "c-union-sim",
    title: "Simulate a Union",
    difficulty: "7-intermediate",
    category: "C Language",
    description:
      "In C, a `union` overlaps all members in the same memory. Only the last written member has a valid value, and `sizeof(union)` equals the largest member. Simulate: return an object with a `_activeField` tracking which was last set, the value, and `_size` as the max sizeof all field types. Types: int=4, float=4, double=8, char=1.",
    examples: [
      'createUnion(["i","f","d"], ["int","float","double"], "i", 42) => { _activeField: "i", value: 42, _size: 8 }',
    ],
    constraints: ["Field types are valid C types"],
    functionName: "createUnion",
    starterCode: `function createUnion(fields, types, activeField, value) {\n  // Your code here\n}`,
    testCases: [
      { input: [["i", "f", "d"], ["int", "float", "double"], "i", 42], expected: { _activeField: "i", value: 42, _size: 8 }, label: "int active" },
      { input: [["a", "b"], ["char", "int"], "b", 100], expected: { _activeField: "b", value: 100, _size: 4 }, label: "int active" },
      { input: [["x"], ["double"], "x", 3.14], expected: { _activeField: "x", value: 3.14, _size: 8 }, label: "single double" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8 – INTERMEDIATE HIGH: Struct padding, sizeof struct, nested structs
  // ══════════════════════════════════════════════════════════
  {
    id: "c-sizeof-struct",
    title: "Calculate sizeof a Struct",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "In C, struct size includes padding for alignment. Each field must be aligned to its own size, and the struct's total size must be a multiple of its largest member's alignment. Given an array of field types (char=1, short=2, int=4, double=8), calculate the total struct size with padding. Fields are laid out in order.",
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
    title: "Nested Struct Access",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "In C, structs can be nested: `struct Rect { struct Point topLeft; struct Point bottomRight; };`. Given a nested object and a dot-separated path string (like 'topLeft.x'), return the value at that path. This simulates `rect.topLeft.x` access.",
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
    title: "Simulate typedef",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "In C, `typedef unsigned long size_t;` creates a type alias. Simulate a typedef registry: given a list of [alias, originalType] pairs, resolve a type alias (following chains). If the type has no alias, return it as-is.",
    examples: [
      'resolveTypedef([["size_t","unsigned long"],["uint","unsigned int"]], "size_t") => "unsigned long"',
    ],
    constraints: ["No circular typedefs"],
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
    title: "Simulate Bitfields",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "In C, `struct Flags { unsigned int bold : 1; unsigned int italic : 1; unsigned int size : 4; };` packs fields into bits. Given a single integer and an array of [fieldName, bitWidth] pairs (in order from LSB), extract each field's value. Fields are packed from least significant bit.",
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

  {
    id: "c-sizeof-array",
    title: "Calculate sizeof for Arrays",
    difficulty: "8-intermediate-high",
    category: "C Language",
    description:
      "In C, `sizeof(arr)` for a local array gives total bytes (elements * element size), but after decay to pointer, `sizeof(ptr)` gives pointer size (8). Given an element type and count, return `{ arraySize: count * typeSize, pointerSize: 8 }`. Types: char=1, short=2, int=4, double=8.",
    examples: [
      'sizeofArray("int", 10) => { arraySize: 40, pointerSize: 8 }',
    ],
    constraints: ["count >= 0"],
    functionName: "sizeofArray",
    starterCode: `function sizeofArray(type, count) {\n  // Your code here\n}`,
    testCases: [
      { input: ["int", 10], expected: { arraySize: 40, pointerSize: 8 }, label: "int[10]" },
      { input: ["char", 100], expected: { arraySize: 100, pointerSize: 8 }, label: "char[100]" },
      { input: ["double", 5], expected: { arraySize: 40, pointerSize: 8 }, label: "double[5]" },
      { input: ["short", 0], expected: { arraySize: 0, pointerSize: 8 }, label: "empty array" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9 – ADVANCED LOW: Dynamic memory, malloc/free simulation
  // ══════════════════════════════════════════════════════════
  {
    id: "c-malloc-sim",
    title: "Simulate malloc and free",
    difficulty: "9-advanced-low",
    category: "C Language",
    description:
      "In C, `malloc(n)` allocates n bytes on the heap and returns a pointer. `free(ptr)` releases it. Simulate a memory allocator: given a sequence of operations ['malloc:4', 'malloc:8', 'free:0', 'malloc:2'], track allocations and return the final state as an array of {addr, size, freed} objects. Addresses start at 1000 and increment by allocation size.",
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
      "A memory leak occurs when allocated memory is never freed. Given a list of operations (['malloc:4', 'malloc:8', 'free:0']), return the total bytes leaked (allocated but never freed). In real C, tools like Valgrind detect these leaks.",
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
      "Double freeing memory is undefined behavior in C and a common security vulnerability. Given a list of operations, return true if any allocation is freed more than once. Return false if all frees are valid.",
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
      "Using memory after freeing it is undefined behavior. Given a list of operations ('malloc:N', 'free:I', 'read:I', 'write:I'), detect if any read or write occurs on an already-freed allocation. Return true if use-after-free is detected.",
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
  // LEVEL 10 – ADVANCED: Advanced memory management
  // ══════════════════════════════════════════════════════════
  {
    id: "c-calloc-sim",
    title: "Simulate calloc",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "In C, `calloc(n, size)` allocates n*size bytes and zeroes them (unlike malloc). Given n (count) and size (bytes each), return an array of n zeros representing the zero-initialized memory blocks.",
    examples: ["myCalloc(3, 4) => [0, 0, 0]"],
    constraints: ["n >= 0, size > 0"],
    functionName: "myCalloc",
    starterCode: `function myCalloc(n, size) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 4], expected: [0, 0, 0], label: "3 ints" },
      { input: [5, 1], expected: [0, 0, 0, 0, 0], label: "5 chars" },
      { input: [0, 4], expected: [], label: "zero elements" },
      { input: [1, 8], expected: [0], label: "1 double" },
    ],
  },
  {
    id: "c-realloc-sim",
    title: "Simulate realloc",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "In C, `realloc(ptr, newSize)` resizes allocated memory. If newSize is larger, new space is uninitialized; if smaller, data is truncated. Given an array (current allocation) and a new length, return the resized array. Pad with 0 if growing, truncate if shrinking.",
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
    title: "Simulate memcpy",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "In C, `memcpy(dest, src, n)` copies n bytes from src to dest. Unlike strcpy, it doesn't stop at null bytes. Given a source array, a destination array, a dest offset, and a count, copy count elements from source (starting at 0) to dest at the given offset. Return the modified dest.",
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
    title: "Simulate memset",
    difficulty: "10-advanced",
    category: "C Language",
    description:
      "In C, `memset(ptr, value, n)` fills n bytes with the given value. Commonly used to zero-initialize: `memset(buf, 0, sizeof(buf))`. Given an array, a fill value, a start offset, and a count, fill that region and return the modified array.",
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
  // LEVEL 11 – ADVANCED HIGH: File I/O simulation
  // ══════════════════════════════════════════════════════════
  {
    id: "c-fopen-sim",
    title: "Simulate File Operations",
    difficulty: "11-advanced-high",
    category: "C Language",
    description:
      "In C, `fopen/fwrite/fread/fclose` manage files. Simulate a file system: given a sequence of operations (['open:file.txt:w', 'write:0:hello', 'close:0', 'open:file.txt:r', 'read:1']), execute them and return the final read results as an array. Track open files with handles (indices).",
    examples: [
      'fileSim(["open:f.txt:w","write:0:hello","close:0","open:f.txt:r","read:1"]) => ["hello"]',
    ],
    constraints: ["Operations are valid", "Files are text-based"],
    functionName: "fileSim",
    starterCode: `function fileSim(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["open:f.txt:w", "write:0:hello", "close:0", "open:f.txt:r", "read:1"]], expected: ["hello"], label: "write then read" },
      { input: [["open:a.txt:w", "write:0:abc", "write:0:def", "close:0", "open:a.txt:r", "read:1"]], expected: ["abcdef"], label: "multiple writes" },
      { input: [["open:a.txt:w", "close:0", "open:a.txt:r", "read:1"]], expected: [""], label: "empty file" },
    ],
  },
  {
    id: "c-fprintf-sim",
    title: "Simulate fprintf",
    difficulty: "11-advanced-high",
    category: "C Language",
    description:
      "In C, `fprintf(FILE *f, format, ...)` writes formatted output to a file. Given a format string, arguments array, and a 'file buffer' (string), append the formatted output to the buffer and return it. Reuse printf format specifiers: %d, %s, %f.",
    examples: [
      'myFprintf("", "Count: %d, Name: %s", [5, "Bob"]) => "Count: 5, Name: Bob"',
    ],
    constraints: ["Format specifiers match arguments"],
    functionName: "myFprintf",
    starterCode: `function myFprintf(buffer, fmt, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["", "Count: %d, Name: %s", [5, "Bob"]], expected: "Count: 5, Name: Bob", label: "to empty buffer" },
      { input: ["Line1\n", "Line2: %d", [42]], expected: "Line1\nLine2: 42", label: "append to buffer" },
      { input: ["", "%s=%s", ["key", "val"]], expected: "key=val", label: "key-value" },
    ],
  },
  {
    id: "c-buffered-io",
    title: "Simulate Buffered I/O",
    difficulty: "11-advanced-high",
    category: "C Language",
    description:
      "C uses buffered I/O for efficiency. Data is accumulated in a buffer and 'flushed' when the buffer is full or fflush is called. Simulate: given a buffer size and a list of write strings, return an array of what gets flushed. Each flush happens when accumulated data >= buffer size, or on a 'flush' command.",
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

  {
    id: "c-fseek-sim",
    title: "Simulate fseek and ftell",
    difficulty: "11-advanced-high",
    category: "C Language",
    description:
      "In C, `fseek(f, offset, whence)` moves the file position. whence can be SEEK_SET (0, from start), SEEK_CUR (1, from current), SEEK_END (2, from end). `ftell` returns current position. Given a file length, initial position 0, and a list of seek operations, return the position after each operation.",
    examples: [
      'fseekSim(10, [["set",5],["cur",2],["end",-3]]) => [5,7,7]',
    ],
    constraints: ["Position stays in [0, fileLength]"],
    functionName: "fseekSim",
    starterCode: `function fseekSim(fileLen, ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, [["set", 5], ["cur", 2], ["end", -3]]], expected: [5, 7, 7], label: "mixed seeks" },
      { input: [100, [["set", 0], ["end", 0]]], expected: [0, 100], label: "start and end" },
      { input: [10, [["set", 3], ["cur", -1]]], expected: [3, 2], label: "backward cur" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12 – EXPERT LOW: stdin/stdout, pipes
  // ══════════════════════════════════════════════════════════
  {
    id: "c-stdin-lines",
    title: "Process stdin Line by Line",
    difficulty: "12-expert-low",
    category: "C Language",
    description:
      "In C, `fgets(buf, size, stdin)` reads one line at a time. Simulate reading from stdin: given a multi-line string and a buffer size, split into lines and truncate each to (bufSize - 1) characters (leaving room for null terminator). Return the array of lines.",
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
  {
    id: "c-pipe-sim",
    title: "Simulate Unix Pipe",
    difficulty: "12-expert-low",
    category: "C Language",
    description:
      "In C, `pipe(fd)` creates a unidirectional communication channel with a read end and write end. Simulate: given an array of writes to the pipe and the number of reads to perform, return the read results in FIFO order. This is inter-process communication at its simplest.",
    examples: [
      'pipeSim(["hello","world"], 2) => ["hello","world"]',
    ],
    constraints: ["Number of reads <= number of writes"],
    functionName: "pipeSim",
    starterCode: `function pipeSim(writes, numReads) {\n  // Your code here\n}`,
    testCases: [
      { input: [["hello", "world"], 2], expected: ["hello", "world"], label: "read all" },
      { input: [["a", "b", "c"], 2], expected: ["a", "b"], label: "partial read" },
      { input: [["data"], 1], expected: ["data"], label: "single item" },
      { input: [["x", "y", "z"], 0], expected: [], label: "no reads" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13 – EXPERT: Linked lists C-style
  // ══════════════════════════════════════════════════════════
  {
    id: "c-linked-list-create",
    title: "Create a Linked List (C-style)",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "In C, a linked list node is `struct Node { int data; struct Node *next; };`. Simulate with nested objects: `{ data: 1, next: { data: 2, next: null } }`. Given an array of values, build a singly linked list and return the head node.",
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
      "In C, inserting into a linked list requires pointer manipulation: save the next pointer, create a new node, and re-link. Given a linked list (nested objects), a value, and a position (0-indexed), insert a new node and return the modified list.",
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
    title: "Reverse a Linked List (Pointer Manipulation)",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "In C, reversing a linked list is a classic pointer exercise: iterate with three pointers (prev, current, next). Given a linked list as nested objects, reverse it and return the new head. This is one of the most common C interview questions.",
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
    title: "Free a Linked List",
    difficulty: "13-expert",
    category: "C Language",
    description:
      "In C, you must free each node individually: `while(head) { Node *tmp = head; head = head->next; free(tmp); }`. Given a linked list, count the number of nodes (simulating how many free() calls are needed) and return that count. Forgetting even one node is a memory leak.",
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
  // LEVEL 14 – EXPERT HIGH: Stack/Queue with malloc, binary tree
  // ══════════════════════════════════════════════════════════
  {
    id: "c-stack-malloc",
    title: "Stack with Dynamic Memory",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Implement a stack using linked list nodes (simulating malloc for each push). Given a list of operations (['push:5', 'push:3', 'pop', 'peek']), execute them and return the results of pop and peek operations as an array.",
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
    title: "Queue with Dynamic Memory",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "Implement a queue using linked list nodes (simulating malloc for enqueue, free for dequeue). Given a list of operations (['enqueue:5', 'enqueue:3', 'dequeue']), execute them and return the dequeue results as an array.",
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
    title: "BST Insert (C-style Pointers)",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "In C, BST insertion uses double pointers: `void insert(Node **root, int val)`. Given an initial BST (nested objects with data/left/right) and a value, insert it maintaining BST property. Return the updated tree. Null children are represented as null.",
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
    title: "BST Search (Iterative, C-style)",
    difficulty: "14-expert-high",
    category: "C Language",
    description:
      "In C, BST search iterates: `while(node && node->data != val) node = val < node->data ? node->left : node->right;`. Given a BST and a value, return true if found, false otherwise. Use an iterative approach (not recursive) to mirror C's typical implementation.",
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
  // LEVEL 15 – MASTER LOW: Function pointers, callbacks
  // ══════════════════════════════════════════════════════════
  {
    id: "c-fn-ptr-apply",
    title: "Function Pointers: Apply",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "In C, function pointers let you pass functions as arguments: `int (*op)(int, int)`. Given a string indicating an operation ('add', 'sub', 'mul', 'div') and two numbers, return the result. This simulates selecting and calling through a function pointer.",
    examples: [
      'fnPtrApply("add", 3, 4) => 7',
    ],
    constraints: ["op is one of: add, sub, mul, div", "No division by zero"],
    functionName: "fnPtrApply",
    starterCode: `function fnPtrApply(op, a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add", 3, 4], expected: 7, label: "add" },
      { input: ["sub", 10, 3], expected: 7, label: "sub" },
      { input: ["mul", 5, 6], expected: 30, label: "mul" },
      { input: ["div", 15, 3], expected: 5, label: "div" },
    ],
  },
  {
    id: "c-qsort-sim",
    title: "Implement qsort with Comparator",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "In C, `qsort(arr, n, sizeof(int), compare)` sorts using a comparator function pointer. Implement a sort that takes an array and a comparator name ('asc' or 'desc') and returns the sorted array. The comparator returns negative/zero/positive like C's convention.",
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
    title: "Implement bsearch",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "In C, `bsearch(key, arr, n, size, compare)` performs binary search on a sorted array. Given a sorted array and a target value, return the index of the target or -1 if not found. Implement iterative binary search like C's bsearch.",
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
    id: "c-callback-array",
    title: "Array Transformation with Callback",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "In C, you can pass function pointers to transform array elements: `void transform(int *arr, int n, int (*fn)(int))`. Given an array and a transformation name ('double', 'square', 'negate', 'abs'), apply it to each element and return the result.",
    examples: [
      'transformArr([1,-2,3], "square") => [1,4,9]',
    ],
    constraints: ["Transform is one of: double, square, negate, abs"],
    functionName: "transformArr",
    starterCode: `function transformArr(arr, transform) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, -2, 3], "square"], expected: [1, 4, 9], label: "square" },
      { input: [[1, 2, 3], "double"], expected: [2, 4, 6], label: "double" },
      { input: [[1, -2, 3], "negate"], expected: [-1, 2, -3], label: "negate" },
      { input: [[-1, -2, 3], "abs"], expected: [1, 2, 3], label: "abs" },
    ],
  },

  {
    id: "c-fn-ptr-array",
    title: "Array of Function Pointers",
    difficulty: "15-master-low",
    category: "C Language",
    description:
      "In C, arrays of function pointers enable state machines and command dispatchers. Given an array of operation names and an array of corresponding [a, b] argument pairs, apply each named operation to its arguments and return the results. Operations: 'add', 'sub', 'mul', 'max', 'min'.",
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
  // LEVEL 16 – MASTER: Advanced function pointers, dispatch tables
  // ══════════════════════════════════════════════════════════
  {
    id: "c-dispatch-table",
    title: "Function Dispatch Table",
    difficulty: "16-master",
    category: "C Language",
    description:
      "In C, a dispatch table is an array of function pointers for fast lookup: `int (*ops[])(int,int) = {add, sub, mul, div};`. Given an operation index (0=add, 1=sub, 2=mul, 3=mod) and two numbers, return the result by dispatching through the index.",
    examples: [
      'dispatch(0, 3, 4) => 7  // add',
    ],
    constraints: ["0 <= opIndex <= 3", "No division by zero"],
    functionName: "dispatch",
    starterCode: `function dispatch(opIndex, a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 3, 4], expected: 7, label: "dispatch add" },
      { input: [1, 10, 3], expected: 7, label: "dispatch sub" },
      { input: [2, 5, 6], expected: 30, label: "dispatch mul" },
      { input: [3, 17, 5], expected: 2, label: "dispatch mod" },
    ],
  },
  {
    id: "c-generic-reduce",
    title: "Generic Reduce (Simulating void* callbacks)",
    difficulty: "16-master",
    category: "C Language",
    description:
      "In C, generic functions use `void*` for type-agnostic callbacks. Simulate a reduce function: given an array, an initial accumulator, and an operation name ('sum', 'product', 'max', 'min'), reduce the array to a single value.",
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
  // LEVEL 17 – MASTER HIGH: Preprocessor simulation
  // ══════════════════════════════════════════════════════════
  {
    id: "c-define-replace",
    title: "Simulate #define Replacement",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "In C, `#define PI 3.14159` replaces all occurrences of PI with 3.14159 before compilation. Given a list of [name, value] defines and a code string, perform all replacements and return the result. Replace whole words only.",
    examples: [
      'preprocess([["PI","3.14"],["TWO","2"]], "area = PI * r * TWO") => "area = 3.14 * r * 2"',
    ],
    constraints: ["Define names are uppercase identifiers"],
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
    title: "Simulate #ifdef / #endif",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "In C, `#ifdef DEBUG ... #endif` includes code only if DEBUG is defined. Given a list of defined macros and code lines (with #ifdef MACRO / #else / #endif directives), return only the lines that would be compiled. Handle nested #ifdef is not required.",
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
    title: "Simulate Macro Functions",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "In C, `#define MAX(a,b) ((a)>(b)?(a):(b))` defines a macro function. Given a macro name, parameter names, a body expression, and actual arguments, perform textual substitution. Return the expanded string. This shows why C macros are textual replacement, not real functions.",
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
  {
    id: "c-volatile-sim",
    title: "Simulate volatile Behavior",
    difficulty: "17-master-high",
    category: "C Language",
    description:
      "In C, `volatile` tells the compiler a variable may change unexpectedly (e.g., hardware register). Without volatile, the compiler might optimize away repeated reads. Simulate: given a 'register' that changes on each read (via a sequence of values) and a read count, return the values read. A non-volatile version would cache the first read.",
    examples: [
      'volatileRead([10,20,30], 3, true) => [10,20,30]',
      'volatileRead([10,20,30], 3, false) => [10,10,10]',
    ],
    constraints: ["readCount <= values length"],
    functionName: "volatileRead",
    starterCode: `function volatileRead(values, readCount, isVolatile) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30], 3, true], expected: [10, 20, 30], label: "volatile reads" },
      { input: [[10, 20, 30], 3, false], expected: [10, 10, 10], label: "non-volatile cached" },
      { input: [[5, 10], 2, true], expected: [5, 10], label: "volatile 2 reads" },
      { input: [[5, 10], 2, false], expected: [5, 5], label: "cached 2 reads" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18 – GRANDMASTER: Advanced preprocessor, bit manipulation
  // ══════════════════════════════════════════════════════════
  {
    id: "c-include-guard",
    title: "Simulate Include Guards",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "In C, `#ifndef HEADER_H / #define HEADER_H / ... / #endif` prevents double inclusion. Given a list of include operations (filenames) and which files have guards, return how many times each file's content is actually processed. Files without guards are processed every time they're included.",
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
      "Pack multiple small values into a single integer using bitfields. Given an array of [value, bitWidth] pairs, pack them into a single number from LSB to MSB. This is how C bitfields and protocol headers work.",
    examples: [
      'bitPack([[1,2],[3,2],[2,2]]) => 0b101101 => 45',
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
      "Reverse of packing: given a packed integer and an array of [fieldName, bitWidth] pairs (LSB first), extract each field's value. This simulates parsing a C bitfield struct or network protocol header.",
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

  {
    id: "c-token-paste",
    title: "Simulate Token Pasting (## operator)",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "In C preprocessor, `##` concatenates tokens: `#define CONCAT(a,b) a##b` makes `CONCAT(foo,bar)` produce `foobar`. Given a list of token pairs, concatenate each pair and return the results as an array of strings.",
    examples: [
      'tokenPaste([["foo","bar"],["x","1"]]) => ["foobar","x1"]',
    ],
    constraints: ["Each pair has exactly 2 string tokens"],
    functionName: "tokenPaste",
    starterCode: `function tokenPaste(pairs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["foo", "bar"], ["x", "1"]]], expected: ["foobar", "x1"], label: "basic paste" },
      { input: [[["var", "_name"], ["get", "Value"]]], expected: ["var_name", "getValue"], label: "identifiers" },
      { input: [[["", "test"]]], expected: ["test"], label: "empty left token" },
    ],
  },
  {
    id: "c-stringify",
    title: "Simulate Stringification (# operator)",
    difficulty: "18-grandmaster",
    category: "C Language",
    description:
      "In C preprocessor, `#` converts a macro argument to a string literal: `#define STR(x) #x` makes `STR(hello)` produce `\"hello\"`. Given a value, return it as a string representation (like C's stringification).",
    examples: [
      'stringify(42) => "42"',
      'stringify("hello") => "\\"hello\\""',
    ],
    constraints: ["Input can be number, string, or boolean"],
    functionName: "stringify",
    starterCode: `function stringify(val) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: "42", label: "number" },
      { input: [true], expected: "true", label: "boolean" },
      { input: [3.14], expected: "3.14", label: "float" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19 – LEGENDARY: System calls, process model
  // ══════════════════════════════════════════════════════════
  {
    id: "c-fork-sim",
    title: "Simulate fork()",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "In C, `fork()` creates a child process. The parent gets the child's PID, the child gets 0. Given a parent PID and the next available PID, return an array of two objects representing parent and child process states after fork: `[{ pid, forkReturn }, { pid, forkReturn }]`.",
    examples: [
      'simFork(100, 101) => [{ pid: 100, forkReturn: 101 }, { pid: 101, forkReturn: 0 }]',
    ],
    constraints: ["PIDs are positive integers"],
    functionName: "simFork",
    starterCode: `function simFork(parentPid, nextPid) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, 101], expected: [{ pid: 100, forkReturn: 101 }, { pid: 101, forkReturn: 0 }], label: "basic fork" },
      { input: [1, 2], expected: [{ pid: 1, forkReturn: 2 }, { pid: 2, forkReturn: 0 }], label: "init fork" },
      { input: [500, 501], expected: [{ pid: 500, forkReturn: 501 }, { pid: 501, forkReturn: 0 }], label: "high PIDs" },
    ],
  },
  {
    id: "c-exec-sim",
    title: "Simulate exec() Family",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "In C, `execvp(program, args)` replaces the current process image with a new program. Given a process state `{ pid, program, args }` and new program info, return the updated process state. The PID stays the same but program and args change — the old program is gone.",
    examples: [
      'simExec({ pid: 100, program: "shell", args: [] }, "ls", ["-la"]) => { pid: 100, program: "ls", args: ["-la"] }',
    ],
    constraints: ["Process state is valid"],
    functionName: "simExec",
    starterCode: `function simExec(process, newProgram, newArgs) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ pid: 100, program: "shell", args: [] }, "ls", ["-la"]], expected: { pid: 100, program: "ls", args: ["-la"] }, label: "exec ls" },
      { input: [{ pid: 42, program: "init", args: [] }, "bash", ["--login"]], expected: { pid: 42, program: "bash", args: ["--login"] }, label: "exec bash" },
    ],
  },
  {
    id: "c-signal-handler",
    title: "Simulate Signal Handling",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "In C, `signal(SIGINT, handler)` registers a handler function for a signal. Simulate a signal handling system: given a list of handler registrations and signals received, return what action is taken for each signal. Default action is 'terminate'. Handlers are specified as strings.",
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
    title: "Simulate wait() and Process Hierarchy",
    difficulty: "19-legendary",
    category: "C Language",
    description:
      "In C, `wait(&status)` blocks a parent until a child exits. Given a process tree as `{ pid, children: [...] }` and an exit order (array of PIDs that exit), return for each exiting child: `{ childPid, parentPid }` representing which parent's wait() call returns.",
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
  // LEVEL 20 – IMPOSSIBLE: IPC, shared memory, advanced system programming
  // ══════════════════════════════════════════════════════════
  {
    id: "c-shared-memory",
    title: "Simulate Shared Memory IPC",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "In C, `shmget/shmat` lets processes share memory. Simulate: given a shared buffer (array) and a list of operations from two 'processes' (['P1:write:0:42', 'P2:read:0', 'P2:write:1:99', 'P1:read:1']), execute them sequentially and return all read results in order.",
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
      "In C, semaphores (`sem_wait`/`sem_post`) control access to shared resources. Simulate: given an initial semaphore value and a list of operations ('wait' decrements, 'post' increments, 'try' tries to decrement without blocking), return an array of results: 'ok' for successful waits, 'blocked' if wait would block (value is 0), and the final semaphore value as the last element.",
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
    title: "Simulate Message Queue IPC",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "In C, message queues (`msgsnd`/`msgrcv`) provide typed IPC. Simulate: each message has a type (positive integer) and data. Given a list of send/receive operations, 'send:type:data' enqueues, 'recv:type' dequeues the first message of that type (or any if type=0). Return received messages.",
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
    title: "Simulate Memory-Mapped File",
    difficulty: "20-impossible",
    category: "C Language",
    description:
      "In C, `mmap` maps a file into memory, allowing file I/O through pointer operations. Simulate: given a file content string and a list of operations ('read:offset:length' reads bytes, 'write:offset:data' writes), execute them and return all read results. The 'file' and 'memory' stay synchronized.",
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
