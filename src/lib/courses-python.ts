import type { Challenge } from "./challenges";

export const pythonChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Variables, Types, F-strings, I/O, Basic Ops
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "py-variable-swap",
    title: "Python Variable Swap",
    difficulty: "1-beginner",
    category: "Python",
    description:
      "In Python, you can swap two variables in a single line:\n\n```python\na, b = b, a\n```\n\nThis uses tuple unpacking under the hood. Implement a function that takes an array of two elements and returns them swapped.",
    examples: [
      "pythonSwap([1, 2]) => [2, 1]",
      "pythonSwap(['hello', 'world']) => ['world', 'hello']",
    ],
    constraints: ["Input always has exactly 2 elements"],
    functionName: "pythonSwap",
    starterCode: `function pythonSwap(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2]], expected: [2, 1], label: "swap numbers" },
      { input: [["hello", "world"]], expected: ["world", "hello"], label: "swap strings" },
      { input: [[true, false]], expected: [false, true], label: "swap booleans" },
      { input: [[0, 0]], expected: [0, 0], label: "swap identical" },
    ],
    solution: `function pythonSwap(arr) {\n  const [a, b] = arr;\n  return [b, a];\n}`,
  },
  {
    id: "py-multiple-assign",
    title: "Python Multiple Assignment",
    difficulty: "1-beginner",
    category: "Python",
    description:
      "In Python, you can assign multiple variables at once:\n\n```python\nx, y, z = 1, 2, 3\nname, age, active = 'Alice', 30, True\n```\n\nImplement a function that takes three values and returns an object with keys 'first', 'second', 'third'.",
    examples: [
      "multiAssign(1, 2, 3) => {first: 1, second: 2, third: 3}",
    ],
    constraints: ["Return a plain object with three keys"],
    functionName: "multiAssign",
    starterCode: `function multiAssign(a, b, c) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2, 3], expected: { first: 1, second: 2, third: 3 }, label: "numbers" },
      { input: ["a", "b", "c"], expected: { first: "a", second: "b", third: "c" }, label: "strings" },
      { input: [true, null, 0], expected: { first: true, second: null, third: 0 }, label: "mixed types" },
    ],
    solution: `function multiAssign(a, b, c) {\n  return { first: a, second: b, third: c };\n}`,
  },
  {
    id: "py-type-check",
    title: "Python type() Equivalent",
    difficulty: "1-beginner",
    category: "Python",
    description:
      "In Python, `type()` returns the type of a variable:\n\n```python\ntype(42)       # <class 'int'>\ntype(3.14)     # <class 'float'>\ntype('hello')  # <class 'str'>\ntype(True)     # <class 'bool'>\ntype([1,2])    # <class 'list'>\ntype(None)     # <class 'NoneType'>\n```\n\nImplement a function that returns a string of the Python type name for a given JS value. Map: number (integer) -> 'int', number (float) -> 'float', string -> 'str', boolean -> 'bool', null -> 'NoneType', array -> 'list', object -> 'dict'.",
    examples: [
      "pyType(42) => 'int'",
      "pyType(3.14) => 'float'",
      "pyType('hello') => 'str'",
    ],
    constraints: ["Handle all listed types"],
    functionName: "pyType",
    starterCode: `function pyType(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: "int", label: "integer" },
      { input: [3.14], expected: "float", label: "float" },
      { input: ["hello"], expected: "str", label: "string" },
      { input: [true], expected: "bool", label: "boolean" },
      { input: [null], expected: "NoneType", label: "null/None" },
      { input: [[1, 2]], expected: "list", label: "array/list" },
      { input: [{ a: 1 }], expected: "dict", label: "object/dict" },
    ],
    solution: `function pyType(value) {\n  if (value === null) return 'NoneType';\n  if (Array.isArray(value)) return 'list';\n  if (typeof value === 'boolean') return 'bool';\n  if (typeof value === 'number') return Number.isInteger(value) ? 'int' : 'float';\n  if (typeof value === 'string') return 'str';\n  return 'dict';\n}`,
  },
  {
    id: "py-fstring",
    title: "Python f-string Formatting",
    difficulty: "1-beginner",
    category: "Python",
    description:
      "In Python, f-strings allow inline expressions:\n\n```python\nname = 'Alice'\nage = 30\nf'My name is {name} and I am {age} years old.'\n# => 'My name is Alice and I am 30 years old.'\n```\n\nThis is similar to JS template literals. Implement a function that takes a name and age and returns the formatted string.",
    examples: [
      "fString('Alice', 30) => 'My name is Alice and I am 30 years old.'",
    ],
    constraints: ["Return the exact format shown"],
    functionName: "fString",
    starterCode: `function fString(name, age) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Alice", 30], expected: "My name is Alice and I am 30 years old.", label: "basic" },
      { input: ["Bob", 25], expected: "My name is Bob and I am 25 years old.", label: "different values" },
      { input: ["", 0], expected: "My name is  and I am 0 years old.", label: "empty/zero" },
    ],
    solution: `function fString(name, age) {\n  return \`My name is \${name} and I am \${age} years old.\`;\n}`,
  },

  // ── Level 2 ──
  {
    id: "py-int-division",
    title: "Python Integer Division & Modulo",
    difficulty: "2-novice",
    category: "Python",
    description:
      "In Python, `//` is integer (floor) division and `%` is modulo:\n\n```python\n7 // 2   # 3\n7 % 2    # 1\n-7 // 2  # -4 (floors toward negative infinity)\n```\n\nNote: Python's `//` always floors, unlike JS truncation. Implement a function that returns [floorDiv, mod] for two numbers.",
    examples: [
      "pyDivMod(7, 2) => [3, 1]",
      "pyDivMod(-7, 2) => [-4, 1]",
    ],
    constraints: ["Use Math.floor for division", "b is never 0"],
    functionName: "pyDivMod",
    starterCode: `function pyDivMod(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [7, 2], expected: [3, 1], label: "positive division" },
      { input: [-7, 2], expected: [-4, 1], label: "negative dividend" },
      { input: [10, 3], expected: [3, 1], label: "10 // 3" },
      { input: [0, 5], expected: [0, 0], label: "zero dividend" },
      { input: [9, 1], expected: [9, 0], label: "divide by 1" },
    ],
    solution: `function pyDivMod(a, b) {\n  const d = Math.floor(a / b);\n  const m = a - d * b;\n  return [d, m];\n}`,
  },
  {
    id: "py-power",
    title: "Python Power Operator",
    difficulty: "2-novice",
    category: "Python",
    description:
      "In Python, `**` is the power operator:\n\n```python\n2 ** 10  # 1024\n3 ** 3   # 27\npow(2, 10, 1000)  # 24 (modular exponentiation)\n```\n\nImplement a function that computes base**exp, and if a third argument mod is provided, returns (base**exp) % mod.",
    examples: [
      "pyPow(2, 10) => 1024",
      "pyPow(2, 10, 1000) => 24",
    ],
    constraints: ["exp >= 0", "mod > 0 if provided"],
    functionName: "pyPow",
    starterCode: `function pyPow(base, exp, mod) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10], expected: 1024, label: "2^10" },
      { input: [2, 10, 1000], expected: 24, label: "2^10 mod 1000" },
      { input: [3, 3], expected: 27, label: "3^3" },
      { input: [5, 0], expected: 1, label: "any^0 = 1" },
      { input: [7, 2, 10], expected: 9, label: "7^2 mod 10" },
    ],
    solution: `function pyPow(base, exp, mod) {\n  let result = base ** exp;\n  if (mod !== undefined) result = result % mod;\n  return result;\n}`,
  },
  {
    id: "py-string-multiply",
    title: "Python String Repetition",
    difficulty: "2-novice",
    category: "Python",
    description:
      "In Python, you can repeat strings with `*`:\n\n```python\n'ha' * 3    # 'hahaha'\n'-' * 10    # '----------'\n```\n\nImplement this behavior.",
    examples: [
      "pyRepeat('ha', 3) => 'hahaha'",
      "pyRepeat('-', 5) => '-----'",
    ],
    constraints: ["n >= 0", "If n is 0, return empty string"],
    functionName: "pyRepeat",
    starterCode: `function pyRepeat(s, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["ha", 3], expected: "hahaha", label: "repeat 3 times" },
      { input: ["-", 5], expected: "-----", label: "dash repeat" },
      { input: ["abc", 0], expected: "", label: "zero repeats" },
      { input: ["x", 1], expected: "x", label: "single repeat" },
    ],
    solution: `function pyRepeat(s, n) {\n  return s.repeat(n);\n}`,
  },
  {
    id: "py-string-slicing",
    title: "Python String Slicing",
    difficulty: "2-novice",
    category: "Python",
    description:
      "In Python, string slicing uses `s[start:stop:step]`:\n\n```python\ns = 'Hello, World!'\ns[0:5]    # 'Hello'\ns[7:]     # 'World!'\ns[::-1]   # '!dlroW ,olleH' (reverse)\ns[::2]    # 'Hlo ol!'\n```\n\nImplement a function that takes a string and start, stop, step parameters (all optional via null) and returns the sliced string. Use Python-style defaults: start=0, stop=len, step=1.",
    examples: [
      "pySlice('Hello, World!', 0, 5, null) => 'Hello'",
      "pySlice('Hello', null, null, -1) => 'olleH'",
    ],
    constraints: ["Handle negative step (reverse)", "Handle null for defaults"],
    functionName: "pySlice",
    starterCode: `function pySlice(s, start, stop, step) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello, World!", 0, 5, null], expected: "Hello", label: "basic slice" },
      { input: ["Hello, World!", 7, null, null], expected: "World!", label: "start only" },
      { input: ["Hello", null, null, -1], expected: "olleH", label: "reverse" },
      { input: ["abcdefgh", null, null, 2], expected: "aceg", label: "step 2" },
      { input: ["abcdef", 1, 4, null], expected: "bcd", label: "mid slice" },
    ],
    solution: `function pySlice(s, start, stop, step) {\n  const len = s.length;\n  if (step === null || step === undefined) step = 1;\n  if (step === 0) throw new Error('step cannot be 0');\n  if (step > 0) {\n    if (start === null || start === undefined) start = 0;\n    if (stop === null || stop === undefined) stop = len;\n  } else {\n    if (start === null || start === undefined) start = len - 1;\n    if (stop === null || stop === undefined) stop = -(len + 1);\n  }\n  let result = '';\n  if (step > 0) {\n    for (let i = start; i < stop; i += step) {\n      if (i >= 0 && i < len) result += s[i];\n    }\n  } else {\n    for (let i = start; i > stop; i += step) {\n      if (i >= 0 && i < len) result += s[i];\n    }\n  }\n  return result;\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Lists, Tuples, Dicts, Sets, List Comprehensions
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "py-list-comp",
    title: "Python List Comprehension",
    difficulty: "3-basic",
    category: "Python",
    description:
      "In Python, list comprehensions create lists concisely:\n\n```python\nsquares = [x**2 for x in range(10)]\nevens = [x for x in range(20) if x % 2 == 0]\n```\n\nImplement a function that takes a list of numbers and returns a new list containing only the squares of even numbers.",
    examples: [
      "squareEvens([1,2,3,4,5]) => [4, 16]",
      "squareEvens([2,4,6]) => [4, 16, 36]",
    ],
    constraints: ["Use filter + map or equivalent"],
    functionName: "squareEvens",
    starterCode: `function squareEvens(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: [4, 16], label: "mixed" },
      { input: [[2, 4, 6]], expected: [4, 16, 36], label: "all even" },
      { input: [[1, 3, 5]], expected: [], label: "no evens" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[0, 1, 2]], expected: [0, 4], label: "includes zero" },
    ],
    solution: `function squareEvens(nums) {\n  return nums.filter(x => x % 2 === 0).map(x => x * x);\n}`,
  },
  {
    id: "py-dict-create",
    title: "Python dict() from Pairs",
    difficulty: "3-basic",
    category: "Python",
    description:
      "In Python, dictionaries can be built from key-value pairs:\n\n```python\npairs = [('name', 'Alice'), ('age', 30)]\nd = dict(pairs)  # {'name': 'Alice', 'age': 30}\n```\n\nImplement a function that converts an array of [key, value] pairs into an object.",
    examples: [
      "dictFromPairs([['name','Alice'],['age',30]]) => {name:'Alice', age:30}",
    ],
    constraints: ["Keys are always strings"],
    functionName: "dictFromPairs",
    starterCode: `function dictFromPairs(pairs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["name", "Alice"], ["age", 30]]], expected: { name: "Alice", age: 30 }, label: "basic pairs" },
      { input: [[]], expected: {}, label: "empty" },
      { input: [[["a", 1]]], expected: { a: 1 }, label: "single pair" },
      { input: [[["x", true], ["y", false]]], expected: { x: true, y: false }, label: "boolean values" },
    ],
    solution: `function dictFromPairs(pairs) {\n  return Object.fromEntries(pairs);\n}`,
  },
  {
    id: "py-tuple-unpack",
    title: "Python Tuple Unpacking",
    difficulty: "3-basic",
    category: "Python",
    description:
      "In Python, tuples can be unpacked with a star expression:\n\n```python\nfirst, *rest = [1, 2, 3, 4, 5]\n# first = 1, rest = [2, 3, 4, 5]\n\n*init, last = [1, 2, 3, 4, 5]\n# init = [1, 2, 3, 4], last = 5\n```\n\nImplement a function that takes an array and a mode ('first' or 'last') and returns [element, rest]. 'first' mode extracts the first element, 'last' extracts the last.",
    examples: [
      "tupleUnpack([1,2,3,4], 'first') => [1, [2,3,4]]",
      "tupleUnpack([1,2,3,4], 'last') => [4, [1,2,3]]",
    ],
    constraints: ["Array has at least 1 element"],
    functionName: "tupleUnpack",
    starterCode: `function tupleUnpack(arr, mode) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "first"], expected: [1, [2, 3, 4]], label: "first unpack" },
      { input: [[1, 2, 3, 4], "last"], expected: [4, [1, 2, 3]], label: "last unpack" },
      { input: [[42], "first"], expected: [42, []], label: "single first" },
      { input: [[42], "last"], expected: [42, []], label: "single last" },
    ],
    solution: `function tupleUnpack(arr, mode) {\n  if (mode === 'first') {\n    const [first, ...rest] = arr;\n    return [first, rest];\n  }\n  const last = arr[arr.length - 1];\n  return [last, arr.slice(0, -1)];\n}`,
  },
  {
    id: "py-set-operations",
    title: "Python Set Operations",
    difficulty: "3-basic",
    category: "Python",
    description:
      "In Python, sets support mathematical operations:\n\n```python\na = {1, 2, 3, 4}\nb = {3, 4, 5, 6}\na | b   # union: {1, 2, 3, 4, 5, 6}\na & b   # intersection: {3, 4}\na - b   # difference: {1, 2}\na ^ b   # symmetric difference: {1, 2, 5, 6}\n```\n\nImplement a function that takes two arrays and an operation string, returning the result as a sorted array.",
    examples: [
      "setOp([1,2,3], [3,4,5], 'union') => [1,2,3,4,5]",
      "setOp([1,2,3], [3,4,5], 'intersection') => [3]",
    ],
    constraints: ["Operations: 'union', 'intersection', 'difference', 'symmetric_difference'"],
    functionName: "setOp",
    starterCode: `function setOp(a, b, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [3, 4, 5], "union"], expected: [1, 2, 3, 4, 5], label: "union" },
      { input: [[1, 2, 3], [3, 4, 5], "intersection"], expected: [3], label: "intersection" },
      { input: [[1, 2, 3], [3, 4, 5], "difference"], expected: [1, 2], label: "difference" },
      { input: [[1, 2, 3], [3, 4, 5], "symmetric_difference"], expected: [1, 2, 5], label: "symmetric diff" },
      { input: [[], [1, 2], "union"], expected: [1, 2], label: "empty union" },
    ],
    solution: `function setOp(a, b, operation) {\n  const sa = new Set(a), sb = new Set(b);\n  let result;\n  switch (operation) {\n    case 'union': result = new Set([...sa, ...sb]); break;\n    case 'intersection': result = new Set([...sa].filter(x => sb.has(x))); break;\n    case 'difference': result = new Set([...sa].filter(x => !sb.has(x))); break;\n    case 'symmetric_difference': result = new Set([...sa].filter(x => !sb.has(x)).concat([...sb].filter(x => !sa.has(x)))); break;\n  }\n  return [...result].sort((a, b) => a - b);\n}`,
  },

  // ── Level 4 ──
  {
    id: "py-dict-comp",
    title: "Python Dict Comprehension",
    difficulty: "4-easy",
    category: "Python",
    description:
      "In Python, dictionary comprehensions create dicts concisely:\n\n```python\nsquares = {x: x**2 for x in range(5)}\n# {0: 0, 1: 1, 2: 4, 3: 9, 4: 16}\n\nfiltered = {k: v for k, v in d.items() if v > 0}\n```\n\nImplement a function that takes an array of numbers and returns an object where each number maps to its square.",
    examples: [
      "dictComp([1,2,3]) => {'1':1, '2':4, '3':9}",
    ],
    constraints: ["Keys will be string versions of the numbers"],
    functionName: "dictComp",
    starterCode: `function dictComp(nums) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: { "1": 1, "2": 4, "3": 9 }, label: "basic" },
      { input: [[0]], expected: { "0": 0 }, label: "zero" },
      { input: [[5, 10]], expected: { "5": 25, "10": 100 }, label: "larger numbers" },
      { input: [[]], expected: {}, label: "empty" },
    ],
    solution: `function dictComp(nums) {\n  return Object.fromEntries(nums.map(n => [String(n), n * n]));\n}`,
  },
  {
    id: "py-enumerate",
    title: "Python enumerate()",
    difficulty: "4-easy",
    category: "Python",
    description:
      "In Python, `enumerate()` pairs each item with its index:\n\n```python\nfor i, val in enumerate(['a', 'b', 'c']):\n    print(i, val)\n# 0 a\n# 1 b\n# 2 c\n\nfor i, val in enumerate(['a', 'b'], start=1):\n    print(i, val)\n# 1 a\n# 2 b\n```\n\nImplement enumerate that returns an array of [index, value] pairs with an optional start index.",
    examples: [
      "pyEnumerate(['a','b','c']) => [[0,'a'],[1,'b'],[2,'c']]",
      "pyEnumerate(['a','b'], 1) => [[1,'a'],[2,'b']]",
    ],
    constraints: ["Default start is 0"],
    functionName: "pyEnumerate",
    starterCode: `function pyEnumerate(arr, start) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"]], expected: [[0, "a"], [1, "b"], [2, "c"]], label: "default start" },
      { input: [["a", "b"], 1], expected: [[1, "a"], [2, "b"]], label: "start=1" },
      { input: [[], 0], expected: [], label: "empty" },
      { input: [[10, 20, 30], 5], expected: [[5, 10], [6, 20], [7, 30]], label: "start=5" },
    ],
    solution: `function pyEnumerate(arr, start) {\n  if (start === undefined) start = 0;\n  return arr.map((val, i) => [i + start, val]);\n}`,
  },
  {
    id: "py-zip",
    title: "Python zip()",
    difficulty: "4-easy",
    category: "Python",
    description:
      "In Python, `zip()` combines iterables element by element:\n\n```python\nlist(zip([1,2,3], ['a','b','c']))\n# [(1,'a'), (2,'b'), (3,'c')]\n\n# Stops at shortest\nlist(zip([1,2], ['a','b','c']))\n# [(1,'a'), (2,'b')]\n```\n\nImplement zip for two arrays, stopping at the shorter one.",
    examples: [
      "pyZip([1,2,3], ['a','b','c']) => [[1,'a'],[2,'b'],[3,'c']]",
    ],
    constraints: ["Stop at shortest array"],
    functionName: "pyZip",
    starterCode: `function pyZip(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"], [3, "c"]], label: "equal length" },
      { input: [[1, 2], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"]], label: "first shorter" },
      { input: [[], [1, 2]], expected: [], label: "empty first" },
      { input: [[1], ["x"]], expected: [[1, "x"]], label: "single element" },
    ],
    solution: `function pyZip(a, b) {\n  const len = Math.min(a.length, b.length);\n  const result = [];\n  for (let i = 0; i < len; i++) result.push([a[i], b[i]]);\n  return result;\n}`,
  },
  {
    id: "py-list-methods",
    title: "Python List Methods",
    difficulty: "4-easy",
    category: "Python",
    description:
      "In Python, lists have methods like:\n\n```python\nlst = [3, 1, 4, 1, 5]\nlst.count(1)    # 2\nlst.index(4)    # 2\nlst.insert(0, 9)  # [9, 3, 1, 4, 1, 5]\nlst.remove(1)   # removes first occurrence\n```\n\nImplement a mini list-processor that takes an array and a command object {action, value?, index?} and returns the result.",
    examples: [
      "listMethod([3,1,4,1,5], {action:'count', value:1}) => 2",
      "listMethod([3,1,4], {action:'index', value:4}) => 2",
    ],
    constraints: ["Actions: 'count', 'index', 'insert', 'remove'"],
    functionName: "listMethod",
    starterCode: `function listMethod(arr, cmd) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5], { action: "count", value: 1 }], expected: 2, label: "count" },
      { input: [[3, 1, 4], { action: "index", value: 4 }], expected: 2, label: "index" },
      { input: [[1, 2, 3], { action: "insert", index: 0, value: 9 }], expected: [9, 1, 2, 3], label: "insert" },
      { input: [[3, 1, 4, 1], { action: "remove", value: 1 }], expected: [3, 4, 1], label: "remove first" },
    ],
    solution: `function listMethod(arr, cmd) {\n  switch (cmd.action) {\n    case 'count': return arr.filter(x => x === cmd.value).length;\n    case 'index': return arr.indexOf(cmd.value);\n    case 'insert': { const r = [...arr]; r.splice(cmd.index, 0, cmd.value); return r; }\n    case 'remove': { const r = [...arr]; r.splice(r.indexOf(cmd.value), 1); return r; }\n  }\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Functions, *args/**kwargs, Lambda, Decorators
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "py-args",
    title: "Python *args",
    difficulty: "5-elementary",
    category: "Python",
    description:
      "In Python, `*args` collects positional arguments into a tuple:\n\n```python\ndef add(*args):\n    return sum(args)\n\nadd(1, 2, 3)  # 6\nadd()          # 0\n```\n\nImplement a function using JS rest parameters that sums all arguments.",
    examples: [
      "pyArgs(1, 2, 3) => 6",
      "pyArgs() => 0",
    ],
    constraints: ["Use rest parameters"],
    functionName: "pyArgs",
    starterCode: `function pyArgs(...args) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2, 3], expected: 6, label: "three args" },
      { input: [], expected: 0, label: "no args" },
      { input: [10], expected: 10, label: "single arg" },
      { input: [1, 2, 3, 4, 5], expected: 15, label: "five args" },
    ],
    solution: `function pyArgs(...args) {\n  return args.reduce((s, x) => s + x, 0);\n}`,
  },
  {
    id: "py-kwargs",
    title: "Python **kwargs",
    difficulty: "5-elementary",
    category: "Python",
    description:
      "In Python, `**kwargs` collects keyword arguments into a dictionary:\n\n```python\ndef greet(**kwargs):\n    name = kwargs.get('name', 'World')\n    greeting = kwargs.get('greeting', 'Hello')\n    return f'{greeting}, {name}!'\n\ngreet(name='Alice')           # 'Hello, Alice!'\ngreet(greeting='Hi', name='Bob')  # 'Hi, Bob!'\n```\n\nImplement this using a JS options object with defaults.",
    examples: [
      "pyKwargs({name: 'Alice'}) => 'Hello, Alice!'",
      "pyKwargs({greeting: 'Hi', name: 'Bob'}) => 'Hi, Bob!'",
    ],
    constraints: ["Default name is 'World'", "Default greeting is 'Hello'"],
    functionName: "pyKwargs",
    starterCode: `function pyKwargs(kwargs) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "Alice" }], expected: "Hello, Alice!", label: "name only" },
      { input: [{ greeting: "Hi", name: "Bob" }], expected: "Hi, Bob!", label: "both" },
      { input: [{}], expected: "Hello, World!", label: "defaults" },
      { input: [{ greeting: "Hey" }], expected: "Hey, World!", label: "greeting only" },
    ],
    solution: `function pyKwargs(kwargs) {\n  const name = kwargs.name || 'World';\n  const greeting = kwargs.greeting || 'Hello';\n  return \`\${greeting}, \${name}!\`;\n}`,
  },
  {
    id: "py-lambda",
    title: "Python Lambda Functions",
    difficulty: "5-elementary",
    category: "Python",
    description:
      "In Python, `lambda` creates anonymous functions:\n\n```python\nsorted([('b',2), ('a',1)], key=lambda x: x[1])\n# [('a',1), ('b',2)]\n\nlist(map(lambda x: x**2, [1,2,3]))\n# [1, 4, 9]\n```\n\nImplement a function that sorts an array of objects by a given key name.",
    examples: [
      "sortByKey([{n:'b',v:2},{n:'a',v:1}], 'v') => [{n:'a',v:1},{n:'b',v:2}]",
    ],
    constraints: ["Sort ascending by the given key", "Return a new array"],
    functionName: "sortByKey",
    starterCode: `function sortByKey(arr, key) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ n: "b", v: 2 }, { n: "a", v: 1 }], "v"], expected: [{ n: "a", v: 1 }, { n: "b", v: 2 }], label: "sort by v" },
      { input: [[{ n: "b", v: 2 }, { n: "a", v: 1 }], "n"], expected: [{ n: "a", v: 1 }, { n: "b", v: 2 }], label: "sort by n" },
      { input: [[], "v"], expected: [], label: "empty" },
      { input: [[{ x: 5 }], "x"], expected: [{ x: 5 }], label: "single" },
    ],
    solution: `function sortByKey(arr, key) {\n  return [...arr].sort((a, b) => (a[key] > b[key] ? 1 : a[key] < b[key] ? -1 : 0));\n}`,
  },
  {
    id: "py-default-args",
    title: "Python Default Arguments",
    difficulty: "5-elementary",
    category: "Python",
    description:
      "In Python, functions can have default argument values:\n\n```python\ndef make_coffee(size='medium', milk=False, sugar=0):\n    return {'size': size, 'milk': milk, 'sugar': sugar}\n\nmake_coffee()                    # {'size': 'medium', 'milk': False, 'sugar': 0}\nmake_coffee('large', True, 2)    # {'size': 'large', 'milk': True, 'sugar': 2}\n```\n\nImplement this with JS default parameters.",
    examples: [
      "makeCoffee() => {size:'medium', milk:false, sugar:0}",
    ],
    constraints: ["Use default parameter values"],
    functionName: "makeCoffee",
    starterCode: `function makeCoffee(size, milk, sugar) {\n  // Your code here\n}`,
    testCases: [
      { input: [], expected: { size: "medium", milk: false, sugar: 0 }, label: "all defaults" },
      { input: ["large"], expected: { size: "large", milk: false, sugar: 0 }, label: "custom size" },
      { input: ["small", true, 3], expected: { size: "small", milk: true, sugar: 3 }, label: "all custom" },
    ],
    solution: `function makeCoffee(size = 'medium', milk = false, sugar = 0) {\n  return { size, milk, sugar };\n}`,
  },

  // ── Level 6 ──
  {
    id: "py-decorator-basic",
    title: "Python Decorator (Basic)",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "In Python, decorators wrap functions to add behavior:\n\n```python\ndef uppercase(func):\n    def wrapper(*args, **kwargs):\n        result = func(*args, **kwargs)\n        return result.upper()\n    return wrapper\n\n@uppercase\ndef greet(name):\n    return f'hello, {name}'\n\ngreet('alice')  # 'HELLO, ALICE'\n```\n\nImplement a higher-order function `uppercaseDecorator` that takes a function and returns a new function whose string result is uppercased.",
    examples: [
      "const greet = uppercaseDecorator(name => `hello, ${name}`); greet('alice') => 'HELLO, ALICE'",
    ],
    constraints: ["Return a new function", "The original function returns a string"],
    functionName: "uppercaseDecorator",
    starterCode: `function uppercaseDecorator(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(name) => `hello, ${name}`", "alice"], expected: "HELLO, ALICE", label: "basic" },
      { input: ["() => 'test'"], expected: "TEST", label: "no args" },
      { input: ["(a, b) => `${a} and ${b}`", "x", "y"], expected: "X AND Y", label: "two args" },
    ],
    solution: `function uppercaseDecorator(fn) {\n  return function(...args) {\n    return fn(...args).toUpperCase();\n  };\n}`,
  },
  {
    id: "py-closure",
    title: "Python Closures & Nonlocal",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "In Python, closures capture variables from enclosing scope. The `nonlocal` keyword lets inner functions modify them:\n\n```python\ndef make_counter():\n    count = 0\n    def increment():\n        nonlocal count\n        count += 1\n        return count\n    return increment\n\nc = make_counter()\nc()  # 1\nc()  # 2\n```\n\nImplement a counter factory that returns an object with `increment`, `decrement`, and `getCount` methods.",
    examples: [
      "const c = makeCounter(0); c.increment(); c.increment(); c.getCount() => 2",
    ],
    constraints: ["Initial value is passed as argument"],
    functionName: "makeCounter",
    starterCode: `function makeCounter(initial) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, ["increment", "increment", "getCount"]], expected: 2, label: "increment twice" },
      { input: [10, ["decrement", "getCount"]], expected: 9, label: "decrement from 10" },
      { input: [5, ["getCount"]], expected: 5, label: "just get initial" },
      { input: [0, ["increment", "decrement", "getCount"]], expected: 0, label: "cancel out" },
    ],
    solution: `function makeCounter(initial) {\n  let count = initial;\n  return {\n    increment() { count++; return count; },\n    decrement() { count--; return count; },\n    getCount() { return count; },\n  };\n}`,
  },
  {
    id: "py-map-filter",
    title: "Python map() and filter()",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "In Python, `map()` and `filter()` are built-in functions:\n\n```python\nlist(map(str, [1, 2, 3]))       # ['1', '2', '3']\nlist(filter(None, [0, 1, '', 'a']))  # [1, 'a']\nlist(map(lambda x: x*2, filter(lambda x: x > 0, [-1, 0, 1, 2])))\n# [2, 4]\n```\n\nImplement a pipeline function that takes an array, an optional filter predicate, and a map transform, applying filter first then map.",
    examples: [
      "pipeline([1,-1,2,-2], x => x > 0, x => x * 10) => [10, 20]",
    ],
    constraints: ["If filter is null, skip filtering"],
    functionName: "pipeline",
    starterCode: `function pipeline(arr, filterFn, mapFn) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, -1, 2, -2], "(x) => x > 0", "(x) => x * 10"], expected: [10, 20], label: "filter then map" },
      { input: [[1, 2, 3], null, "(x) => x * 2"], expected: [2, 4, 6], label: "map only" },
      { input: [[], "(x) => true", "(x) => x"], expected: [], label: "empty" },
      { input: [[1, 2, 3, 4], "(x) => x % 2 === 0", "(x) => x + 100"], expected: [102, 104], label: "evens +100" },
    ],
    solution: `function pipeline(arr, filterFn, mapFn) {\n  let result = arr;\n  if (filterFn) result = result.filter(filterFn);\n  return result.map(mapFn);\n}`,
  },
  {
    id: "py-partial",
    title: "Python functools.partial",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "In Python, `functools.partial` freezes some arguments:\n\n```python\nfrom functools import partial\ndef power(base, exp):\n    return base ** exp\n\nsquare = partial(power, exp=2)\nsquare(5)  # 25\n\ncube = partial(power, exp=3)\ncube(3)    # 27\n```\n\nImplement a `partial` function that takes a function and some initial arguments, returning a new function that accepts the remaining arguments.",
    examples: [
      "const add5 = partial((a,b) => a+b, 5); add5(3) => 8",
    ],
    constraints: ["Works with any number of pre-filled arguments"],
    functionName: "partial",
    starterCode: `function partial(fn, ...preArgs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a, b) => a + b", 5, 3], expected: 8, label: "add partial" },
      { input: ["(a, b, c) => a * b + c", 2, 3, 4], expected: 10, label: "three args" },
      { input: ["(x) => x * 2", 7], expected: 14, label: "single arg" },
    ],
    solution: `function partial(fn, ...preArgs) {\n  return function(...laterArgs) {\n    return fn(...preArgs, ...laterArgs);\n  };\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Classes, Inheritance, Dunder Methods
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "py-class-init",
    title: "Python __init__ Method",
    difficulty: "7-intermediate",
    category: "Python",
    description:
      "In Python, `__init__` is the constructor:\n\n```python\nclass Point:\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n    \n    def distance_to(self, other):\n        return ((self.x - other.x)**2 + (self.y - other.y)**2) ** 0.5\n```\n\nImplement a function that creates a Point object with x, y and a `distanceTo` method. Given two point configs [x1,y1] and [x2,y2], return the distance.",
    examples: [
      "pointDistance([0,0], [3,4]) => 5",
    ],
    constraints: ["Use Euclidean distance"],
    functionName: "pointDistance",
    starterCode: `function pointDistance(p1, p2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0], [3, 4]], expected: 5, label: "3-4-5 triangle" },
      { input: [[1, 1], [1, 1]], expected: 0, label: "same point" },
      { input: [[0, 0], [1, 0]], expected: 1, label: "horizontal" },
      { input: [[0, 0], [0, 1]], expected: 1, label: "vertical" },
    ],
    solution: `function pointDistance(p1, p2) {\n  return Math.sqrt((p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2);\n}`,
  },
  {
    id: "py-class-str",
    title: "Python __str__ and __repr__",
    difficulty: "7-intermediate",
    category: "Python",
    description:
      "In Python, `__str__` and `__repr__` control string representation:\n\n```python\nclass Fraction:\n    def __init__(self, num, den):\n        self.num = num\n        self.den = den\n    def __str__(self):\n        return f'{self.num}/{self.den}'\n    def __repr__(self):\n        return f'Fraction({self.num}, {self.den})'\n```\n\nImplement a function that takes a numerator and denominator and returns an object with `toString()` and `toRepr()` methods.",
    examples: [
      "fraction(3, 4).toString() => '3/4'",
      "fraction(3, 4).toRepr() => 'Fraction(3, 4)'",
    ],
    constraints: ["Return an object with both methods"],
    functionName: "fraction",
    starterCode: `function fraction(num, den) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 4, "str"], expected: "3/4", label: "__str__" },
      { input: [3, 4, "repr"], expected: "Fraction(3, 4)", label: "__repr__" },
      { input: [1, 2, "str"], expected: "1/2", label: "half str" },
      { input: [0, 1, "repr"], expected: "Fraction(0, 1)", label: "zero repr" },
    ],
    solution: `function fraction(num, den, mode) {\n  if (mode === 'repr') return \`Fraction(\${num}, \${den})\`;\n  return \`\${num}/\${den}\`;\n}`,
  },
  {
    id: "py-class-len",
    title: "Python __len__ and __contains__",
    difficulty: "7-intermediate",
    category: "Python",
    description:
      "In Python, `__len__` and `__contains__` enable `len()` and `in`:\n\n```python\nclass Playlist:\n    def __init__(self, songs):\n        self.songs = songs\n    def __len__(self):\n        return len(self.songs)\n    def __contains__(self, song):\n        return song in self.songs\n\np = Playlist(['A', 'B', 'C'])\nlen(p)       # 3\n'B' in p     # True\n```\n\nImplement a playlist function that takes a songs array and a query, returning either the length or whether the query is in the list.",
    examples: [
      "playlist(['A','B','C'], 'len') => 3",
      "playlist(['A','B','C'], 'B') => true",
    ],
    constraints: ["If query is 'len', return length; otherwise check membership"],
    functionName: "playlist",
    starterCode: `function playlist(songs, query) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "B", "C"], "len"], expected: 3, label: "__len__" },
      { input: [["A", "B", "C"], "B"], expected: true, label: "__contains__ true" },
      { input: [["A", "B", "C"], "D"], expected: false, label: "__contains__ false" },
      { input: [[], "len"], expected: 0, label: "empty len" },
    ],
    solution: `function playlist(songs, query) {\n  if (query === 'len') return songs.length;\n  return songs.includes(query);\n}`,
  },
  {
    id: "py-class-eq",
    title: "Python __eq__ Equality",
    difficulty: "7-intermediate",
    category: "Python",
    description:
      "In Python, `__eq__` defines equality comparison:\n\n```python\nclass Color:\n    def __init__(self, r, g, b):\n        self.r, self.g, self.b = r, g, b\n    def __eq__(self, other):\n        return self.r == other.r and self.g == other.g and self.b == other.b\n\nColor(255,0,0) == Color(255,0,0)  # True\nColor(255,0,0) == Color(0,255,0)  # False\n```\n\nImplement a function that compares two color arrays [r,g,b] for equality.",
    examples: [
      "colorEqual([255,0,0], [255,0,0]) => true",
      "colorEqual([255,0,0], [0,255,0]) => false",
    ],
    constraints: ["Compare all three components"],
    functionName: "colorEqual",
    starterCode: `function colorEqual(c1, c2) {\n  // Your code here\n}`,
    testCases: [
      { input: [[255, 0, 0], [255, 0, 0]], expected: true, label: "same red" },
      { input: [[255, 0, 0], [0, 255, 0]], expected: false, label: "different" },
      { input: [[0, 0, 0], [0, 0, 0]], expected: true, label: "black" },
      { input: [[255, 255, 255], [255, 255, 254]], expected: false, label: "off by one" },
    ],
    solution: `function colorEqual(c1, c2) {\n  return c1[0] === c2[0] && c1[1] === c2[1] && c1[2] === c2[2];\n}`,
  },

  // ── Level 8 ──
  {
    id: "py-inheritance",
    title: "Python Inheritance & super()",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "In Python, classes inherit with `class Child(Parent)` and call `super()`:\n\n```python\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n    def speak(self):\n        return f'{self.name} makes a sound'\n\nclass Dog(Animal):\n    def speak(self):\n        return f'{self.name} says Woof!'\n```\n\nImplement a function that takes a type ('animal', 'dog', 'cat') and a name, and returns the appropriate speak string.",
    examples: [
      "animalSpeak('dog', 'Rex') => 'Rex says Woof!'",
      "animalSpeak('cat', 'Mimi') => 'Mimi says Meow!'",
    ],
    constraints: ["animal: 'X makes a sound'", "dog: 'X says Woof!'", "cat: 'X says Meow!'"],
    functionName: "animalSpeak",
    starterCode: `function animalSpeak(type, name) {\n  // Your code here\n}`,
    testCases: [
      { input: ["dog", "Rex"], expected: "Rex says Woof!", label: "dog" },
      { input: ["cat", "Mimi"], expected: "Mimi says Meow!", label: "cat" },
      { input: ["animal", "Bob"], expected: "Bob makes a sound", label: "generic animal" },
    ],
    solution: `function animalSpeak(type, name) {\n  if (type === 'dog') return \`\${name} says Woof!\`;\n  if (type === 'cat') return \`\${name} says Meow!\`;\n  return \`\${name} makes a sound\`;\n}`,
  },
  {
    id: "py-mro",
    title: "Python Method Resolution Order (MRO)",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "Python uses C3 linearization for MRO in multiple inheritance:\n\n```python\nclass A:\n    def who(self): return 'A'\nclass B(A):\n    def who(self): return 'B'\nclass C(A):\n    def who(self): return 'C'\nclass D(B, C):\n    pass\n\nD().who()  # 'B' (MRO: D -> B -> C -> A)\n```\n\nGiven a class hierarchy as an adjacency list and a method lookup, simulate which class provides the method. The hierarchy is given as an object where keys are class names and values are arrays of parent classes (left to right). Return the first class in DFS left-to-right order that has the method.",
    examples: [
      "mroLookup({D:['B','C'], B:['A'], C:['A'], A:[]}, 'D', ['B','C']) => 'B'",
    ],
    constraints: ["DFS left-to-right, first match wins", "methodOwners array lists classes that define the method"],
    functionName: "mroLookup",
    starterCode: `function mroLookup(hierarchy, startClass, methodOwners) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, "D", ["B", "C"]], expected: "B", label: "diamond B first" },
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, "D", ["C"]], expected: "C", label: "only C has it" },
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, "D", ["A"]], expected: "A", label: "only base has it" },
      { input: [{ B: ["A"], A: [] }, "B", ["B", "A"]], expected: "B", label: "simple inheritance" },
    ],
    solution: `function mroLookup(hierarchy, startClass, methodOwners) {\n  const owners = new Set(methodOwners);\n  const visited = new Set();\n  function dfs(cls) {\n    if (visited.has(cls)) return null;\n    visited.add(cls);\n    if (owners.has(cls)) return cls;\n    for (const parent of (hierarchy[cls] || [])) {\n      const result = dfs(parent);\n      if (result) return result;\n    }\n    return null;\n  }\n  return dfs(startClass);\n}`,
  },
  {
    id: "py-dunder-add",
    title: "Python __add__ and __mul__",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "In Python, `__add__` and `__mul__` enable operator overloading:\n\n```python\nclass Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n    def __add__(self, other):\n        return Vector(self.x + other.x, self.y + other.y)\n    def __mul__(self, scalar):\n        return Vector(self.x * scalar, self.y * scalar)\n```\n\nImplement vector operations. Given two vectors as arrays and an operation, return the result.",
    examples: [
      "vectorOp([1,2], [3,4], 'add') => [4, 6]",
      "vectorOp([1,2], 3, 'mul') => [3, 6]",
    ],
    constraints: ["add: element-wise addition", "mul: scalar multiplication"],
    functionName: "vectorOp",
    starterCode: `function vectorOp(v1, v2OrScalar, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], [3, 4], "add"], expected: [4, 6], label: "__add__" },
      { input: [[1, 2], 3, "mul"], expected: [3, 6], label: "__mul__" },
      { input: [[0, 0], [5, 5], "add"], expected: [5, 5], label: "add zero" },
      { input: [[2, 3], 0, "mul"], expected: [0, 0], label: "mul zero" },
      { input: [[-1, 2], [3, -4], "add"], expected: [2, -2], label: "negative add" },
    ],
    solution: `function vectorOp(v1, v2OrScalar, op) {\n  if (op === 'add') return [v1[0] + v2OrScalar[0], v1[1] + v2OrScalar[1]];\n  return [v1[0] * v2OrScalar, v1[1] * v2OrScalar];\n}`,
  },
  {
    id: "py-magic-getitem",
    title: "Python __getitem__ Indexing",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "In Python, `__getitem__` enables bracket indexing:\n\n```python\nclass Matrix:\n    def __init__(self, data):\n        self.data = data\n    def __getitem__(self, key):\n        row, col = key\n        return self.data[row][col]\n\nm = Matrix([[1,2],[3,4]])\nm[0, 1]  # 2\nm[1, 0]  # 3\n```\n\nImplement a function that takes a 2D array and a [row, col] index, returning the element. Support negative indexing (like Python, -1 means last).",
    examples: [
      "matrixGet([[1,2],[3,4]], [0, 1]) => 2",
      "matrixGet([[1,2],[3,4]], [-1, -1]) => 4",
    ],
    constraints: ["Support negative indices"],
    functionName: "matrixGet",
    starterCode: `function matrixGet(matrix, index) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [0, 1]], expected: 2, label: "basic index" },
      { input: [[[1, 2], [3, 4]], [-1, -1]], expected: 4, label: "negative index" },
      { input: [[[1, 2], [3, 4]], [1, 0]], expected: 3, label: "row 1 col 0" },
      { input: [[[5, 6, 7]], [0, -1]], expected: 7, label: "last col" },
    ],
    solution: `function matrixGet(matrix, index) {\n  let [r, c] = index;\n  if (r < 0) r += matrix.length;\n  if (c < 0) c += matrix[r].length;\n  return matrix[r][c];\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: File I/O, Context Managers, Generators, Yield
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "py-context-manager",
    title: "Python Context Manager (with statement)",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "In Python, context managers handle setup/teardown:\n\n```python\nclass FileManager:\n    def __init__(self, filename):\n        self.filename = filename\n    def __enter__(self):\n        self.file = open(self.filename)\n        return self.file\n    def __exit__(self, *args):\n        self.file.close()\n```\n\nImplement a resource manager pattern. Given an array of operations and a resource name, return a log of actions: ['open:X', ...operations..., 'close:X'].",
    examples: [
      "contextManager('file.txt', ['read', 'write']) => ['open:file.txt', 'read', 'write', 'close:file.txt']",
    ],
    constraints: ["Always open first, close last"],
    functionName: "contextManager",
    starterCode: `function contextManager(resource, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: ["file.txt", ["read", "write"]], expected: ["open:file.txt", "read", "write", "close:file.txt"], label: "basic" },
      { input: ["db", []], expected: ["open:db", "close:db"], label: "no ops" },
      { input: ["conn", ["query"]], expected: ["open:conn", "query", "close:conn"], label: "single op" },
    ],
    solution: `function contextManager(resource, operations) {\n  return [\`open:\${resource}\`, ...operations, \`close:\${resource}\`];\n}`,
  },
  {
    id: "py-generator-basic",
    title: "Python Generator (yield)",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "In Python, generators use `yield` to produce values lazily:\n\n```python\ndef count_up(n):\n    i = 0\n    while i < n:\n        yield i\n        i += 1\n\nlist(count_up(5))  # [0, 1, 2, 3, 4]\n```\n\nImplement a function that simulates a range generator. Given start, stop, step, return an array of the generated values (simulating collecting from a generator).",
    examples: [
      "pyRange(0, 5, 1) => [0, 1, 2, 3, 4]",
      "pyRange(0, 10, 2) => [0, 2, 4, 6, 8]",
    ],
    constraints: ["step > 0", "Generate values from start up to (not including) stop"],
    functionName: "pyRange",
    starterCode: `function pyRange(start, stop, step) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 5, 1], expected: [0, 1, 2, 3, 4], label: "basic range" },
      { input: [0, 10, 2], expected: [0, 2, 4, 6, 8], label: "step 2" },
      { input: [1, 1, 1], expected: [], label: "empty range" },
      { input: [5, 8, 1], expected: [5, 6, 7], label: "offset start" },
      { input: [0, 15, 3], expected: [0, 3, 6, 9, 12], label: "step 3" },
    ],
    solution: `function pyRange(start, stop, step) {\n  const result = [];\n  for (let i = start; i < stop; i += step) result.push(i);\n  return result;\n}`,
  },
  {
    id: "py-generator-fibonacci",
    title: "Python Fibonacci Generator",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "In Python, generators are perfect for infinite sequences:\n\n```python\ndef fibonacci():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\n# Take first n values\nfrom itertools import islice\nlist(islice(fibonacci(), 8))  # [0, 1, 1, 2, 3, 5, 8, 13]\n```\n\nImplement a function that returns the first n Fibonacci numbers.",
    examples: [
      "fibGen(8) => [0, 1, 1, 2, 3, 5, 8, 13]",
    ],
    constraints: ["n >= 0", "Start with 0, 1"],
    functionName: "fibGen",
    starterCode: `function fibGen(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [8], expected: [0, 1, 1, 2, 3, 5, 8, 13], label: "first 8" },
      { input: [1], expected: [0], label: "first 1" },
      { input: [0], expected: [], label: "zero" },
      { input: [5], expected: [0, 1, 1, 2, 3], label: "first 5" },
    ],
    solution: `function fibGen(n) {\n  const result = [];\n  let a = 0, b = 1;\n  for (let i = 0; i < n; i++) {\n    result.push(a);\n    [a, b] = [b, a + b];\n  }\n  return result;\n}`,
  },
  {
    id: "py-file-readlines",
    title: "Python File readlines() Simulation",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "In Python, reading files line by line is common:\n\n```python\nwith open('file.txt') as f:\n    lines = f.readlines()  # ['line1\\n', 'line2\\n']\n    # or\n    lines = f.read().splitlines()  # ['line1', 'line2']\n```\n\nSimulate file processing: given a string (file content), implement operations: 'readlines' (split by newline), 'read' (return as-is), 'count_lines', 'word_count'.",
    examples: [
      "fileOp('hello\\nworld', 'readlines') => ['hello', 'world']",
      "fileOp('hello world', 'word_count') => 2",
    ],
    constraints: ["Split on '\\n'", "Words split on whitespace"],
    functionName: "fileOp",
    starterCode: `function fileOp(content, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello\nworld", "readlines"], expected: ["hello", "world"], label: "readlines" },
      { input: ["hello world", "read"], expected: "hello world", label: "read" },
      { input: ["a\nb\nc", "count_lines"], expected: 3, label: "count lines" },
      { input: ["the quick brown fox", "word_count"], expected: 4, label: "word count" },
      { input: ["", "count_lines"], expected: 1, label: "empty file lines" },
    ],
    solution: `function fileOp(content, operation) {\n  switch (operation) {\n    case 'readlines': return content.split('\\n');\n    case 'read': return content;\n    case 'count_lines': return content.split('\\n').length;\n    case 'word_count': return content.trim() === '' ? 0 : content.trim().split(/\\s+/).length;\n  }\n}`,
  },

  // ── Level 10 ──
  {
    id: "py-generator-send",
    title: "Python Generator send() Protocol",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "In Python, generators can receive values via `send()`:\n\n```python\ndef accumulator():\n    total = 0\n    while True:\n        value = yield total\n        total += value\n\ng = accumulator()\nnext(g)      # 0 (prime the generator)\ng.send(10)   # 10\ng.send(20)   # 30\ng.send(5)    # 35\n```\n\nSimulate an accumulator: given an array of values to send, return the array of yielded totals (including the initial 0).",
    examples: [
      "accumulate([10, 20, 5]) => [0, 10, 30, 35]",
    ],
    constraints: ["First value is always 0 (initial yield)"],
    functionName: "accumulate",
    starterCode: `function accumulate(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 5]], expected: [0, 10, 30, 35], label: "basic accumulate" },
      { input: [[]], expected: [0], label: "no sends" },
      { input: [[100]], expected: [0, 100], label: "single send" },
      { input: [[1, 1, 1, 1]], expected: [0, 1, 2, 3, 4], label: "ones" },
    ],
    solution: `function accumulate(values) {\n  const result = [0];\n  let total = 0;\n  for (const v of values) {\n    total += v;\n    result.push(total);\n  }\n  return result;\n}`,
  },
  {
    id: "py-yield-from",
    title: "Python yield from (Delegation)",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "In Python, `yield from` delegates to a sub-generator:\n\n```python\ndef flatten(nested):\n    for item in nested:\n        if isinstance(item, list):\n            yield from flatten(item)\n        else:\n            yield item\n\nlist(flatten([1, [2, [3, 4]], 5]))  # [1, 2, 3, 4, 5]\n```\n\nImplement a deep flatten function.",
    examples: [
      "deepFlatten([1, [2, [3, 4]], 5]) => [1, 2, 3, 4, 5]",
    ],
    constraints: ["Flatten to arbitrary depth", "Preserve order"],
    functionName: "deepFlatten",
    starterCode: `function deepFlatten(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, [2, [3, 4]], 5]], expected: [1, 2, 3, 4, 5], label: "nested" },
      { input: [[1, 2, 3]], expected: [1, 2, 3], label: "already flat" },
      { input: [[[[1]]]], expected: [1], label: "deeply nested" },
      { input: [[]], expected: [], label: "empty" },
      { input: [[1, [2], [3, [4, [5]]]]], expected: [1, 2, 3, 4, 5], label: "mixed depth" },
    ],
    solution: `function deepFlatten(arr) {\n  const result = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) result.push(...deepFlatten(item));\n    else result.push(item);\n  }\n  return result;\n}`,
  },
  {
    id: "py-iterator-protocol",
    title: "Python Iterator Protocol (__iter__, __next__)",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "In Python, iterators implement `__iter__` and `__next__`:\n\n```python\nclass Countdown:\n    def __init__(self, start):\n        self.current = start\n    def __iter__(self):\n        return self\n    def __next__(self):\n        if self.current <= 0:\n            raise StopIteration\n        self.current -= 1\n        return self.current + 1\n\nlist(Countdown(5))  # [5, 4, 3, 2, 1]\n```\n\nImplement a countdown function that returns the countdown array.",
    examples: [
      "countdown(5) => [5, 4, 3, 2, 1]",
    ],
    constraints: ["Count from n down to 1", "Return empty array for n <= 0"],
    functionName: "countdown",
    starterCode: `function countdown(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: [5, 4, 3, 2, 1], label: "countdown 5" },
      { input: [1], expected: [1], label: "countdown 1" },
      { input: [0], expected: [], label: "zero" },
      { input: [3], expected: [3, 2, 1], label: "countdown 3" },
    ],
    solution: `function countdown(n) {\n  const result = [];\n  for (let i = n; i >= 1; i--) result.push(i);\n  return result;\n}`,
  },
  {
    id: "py-contextlib",
    title: "Python contextlib.contextmanager",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "In Python, `@contextmanager` makes generators into context managers:\n\n```python\nfrom contextlib import contextmanager\n\n@contextmanager\ndef timer():\n    start = time.time()\n    yield\n    end = time.time()\n    print(f'Elapsed: {end - start}s')\n```\n\nImplement a function that wraps a callback with setup/teardown logging. Given setup and teardown labels and a callback that returns a value, return {log: [setup, teardown], result: value}.",
    examples: [
      "withContext('start', 'end', () => 42) => {log: ['start', 'end'], result: 42}",
    ],
    constraints: ["Execute setup, then callback, then teardown"],
    functionName: "withContext",
    starterCode: `function withContext(setup, teardown, callback) {\n  // Your code here\n}`,
    testCases: [
      { input: ["start", "end", "() => 42"], expected: { log: ["start", "end"], result: 42 }, label: "basic" },
      { input: ["open", "close", "() => 'data'"], expected: { log: ["open", "close"], result: "data" }, label: "string result" },
      { input: ["begin", "commit", "() => [1,2,3]"], expected: { log: ["begin", "commit"], result: [1, 2, 3] }, label: "array result" },
    ],
    solution: `function withContext(setup, teardown, callback) {\n  const log = [setup];\n  const result = typeof callback === 'function' ? callback() : eval(callback)();\n  log.push(teardown);\n  return { log, result };\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Advanced Decorators, Metaclasses, Descriptors, Property
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "py-decorator-cache",
    title: "Python Memoization Decorator",
    difficulty: "11-advanced-high",
    category: "Python",
    description:
      "In Python, `@functools.lru_cache` memoizes function results:\n\n```python\nfrom functools import lru_cache\n\n@lru_cache(maxsize=None)\ndef fib(n):\n    if n < 2: return n\n    return fib(n-1) + fib(n-2)\n```\n\nImplement a memoize higher-order function. Given a function reference as a string and inputs, the test will verify it returns cached results. Implement memoize that wraps a function and caches results by argument.",
    examples: [
      "const mFib = memoize(fib); mFib(10) => 55",
    ],
    constraints: ["Cache based on JSON-serialized arguments"],
    functionName: "memoize",
    starterCode: `function memoize(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(n) => n < 2 ? n : n * 2", 5], expected: 10, label: "basic cache" },
      { input: ["(a, b) => a + b", 3, 4], expected: 7, label: "two args" },
      { input: ["(x) => x * x", 6], expected: 36, label: "square" },
    ],
    solution: `function memoize(fn) {\n  const cache = new Map();\n  return function(...args) {\n    const key = JSON.stringify(args);\n    if (cache.has(key)) return cache.get(key);\n    const result = fn(...args);\n    cache.set(key, result);\n    return result;\n  };\n}`,
  },
  {
    id: "py-decorator-retry",
    title: "Python Retry Decorator",
    difficulty: "11-advanced-high",
    category: "Python",
    description:
      "A common Python pattern is a retry decorator:\n\n```python\ndef retry(max_attempts=3):\n    def decorator(func):\n        def wrapper(*args, **kwargs):\n            for attempt in range(max_attempts):\n                try:\n                    return func(*args, **kwargs)\n                except Exception:\n                    if attempt == max_attempts - 1:\n                        raise\n        return wrapper\n    return decorator\n```\n\nSimulate this: given an array of results where null means failure and any other value means success, return the first success value or 'FAILED' if all attempts fail.",
    examples: [
      "retry([null, null, 'ok']) => 'ok'",
      "retry([null, null, null]) => 'FAILED'",
    ],
    constraints: ["Return first non-null value", "Return 'FAILED' if all null"],
    functionName: "retry",
    starterCode: `function retry(attempts) {\n  // Your code here\n}`,
    testCases: [
      { input: [[null, null, "ok"]], expected: "ok", label: "succeed on 3rd" },
      { input: [[null, null, null]], expected: "FAILED", label: "all fail" },
      { input: [["immediate"]], expected: "immediate", label: "first try" },
      { input: [[null, 42]], expected: 42, label: "succeed on 2nd" },
    ],
    solution: `function retry(attempts) {\n  for (const a of attempts) {\n    if (a !== null) return a;\n  }\n  return 'FAILED';\n}`,
  },
  {
    id: "py-property-decorator",
    title: "Python @property Decorator",
    difficulty: "11-advanced-high",
    category: "Python",
    description:
      "In Python, `@property` creates managed attributes:\n\n```python\nclass Circle:\n    def __init__(self, radius):\n        self._radius = radius\n    \n    @property\n    def radius(self):\n        return self._radius\n    \n    @radius.setter\n    def radius(self, value):\n        if value < 0:\n            raise ValueError('Radius must be non-negative')\n        self._radius = value\n    \n    @property\n    def area(self):\n        return 3.14159 * self._radius ** 2\n```\n\nImplement a circle factory: given a radius and a query ('radius', 'area', 'circumference'), return the computed value. Setting a negative radius should return 'ERROR'.",
    examples: [
      "circle(5, 'area') => 78.53975",
      "circle(-1, 'radius') => 'ERROR'",
    ],
    constraints: ["Use Math.PI", "Round to 5 decimal places"],
    functionName: "circle",
    starterCode: `function circle(radius, query) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, "area"], expected: 78.53982, label: "area" },
      { input: [5, "circumference"], expected: 31.41593, label: "circumference" },
      { input: [5, "radius"], expected: 5, label: "radius getter" },
      { input: [-1, "radius"], expected: "ERROR", label: "negative radius" },
      { input: [0, "area"], expected: 0, label: "zero area" },
    ],
    solution: `function circle(radius, query) {\n  if (radius < 0) return 'ERROR';\n  switch (query) {\n    case 'radius': return radius;\n    case 'area': return Math.round(Math.PI * radius * radius * 100000) / 100000;\n    case 'circumference': return Math.round(2 * Math.PI * radius * 100000) / 100000;\n  }\n}`,
  },
  {
    id: "py-descriptor",
    title: "Python Descriptors (__get__, __set__)",
    difficulty: "11-advanced-high",
    category: "Python",
    description:
      "In Python, descriptors control attribute access:\n\n```python\nclass Validated:\n    def __init__(self, min_val, max_val):\n        self.min_val = min_val\n        self.max_val = max_val\n    def __set__(self, obj, value):\n        if not self.min_val <= value <= self.max_val:\n            raise ValueError(f'Must be between {self.min_val} and {self.max_val}')\n        obj.__dict__[self.name] = value\n```\n\nImplement a validator: given a value, min, and max, return the value if valid or 'INVALID' otherwise.",
    examples: [
      "validate(5, 1, 10) => 5",
      "validate(15, 1, 10) => 'INVALID'",
    ],
    constraints: ["Value must be >= min and <= max"],
    functionName: "validate",
    starterCode: `function validate(value, min, max) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, 1, 10], expected: 5, label: "valid" },
      { input: [15, 1, 10], expected: "INVALID", label: "too high" },
      { input: [0, 1, 10], expected: "INVALID", label: "too low" },
      { input: [1, 1, 10], expected: 1, label: "at min" },
      { input: [10, 1, 10], expected: 10, label: "at max" },
    ],
    solution: `function validate(value, min, max) {\n  if (value >= min && value <= max) return value;\n  return 'INVALID';\n}`,
  },

  // ── Level 12 ──
  {
    id: "py-metaclass",
    title: "Python Metaclass Simulation",
    difficulty: "12-expert-low",
    category: "Python",
    description:
      "In Python, metaclasses control class creation:\n\n```python\nclass SingletonMeta(type):\n    _instances = {}\n    def __call__(cls, *args, **kwargs):\n        if cls not in cls._instances:\n            cls._instances[cls] = super().__call__(*args, **kwargs)\n        return cls._instances[cls]\n```\n\nSimulate a singleton registry. Given a class name and constructor args, return the same instance if the class was already created, or create a new one.",
    examples: [
      "singleton('DB', {host:'localhost'}) => {host:'localhost'}",
      "singleton('DB', {host:'remote'}) => {host:'localhost'}  // same instance",
    ],
    constraints: ["First call creates, subsequent calls return existing"],
    functionName: "singleton",
    starterCode: `function singleton(className, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["DB", { host: "localhost" }, ["DB", "Cache"]], expected: { host: "localhost" }, label: "first creation" },
      { input: ["DB", { host: "remote" }, ["DB"]], expected: { host: "localhost" }, label: "returns existing" },
      { input: ["Cache", { size: 100 }, ["DB"]], expected: { size: 100 }, label: "new class" },
    ],
    solution: `const _registry = {};\nfunction singleton(className, args, existing) {\n  if (existing && existing.includes(className) && _registry[className]) return _registry[className];\n  _registry[className] = args;\n  return args;\n}`,
  },
  {
    id: "py-class-factory",
    title: "Python Dynamic Class Creation",
    difficulty: "12-expert-low",
    category: "Python",
    description:
      "In Python, `type()` can create classes dynamically:\n\n```python\n# type(name, bases, dict)\nMyClass = type('MyClass', (), {'x': 5, 'greet': lambda self: 'hello'})\nobj = MyClass()\nobj.x      # 5\nobj.greet()  # 'hello'\n```\n\nImplement a function that creates an object from a name and a dict of properties.",
    examples: [
      "createClass('Point', {x: 1, y: 2}) => {_class: 'Point', x: 1, y: 2}",
    ],
    constraints: ["Add _class property with the class name"],
    functionName: "createClass",
    starterCode: `function createClass(name, props) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Point", { x: 1, y: 2 }], expected: { _class: "Point", x: 1, y: 2 }, label: "basic class" },
      { input: ["Empty", {}], expected: { _class: "Empty" }, label: "empty props" },
      { input: ["Config", { debug: true, level: 5 }], expected: { _class: "Config", debug: true, level: 5 }, label: "config" },
    ],
    solution: `function createClass(name, props) {\n  return { _class: name, ...props };\n}`,
  },
  {
    id: "py-slots",
    title: "Python __slots__ Optimization",
    difficulty: "12-expert-low",
    category: "Python",
    description:
      "In Python, `__slots__` restricts which attributes a class can have:\n\n```python\nclass Point:\n    __slots__ = ('x', 'y')\n    def __init__(self, x, y):\n        self.x = x\n        self.y = y\n\np = Point(1, 2)\np.z = 3  # AttributeError!\n```\n\nImplement a function that takes an object, a list of allowed keys (slots), and returns a filtered object containing only those keys.",
    examples: [
      "applySlots({x:1, y:2, z:3}, ['x','y']) => {x:1, y:2}",
    ],
    constraints: ["Only include keys that are in the slots list"],
    functionName: "applySlots",
    starterCode: `function applySlots(obj, slots) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 1, y: 2, z: 3 }, ["x", "y"]], expected: { x: 1, y: 2 }, label: "filter extra" },
      { input: [{ a: 1 }, ["a", "b"]], expected: { a: 1 }, label: "missing slot ok" },
      { input: [{ x: 1, y: 2 }, []], expected: {}, label: "no slots" },
      { input: [{}, ["x"]], expected: {}, label: "empty obj" },
    ],
    solution: `function applySlots(obj, slots) {\n  const result = {};\n  for (const key of slots) {\n    if (key in obj) result[key] = obj[key];\n  }\n  return result;\n}`,
  },
  {
    id: "py-abc",
    title: "Python Abstract Base Class",
    difficulty: "12-expert-low",
    category: "Python",
    description:
      "In Python, ABC enforces interface contracts:\n\n```python\nfrom abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n    @abstractmethod\n    def perimeter(self):\n        pass\n```\n\nSimulate interface checking: given an object and a list of required methods, return true if all methods exist as keys in the object, false otherwise.",
    examples: [
      "implementsInterface({area: true, perimeter: true}, ['area', 'perimeter']) => true",
    ],
    constraints: ["Check that all required keys exist"],
    functionName: "implementsInterface",
    starterCode: `function implementsInterface(obj, required) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ area: true, perimeter: true }, ["area", "perimeter"]], expected: true, label: "implements all" },
      { input: [{ area: true }, ["area", "perimeter"]], expected: false, label: "missing one" },
      { input: [{}, ["area"]], expected: false, label: "empty obj" },
      { input: [{ a: 1, b: 2, c: 3 }, ["a", "b"]], expected: true, label: "extra methods ok" },
    ],
    solution: `function implementsInterface(obj, required) {\n  return required.every(key => key in obj);\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Itertools, Functools, Collections Module
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "py-counter",
    title: "Python collections.Counter",
    difficulty: "13-expert",
    category: "Python",
    description:
      "In Python, `Counter` counts element frequencies:\n\n```python\nfrom collections import Counter\nc = Counter('abracadabra')\n# Counter({'a': 5, 'b': 2, 'r': 2, 'c': 1, 'd': 1})\nc.most_common(2)  # [('a', 5), ('b', 2)]\n```\n\nImplement a Counter: given an array, return an object with counts. If n is provided, return only the top n as sorted [key, count] pairs.",
    examples: [
      "counter(['a','b','a','c','a'], null) => {a:3, b:1, c:1}",
      "counter(['a','b','a','c','a'], 2) => [['a',3],['b',1]]",
    ],
    constraints: ["If n is null return full counts object", "If n is given, return top n as pairs sorted by count descending"],
    functionName: "counter",
    starterCode: `function counter(arr, n) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "a", "c", "a"], null], expected: { a: 3, b: 1, c: 1 }, label: "full counts" },
      { input: [["a", "b", "a", "c", "a"], 2], expected: [["a", 3], ["b", 1]], label: "top 2" },
      { input: [[], null], expected: {}, label: "empty" },
      { input: [[1, 1, 2, 2, 2], 1], expected: [[2, 3]], label: "top 1 numbers" },
    ],
    solution: `function counter(arr, n) {\n  const counts = {};\n  for (const item of arr) counts[item] = (counts[item] || 0) + 1;\n  if (n === null) return counts;\n  return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => [isNaN(k) ? k : Number(k), v]);\n}`,
  },
  {
    id: "py-defaultdict",
    title: "Python collections.defaultdict",
    difficulty: "13-expert",
    category: "Python",
    description:
      "In Python, `defaultdict` provides default values for missing keys:\n\n```python\nfrom collections import defaultdict\nd = defaultdict(list)\nd['fruits'].append('apple')\nd['fruits'].append('banana')\n# {'fruits': ['apple', 'banana']}\n\nd2 = defaultdict(int)\nd2['count'] += 1\n# {'count': 1}\n```\n\nImplement a group-by function (simulating defaultdict(list)): given an array of items and a key function string, group items by the key.",
    examples: [
      "groupBy([{t:'a',v:1},{t:'b',v:2},{t:'a',v:3}], 't') => {a:[{t:'a',v:1},{t:'a',v:3}], b:[{t:'b',v:2}]}",
    ],
    constraints: ["Key is a property name string"],
    functionName: "groupBy",
    starterCode: `function groupBy(arr, key) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ t: "a", v: 1 }, { t: "b", v: 2 }, { t: "a", v: 3 }], "t"], expected: { a: [{ t: "a", v: 1 }, { t: "a", v: 3 }], b: [{ t: "b", v: 2 }] }, label: "group by type" },
      { input: [[], "k"], expected: {}, label: "empty" },
      { input: [[{ x: 1 }, { x: 1 }], "x"], expected: { 1: [{ x: 1 }, { x: 1 }] }, label: "all same key" },
    ],
    solution: `function groupBy(arr, key) {\n  const result = {};\n  for (const item of arr) {\n    const k = item[key];\n    if (!result[k]) result[k] = [];\n    result[k].push(item);\n  }\n  return result;\n}`,
  },
  {
    id: "py-deque",
    title: "Python collections.deque",
    difficulty: "13-expert",
    category: "Python",
    description:
      "In Python, `deque` is a double-ended queue:\n\n```python\nfrom collections import deque\nd = deque([1, 2, 3])\nd.appendleft(0)   # deque([0, 1, 2, 3])\nd.pop()            # 3, deque([0, 1, 2])\nd.popleft()        # 0, deque([1, 2])\nd.rotate(1)        # deque([2, 1])\n```\n\nImplement a deque simulator: given an initial array and a list of operations, return the final state.",
    examples: [
      "deque([1,2,3], [['appendleft',0], ['pop'], ['popleft']]) => [1, 2]",
    ],
    constraints: ["Operations: appendleft, append, popleft, pop, rotate"],
    functionName: "deque",
    starterCode: `function deque(initial, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [["appendleft", 0], ["pop"], ["popleft"]]], expected: [1, 2], label: "mixed ops" },
      { input: [[1, 2, 3], [["rotate", 1]]], expected: [3, 1, 2], label: "rotate right" },
      { input: [[1, 2, 3], [["rotate", -1]]], expected: [2, 3, 1], label: "rotate left" },
      { input: [[], [["append", 1], ["append", 2]]], expected: [1, 2], label: "build from empty" },
    ],
    solution: `function deque(initial, operations) {\n  const d = [...initial];\n  for (const [op, val] of operations) {\n    switch (op) {\n      case 'appendleft': d.unshift(val); break;\n      case 'append': d.push(val); break;\n      case 'popleft': d.shift(); break;\n      case 'pop': d.pop(); break;\n      case 'rotate': {\n        const n = val % d.length;\n        if (n > 0) d.unshift(...d.splice(-n));\n        else if (n < 0) d.push(...d.splice(0, -n));\n        break;\n      }\n    }\n  }\n  return d;\n}`,
  },
  {
    id: "py-namedtuple",
    title: "Python collections.namedtuple",
    difficulty: "13-expert",
    category: "Python",
    description:
      "In Python, `namedtuple` creates lightweight immutable classes:\n\n```python\nfrom collections import namedtuple\nPoint = namedtuple('Point', ['x', 'y'])\np = Point(1, 2)\np.x  # 1\np.y  # 2\np[0]  # 1 (also supports indexing)\n```\n\nImplement a namedtuple factory: given a list of field names and values, return an object with those fields. Also support index access via an `_asArray()` method.",
    examples: [
      "namedTuple(['x','y'], [1,2]) => {x:1, y:2, _fields:['x','y'], _asArray: [1,2]}",
    ],
    constraints: ["Include _fields and _asArray in result"],
    functionName: "namedTuple",
    starterCode: `function namedTuple(fields, values) {\n  // Your code here\n}`,
    testCases: [
      { input: [["x", "y"], [1, 2]], expected: { x: 1, y: 2, _fields: ["x", "y"], _asArray: [1, 2] }, label: "point" },
      { input: [["name", "age"], ["Alice", 30]], expected: { name: "Alice", age: 30, _fields: ["name", "age"], _asArray: ["Alice", 30] }, label: "person" },
      { input: [["a"], [1]], expected: { a: 1, _fields: ["a"], _asArray: [1] }, label: "single field" },
    ],
    solution: `function namedTuple(fields, values) {\n  const result = { _fields: fields, _asArray: values };\n  fields.forEach((f, i) => result[f] = values[i]);\n  return result;\n}`,
  },

  // ── Level 14 ──
  {
    id: "py-itertools-chain",
    title: "Python itertools.chain",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "In Python, `itertools.chain` flattens multiple iterables:\n\n```python\nfrom itertools import chain\nlist(chain([1,2], [3,4], [5]))  # [1, 2, 3, 4, 5]\nlist(chain.from_iterable([[1,2],[3,4]]))  # [1, 2, 3, 4]\n```\n\nImplement chain that takes an array of arrays and flattens one level.",
    examples: [
      "chain([[1,2],[3,4],[5]]) => [1, 2, 3, 4, 5]",
    ],
    constraints: ["Flatten one level only"],
    functionName: "chain",
    starterCode: `function chain(iterables) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4], [5]]], expected: [1, 2, 3, 4, 5], label: "basic chain" },
      { input: [[[], [1], []]], expected: [1], label: "with empties" },
      { input: [[]], expected: [], label: "no iterables" },
      { input: [[["a", "b"], ["c"]]], expected: ["a", "b", "c"], label: "strings" },
    ],
    solution: `function chain(iterables) {\n  return iterables.flat();\n}`,
  },
  {
    id: "py-itertools-product",
    title: "Python itertools.product",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "In Python, `itertools.product` computes the Cartesian product:\n\n```python\nfrom itertools import product\nlist(product([1,2], ['a','b']))\n# [(1,'a'), (1,'b'), (2,'a'), (2,'b')]\n```\n\nImplement Cartesian product of two arrays.",
    examples: [
      "product([1,2], ['a','b']) => [[1,'a'],[1,'b'],[2,'a'],[2,'b']]",
    ],
    constraints: ["Return array of pairs"],
    functionName: "product",
    starterCode: `function product(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2], ["a", "b"]], expected: [[1, "a"], [1, "b"], [2, "a"], [2, "b"]], label: "2x2" },
      { input: [[1], ["a", "b", "c"]], expected: [[1, "a"], [1, "b"], [1, "c"]], label: "1x3" },
      { input: [[], [1, 2]], expected: [], label: "empty first" },
      { input: [[1, 2, 3], ["x"]], expected: [[1, "x"], [2, "x"], [3, "x"]], label: "3x1" },
    ],
    solution: `function product(a, b) {\n  const result = [];\n  for (const x of a) for (const y of b) result.push([x, y]);\n  return result;\n}`,
  },
  {
    id: "py-itertools-groupby",
    title: "Python itertools.groupby",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "In Python, `itertools.groupby` groups consecutive identical elements:\n\n```python\nfrom itertools import groupby\n[(k, list(g)) for k, g in groupby('AAABBBCCA')]\n# [('A',['A','A','A']), ('B',['B','B','B']), ('C',['C','C']), ('A',['A'])]\n```\n\nNote: unlike SQL GROUP BY, this only groups consecutive elements. Implement this behavior.",
    examples: [
      "consecutiveGroupBy([1,1,2,2,2,1]) => [[1,[1,1]],[2,[2,2,2]],[1,[1]]]",
    ],
    constraints: ["Group consecutive identical elements only"],
    functionName: "consecutiveGroupBy",
    starterCode: `function consecutiveGroupBy(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 2, 2, 1]], expected: [[1, [1, 1]], [2, [2, 2, 2]], [1, [1]]], label: "numbers" },
      { input: [["a", "a", "b"]], expected: [["a", ["a", "a"]], ["b", ["b"]]], label: "strings" },
      { input: [[1]], expected: [[1, [1]]], label: "single" },
      { input: [[]], expected: [], label: "empty" },
    ],
    solution: `function consecutiveGroupBy(arr) {\n  if (arr.length === 0) return [];\n  const result = [];\n  let current = arr[0], group = [arr[0]];\n  for (let i = 1; i < arr.length; i++) {\n    if (arr[i] === current) { group.push(arr[i]); }\n    else { result.push([current, group]); current = arr[i]; group = [arr[i]]; }\n  }\n  result.push([current, group]);\n  return result;\n}`,
  },
  {
    id: "py-functools-reduce",
    title: "Python functools.reduce",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "In Python, `functools.reduce` applies a function cumulatively:\n\n```python\nfrom functools import reduce\nreduce(lambda a, b: a * b, [1, 2, 3, 4])  # 24\nreduce(lambda a, b: a + b, [1, 2, 3], 10)  # 16\n```\n\nImplement reduce with an optional initial value. If no initial value, use the first element.",
    examples: [
      "pyReduce([1,2,3,4], 'mul', null) => 24",
      "pyReduce([1,2,3], 'add', 10) => 16",
    ],
    constraints: ["Operations: 'add', 'mul', 'max', 'min'"],
    functionName: "pyReduce",
    starterCode: `function pyReduce(arr, op, initial) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "mul", null], expected: 24, label: "multiply no init" },
      { input: [[1, 2, 3], "add", 10], expected: 16, label: "add with init" },
      { input: [[5, 3, 8, 1], "max", null], expected: 8, label: "max" },
      { input: [[5, 3, 8, 1], "min", null], expected: 1, label: "min" },
      { input: [[7], "add", null], expected: 7, label: "single element" },
    ],
    solution: `function pyReduce(arr, op, initial) {\n  const ops = { add: (a,b) => a+b, mul: (a,b) => a*b, max: (a,b) => Math.max(a,b), min: (a,b) => Math.min(a,b) };\n  const fn = ops[op];\n  if (initial !== null) return arr.reduce(fn, initial);\n  return arr.reduce(fn);\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: Type Hints, Dataclasses, Protocol, ABC
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "py-type-hints",
    title: "Python Type Hints Validation",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "In Python, type hints document expected types:\n\n```python\ndef greet(name: str, times: int = 1) -> str:\n    return (f'Hello, {name}! ' * times).strip()\n\nfrom typing import List, Dict, Optional\ndef process(items: List[int], config: Optional[Dict[str, str]] = None) -> List[int]:\n    ...\n```\n\nImplement a type checker: given a value and a type string ('str', 'int', 'float', 'bool', 'list', 'dict', 'None'), return true if the value matches.",
    examples: [
      "typeCheck('hello', 'str') => true",
      "typeCheck(42, 'str') => false",
    ],
    constraints: ["Use JS type mappings from earlier challenge"],
    functionName: "typeCheck",
    starterCode: `function typeCheck(value, expectedType) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "str"], expected: true, label: "string is str" },
      { input: [42, "int"], expected: true, label: "integer is int" },
      { input: [3.14, "float"], expected: true, label: "float is float" },
      { input: [true, "bool"], expected: true, label: "bool is bool" },
      { input: [[1, 2], "list"], expected: true, label: "array is list" },
      { input: [{ a: 1 }, "dict"], expected: true, label: "object is dict" },
      { input: [null, "None"], expected: true, label: "null is None" },
      { input: [42, "str"], expected: false, label: "int is not str" },
    ],
    solution: `function typeCheck(value, expectedType) {\n  if (value === null) return expectedType === 'None';\n  if (Array.isArray(value)) return expectedType === 'list';\n  if (typeof value === 'boolean') return expectedType === 'bool';\n  if (typeof value === 'number') return expectedType === (Number.isInteger(value) ? 'int' : 'float');\n  if (typeof value === 'string') return expectedType === 'str';\n  if (typeof value === 'object') return expectedType === 'dict';\n  return false;\n}`,
  },
  {
    id: "py-dataclass",
    title: "Python @dataclass",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "In Python, `@dataclass` auto-generates __init__, __repr__, __eq__:\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Student:\n    name: str\n    age: int\n    grades: list = field(default_factory=list)\n    \n    @property\n    def average(self):\n        return sum(self.grades) / len(self.grades) if self.grades else 0\n```\n\nImplement a function that creates a student-like object from a config, with computed average.",
    examples: [
      "student({name:'Alice', age:20, grades:[90,80,70]}) => {name:'Alice', age:20, grades:[90,80,70], average:80}",
    ],
    constraints: ["Include computed average", "Default grades to empty array"],
    functionName: "student",
    starterCode: `function student(config) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "Alice", age: 20, grades: [90, 80, 70] }], expected: { name: "Alice", age: 20, grades: [90, 80, 70], average: 80 }, label: "with grades" },
      { input: [{ name: "Bob", age: 18 }], expected: { name: "Bob", age: 18, grades: [], average: 0 }, label: "no grades" },
      { input: [{ name: "Eve", age: 22, grades: [100] }], expected: { name: "Eve", age: 22, grades: [100], average: 100 }, label: "single grade" },
    ],
    solution: `function student(config) {\n  const grades = config.grades || [];\n  const average = grades.length ? grades.reduce((s, g) => s + g, 0) / grades.length : 0;\n  return { name: config.name, age: config.age, grades, average };\n}`,
  },
  {
    id: "py-protocol",
    title: "Python Protocol (Structural Typing)",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "In Python 3.8+, `Protocol` defines structural (duck) typing:\n\n```python\nfrom typing import Protocol\n\nclass Drawable(Protocol):\n    def draw(self) -> str: ...\n    def resize(self, factor: float) -> None: ...\n\ndef render(shape: Drawable) -> str:\n    return shape.draw()\n```\n\nAny class with `draw` and `resize` methods satisfies `Drawable` without explicit inheritance. Implement a function that checks if an object satisfies a protocol (list of required method names with their expected return types).",
    examples: [
      "satisfiesProtocol({draw:'fn',resize:'fn'}, ['draw','resize']) => true",
    ],
    constraints: ["Check presence of all required keys"],
    functionName: "satisfiesProtocol",
    starterCode: `function satisfiesProtocol(obj, requiredMethods) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ draw: "fn", resize: "fn" }, ["draw", "resize"]], expected: true, label: "satisfies" },
      { input: [{ draw: "fn" }, ["draw", "resize"]], expected: false, label: "missing resize" },
      { input: [{}, []], expected: true, label: "empty protocol" },
      { input: [{ a: 1, b: 2, c: 3 }, ["a", "b"]], expected: true, label: "extra methods ok" },
    ],
    solution: `function satisfiesProtocol(obj, requiredMethods) {\n  return requiredMethods.every(m => m in obj);\n}`,
  },
  {
    id: "py-generic",
    title: "Python Generic Types",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "In Python, generics parameterize types:\n\n```python\nfrom typing import TypeVar, Generic, List\nT = TypeVar('T')\n\nclass Stack(Generic[T]):\n    def __init__(self):\n        self._items: List[T] = []\n    def push(self, item: T) -> None:\n        self._items.append(item)\n    def pop(self) -> T:\n        return self._items.pop()\n```\n\nImplement a typed stack simulator: given operations on a stack, return the final state. Operations: ['push', value] or ['pop'].",
    examples: [
      "typedStack([['push',1],['push',2],['pop'],['push',3]]) => [1, 3]",
    ],
    constraints: ["Return the stack state as an array"],
    functionName: "typedStack",
    starterCode: `function typedStack(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["push", 1], ["push", 2], ["pop"], ["push", 3]]], expected: [1, 3], label: "mixed ops" },
      { input: [[["push", "a"], ["push", "b"]]], expected: ["a", "b"], label: "strings" },
      { input: [[]], expected: [], label: "no ops" },
      { input: [[["push", 1], ["pop"]]], expected: [], label: "push then pop" },
    ],
    solution: `function typedStack(operations) {\n  const stack = [];\n  for (const [op, val] of operations) {\n    if (op === 'push') stack.push(val);\n    else stack.pop();\n  }\n  return stack;\n}`,
  },

  // ── Level 16 ──
  {
    id: "py-dataclass-post-init",
    title: "Python __post_init__ Validation",
    difficulty: "16-master",
    category: "Python",
    description:
      "In Python dataclasses, `__post_init__` runs after `__init__`:\n\n```python\n@dataclass\nclass Temperature:\n    celsius: float\n    \n    def __post_init__(self):\n        if self.celsius < -273.15:\n            raise ValueError('Below absolute zero')\n        self.fahrenheit = self.celsius * 9/5 + 32\n        self.kelvin = self.celsius + 273.15\n```\n\nImplement a temperature converter with validation.",
    examples: [
      "temperature(100) => {celsius:100, fahrenheit:212, kelvin:373.15}",
    ],
    constraints: ["Return 'INVALID' if below -273.15", "Round to 2 decimal places"],
    functionName: "temperature",
    starterCode: `function temperature(celsius) {\n  // Your code here\n}`,
    testCases: [
      { input: [100], expected: { celsius: 100, fahrenheit: 212, kelvin: 373.15 }, label: "boiling" },
      { input: [0], expected: { celsius: 0, fahrenheit: 32, kelvin: 273.15 }, label: "freezing" },
      { input: [-273.15], expected: { celsius: -273.15, fahrenheit: -459.67, kelvin: 0 }, label: "absolute zero" },
      { input: [-300], expected: "INVALID", label: "below absolute zero" },
    ],
    solution: `function temperature(celsius) {\n  if (celsius < -273.15) return 'INVALID';\n  return {\n    celsius,\n    fahrenheit: Math.round((celsius * 9/5 + 32) * 100) / 100,\n    kelvin: Math.round((celsius + 273.15) * 100) / 100,\n  };\n}`,
  },
  {
    id: "py-frozen-dataclass",
    title: "Python Frozen Dataclass (Immutability)",
    difficulty: "16-master",
    category: "Python",
    description:
      "In Python, `@dataclass(frozen=True)` makes instances immutable:\n\n```python\n@dataclass(frozen=True)\nclass Coordinate:\n    lat: float\n    lon: float\n    # coord.lat = 5  -> FrozenInstanceError!\n```\n\nImplement a function that creates an immutable record. Given an object, return a frozen copy. Test by trying to detect if mutation would work (return the frozen version).",
    examples: [
      "freeze({x:1, y:2}) => {x:1, y:2}  // but immutable",
    ],
    constraints: ["Use Object.freeze"],
    functionName: "freeze",
    starterCode: `function freeze(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 1, y: 2 }], expected: { x: 1, y: 2 }, label: "frozen point" },
      { input: [{ name: "Alice" }], expected: { name: "Alice" }, label: "frozen name" },
      { input: [{}], expected: {}, label: "frozen empty" },
    ],
    solution: `function freeze(obj) {\n  return Object.freeze({ ...obj });\n}`,
  },
  {
    id: "py-enum",
    title: "Python Enum Class",
    difficulty: "16-master",
    category: "Python",
    description:
      "In Python, Enum creates named constants:\n\n```python\nfrom enum import Enum, auto\n\nclass Color(Enum):\n    RED = 1\n    GREEN = 2\n    BLUE = 3\n\nColor.RED.name   # 'RED'\nColor.RED.value  # 1\nColor(2)         # Color.GREEN\n```\n\nImplement an enum factory: given a name and members object, create an enum-like object with `name` and `value` access, plus a `fromValue` function.",
    examples: [
      "pyEnum('Color', {RED:1,GREEN:2,BLUE:3}).RED => {name:'RED', value:1}",
    ],
    constraints: ["Support .name, .value access", "Support fromValue lookup"],
    functionName: "pyEnum",
    starterCode: `function pyEnum(name, members) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Color", { RED: 1, GREEN: 2, BLUE: 3 }, "RED"], expected: { name: "RED", value: 1 }, label: "access member" },
      { input: ["Color", { RED: 1, GREEN: 2, BLUE: 3 }, 2], expected: { name: "GREEN", value: 2 }, label: "fromValue" },
      { input: ["Status", { OK: 200, NOT_FOUND: 404 }, "NOT_FOUND"], expected: { name: "NOT_FOUND", value: 404 }, label: "status" },
    ],
    solution: `function pyEnum(name, members, query) {\n  if (typeof query === 'string') return { name: query, value: members[query] };\n  const entry = Object.entries(members).find(([k, v]) => v === query);\n  return { name: entry[0], value: entry[1] };\n}`,
  },
  {
    id: "py-field-factory",
    title: "Python dataclass field() Factory",
    difficulty: "16-master",
    category: "Python",
    description:
      "In Python, `field(default_factory=...)` provides mutable defaults:\n\n```python\nfrom dataclasses import dataclass, field\n\n@dataclass\nclass Config:\n    name: str = 'default'\n    tags: list = field(default_factory=list)\n    settings: dict = field(default_factory=lambda: {'debug': False})\n```\n\nImplement a config builder that merges user config with defaults. Each field has a default that may be a factory function.",
    examples: [
      "buildConfig({name:'app'}, {name:'default', tags:[], debug:false}) => {name:'app', tags:[], debug:false}",
    ],
    constraints: ["User config overrides defaults", "Deep-copy mutable defaults"],
    functionName: "buildConfig",
    starterCode: `function buildConfig(userConfig, defaults) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "app" }, { name: "default", tags: [], debug: false }], expected: { name: "app", tags: [], debug: false }, label: "override name" },
      { input: [{}, { host: "localhost", port: 8080 }], expected: { host: "localhost", port: 8080 }, label: "all defaults" },
      { input: [{ a: 1, b: 2 }, { a: 0, b: 0, c: 0 }], expected: { a: 1, b: 2, c: 0 }, label: "partial override" },
    ],
    solution: `function buildConfig(userConfig, defaults) {\n  return { ...JSON.parse(JSON.stringify(defaults)), ...userConfig };\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Asyncio, Multiprocessing, GIL
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "py-asyncio-gather",
    title: "Python asyncio.gather Simulation",
    difficulty: "17-master-high",
    category: "Python",
    description:
      "In Python, `asyncio.gather` runs coroutines concurrently:\n\n```python\nimport asyncio\n\nasync def fetch(url):\n    await asyncio.sleep(1)\n    return f'data from {url}'\n\nasync def main():\n    results = await asyncio.gather(\n        fetch('url1'),\n        fetch('url2'),\n        fetch('url3'),\n    )\n    # All three run concurrently, ~1s total instead of ~3s\n```\n\nSimulate gather: given an array of 'tasks' (just values), return all results in order. Also return the execution mode ('concurrent').",
    examples: [
      "asyncGather(['a','b','c']) => {results: ['a','b','c'], mode: 'concurrent'}",
    ],
    constraints: ["Return results and mode"],
    functionName: "asyncGather",
    starterCode: `function asyncGather(tasks) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"]], expected: { results: ["a", "b", "c"], mode: "concurrent" }, label: "three tasks" },
      { input: [[]], expected: { results: [], mode: "concurrent" }, label: "no tasks" },
      { input: [[1]], expected: { results: [1], mode: "concurrent" }, label: "single task" },
    ],
    solution: `function asyncGather(tasks) {\n  return { results: [...tasks], mode: 'concurrent' };\n}`,
  },
  {
    id: "py-event-loop",
    title: "Python Event Loop Simulation",
    difficulty: "17-master-high",
    category: "Python",
    description:
      "Python's asyncio uses an event loop to schedule coroutines:\n\n```python\nasync def task(name, delay):\n    await asyncio.sleep(delay)\n    return name\n\n# Event loop processes tasks by their completion time\n```\n\nSimulate an event loop: given tasks with names and delays, return the order they complete (sorted by delay, then by insertion order for ties).",
    examples: [
      "eventLoop([['A',3],['B',1],['C',2]]) => ['B','C','A']",
    ],
    constraints: ["Sort by delay ascending, then original order for ties"],
    functionName: "eventLoop",
    starterCode: `function eventLoop(tasks) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["A", 3], ["B", 1], ["C", 2]]], expected: ["B", "C", "A"], label: "different delays" },
      { input: [[["X", 1], ["Y", 1]]], expected: ["X", "Y"], label: "same delay" },
      { input: [[["A", 0]]], expected: ["A"], label: "single task" },
      { input: [[]], expected: [], label: "no tasks" },
    ],
    solution: `function eventLoop(tasks) {\n  return tasks\n    .map(([name, delay], i) => ({ name, delay, i }))\n    .sort((a, b) => a.delay - b.delay || a.i - b.i)\n    .map(t => t.name);\n}`,
  },
  {
    id: "py-async-queue",
    title: "Python asyncio.Queue Simulation",
    difficulty: "17-master-high",
    category: "Python",
    description:
      "In Python, `asyncio.Queue` coordinates producer/consumer patterns:\n\n```python\nasync def producer(queue):\n    for i in range(5):\n        await queue.put(i)\n    await queue.put(None)  # Sentinel\n\nasync def consumer(queue):\n    results = []\n    while True:\n        item = await queue.get()\n        if item is None: break\n        results.append(item * 2)\n    return results\n```\n\nSimulate: given a list of items (null = sentinel), process each non-null item with a transform and return results.",
    examples: [
      "asyncQueue([1,2,3,null], 'double') => [2,4,6]",
    ],
    constraints: ["Stop at null sentinel", "Transforms: 'double', 'square', 'negate'"],
    functionName: "asyncQueue",
    starterCode: `function asyncQueue(items, transform) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, null], "double"], expected: [2, 4, 6], label: "double" },
      { input: [[2, 3, null, 99], "square"], expected: [4, 9], label: "square stops at null" },
      { input: [[5, -3, null], "negate"], expected: [-5, 3], label: "negate" },
      { input: [[null], "double"], expected: [], label: "immediate stop" },
    ],
    solution: `function asyncQueue(items, transform) {\n  const transforms = { double: x => x * 2, square: x => x * x, negate: x => -x };\n  const fn = transforms[transform];\n  const result = [];\n  for (const item of items) {\n    if (item === null) break;\n    result.push(fn(item));\n  }\n  return result;\n}`,
  },
  {
    id: "py-semaphore",
    title: "Python asyncio.Semaphore Simulation",
    difficulty: "17-master-high",
    category: "Python",
    description:
      "In Python, `Semaphore` limits concurrent access:\n\n```python\nsem = asyncio.Semaphore(3)  # Max 3 concurrent tasks\n\nasync def limited_task(name):\n    async with sem:\n        await asyncio.sleep(1)\n        return name\n```\n\nSimulate: given tasks and a concurrency limit, batch tasks into groups of `limit` size and return the batches.",
    examples: [
      "semaphore(['a','b','c','d','e'], 2) => [['a','b'],['c','d'],['e']]",
    ],
    constraints: ["Last batch may be smaller"],
    functionName: "semaphore",
    starterCode: `function semaphore(tasks, limit) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c", "d", "e"], 2], expected: [["a", "b"], ["c", "d"], ["e"]], label: "limit 2" },
      { input: [["a", "b", "c"], 3], expected: [["a", "b", "c"]], label: "exact fit" },
      { input: [["a"], 5], expected: [["a"]], label: "under limit" },
      { input: [[], 3], expected: [], label: "empty" },
    ],
    solution: `function semaphore(tasks, limit) {\n  const result = [];\n  for (let i = 0; i < tasks.length; i += limit) {\n    result.push(tasks.slice(i, i + limit));\n  }\n  return result;\n}`,
  },

  // ── Level 18 ──
  {
    id: "py-gil-simulation",
    title: "Python GIL Simulation",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "Python's Global Interpreter Lock (GIL) means only one thread executes Python bytecode at a time:\n\n```python\n# CPU-bound tasks don't benefit from threading due to GIL\n# Instead, use multiprocessing for CPU parallelism\nimport multiprocessing\n\ndef cpu_task(n):\n    return sum(i*i for i in range(n))\n\nwith multiprocessing.Pool(4) as pool:\n    results = pool.map(cpu_task, [1000, 2000, 3000])\n```\n\nSimulate GIL behavior: given tasks with types ('cpu' or 'io') and durations, calculate total time. CPU tasks run sequentially (GIL), IO tasks can overlap.",
    examples: [
      "gilTime([['cpu',3],['cpu',2],['io',4]]) => 9",
    ],
    constraints: ["CPU tasks sum their durations", "IO tasks: max duration counts (they overlap)", "Total = sum(cpu) + max(io)"],
    functionName: "gilTime",
    starterCode: `function gilTime(tasks) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["cpu", 3], ["cpu", 2], ["io", 4]]], expected: 9, label: "mixed" },
      { input: [[["cpu", 1], ["cpu", 2], ["cpu", 3]]], expected: 6, label: "all cpu" },
      { input: [[["io", 5], ["io", 3], ["io", 2]]], expected: 5, label: "all io" },
      { input: [[]], expected: 0, label: "no tasks" },
      { input: [[["io", 10]]], expected: 10, label: "single io" },
    ],
    solution: `function gilTime(tasks) {\n  let cpuTotal = 0, maxIo = 0;\n  for (const [type, duration] of tasks) {\n    if (type === 'cpu') cpuTotal += duration;\n    else maxIo = Math.max(maxIo, duration);\n  }\n  return cpuTotal + maxIo;\n}`,
  },
  {
    id: "py-multiprocessing",
    title: "Python multiprocessing.Pool.map",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "In Python, `Pool.map` distributes work across processes:\n\n```python\nfrom multiprocessing import Pool\n\ndef square(x):\n    return x ** 2\n\nwith Pool(4) as p:\n    result = p.map(square, range(10))\n# [0, 1, 4, 9, 16, 25, 36, 49, 64, 81]\n```\n\nSimulate Pool.map: given an array of values and a number of workers, distribute items round-robin to workers, apply a transform, then collect in original order.",
    examples: [
      "poolMap([1,2,3,4,5,6], 3, 'square') => [1,4,9,16,25,36]",
    ],
    constraints: ["Return results in original order", "Transform: 'square', 'double', 'negate'"],
    functionName: "poolMap",
    starterCode: `function poolMap(items, numWorkers, transform) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 2, "square"], expected: [1, 4, 9, 16], label: "square 2 workers" },
      { input: [[1, 2, 3], 1, "double"], expected: [2, 4, 6], label: "double 1 worker" },
      { input: [[5, 3], 4, "negate"], expected: [-5, -3], label: "negate" },
      { input: [[], 2, "square"], expected: [], label: "empty" },
    ],
    solution: `function poolMap(items, numWorkers, transform) {\n  const transforms = { square: x => x*x, double: x => x*2, negate: x => -x };\n  return items.map(transforms[transform]);\n}`,
  },
  {
    id: "py-futures",
    title: "Python concurrent.futures Simulation",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "In Python, `concurrent.futures` provides a high-level async interface:\n\n```python\nfrom concurrent.futures import ThreadPoolExecutor, as_completed\n\nwith ThreadPoolExecutor(max_workers=3) as executor:\n    futures = {executor.submit(task, arg): arg for arg in args}\n    for future in as_completed(futures):\n        result = future.result()\n```\n\nSimulate `as_completed`: given tasks with names and durations, return them in order of completion (shortest duration first).",
    examples: [
      "asCompleted([{name:'A',duration:3},{name:'B',duration:1}]) => ['B','A']",
    ],
    constraints: ["Sort by duration ascending", "Ties broken by original order"],
    functionName: "asCompleted",
    starterCode: `function asCompleted(tasks) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "A", duration: 3 }, { name: "B", duration: 1 }, { name: "C", duration: 2 }]], expected: ["B", "C", "A"], label: "by duration" },
      { input: [[{ name: "X", duration: 1 }, { name: "Y", duration: 1 }]], expected: ["X", "Y"], label: "tie" },
      { input: [[]], expected: [], label: "empty" },
    ],
    solution: `function asCompleted(tasks) {\n  return tasks\n    .map((t, i) => ({ ...t, i }))\n    .sort((a, b) => a.duration - b.duration || a.i - b.i)\n    .map(t => t.name);\n}`,
  },
  {
    id: "py-lock",
    title: "Python threading.Lock Simulation",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "In Python, `Lock` prevents race conditions:\n\n```python\nimport threading\nlock = threading.Lock()\nbalance = 0\n\ndef deposit(amount):\n    global balance\n    with lock:\n        temp = balance\n        temp += amount\n        balance = temp\n```\n\nSimulate a bank account with sequential operations. Given initial balance and operations [{type, amount}], apply them in order. 'deposit' adds, 'withdraw' subtracts (but not below 0).",
    examples: [
      "bankOps(100, [{type:'deposit',amount:50},{type:'withdraw',amount:30}]) => 120",
    ],
    constraints: ["Cannot go below 0", "Skip withdrawal if insufficient funds"],
    functionName: "bankOps",
    starterCode: `function bankOps(initial, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, [{ type: "deposit", amount: 50 }, { type: "withdraw", amount: 30 }]], expected: 120, label: "basic ops" },
      { input: [50, [{ type: "withdraw", amount: 100 }]], expected: 50, label: "insufficient funds" },
      { input: [0, [{ type: "deposit", amount: 100 }, { type: "withdraw", amount: 100 }]], expected: 0, label: "back to zero" },
      { input: [100, []], expected: 100, label: "no ops" },
    ],
    solution: `function bankOps(initial, operations) {\n  let balance = initial;\n  for (const op of operations) {\n    if (op.type === 'deposit') balance += op.amount;\n    else if (op.type === 'withdraw' && balance >= op.amount) balance -= op.amount;\n  }\n  return balance;\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: CPython Internals, Reference Counting, C Extensions
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "py-refcount",
    title: "CPython Reference Counting",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "CPython uses reference counting for memory management:\n\n```python\nimport sys\na = [1, 2, 3]\nsys.getrefcount(a)  # 2 (a + getrefcount argument)\nb = a\nsys.getrefcount(a)  # 3\ndel b\nsys.getrefcount(a)  # 2\n```\n\nSimulate reference counting: given a sequence of operations ('assign', 'del', 'getref'), track reference counts for named variables pointing to object IDs.",
    examples: [
      "refCount([['assign','a',1],['assign','b',1],['getref',1]]) => 2",
    ],
    constraints: ["assign: create/update variable pointing to object ID", "del: remove variable", "getref: return count for object ID"],
    functionName: "refCount",
    starterCode: `function refCount(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["assign", "a", 1], ["assign", "b", 1], ["getref", 1]]], expected: 2, label: "two refs" },
      { input: [[["assign", "a", 1], ["assign", "b", 1], ["del", "b"], ["getref", 1]]], expected: 1, label: "after del" },
      { input: [[["assign", "a", 1], ["getref", 2]]], expected: 0, label: "unknown obj" },
      { input: [[["assign", "a", 1], ["assign", "a", 2], ["getref", 1]]], expected: 0, label: "reassign" },
    ],
    solution: `function refCount(operations) {\n  const vars = {};  // varName -> objId\n  let lastResult = 0;\n  for (const op of operations) {\n    if (op[0] === 'assign') {\n      vars[op[1]] = op[2];\n    } else if (op[0] === 'del') {\n      delete vars[op[1]];\n    } else if (op[0] === 'getref') {\n      lastResult = Object.values(vars).filter(id => id === op[1]).length;\n    }\n  }\n  return lastResult;\n}`,
  },
  {
    id: "py-intern-strings",
    title: "CPython String Interning",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "CPython interns small strings and integers for optimization:\n\n```python\na = 'hello'\nb = 'hello'\na is b  # True (interned - same object)\n\nc = 'hello world!'\nd = 'hello world!'\nc is d  # False (not interned - different objects)\n\n# Integers -5 to 256 are cached\nx = 256\ny = 256\nx is y  # True\n```\n\nSimulate interning: given two values, determine if they would be the same object in CPython. Rules: strings without spaces/special chars are interned; integers -5 to 256 are cached.",
    examples: [
      "isInterned('hello', 'hello') => true",
      "isInterned('hello world', 'hello world') => false",
    ],
    constraints: ["Simple strings (alphanumeric + underscore) are interned", "Integers -5 to 256 are cached"],
    functionName: "isInterned",
    starterCode: `function isInterned(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "hello"], expected: true, label: "simple string" },
      { input: ["hello world", "hello world"], expected: false, label: "string with space" },
      { input: [256, 256], expected: true, label: "cached int" },
      { input: [257, 257], expected: false, label: "non-cached int" },
      { input: [-5, -5], expected: true, label: "negative cached" },
      { input: [-6, -6], expected: false, label: "below cache range" },
      { input: ["abc_123", "abc_123"], expected: true, label: "alphanumeric underscore" },
    ],
    solution: `function isInterned(a, b) {\n  if (a !== b) return false;\n  if (typeof a === 'number') return a >= -5 && a <= 256;\n  if (typeof a === 'string') return /^[a-zA-Z0-9_]*$/.test(a);\n  return false;\n}`,
  },
  {
    id: "py-gc-cycle",
    title: "CPython Garbage Collection (Cycles)",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "CPython's GC handles reference cycles that refcount alone cannot:\n\n```python\nimport gc\n\n# Reference cycle\na = []\nb = [a]\na.append(b)  # a -> b -> a (cycle!)\n\ndel a, b\n# Refcount won't free these, but GC's cycle detector will\ngc.collect()  # Forces collection\n```\n\nSimulate cycle detection: given a graph of object references (adjacency list), find all objects involved in cycles.",
    examples: [
      "findCycles({a:['b'], b:['a'], c:[]}) => ['a','b']",
    ],
    constraints: ["Return sorted list of nodes in any cycle"],
    functionName: "findCycles",
    starterCode: `function findCycles(graph) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: ["b"], b: ["a"], c: [] }], expected: ["a", "b"], label: "simple cycle" },
      { input: [{ a: ["b"], b: ["c"], c: [] }], expected: [], label: "no cycles" },
      { input: [{ a: ["a"] }], expected: ["a"], label: "self cycle" },
      { input: [{ a: ["b"], b: ["c"], c: ["a"], d: [] }], expected: ["a", "b", "c"], label: "triangle cycle" },
    ],
    solution: `function findCycles(graph) {\n  const nodes = Object.keys(graph);\n  const inCycle = new Set();\n  for (const start of nodes) {\n    const visited = new Set();\n    const stack = [start];\n    const path = [];\n    const pathSet = new Set();\n    function dfs(node) {\n      if (pathSet.has(node)) {\n        const cycleStart = path.indexOf(node);\n        for (let i = cycleStart; i < path.length; i++) inCycle.add(path[i]);\n        return;\n      }\n      if (visited.has(node)) return;\n      visited.add(node);\n      path.push(node);\n      pathSet.add(node);\n      for (const neighbor of (graph[node] || [])) dfs(neighbor);\n      path.pop();\n      pathSet.delete(node);\n    }\n    dfs(start);\n  }\n  return [...inCycle].sort();\n}`,
  },
  {
    id: "py-bytecode",
    title: "CPython Bytecode Simulation",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "CPython compiles Python to bytecode instructions:\n\n```python\nimport dis\ndef add(a, b):\n    return a + b\n\ndis.dis(add)\n#  LOAD_FAST    0 (a)\n#  LOAD_FAST    1 (b)\n#  BINARY_ADD\n#  RETURN_VALUE\n```\n\nSimulate a simple stack-based bytecode VM. Given instructions, execute them on a stack and return the final value.\n\nInstructions: LOAD_CONST value, LOAD_VAR name, BINARY_ADD, BINARY_MUL, BINARY_SUB, RETURN_VALUE",
    examples: [
      "bytecodeVM([['LOAD_CONST',3],['LOAD_CONST',4],['BINARY_ADD'],['RETURN_VALUE']], {}) => 7",
    ],
    constraints: ["Stack-based execution", "BINARY ops pop two, push result"],
    functionName: "bytecodeVM",
    starterCode: `function bytecodeVM(instructions, vars) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["LOAD_CONST", 3], ["LOAD_CONST", 4], ["BINARY_ADD"], ["RETURN_VALUE"]], {}], expected: 7, label: "add constants" },
      { input: [[["LOAD_VAR", "x"], ["LOAD_CONST", 2], ["BINARY_MUL"], ["RETURN_VALUE"]], { x: 5 }], expected: 10, label: "var * const" },
      { input: [[["LOAD_CONST", 10], ["LOAD_CONST", 3], ["BINARY_SUB"], ["RETURN_VALUE"]], {}], expected: 7, label: "subtract" },
      { input: [[["LOAD_CONST", 2], ["LOAD_CONST", 3], ["BINARY_ADD"], ["LOAD_CONST", 4], ["BINARY_MUL"], ["RETURN_VALUE"]], {}], expected: 20, label: "(2+3)*4" },
    ],
    solution: `function bytecodeVM(instructions, vars) {\n  const stack = [];\n  for (const instr of instructions) {\n    switch (instr[0]) {\n      case 'LOAD_CONST': stack.push(instr[1]); break;\n      case 'LOAD_VAR': stack.push(vars[instr[1]]); break;\n      case 'BINARY_ADD': { const b = stack.pop(), a = stack.pop(); stack.push(a + b); break; }\n      case 'BINARY_MUL': { const b = stack.pop(), a = stack.pop(); stack.push(a * b); break; }\n      case 'BINARY_SUB': { const b = stack.pop(), a = stack.pop(); stack.push(a - b); break; }\n      case 'RETURN_VALUE': return stack.pop();\n    }\n  }\n  return stack.pop();\n}`,
  },

  // ── Level 20 ──
  {
    id: "py-cext-buffer",
    title: "C Extension Buffer Protocol Simulation",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "Python's buffer protocol allows C extensions to access raw memory:\n\n```python\nimport struct\n# Pack values into bytes\ndata = struct.pack('iif', 1, 2, 3.14)\n# Unpack bytes back to values  \nvalues = struct.unpack('iif', data)\n# (1, 2, 3.140000104904175)\n```\n\nSimulate struct pack/unpack: given a format string and values, 'pack' creates a representation array, 'unpack' reconstructs values. Format chars: 'i' = integer, 'f' = float (round to 2 decimals), 's' = string.",
    examples: [
      "structOp('pack', 'iif', [1, 2, 3.14]) => ['i:1', 'i:2', 'f:3.14']",
      "structOp('unpack', 'iif', ['i:1', 'i:2', 'f:3.14']) => [1, 2, 3.14]",
    ],
    constraints: ["Pack: create 'type:value' strings", "Unpack: parse 'type:value' strings back"],
    functionName: "structOp",
    starterCode: `function structOp(operation, format, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["pack", "iif", [1, 2, 3.14]], expected: ["i:1", "i:2", "f:3.14"], label: "pack" },
      { input: ["unpack", "iif", ["i:1", "i:2", "f:3.14"]], expected: [1, 2, 3.14], label: "unpack" },
      { input: ["pack", "si", ["hello", 42]], expected: ["s:hello", "i:42"], label: "pack string+int" },
      { input: ["unpack", "si", ["s:hello", "i:42"]], expected: ["hello", 42], label: "unpack string+int" },
    ],
    solution: `function structOp(operation, format, data) {\n  const types = format.split('');\n  if (operation === 'pack') {\n    return data.map((v, i) => \`\${types[i]}:\${v}\`);\n  }\n  return data.map(s => {\n    const [type, val] = [s[0], s.slice(2)];\n    if (type === 'i') return parseInt(val);\n    if (type === 'f') return parseFloat(val);\n    return val;\n  });\n}`,
  },
  {
    id: "py-memory-model",
    title: "CPython Memory Model (Arenas & Pools)",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "CPython uses a 3-level memory hierarchy:\n\n```\nArena (256KB) -> Pool (4KB) -> Block (8-512 bytes)\n\n- Small objects (<= 512 bytes) use the pymalloc allocator\n- Each pool handles blocks of a specific size class\n- Size classes: 8, 16, 24, 32, ... 512 (in 8-byte increments)\n```\n\nSimulate memory allocation: given object sizes, determine which size class each gets allocated to (round up to next multiple of 8, max 512). Objects > 512 go to 'malloc'.",
    examples: [
      "allocate([1, 8, 9, 512, 513]) => [8, 8, 16, 512, 'malloc']",
    ],
    constraints: ["Round up to next multiple of 8", "Max pool size is 512", "> 512 goes to 'malloc'"],
    functionName: "allocate",
    starterCode: `function allocate(sizes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 8, 9, 512, 513]], expected: [8, 8, 16, 512, "malloc"], label: "mixed sizes" },
      { input: [[0]], expected: [8], label: "zero size" },
      { input: [[100, 200, 300]], expected: [104, 200, 304], label: "medium objects" },
      { input: [[1000, 2000]], expected: ["malloc", "malloc"], label: "large objects" },
    ],
    solution: `function allocate(sizes) {\n  return sizes.map(s => {\n    if (s > 512) return 'malloc';\n    return Math.max(8, Math.ceil(s / 8) * 8);\n  });\n}`,
  },
  {
    id: "py-object-header",
    title: "CPython PyObject Header Simulation",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "Every CPython object starts with a header:\n\n```c\ntypedef struct {\n    Py_ssize_t ob_refcnt;    // Reference count\n    PyTypeObject *ob_type;   // Pointer to type object\n} PyObject;\n\n// Variable-size objects add:\ntypedef struct {\n    PyObject ob_base;\n    Py_ssize_t ob_size;      // Number of items\n} PyVarObject;\n```\n\nSimulate creating object headers: given a type name and optional size (for variable-length objects), return the header info including computed memory size.",
    examples: [
      "pyObject('int', null) => {refcnt:1, type:'int', size:null, headerBytes:16}",
    ],
    constraints: [
      "Fixed objects: 16 bytes header (8 refcnt + 8 type pointer)",
      "Variable objects: 24 bytes header (+ 8 for ob_size)",
      "Types: int, float, bool are fixed; str, list, tuple, dict are variable"
    ],
    functionName: "pyObject",
    starterCode: `function pyObject(typeName, size) {\n  // Your code here\n}`,
    testCases: [
      { input: ["int", null], expected: { refcnt: 1, type: "int", size: null, headerBytes: 16 }, label: "int header" },
      { input: ["list", 5], expected: { refcnt: 1, type: "list", size: 5, headerBytes: 24 }, label: "list header" },
      { input: ["float", null], expected: { refcnt: 1, type: "float", size: null, headerBytes: 16 }, label: "float header" },
      { input: ["str", 10], expected: { refcnt: 1, type: "str", size: 10, headerBytes: 24 }, label: "str header" },
      { input: ["bool", null], expected: { refcnt: 1, type: "bool", size: null, headerBytes: 16 }, label: "bool header" },
    ],
    solution: `function pyObject(typeName, size) {\n  const variableTypes = new Set(['str', 'list', 'tuple', 'dict', 'bytes']);\n  const isVariable = variableTypes.has(typeName);\n  return {\n    refcnt: 1,\n    type: typeName,\n    size: isVariable ? size : null,\n    headerBytes: isVariable ? 24 : 16,\n  };\n}`,
  },
  {
    id: "py-descriptor-protocol",
    title: "CPython Descriptor Protocol Full Simulation",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "CPython's descriptor protocol is fundamental to how attribute access works:\n\n```python\n# Descriptor priority order:\n# 1. Data descriptors (have __set__ or __delete__)\n# 2. Instance __dict__\n# 3. Non-data descriptors (only __get__)\n\nclass DataDescriptor:\n    def __get__(self, obj, objtype=None):\n        return obj._value * 2\n    def __set__(self, obj, value):\n        obj._value = value\n\nclass NonDataDescriptor:\n    def __get__(self, obj, objtype=None):\n        return 'from descriptor'\n```\n\nSimulate attribute lookup: given class descriptors, instance dict, and an attribute name, determine which value is returned based on descriptor priority.",
    examples: [
      "descriptorLookup({x:{type:'data',value:10}}, {x:5}, 'x') => 10  // data descriptor wins",
    ],
    constraints: [
      "Priority: data descriptor > instance dict > non-data descriptor",
      "If nothing found, return 'AttributeError'"
    ],
    functionName: "descriptorLookup",
    starterCode: `function descriptorLookup(classDescriptors, instanceDict, attr) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: { type: "data", value: 10 } }, { x: 5 }, "x"], expected: 10, label: "data descriptor wins" },
      { input: [{ x: { type: "non-data", value: 10 } }, { x: 5 }, "x"], expected: 5, label: "instance wins over non-data" },
      { input: [{ x: { type: "non-data", value: 10 } }, {}, "x"], expected: 10, label: "non-data fallback" },
      { input: [{}, { y: 42 }, "y"], expected: 42, label: "instance dict" },
      { input: [{}, {}, "z"], expected: "AttributeError", label: "not found" },
    ],
    solution: `function descriptorLookup(classDescriptors, instanceDict, attr) {\n  const desc = classDescriptors[attr];\n  if (desc && desc.type === 'data') return desc.value;\n  if (attr in instanceDict) return instanceDict[attr];\n  if (desc && desc.type === 'non-data') return desc.value;\n  return 'AttributeError';\n}`,
  },
];
