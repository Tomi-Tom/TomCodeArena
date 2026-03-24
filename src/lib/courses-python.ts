import type { Challenge } from "./challenges";

export const pythonChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Basic Operations, Slicing, Arithmetic
  // ══════════════════════════════════════════════════════

  // ── Level 2 ──
  {
    id: "py-int-division",
    title: "Floor Division & Modulo",
    difficulty: "2-novice",
    category: "Python",
    description:
      "Implement a function that returns [floorDiv, mod] for two numbers. Floor division always rounds toward negative infinity (unlike truncation). For example, -7 floor-divided by 2 is -4, not -3.",
    examples: [
      "pyDivMod(7, 2) => [3, 1]",
      "pyDivMod(-7, 2) => [-4, 1]",
    ],
    constraints: ["Floor division rounds toward negative infinity", "b is never 0"],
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
    title: "Power with Optional Modulus",
    difficulty: "2-novice",
    category: "Python",
    description:
      "Implement a function that computes base raised to exp. If a third argument mod is provided, return (base^exp) % mod.",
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
    id: "py-string-slicing",
    title: "String Slicing with Step",
    difficulty: "2-novice",
    category: "Python",
    description:
      "Implement a function that slices a string given start, stop, and step parameters (any may be null for defaults). Defaults: start=0, stop=length, step=1. Negative step reverses traversal direction (start defaults to length-1, stop defaults to before the beginning).",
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
  // LEVEL 3-4: Data Structures, Sets, Collections
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "py-set-operations",
    title: "Set Operations",
    difficulty: "3-basic",
    category: "Python",
    description:
      "Implement a function that takes two arrays and an operation string, returning the result as a sorted array. Supported operations: union, intersection, difference, symmetric_difference.",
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
    id: "py-list-methods",
    title: "List Method Dispatcher",
    difficulty: "4-easy",
    category: "Python",
    description:
      "Implement a mini list-processor that takes an array and a command object {action, value?, index?} and returns the result. Supported actions: 'count' (count occurrences of value), 'index' (find first index of value), 'insert' (insert value at index), 'remove' (remove first occurrence of value).",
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
  // LEVEL 5-6: Functions, Higher-Order Functions, Closures
  // ══════════════════════════════════════════════════════

  // ── Level 6 ──
  {
    id: "py-closure",
    title: "Counter with Closures",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "Implement a counter factory that returns an object with `increment`, `decrement`, and `getCount` methods. The internal count is initialized to the given value and modified via closures.",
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
    title: "Filter-Map Pipeline",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "Implement a pipeline function that takes an array, an optional filter predicate, and a map transform, applying filter first then map. If filter is null, skip filtering.",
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
    title: "Partial Application",
    difficulty: "6-intermediate-low",
    category: "Python",
    description:
      "Implement a `partial` function that takes a function and some initial arguments, returning a new function that accepts the remaining arguments.",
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
  // LEVEL 7-8: Inheritance, Method Resolution, Data Modeling
  // ══════════════════════════════════════════════════════

  // ── Level 8 ──
  {
    id: "py-mro",
    title: "Method Resolution Order (DFS Lookup)",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "Given a class hierarchy as an adjacency list and a method lookup, simulate which class provides the method. The hierarchy is given as an object where keys are class names and values are arrays of parent classes (left to right). Return the first class in DFS left-to-right order that has the method.",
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
    id: "py-magic-getitem",
    title: "Matrix Indexing with Negative Indices",
    difficulty: "8-intermediate-high",
    category: "Python",
    description:
      "Implement a function that takes a 2D array and a [row, col] index, returning the element. Support negative indexing where -1 means the last element.",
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
  // LEVEL 9-10: Sequences, Recursion, Advanced Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "py-generator-fibonacci",
    title: "Fibonacci Sequence Generator",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "Implement a function that returns the first n Fibonacci numbers, starting with 0, 1.",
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
    title: "Text Processing Operations",
    difficulty: "9-advanced-low",
    category: "Python",
    description:
      "Given a string of text content, implement operations: 'readlines' (split by newline into array), 'read' (return as-is), 'count_lines' (number of lines), 'word_count' (number of whitespace-separated words).",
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
    title: "Running Accumulator",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "Given an array of values, return the array of running totals starting from 0. The first element is always 0 (the initial state), then each subsequent element is the running sum after adding the corresponding input value.",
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
    title: "Deep Flatten",
    difficulty: "10-advanced",
    category: "Python",
    description:
      "Implement a deep flatten function that recursively flattens a nested array to arbitrary depth, preserving order.",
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

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Memoization, Singletons, Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "py-decorator-cache",
    title: "Memoization Wrapper",
    difficulty: "11-advanced-high",
    category: "Python",
    description:
      "Implement a memoize higher-order function that wraps a function and caches results by argument. Use JSON-serialized arguments as cache keys.",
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

  // ── Level 12 ──
  {
    id: "py-metaclass",
    title: "Singleton Registry",
    difficulty: "12-expert-low",
    category: "Python",
    description:
      "Simulate a singleton registry. Given a class name and constructor args, return the same instance if the class was already created, or create a new one. The third argument is an array of class names that already exist in the registry.",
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

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Collections, Functional Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "py-counter",
    title: "Frequency Counter",
    difficulty: "13-expert",
    category: "Python",
    description:
      "Implement a frequency counter: given an array, return an object with counts. If n is provided, return only the top n as sorted [key, count] pairs (sorted by count descending).",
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
    title: "Group By Key",
    difficulty: "13-expert",
    category: "Python",
    description:
      "Implement a group-by function: given an array of objects and a key name, group items by the value of that key. Return an object mapping key values to arrays of matching items.",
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
    title: "Double-Ended Queue",
    difficulty: "13-expert",
    category: "Python",
    description:
      "Implement a deque simulator: given an initial array and a list of operations, return the final state. Operations: appendleft, append, popleft, pop, rotate (positive rotates right, negative rotates left).",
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

  // ── Level 14 ──
  {
    id: "py-itertools-product",
    title: "Cartesian Product",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "Implement the Cartesian product of two arrays. Return an array of all [a, b] pairs.",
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
    title: "Consecutive Group By",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "Group consecutive identical elements. Unlike a hash-based group by, this only groups elements that are adjacent. Return an array of [key, group] pairs.",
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
    title: "Reduce with Operations",
    difficulty: "14-expert-high",
    category: "Python",
    description:
      "Implement reduce with an optional initial value. Supported operations: 'add', 'mul', 'max', 'min'. If no initial value (null), use the first element.",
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
  // LEVEL 15-16: Type Systems, Data Modeling, Enums
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "py-dataclass",
    title: "Student Record with Computed Average",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "Implement a function that creates a student record from a config, with a computed average grade. Default grades to empty array, and average to 0 if no grades.",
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
    id: "py-generic",
    title: "Stack Simulator",
    difficulty: "15-master-low",
    category: "Python",
    description:
      "Implement a stack simulator: given operations on a stack, return the final state. Operations: ['push', value] or ['pop'].",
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
    title: "Temperature Converter with Validation",
    difficulty: "16-master",
    category: "Python",
    description:
      "Implement a temperature converter with validation. Given celsius, return an object with celsius, fahrenheit, and kelvin fields. Return 'INVALID' if below absolute zero (-273.15). Round to 2 decimal places.",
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
    id: "py-enum",
    title: "Enum Factory with Lookup",
    difficulty: "16-master",
    category: "Python",
    description:
      "Implement an enum factory: given a name, members object, and a query (string for name lookup, number for reverse value lookup), return {name, value}.",
    examples: [
      "pyEnum('Color', {RED:1,GREEN:2,BLUE:3}, 'RED') => {name:'RED', value:1}",
    ],
    constraints: ["Support name lookup by string", "Support reverse lookup by value"],
    functionName: "pyEnum",
    starterCode: `function pyEnum(name, members) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Color", { RED: 1, GREEN: 2, BLUE: 3 }, "RED"], expected: { name: "RED", value: 1 }, label: "access member" },
      { input: ["Color", { RED: 1, GREEN: 2, BLUE: 3 }, 2], expected: { name: "GREEN", value: 2 }, label: "fromValue" },
      { input: ["Status", { OK: 200, NOT_FOUND: 404 }, "NOT_FOUND"], expected: { name: "NOT_FOUND", value: 404 }, label: "status" },
    ],
    solution: `function pyEnum(name, members, query) {\n  if (typeof query === 'string') return { name: query, value: members[query] };\n  const entry = Object.entries(members).find(([k, v]) => v === query);\n  return { name: entry[0], value: entry[1] };\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Concurrency Patterns, Task Scheduling
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "py-event-loop",
    title: "Task Scheduling by Completion Time",
    difficulty: "17-master-high",
    category: "Python",
    description:
      "Given tasks with names and delays, return the order they complete (sorted by delay ascending, then by insertion order for ties).",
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

  // ── Level 18 ──
  {
    id: "py-gil-simulation",
    title: "CPU vs IO Task Time Estimation",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "Given tasks with types ('cpu' or 'io') and durations, calculate total time. CPU tasks run sequentially (sum their durations). IO tasks can overlap (only the max duration counts). Total = sum(cpu) + max(io).",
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
    id: "py-lock",
    title: "Bank Account Operations",
    difficulty: "18-grandmaster",
    category: "Python",
    description:
      "Simulate a bank account with sequential operations. Given initial balance and operations [{type, amount}], apply them in order. 'deposit' adds, 'withdraw' subtracts (but not below 0 -- skip if insufficient funds).",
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
  // LEVEL 19-20: Low-Level Simulation, Memory Models
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "py-refcount",
    title: "Reference Counting Simulation",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "Simulate reference counting: given a sequence of operations ('assign', 'del', 'getref'), track reference counts for named variables pointing to object IDs. 'assign' creates/updates a variable pointing to an object ID, 'del' removes a variable, 'getref' returns the count for an object ID.",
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
    title: "String/Integer Interning Rules",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "Simulate interning: given two values, determine if they would be the same object in memory. Rules: simple strings (alphanumeric + underscore only) are interned; integers -5 to 256 are cached. Values must be equal first.",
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
    title: "Cycle Detection in Object Graph",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "Given a graph of object references (adjacency list), find all objects involved in cycles. Return sorted list of node names that participate in any cycle.",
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
    title: "Stack-Based Bytecode VM",
    difficulty: "19-legendary",
    category: "Python",
    description:
      "Simulate a simple stack-based bytecode VM. Given instructions and variables, execute them on a stack and return the final value.\n\nInstructions: LOAD_CONST value, LOAD_VAR name, BINARY_ADD, BINARY_MUL, BINARY_SUB, RETURN_VALUE. BINARY ops pop two values, push the result.",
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
    title: "Struct Pack/Unpack Simulation",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "Simulate struct pack/unpack: given a format string and values, 'pack' creates a representation array of 'type:value' strings, 'unpack' parses them back. Format chars: 'i' = integer, 'f' = float, 's' = string.",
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
    title: "Memory Size Class Allocator",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "Simulate memory allocation: given object sizes, determine which size class each gets allocated to (round up to next multiple of 8, min 8, max 512). Objects > 512 bytes go to 'malloc'.",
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
    id: "py-descriptor-protocol",
    title: "Descriptor Priority Lookup",
    difficulty: "20-impossible",
    category: "Python",
    description:
      "Simulate attribute lookup with descriptor priority: data descriptors (type='data') beat instance dict, which beats non-data descriptors (type='non-data'). Given class descriptors, instance dict, and an attribute name, return the resolved value or 'AttributeError'.",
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
