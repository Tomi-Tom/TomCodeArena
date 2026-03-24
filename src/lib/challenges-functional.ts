import type { Challenge } from "./challenges";

export const functionalChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-4: Array Function Reimplementations
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "fn-map",
    title: "Implement Map",
    difficulty: "1-beginner",
    category: "Functional JS",
    description:
      "Implement a map function. Given an array and a transformation function, return a new array where each element is the result of applying the transformation to the corresponding element of the input array. The transformation function receives (element, index, array).",
    examples: [
      "myMap([1,2,3], x => x * 2) => [2,4,6]",
      "myMap(['a','b'], (el, i) => el + i) => ['a0','b1']",
    ],
    constraints: [
      "Do not use any built-in map function",
      "Return a new array, do not mutate the original",
    ],
    functionName: "myMap",
    starterCode: `function myMap(arr, callback) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(x) => x * 2"], expected: [2, 4, 6], label: "double each element" },
      { input: [[], "(x) => x"], expected: [], label: "empty array" },
      { input: [[5], "(x) => x + 1"], expected: [6], label: "single element" },
      { input: [["a", "b", "c"], "(el, i) => el + i"], expected: ["a0", "b1", "c2"], label: "using index" },
    ],
    solution: `function myMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i], i, arr));
  }
  return result;
}`,
  },
  {
    id: "fn-filter",
    title: "Implement Filter",
    difficulty: "1-beginner",
    category: "Functional JS",
    description:
      "Implement a filter function. Given an array and a predicate function, return a new array containing only elements for which the predicate returns true.",
    examples: [
      "myFilter([1,2,3,4], x => x % 2 === 0) => [2,4]",
      "myFilter([10,15,20], x => x > 12) => [15,20]",
    ],
    constraints: [
      "Do not use any built-in filter function",
      "Return a new array",
    ],
    functionName: "myFilter",
    starterCode: `function myFilter(arr, predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "(x) => x % 2 === 0"], expected: [2, 4], label: "even numbers" },
      { input: [[], "(x) => true"], expected: [], label: "empty array" },
      { input: [[1, 2, 3], "(x) => false"], expected: [], label: "none match" },
      { input: [[1, 2, 3], "(x) => true"], expected: [1, 2, 3], label: "all match" },
      { input: [["apple", "banana", "cherry"], "(s) => s.length > 5"], expected: ["banana", "cherry"], label: "string length filter" },
    ],
    solution: `function myFilter(arr, predicate) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) {
      result.push(arr[i]);
    }
  }
  return result;
}`,
  },
  {
    id: "fn-foreach",
    title: "Implement ForEach",
    difficulty: "1-beginner",
    category: "Functional JS",
    description:
      "Implement a forEach function. Given an array and a callback, call the callback for each element. The callback receives (element, index, array). Return nothing (undefined).",
    examples: [
      "let sum = 0; myForEach([1,2,3], x => sum += x); sum => 6",
    ],
    constraints: [
      "Do not use any built-in forEach function",
      "Must return undefined",
    ],
    functionName: "myForEach",
    starterCode: `function myForEach(arr, callback) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "collectElements"], expected: [1, 2, 3], label: "visits all elements" },
      { input: [[], "collectElements"], expected: [], label: "empty array" },
      { input: [["a", "b"], "collectWithIndex"], expected: ["a0", "b1"], label: "passes index" },
      { input: [[10], "collectElements"], expected: [10], label: "single element" },
    ],
    solution: `function myForEach(arr, callback) {
  for (let i = 0; i < arr.length; i++) {
    callback(arr[i], i, arr);
  }
  return undefined;
}`,
  },

  // ── Level 2 ──
  {
    id: "fn-reduce",
    title: "Implement Reduce",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a reduce (fold) function. Given an array, a reducer function, and an optional initial value, reduce the array to a single value. The reducer receives (accumulator, currentValue, index, array). If no initial value is provided, use the first element.",
    examples: [
      "myReduce([1,2,3], (acc, x) => acc + x, 0) => 6",
      "myReduce([1,2,3], (acc, x) => acc + x) => 6",
    ],
    constraints: [
      "Do not use any built-in reduce function",
      "Handle the case with and without initial value",
    ],
    functionName: "myReduce",
    starterCode: `function myReduce(arr, reducer, initialValue) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(acc, x) => acc + x", 0], expected: 6, label: "sum with initial 0" },
      { input: [[1, 2, 3], "(acc, x) => acc + x"], expected: 6, label: "sum without initial value" },
      { input: [[1, 2, 3, 4], "(acc, x) => acc * x", 1], expected: 24, label: "product" },
      { input: [["a", "b", "c"], "(acc, x) => acc + x", ""], expected: "abc", label: "string concatenation" },
    ],
    solution: `function myReduce(arr, reducer, initialValue) {
  let acc = initialValue !== undefined ? initialValue : arr[0];
  const startIdx = initialValue !== undefined ? 0 : 1;
  for (let i = startIdx; i < arr.length; i++) {
    acc = reducer(acc, arr[i], i, arr);
  }
  return acc;
}`,
  },
  {
    id: "fn-find",
    title: "Implement Find",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a find function. Given an array and a predicate, return the first element for which the predicate returns true. Return undefined if no element matches.",
    examples: [
      "myFind([1,2,3,4], x => x > 2) => 3",
      "myFind([1,2,3], x => x > 10) => undefined",
    ],
    constraints: ["Do not use any built-in find function"],
    functionName: "myFind",
    starterCode: `function myFind(arr, predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "(x) => x > 2"], expected: 3, label: "finds first match" },
      { input: [[1, 2, 3], "(x) => x > 10"], expected: undefined, label: "no match returns undefined" },
      { input: [[], "(x) => true"], expected: undefined, label: "empty array" },
      { input: [[5, 5, 5], "(x) => x === 5"], expected: 5, label: "first of duplicates" },
    ],
    solution: `function myFind(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) return arr[i];
  }
  return undefined;
}`,
  },
  {
    id: "fn-some",
    title: "Implement Some (Any)",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a some (also known as any) function. Return true if at least one element in the array passes the predicate test. Return false for an empty array.",
    examples: [
      "mySome([1,2,3], x => x > 2) => true",
      "mySome([1,2,3], x => x > 5) => false",
    ],
    constraints: ["Do not use any built-in some/any function"],
    functionName: "mySome",
    starterCode: `function mySome(arr, predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(x) => x > 2"], expected: true, label: "one element matches" },
      { input: [[1, 2, 3], "(x) => x > 5"], expected: false, label: "no element matches" },
      { input: [[], "(x) => true"], expected: false, label: "empty array returns false" },
      { input: [[false, false, true], "(x) => x"], expected: true, label: "boolean values" },
    ],
    solution: `function mySome(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) return true;
  }
  return false;
}`,
  },

  // ── Level 3 ──
  {
    id: "fn-every",
    title: "Implement Every (All)",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement an every (also known as all) function. Return true if all elements in the array pass the predicate test. Return true for an empty array.",
    examples: [
      "myEvery([2,4,6], x => x % 2 === 0) => true",
      "myEvery([2,3,6], x => x % 2 === 0) => false",
    ],
    constraints: ["Do not use any built-in every/all function"],
    functionName: "myEvery",
    starterCode: `function myEvery(arr, predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: [[2, 4, 6], "(x) => x % 2 === 0"], expected: true, label: "all even" },
      { input: [[2, 3, 6], "(x) => x % 2 === 0"], expected: false, label: "one odd" },
      { input: [[], "(x) => false"], expected: true, label: "empty array returns true" },
      { input: [[1], "(x) => x === 1"], expected: true, label: "single matching element" },
    ],
    solution: `function myEvery(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (!predicate(arr[i], i, arr)) return false;
  }
  return true;
}`,
  },
  {
    id: "fn-flat",
    title: "Implement Flatten",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement a flatten function. Given a nested array and an optional depth (default 1), flatten the array up to that depth.",
    examples: [
      "myFlat([1,[2,[3]]], 1) => [1,2,[3]]",
      "myFlat([1,[2,[3]]], Infinity) => [1,2,3]",
    ],
    constraints: [
      "Do not use any built-in flatten function",
      "Default depth is 1",
    ],
    functionName: "myFlat",
    starterCode: `function myFlat(arr, depth) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, [2, [3]]], 1], expected: [1, 2, [3]], label: "depth 1" },
      { input: [[1, [2, [3]]], 2], expected: [1, 2, 3], label: "depth 2" },
      { input: [[1, [2, 3]], 1], expected: [1, 2, 3], label: "already flat at depth 1" },
      { input: [[], 1], expected: [], label: "empty array" },
      { input: [[[1], [2], [3]], 1], expected: [1, 2, 3], label: "array of arrays" },
    ],
    solution: `function myFlat(arr, depth = 1) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) {
      result.push(...myFlat(item, depth - 1));
    } else {
      result.push(item);
    }
  }
  return result;
}`,
  },
  {
    id: "fn-findindex",
    title: "Implement Find Index",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement a findIndex function. Return the index of the first element in the array that satisfies the predicate, or -1 if none is found.",
    examples: [
      "myFindIndex([1,2,3], x => x === 2) => 1",
      "myFindIndex([1,2,3], x => x === 5) => -1",
    ],
    constraints: ["Do not use any built-in findIndex function"],
    functionName: "myFindIndex",
    starterCode: `function myFindIndex(arr, predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(x) => x === 2"], expected: 1, label: "finds element at index 1" },
      { input: [[1, 2, 3], "(x) => x === 5"], expected: -1, label: "not found" },
      { input: [[], "(x) => true"], expected: -1, label: "empty array" },
      { input: [[10, 20, 30], "(x) => x > 15"], expected: 1, label: "first match" },
    ],
    solution: `function myFindIndex(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) return i;
  }
  return -1;
}`,
  },

  // ── Level 4 ──
  {
    id: "fn-flatmap",
    title: "Implement FlatMap",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement a flatMap function. It maps each element using the callback, then flattens the result by one level.",
    examples: [
      "myFlatMap([1,2,3], x => [x, x*2]) => [1,2,2,4,3,6]",
      "myFlatMap(['hello world'], s => s.split(' ')) => ['hello','world']",
    ],
    constraints: ["Do not use any built-in flatMap or flatten function"],
    functionName: "myFlatMap",
    starterCode: `function myFlatMap(arr, callback) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(x) => [x, x * 2]"], expected: [1, 2, 2, 4, 3, 6], label: "duplicate and double" },
      { input: [[], "(x) => [x]"], expected: [], label: "empty array" },
      { input: [[1, 2], "(x) => []"], expected: [], label: "map to empty arrays" },
      { input: [[1, 2, 3], "(x) => x"], expected: [1, 2, 3], label: "non-array return" },
    ],
    solution: `function myFlatMap(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const mapped = callback(arr[i], i, arr);
    if (Array.isArray(mapped)) {
      for (const item of mapped) result.push(item);
    } else {
      result.push(mapped);
    }
  }
  return result;
}`,
  },
  {
    id: "fn-includes",
    title: "Implement Includes (Contains)",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement an includes (contains) function. Return true if the array contains the given value. Support an optional fromIndex parameter. Handle NaN correctly (NaN should equal NaN).",
    examples: [
      "myIncludes([1,2,3], 2) => true",
      "myIncludes([1,NaN,3], NaN) => true",
    ],
    constraints: ["Do not use any built-in includes/contains function", "NaN should be considered equal to NaN"],
    functionName: "myIncludes",
    starterCode: `function myIncludes(arr, value, fromIndex) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], 2], expected: true, label: "value found" },
      { input: [[1, 2, 3], 4], expected: false, label: "value not found" },
      { input: [[1, 2, 3], 1, 1], expected: false, label: "fromIndex skips match" },
      { input: [[], 1], expected: false, label: "empty array" },
    ],
    solution: `function myIncludes(arr, value, fromIndex = 0) {
  const start = fromIndex < 0 ? Math.max(arr.length + fromIndex, 0) : fromIndex;
  for (let i = start; i < arr.length; i++) {
    if (arr[i] === value || (Number.isNaN(arr[i]) && Number.isNaN(value))) return true;
  }
  return false;
}`,
  },
  {
    id: "fn-reduceright",
    title: "Implement Reduce Right (Fold Right)",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement a reduceRight (fold-right) function. It works like reduce but processes elements from right to left.",
    examples: [
      "myReduceRight([[1,2],[3,4],[5,6]], (acc, x) => acc.concat(x), []) => [5,6,3,4,1,2]",
    ],
    constraints: ["Do not use any built-in reduceRight/foldRight function"],
    functionName: "myReduceRight",
    starterCode: `function myReduceRight(arr, reducer, initialValue) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"], "(acc, x) => acc + x", ""], expected: "cba", label: "reverse string concat" },
      { input: [[1, 2, 3], "(acc, x) => acc - x"], expected: 0, label: "subtraction without initial (3-2-1)" },
      { input: [[1, 2, 3], "(acc, x) => acc + x", 0], expected: 6, label: "sum with initial" },
      { input: [[5], "(acc, x) => acc + x"], expected: 5, label: "single element no initial" },
    ],
    solution: `function myReduceRight(arr, reducer, initialValue) {
  let acc = initialValue !== undefined ? initialValue : arr[arr.length - 1];
  const endIdx = initialValue !== undefined ? arr.length - 1 : arr.length - 2;
  for (let i = endIdx; i >= 0; i--) {
    acc = reducer(acc, arr[i], i, arr);
  }
  return acc;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-8: Higher-Order Function Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "fn-curry",
    title: "Implement Curry",
    difficulty: "5-intermediate",
    category: "Functional JS",
    description:
      "Implement a curry function that transforms a function so it can be called with one argument at a time. curry(fn) returns a function that, when given fewer arguments than fn expects, returns a new function waiting for the remaining arguments.",
    examples: [
      "const add = (a,b,c) => a+b+c; const curried = curry(add); curried(1)(2)(3) => 6",
      "curried(1,2)(3) => 6",
    ],
    constraints: ["Support partial application at any stage"],
    functionName: "curry",
    starterCode: `function curry(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a,b,c) => a+b+c", [1], [2], [3]], expected: 6, label: "curried(1)(2)(3)" },
      { input: ["(a,b,c) => a+b+c", [1, 2], [3]], expected: 6, label: "curried(1,2)(3)" },
      { input: ["(a,b,c) => a+b+c", [1, 2, 3]], expected: 6, label: "curried(1,2,3)" },
      { input: ["(a,b) => a * b", [3], [4]], expected: 12, label: "curried multiply(3)(4)" },
    ],
    solution: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...args2) {
      return curried.apply(this, args.concat(args2));
    };
  };
}`,
  },
  {
    id: "fn-compose",
    title: "Implement Compose",
    difficulty: "5-intermediate",
    category: "Functional JS",
    description:
      "Implement a compose function that takes multiple functions and returns a new function that is the composition of those functions, applied right to left. compose(f, g, h)(x) is equivalent to f(g(h(x))).",
    examples: [
      "const double = x => x * 2; const inc = x => x + 1; compose(double, inc)(3) => 8",
    ],
    constraints: ["Apply functions right to left", "Handle any number of functions"],
    functionName: "compose",
    starterCode: `function compose(...fns) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[(x) => x * 2, (x) => x + 1]", 3], expected: 8, label: "double(inc(3)) = 8" },
      { input: ["[(x) => x + '!', (x) => x.toUpperCase()]", "hello"], expected: "HELLO!", label: "string transform" },
      { input: ["[(x) => x * 3]", 5], expected: 15, label: "single function" },
      { input: ["[(x) => x - 1, (x) => x * 2, (x) => x + 3]", 4], expected: 13, label: "three functions" },
    ],
    solution: `function compose(...fns) {
  return function(x) {
    return fns.reduceRight((acc, fn) => fn(acc), x);
  };
}`,
  },

  // ── Level 6 ──
  {
    id: "fn-pipe",
    title: "Implement Pipe",
    difficulty: "6-intermediate",
    category: "Functional JS",
    description:
      "Implement a pipe function that takes multiple functions and returns a new function that is the composition applied left to right. pipe(f, g, h)(x) is equivalent to h(g(f(x))).",
    examples: [
      "const double = x => x * 2; const inc = x => x + 1; pipe(inc, double)(3) => 8",
    ],
    constraints: ["Apply functions left to right", "Handle any number of functions"],
    functionName: "pipe",
    starterCode: `function pipe(...fns) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[(x) => x + 1, (x) => x * 2]", 3], expected: 8, label: "double(inc(3)) = 8" },
      { input: ["[(x) => x.toUpperCase(), (x) => x + '!']", "hello"], expected: "HELLO!", label: "string transform" },
      { input: ["[(x) => x * 3]", 5], expected: 15, label: "single function" },
      { input: ["[(x) => x + 3, (x) => x * 2, (x) => x - 1]", 4], expected: 13, label: "three functions" },
    ],
    solution: `function pipe(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}`,
  },
  {
    id: "fn-partial",
    title: "Implement Partial Application",
    difficulty: "6-intermediate",
    category: "Functional JS",
    description:
      "Implement a partial function that takes a function and some arguments, and returns a new function that takes the remaining arguments. Unlike curry, partial pre-fills specific arguments in one step.",
    examples: [
      "const add3 = (a,b,c) => a+b+c; partial(add3, 1, 2)(3) => 6",
      "const greet = (greeting, name) => greeting + ' ' + name; partial(greet, 'Hello')('World') => 'Hello World'",
    ],
    constraints: ["Return a new function that accepts remaining arguments"],
    functionName: "partial",
    starterCode: `function partial(fn, ...presetArgs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a,b,c) => a+b+c", 1, 2, "CALL", 3], expected: 6, label: "partial(add3,1,2)(3)" },
      { input: ["(a,b) => a * b", 5, "CALL", 3], expected: 15, label: "partial(mul,5)(3)" },
      { input: ["(a,b,c) => a+b+c", 1, "CALL", 2, 3], expected: 6, label: "partial(add3,1)(2,3)" },
      { input: ["(x) => x * 2", "CALL", 10], expected: 20, label: "partial with no preset" },
    ],
    solution: `function partial(fn, ...presetArgs) {
  return function(...laterArgs) {
    return fn(...presetArgs, ...laterArgs);
  };
}`,
  },

  // ── Level 7 ──
  {
    id: "fn-memoize",
    title: "Implement Memoize",
    difficulty: "7-intermediate",
    category: "Functional JS",
    description:
      "Implement a memoize function that caches the results of function calls. When called again with the same arguments, return the cached result instead of recomputing. Use a string serialization of the arguments as cache keys.",
    examples: [
      "const memoAdd = memoize((a,b) => a+b); memoAdd(1,2) => 3 (computed); memoAdd(1,2) => 3 (cached)",
    ],
    constraints: ["Use a cache (dictionary or hash map)", "Key by serialized arguments"],
    functionName: "memoize",
    starterCode: `function memoize(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a,b) => a + b", [[1, 2], [1, 2], [3, 4]]], expected: [3, 3, 7], label: "caches add results" },
      { input: ["(n) => n * n", [[5], [5], [6]]], expected: [25, 25, 36], label: "caches square results" },
      { input: ["(s) => s.toUpperCase()", [["hello"], ["hello"]]], expected: ["HELLO", "HELLO"], label: "caches string op" },
      { input: ["(a,b,c) => a+b+c", [[1,2,3]]], expected: [6], label: "three args" },
    ],
    solution: `function memoize(fn) {
  const cache = new Map();
  return function(...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}`,
  },
  {
    id: "fn-once",
    title: "Implement Once",
    difficulty: "7-intermediate",
    category: "Functional JS",
    description:
      "Implement a once function that ensures a given function can only be called once. Subsequent calls return the result of the first call without re-executing the function.",
    examples: [
      "const initOnce = once(() => 'initialized'); initOnce() => 'initialized'; initOnce() => 'initialized' (no re-execution)",
    ],
    constraints: ["Function body must only execute once", "Subsequent calls return the first result"],
    functionName: "once",
    starterCode: `function once(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["counter", 3], expected: [1, 1, 1], label: "only increments once" },
      { input: ["() => 'hello'", 2], expected: ["hello", "hello"], label: "returns same string" },
      { input: ["(x) => x * 2", 1, [5]], expected: [10], label: "single call with arg" },
      { input: ["(x) => x * 2", 3, [5]], expected: [10, 10, 10], label: "arg ignored after first" },
    ],
    solution: `function once(fn) {
  let called = false;
  let result;
  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }
    return result;
  };
}`,
  },

  // ── Level 8 ──
  {
    id: "fn-debounce",
    title: "Implement Debounce",
    difficulty: "8-intermediate",
    category: "Functional JS",
    description:
      "Implement a debounce function. The debounced function delays invoking the provided function until after 'delay' milliseconds have elapsed since the last time it was invoked. Return an object with the debounced function and a cancel method.",
    examples: [
      "const debounced = debounce(fn, 300); debounced(); // waits 300ms then calls fn",
    ],
    constraints: ["Use a timer mechanism to delay execution", "Support cancel method"],
    functionName: "debounce",
    starterCode: `function debounce(fn, delay) {\n  // Return { call: debouncedFn, cancel: cancelFn }\n}`,
    testCases: [
      { input: ["increment", 100, ["call", "call", "call", "wait:150"]], expected: 1, label: "only last call fires" },
      { input: ["increment", 100, ["call", "wait:150", "call", "wait:150"]], expected: 2, label: "two separate calls" },
      { input: ["increment", 100, ["call", "cancel"]], expected: 0, label: "cancel prevents execution" },
      { input: ["increment", 50, ["call", "wait:30", "call", "wait:30", "call", "wait:80"]], expected: 1, label: "rapid calls debounced" },
    ],
    solution: `function debounce(fn, delay) {
  let timer = null;
  return {
    call(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    },
    cancel() {
      clearTimeout(timer);
    }
  };
}`,
  },
  {
    id: "fn-throttle",
    title: "Implement Throttle",
    difficulty: "8-intermediate",
    category: "Functional JS",
    description:
      "Implement a throttle function. The throttled function only invokes the provided function at most once per every 'interval' milliseconds. The first call should execute immediately.",
    examples: [
      "const throttled = throttle(fn, 300); throttled(); // executes immediately; throttled(); // ignored if within 300ms",
    ],
    constraints: ["First invocation executes immediately", "Subsequent calls within interval are ignored"],
    functionName: "throttle",
    starterCode: `function throttle(fn, interval) {\n  // Your code here\n}`,
    testCases: [
      { input: ["increment", 100, ["call", "call", "call"]], expected: 1, label: "immediate calls: only first fires" },
      { input: ["increment", 100, ["call", "wait:150", "call"]], expected: 2, label: "after interval: fires again" },
      { input: ["increment", 100, ["call", "wait:50", "call", "wait:50", "call", "wait:50", "call"]], expected: 2, label: "fires twice across interval" },
      { input: ["increment", 50, []], expected: 0, label: "no calls" },
    ],
    solution: `function throttle(fn, interval) {
  let lastTime = 0;
  return function(...args) {
    const now = Date.now();
    if (now - lastTime >= interval) {
      lastTime = now;
      return fn.apply(this, args);
    }
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-12: Advanced Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "fn-promise-all",
    title: "Implement Promise All",
    difficulty: "9-advanced",
    category: "Functional JS",
    description:
      "Implement a 'promise all' function. Given an array of asynchronous tasks (or plain values), return a single asynchronous result that resolves with an array of all resolved values (in order), or rejects with the first rejection reason.",
    examples: [
      "promiseAll([resolve(1), resolve(2)]) => [1,2]",
      "promiseAll([resolve(1), reject('err')]) => rejects with 'err'",
    ],
    constraints: ["Handle non-async plain values", "Preserve order of results"],
    functionName: "promiseAll",
    starterCode: `function promiseAll(promises) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[resolve(1), resolve(2), resolve(3)]"], expected: [1, 2, 3], label: "all resolve" },
      { input: ["[resolve(1), reject('error'), resolve(3)]"], expected: "error", label: "one rejects" },
      { input: ["[]"], expected: [], label: "empty array" },
      { input: ["[1, 2, 3]"], expected: [1, 2, 3], label: "non-promise values" },
      { input: ["[resolve(1), 2, resolve(3)]"], expected: [1, 2, 3], label: "mixed promises and values" },
    ],
    solution: `function promiseAll(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return resolve([]);
    const results = new Array(promises.length);
    let count = 0;
    promises.forEach((p, i) => {
      Promise.resolve(p).then(val => {
        results[i] = val;
        count++;
        if (count === promises.length) resolve(results);
      }, reject);
    });
  });
}`,
  },
  {
    id: "fn-promise-race",
    title: "Implement Promise Race",
    difficulty: "9-advanced",
    category: "Functional JS",
    description:
      "Implement a 'promise race' function. Return an asynchronous result that resolves or rejects as soon as any of the input async tasks resolves or rejects.",
    examples: [
      "promiseRace([slowTask, fastTask]) => resolves with fastTask's value",
    ],
    constraints: ["First settled task wins", "Handle both resolve and reject"],
    functionName: "promiseRace",
    starterCode: `function promiseRace(promises) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[delay(100, 'slow'), delay(10, 'fast')]"], expected: "fast", label: "faster wins" },
      { input: ["[resolve(1)]"], expected: 1, label: "single promise" },
      { input: ["[reject('err'), delay(100, 'slow')]"], expected: "err", label: "rejection wins if first" },
      { input: ["[delay(10, 'fast'), reject_delay(100, 'err')]"], expected: "fast", label: "resolve wins over slow reject" },
    ],
    solution: `function promiseRace(promises) {
  return new Promise((resolve, reject) => {
    promises.forEach(p => {
      Promise.resolve(p).then(resolve, reject);
    });
  });
}`,
  },

  // ── Level 10 ──
  {
    id: "fn-promise-any",
    title: "Implement Promise Any",
    difficulty: "10-advanced",
    category: "Functional JS",
    description:
      "Implement a 'promise any' function. Return an asynchronous result that resolves as soon as any input task resolves. If all tasks reject, reject with an aggregate error containing all rejection reasons.",
    examples: [
      "promiseAny([reject(1), resolve(2), reject(3)]) => 2",
    ],
    constraints: ["Resolve with first fulfilled value", "Reject with all errors if all fail"],
    functionName: "promiseAny",
    starterCode: `function promiseAny(promises) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[reject(1), resolve(2), reject(3)]"], expected: 2, label: "first resolve wins" },
      { input: ["[resolve('a'), resolve('b')]"], expected: "a", label: "first of multiple resolves" },
      { input: ["[reject('e1'), reject('e2')]"], expected: ["e1", "e2"], label: "all reject - AggregateError" },
      { input: ["[delay(100, 'slow'), delay(10, 'fast')]"], expected: "fast", label: "faster resolve wins" },
    ],
    solution: `function promiseAny(promises) {
  return new Promise((resolve, reject) => {
    if (promises.length === 0) return reject(new AggregateError([], 'All promises were rejected'));
    const errors = new Array(promises.length);
    let rejectCount = 0;
    promises.forEach((p, i) => {
      Promise.resolve(p).then(resolve, (err) => {
        errors[i] = err;
        rejectCount++;
        if (rejectCount === promises.length) {
          reject(new AggregateError(errors, 'All promises were rejected'));
        }
      });
    });
  });
}`,
  },
  {
    id: "fn-promise-allsettled",
    title: "Implement Promise AllSettled",
    difficulty: "10-advanced",
    category: "Functional JS",
    description:
      "Implement a 'promise allSettled' function. Return an asynchronous result that resolves with an array of outcome objects, each with status 'fulfilled' or 'rejected' and either a value or reason property. This never rejects.",
    examples: [
      "promiseAllSettled([resolve(1), reject('err')]) => [{status:'fulfilled',value:1},{status:'rejected',reason:'err'}]",
    ],
    constraints: ["Never rejects", "Each result has status, value/reason"],
    functionName: "promiseAllSettled",
    starterCode: `function promiseAllSettled(promises) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[resolve(1), reject('err')]"], expected: [{ status: "fulfilled", value: 1 }, { status: "rejected", reason: "err" }], label: "mixed results" },
      { input: ["[]"], expected: [], label: "empty array" },
      { input: ["[resolve('a'), resolve('b')]"], expected: [{ status: "fulfilled", value: "a" }, { status: "fulfilled", value: "b" }], label: "all fulfilled" },
      { input: ["[reject(1), reject(2)]"], expected: [{ status: "rejected", reason: 1 }, { status: "rejected", reason: 2 }], label: "all rejected" },
    ],
    solution: `function promiseAllSettled(promises) {
  return new Promise((resolve) => {
    if (promises.length === 0) return resolve([]);
    const results = new Array(promises.length);
    let count = 0;
    promises.forEach((p, i) => {
      Promise.resolve(p).then(
        (value) => {
          results[i] = { status: 'fulfilled', value };
          if (++count === promises.length) resolve(results);
        },
        (reason) => {
          results[i] = { status: 'rejected', reason };
          if (++count === promises.length) resolve(results);
        }
      );
    });
  });
}`,
  },

  // ── Level 11 ──
  {
    id: "fn-deep-clone",
    title: "Implement Deep Clone",
    difficulty: "11-advanced",
    category: "Functional JS",
    description:
      "Implement a deep clone function that creates a complete copy of a value, including nested objects and arrays. Handle objects, arrays, dates, RegExp, null, and primitives.",
    examples: [
      "const obj = {a: {b: 1}}; const clone = deepClone(obj); clone.a.b = 2; obj.a.b => 1",
    ],
    constraints: ["Handle nested objects and arrays", "Handle Date, RegExp, null, undefined", "Do not use any built-in deep copy or serialization methods"],
    functionName: "deepClone",
    starterCode: `function deepClone(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: 1 }, c: [2, 3] }], expected: { a: { b: 1 }, c: [2, 3] }, label: "nested object" },
      { input: [[1, [2, [3]]]], expected: [1, [2, [3]]], label: "nested array" },
      { input: [null], expected: null, label: "null" },
      { input: [42], expected: 42, label: "primitive" },
      { input: [{ a: 1, b: { c: { d: [1, 2] } } }], expected: { a: 1, b: { c: { d: [1, 2] } } }, label: "deeply nested" },
    ],
    solution: `function deepClone(value) {
  if (value === null || typeof value !== 'object') return value;
  if (value instanceof Date) return new Date(value.getTime());
  if (value instanceof RegExp) return new RegExp(value.source, value.flags);
  if (Array.isArray(value)) return value.map(item => deepClone(item));
  const cloned = {};
  for (const key in value) {
    if (Object.prototype.hasOwnProperty.call(value, key)) {
      cloned[key] = deepClone(value[key]);
    }
  }
  return cloned;
}`,
  },
  {
    id: "fn-deep-equal",
    title: "Implement Deep Equal",
    difficulty: "11-advanced",
    category: "Functional JS",
    description:
      "Implement a deep equality check function. Two values are deeply equal if they are the same primitive, or if they are objects/arrays with the same keys and deeply equal values.",
    examples: [
      "deepEqual({a: {b: 1}}, {a: {b: 1}}) => true",
      "deepEqual({a: 1}, {a: 2}) => false",
    ],
    constraints: ["Handle objects, arrays, null, primitives", "Objects must have the same keys"],
    functionName: "deepEqual",
    starterCode: `function deepEqual(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: 1 } }, { a: { b: 1 } }], expected: true, label: "equal nested objects" },
      { input: [{ a: 1 }, { a: 2 }], expected: false, label: "different values" },
      { input: [[1, [2, 3]], [1, [2, 3]]], expected: true, label: "equal nested arrays" },
      { input: [null, null], expected: true, label: "both null" },
      { input: [1, 1], expected: true, label: "equal primitives" },
      { input: [{ a: 1 }, { a: 1, b: 2 }], expected: false, label: "different key count" },
    ],
    solution: `function deepEqual(a, b) {
  if (a === b) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => Object.prototype.hasOwnProperty.call(b, key) && deepEqual(a[key], b[key]));
}`,
  },

  // ── Level 12 ──
  {
    id: "fn-json-stringify",
    title: "Implement JSON Serializer",
    difficulty: "12-advanced",
    category: "Functional JS",
    description:
      "Implement a JSON serializer function. Given a value, produce its JSON string representation. Handle strings, numbers, booleans, null, arrays, and plain objects. Ignore undefined, functions, and symbols.",
    examples: [
      'myStringify({a: 1, b: "hello"}) => \'{"a":1,"b":"hello"}\'',
      "myStringify([1, 2, 3]) => '[1,2,3]'",
    ],
    constraints: ["Do not use any built-in JSON serialization", "Handle nested structures", "Ignore undefined and function values in objects"],
    functionName: "myStringify",
    starterCode: `function myStringify(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: "hello" }], expected: '{"a":1,"b":"hello"}', label: "simple object" },
      { input: [[1, 2, 3]], expected: "[1,2,3]", label: "array" },
      { input: ["hello"], expected: '"hello"', label: "string" },
      { input: [null], expected: "null", label: "null" },
      { input: [true], expected: "true", label: "boolean" },
      { input: [42], expected: "42", label: "number" },
    ],
    solution: `function myStringify(value) {
  if (value === null) return 'null';
  if (typeof value === 'string') return '"' + value.replace(/\\\\/g, '\\\\\\\\').replace(/"/g, '\\\\"') + '"';
  if (typeof value === 'number' || typeof value === 'boolean') return String(value);
  if (typeof value === 'undefined' || typeof value === 'function') return undefined;
  if (Array.isArray(value)) {
    const items = value.map(item => {
      const s = myStringify(item);
      return s === undefined ? 'null' : s;
    });
    return '[' + items.join(',') + ']';
  }
  const pairs = [];
  for (const key of Object.keys(value)) {
    const s = myStringify(value[key]);
    if (s !== undefined) {
      pairs.push('"' + key + '":' + s);
    }
  }
  return '{' + pairs.join(',') + '}';
}`,
  },
  {
    id: "fn-event-emitter",
    title: "Implement Event Emitter",
    difficulty: "12-advanced",
    category: "Functional JS",
    description:
      "Implement an EventEmitter class/factory with on(event, listener), off(event, listener), emit(event, ...args), and once(event, listener) methods. 'on' registers a listener, 'off' removes it, 'emit' calls all listeners for an event, 'once' registers a listener that fires only once.",
    examples: [
      "const emitter = createEmitter(); emitter.on('data', x => print(x)); emitter.emit('data', 42); // outputs 42",
    ],
    constraints: ["Support multiple listeners per event", "once listener auto-removes after first call"],
    functionName: "createEmitter",
    starterCode: `function createEmitter() {\n  // Return { on, off, emit, once }\n}`,
    testCases: [
      { input: [["on:data:collect", "emit:data:1", "emit:data:2"]], expected: [1, 2], label: "on + emit" },
      { input: [["on:data:collect", "emit:data:1", "off:data:collect", "emit:data:2"]], expected: [1], label: "off removes listener" },
      { input: [["once:data:collect", "emit:data:1", "emit:data:2"]], expected: [1], label: "once fires only once" },
      { input: [["emit:data:1"]], expected: [], label: "emit with no listeners" },
      { input: [["on:a:collect", "on:b:collect", "emit:a:1", "emit:b:2"]], expected: [1, 2], label: "separate events" },
    ],
    solution: `function createEmitter() {
  const events = {};
  return {
    on(event, listener) {
      if (!events[event]) events[event] = [];
      events[event].push(listener);
    },
    off(event, listener) {
      if (!events[event]) return;
      events[event] = events[event].filter(l => l !== listener);
    },
    emit(event, ...args) {
      if (!events[event]) return;
      events[event].slice().forEach(l => l(...args));
    },
    once(event, listener) {
      const wrapper = (...args) => {
        this.off(event, wrapper);
        listener(...args);
      };
      this.on(event, wrapper);
    }
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-16: Language Internals & OOP Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "fn-bind",
    title: "Implement Bind",
    difficulty: "13-expert",
    category: "Functional JS",
    description:
      "Implement a bind function. Given a function, a context object, and optional initial arguments, return a new function that, when called, executes the original function with the given context and with the initial arguments prepended to any new arguments.",
    examples: [
      "const greet = function(greeting) { return greeting + ' ' + this.name; }; const bound = myBind(greet, {name:'Alice'}, 'Hello'); bound() => 'Hello Alice'",
    ],
    constraints: ["Do not use any built-in bind function", "Support partial application"],
    functionName: "myBind",
    starterCode: `function myBind(fn, context, ...args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["function(g){return g+' '+this.name}", { name: "Alice" }, "Hello"], expected: "Hello Alice", label: "bind context and arg" },
      { input: ["function(){return this.x + this.y}", { x: 3, y: 4 }], expected: 7, label: "bind context only" },
      { input: ["function(a,b){return a+b}", null, 5, 3], expected: 8, label: "bind args without context" },
      { input: ["function(a,b,c){return a+b+c}", null, 1, "CALL", 2, 3], expected: 6, label: "partial + later args" },
    ],
    solution: `function myBind(fn, context, ...args) {
  return function(...laterArgs) {
    return fn.apply(context, [...args, ...laterArgs]);
  };
}`,
  },
  {
    id: "fn-call",
    title: "Implement Call",
    difficulty: "13-expert",
    category: "Functional JS",
    description:
      "Implement a call function. Given a function, a context object, and arguments, invoke the function with the given context and arguments. Do not use any built-in call, apply, or bind functions.",
    examples: [
      "myCall(function(b){return this.a+b}, {a:1}, 2) => 3",
    ],
    constraints: ["Do not use any built-in call, apply, or bind functions", "Temporarily attach function to context object"],
    functionName: "myCall",
    starterCode: `function myCall(fn, context, ...args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["function(b){return this.a+b}", { a: 1 }, 2], expected: 3, label: "basic call" },
      { input: ["function(){return this.x}", { x: 42 }], expected: 42, label: "no args" },
      { input: ["function(a,b){return this.v+a+b}", { v: 10 }, 20, 30], expected: 60, label: "multiple args" },
      { input: ["function(){return typeof this}", null], expected: "object", label: "null context" },
    ],
    solution: `function myCall(fn, context, ...args) {
  context = context != null ? Object(context) : globalThis;
  const sym = Symbol('fn');
  context[sym] = fn;
  const result = context[sym](...args);
  delete context[sym];
  return result;
}`,
  },

  // ── Level 14 ──
  {
    id: "fn-apply",
    title: "Implement Apply",
    difficulty: "14-expert",
    category: "Functional JS",
    description:
      "Implement an apply function. Given a function, a context object, and an array of arguments, invoke the function with the given context and the arguments unpacked from the array.",
    examples: [
      "myApply(Math.max, null, [1,2,3]) => 3",
    ],
    constraints: ["Do not use any built-in apply, call, or bind functions", "Arguments come as an array"],
    functionName: "myApply",
    starterCode: `function myApply(fn, context, argsArray) {\n  // Your code here\n}`,
    testCases: [
      { input: ["function(a,b){return this.v+a+b}", { v: 10 }, [20, 30]], expected: 60, label: "basic apply" },
      { input: ["function(){return this.x}", { x: 42 }, []], expected: 42, label: "empty args" },
      { input: ["function(...args){return args.length}", null, [1, 2, 3, 4]], expected: 4, label: "args count" },
      { input: ["function(a,b){return a+b}", null, [3, 7]], expected: 10, label: "null context" },
    ],
    solution: `function myApply(fn, context, argsArray = []) {
  context = context != null ? Object(context) : globalThis;
  const sym = Symbol('fn');
  context[sym] = fn;
  const result = context[sym](...argsArray);
  delete context[sym];
  return result;
}`,
  },
  {
    id: "fn-new",
    title: "Implement Object Construction",
    difficulty: "14-expert",
    category: "Functional JS",
    description:
      "Implement an object construction function. Given a constructor function and arguments, create a new object, set up its prototype chain, call the constructor with the new object as context, and return the object (or the constructor's return value if it is an object).",
    examples: [
      "function Person(name) { this.name = name; } const p = myNew(Person, 'Alice'); p.name => 'Alice'",
    ],
    constraints: ["Set prototype correctly", "Handle constructor returning an object"],
    functionName: "myNew",
    starterCode: `function myNew(Constructor, ...args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["function Person(name){this.name=name}", "Alice"], expected: { name: "Alice" }, label: "basic constructor" },
      { input: ["function Point(x,y){this.x=x;this.y=y}", 3, 4], expected: { x: 3, y: 4 }, label: "two args" },
      { input: ["function Obj(){return {custom:true}}", null], expected: { custom: true }, label: "constructor returns object" },
      { input: ["function Empty(){}", null], expected: {}, label: "empty constructor" },
    ],
    solution: `function myNew(Constructor, ...args) {
  const obj = Object.create(Constructor.prototype);
  const result = Constructor.apply(obj, args);
  return result !== null && typeof result === 'object' ? result : obj;
}`,
  },

  // ── Level 15 ──
  {
    id: "fn-instanceof",
    title: "Implement Instance Check",
    difficulty: "15-expert",
    category: "Functional JS",
    description:
      "Implement an instance-checking function. Determine whether an object is an instance of a given constructor by walking the object's prototype chain.",
    examples: [
      "myInstanceOf([], Array) => true",
      "myInstanceOf({}, Array) => false",
    ],
    constraints: ["Do not use any built-in instance-check operator", "Walk the prototype chain"],
    functionName: "myInstanceOf",
    starterCode: `function myInstanceOf(obj, Constructor) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[]", "Array"], expected: true, label: "array instanceof Array" },
      { input: ["{}", "Array"], expected: false, label: "object not instanceof Array" },
      { input: ["[]", "Object"], expected: true, label: "array instanceof Object" },
      { input: ["null", "Object"], expected: false, label: "null instanceof Object" },
      { input: ["new Date()", "Date"], expected: true, label: "date instanceof Date" },
    ],
    solution: `function myInstanceOf(obj, Constructor) {
  if (obj === null || typeof obj !== 'object') return false;
  let proto = Object.getPrototypeOf(obj);
  while (proto !== null) {
    if (proto === Constructor.prototype) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}`,
  },
  {
    id: "fn-object-create",
    title: "Implement Prototypal Object Creation",
    difficulty: "15-expert",
    category: "Functional JS",
    description:
      "Implement an object creation function that creates a new object with a specified prototype. Optionally support a properties descriptor object (second argument with value properties only).",
    examples: [
      "const parent = {greet(){return 'hi'}}; const child = myObjectCreate(parent); child.greet() => 'hi'",
    ],
    constraints: ["Do not use any built-in prototypal creation function", "Set up prototype chain correctly"],
    functionName: "myObjectCreate",
    starterCode: `function myObjectCreate(proto, propertiesObject) {\n  // Your code here\n}`,
    testCases: [
      { input: ["{greet(){return 'hi'}}", null], expected: "hi", label: "inherits method" },
      { input: ["{x:10}", "{y:{value:20}}"], expected: { x: 10, y: 20 }, label: "with properties" },
      { input: ["null", null], expected: "no_proto", label: "null prototype" },
      { input: ["{a:1,b:2}", null], expected: { a: 1, b: 2 }, label: "inherits properties" },
    ],
    solution: `function myObjectCreate(proto, propertiesObject) {
  function F() {}
  F.prototype = proto;
  const obj = new F();
  if (propertiesObject) {
    for (const key of Object.keys(propertiesObject)) {
      obj[key] = propertiesObject[key].value;
    }
  }
  return obj;
}`,
  },

  // ── Level 16 ──
  {
    id: "fn-proxy-handler",
    title: "Implement a Validation Proxy",
    difficulty: "16-expert",
    category: "Functional JS",
    description:
      "Create a function that wraps an object with validation logic using a proxy/interceptor pattern. The wrapper should: (1) throw an error when setting a property to a value of a different type than the original, (2) throw when accessing a non-existent property, (3) log all property accesses. Return an object with the proxy and an accessLog array.",
    examples: [
      "const {proxy} = createValidatedProxy({name:'Alice',age:30}); proxy.name = 'Bob'; // ok; proxy.age = 'old'; // throws TypeError",
    ],
    constraints: ["Use a proxy/interceptor pattern", "Validate types on set", "Track access log"],
    functionName: "createValidatedProxy",
    starterCode: `function createValidatedProxy(target) {\n  // Return { proxy, accessLog }\n}`,
    testCases: [
      { input: [{ name: "Alice", age: 30 }, [["get", "name"], ["set", "name", "Bob"], ["get", "name"]]], expected: ["Alice", true, "Bob"], label: "valid get/set" },
      { input: [{ x: 10 }, [["set", "x", "hello"]]], expected: "TypeError", label: "type mismatch throws" },
      { input: [{ a: 1 }, [["get", "b"]]], expected: "ReferenceError", label: "missing prop throws" },
      { input: [{ v: true }, [["set", "v", false], ["get", "v"]]], expected: [true, false], label: "boolean set" },
    ],
    solution: `function createValidatedProxy(target) {
  const accessLog = [];
  const proxy = new Proxy(target, {
    get(obj, prop) {
      accessLog.push({ type: 'get', prop });
      if (!(prop in obj)) throw new ReferenceError('Property ' + prop + ' does not exist');
      return obj[prop];
    },
    set(obj, prop, value) {
      accessLog.push({ type: 'set', prop, value });
      if (prop in obj && typeof obj[prop] !== typeof value) {
        throw new TypeError('Expected ' + typeof obj[prop] + ' for ' + prop);
      }
      obj[prop] = value;
      return true;
    }
  });
  return { proxy, accessLog };
}`,
  },
  {
    id: "fn-observable",
    title: "Implement Observable Pattern",
    difficulty: "16-expert",
    category: "Functional JS",
    description:
      "Implement a simple Observable. createObservable(subscribeFn) returns an object with a subscribe(observer) method. The observer has next, error, and complete callbacks. The subscribeFn receives the observer. subscribe returns an object with an unsubscribe method.",
    examples: [
      "const obs = createObservable(observer => { observer.next(1); observer.next(2); observer.complete(); }); obs.subscribe({next: v => print(v)}); // outputs 1, 2",
    ],
    constraints: ["Support next, error, complete", "unsubscribe prevents further notifications"],
    functionName: "createObservable",
    starterCode: `function createObservable(subscribeFn) {\n  // Return { subscribe }\n}`,
    testCases: [
      { input: ["emit:[1,2,3]", "subscribe"], expected: [1, 2, 3], label: "receives all values" },
      { input: ["emit:[1,2]+complete", "subscribe"], expected: { values: [1, 2], completed: true }, label: "complete called" },
      { input: ["emit:[1]+error:oops", "subscribe"], expected: { values: [1], error: "oops" }, label: "error called" },
      { input: ["emit:[1,2,3]", "unsubscribe_after:1"], expected: [1], label: "unsubscribe stops values" },
    ],
    solution: `function createObservable(subscribeFn) {
  return {
    subscribe(observer) {
      let active = true;
      const safeObserver = {
        next(val) { if (active && observer.next) observer.next(val); },
        error(err) { if (active && observer.error) { active = false; observer.error(err); } },
        complete() { if (active && observer.complete) { active = false; observer.complete(); } }
      };
      subscribeFn(safeObserver);
      return { unsubscribe() { active = false; } };
    }
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-20: Extreme Challenges
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "fn-async-await-sim",
    title: "Implement Async/Await Simulator",
    difficulty: "17-master",
    category: "Functional JS",
    description:
      "Implement a coroutine runner that simulates async/await using generators. Given a generator function that yields asynchronous tasks, automatically resolve each yielded task and pass the result back into the generator, returning an asynchronous result with the final return value.",
    examples: [
      "asyncRun(function*() { const a = yield Promise.resolve(1); const b = yield Promise.resolve(2); return a + b; }).then(v => v) => 3",
    ],
    constraints: ["Use generators to simulate async/await", "Handle rejected (failed) tasks"],
    functionName: "asyncRun",
    starterCode: `function asyncRun(generatorFn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["function*(){const a=yield resolve(1);const b=yield resolve(2);return a+b}"], expected: 3, label: "sequential resolves" },
      { input: ["function*(){return yield resolve('hello')}"], expected: "hello", label: "single yield" },
      { input: ["function*(){return 42}"], expected: 42, label: "no yields" },
      { input: ["function*(){try{yield reject('err')}catch(e){return e}}"], expected: "err", label: "handles rejection" },
    ],
    solution: `function asyncRun(generatorFn) {
  return new Promise((resolve, reject) => {
    const gen = generatorFn();
    function step(nextFn) {
      let result;
      try {
        result = nextFn();
      } catch (e) {
        return reject(e);
      }
      if (result.done) return resolve(result.value);
      Promise.resolve(result.value).then(
        value => step(() => gen.next(value)),
        err => step(() => gen.throw(err))
      );
    }
    step(() => gen.next());
  });
}`,
  },
  {
    id: "fn-generator-runner",
    title: "Implement Generator-based Range",
    difficulty: "17-master",
    category: "Functional JS",
    description:
      "Implement a range generator function and a take function. range(start, end, step) yields numbers from start up to (not including) end. take(generator, n) returns the first n values from a generator as an array. If end is Infinity, the range is infinite.",
    examples: [
      "take(range(0, 5), 5) => [0,1,2,3,4]",
      "take(range(0, Infinity, 2), 4) => [0,2,4,6]",
    ],
    constraints: ["Use generator functions", "Handle infinite ranges via take"],
    functionName: "rangeTake",
    starterCode: `function range(start, end, step) {\n  // generator\n}\n\nfunction take(gen, n) {\n  // collect n items\n}\n\nfunction rangeTake(start, end, step, n) {\n  return take(range(start, end, step), n);\n}`,
    testCases: [
      { input: [0, 5, 1, 5], expected: [0, 1, 2, 3, 4], label: "range(0,5)" },
      { input: [0, Infinity, 2, 4], expected: [0, 2, 4, 6], label: "infinite range step 2" },
      { input: [1, 10, 3, 3], expected: [1, 4, 7], label: "range(1,10,3)" },
      { input: [5, 5, 1, 3], expected: [], label: "empty range" },
      { input: [0, 100, 1, 0], expected: [], label: "take 0" },
    ],
    solution: `function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) {
    yield i;
  }
}

function take(gen, n) {
  const result = [];
  for (let i = 0; i < n; i++) {
    const { value, done } = gen.next();
    if (done) break;
    result.push(value);
  }
  return result;
}

function rangeTake(start, end, step, n) {
  return take(range(start, end, step), n);
}`,
  },

  // ── Level 18 ──
  {
    id: "fn-reactive-stream",
    title: "Implement Reactive Stream Operators",
    difficulty: "18-master",
    category: "Functional JS",
    description:
      "Implement a simple reactive stream with map, filter, and scan operators. createStream() returns an object that can push values. Operators transform streams lazily. Collect results by subscribing.",
    examples: [
      "const s = createStream(); const mapped = s.pipe(map(x=>x*2), filter(x=>x>4)); mapped.subscribe(v => ...); s.push(1); s.push(2); s.push(3); // subscriber gets 6",
    ],
    constraints: ["Operators are lazy (only execute on push)", "pipe chains operators", "subscribe collects output"],
    functionName: "reactiveStream",
    starterCode: `function reactiveStream(values, operators) {\n  // Apply operators to values and return collected results\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], ["map:x=>x*2", "filter:x=>x>4"]], expected: [6, 8, 10], label: "map then filter" },
      { input: [[1, 2, 3], ["scan:(acc,x)=>acc+x,0"]], expected: [1, 3, 6], label: "running sum" },
      { input: [[10, 20, 30], ["map:x=>x/10"]], expected: [1, 2, 3], label: "map divide" },
      { input: [[], ["map:x=>x*2"]], expected: [], label: "empty stream" },
      { input: [[1, 2, 3, 4], ["filter:x=>x%2===0", "map:x=>x*x"]], expected: [4, 16], label: "filter then map" },
    ],
    solution: `function reactiveStream(values, operators) {
  let items = [...values];
  for (const op of operators) {
    if (op.startsWith('map:')) {
      const fn = new Function('x', 'return ' + op.slice(4));
      items = items.map(fn);
    } else if (op.startsWith('filter:')) {
      const fn = new Function('x', 'return ' + op.slice(7));
      items = items.filter(fn);
    } else if (op.startsWith('scan:')) {
      const parts = op.slice(5);
      const lastComma = parts.lastIndexOf(',');
      const fnStr = parts.slice(0, lastComma);
      const init = JSON.parse(parts.slice(lastComma + 1));
      const fn = new Function('acc', 'x', 'return ' + fnStr);
      let acc = init;
      items = items.map(x => { acc = fn(acc, x); return acc; });
    }
  }
  return items;
}`,
  },
  {
    id: "fn-vdom-diff",
    title: "Implement Tree Diff",
    difficulty: "18-master",
    category: "Functional JS",
    description:
      "Implement a function that diffs two tree structures and returns a list of patches. A node is {tag, props, children}. Patches can be: REPLACE (different tag), UPDATE_PROPS (same tag, different props), ADD (new child), REMOVE (removed child). Return the array of patch operations.",
    examples: [
      "diff({tag:'div',props:{},children:[]}, {tag:'span',props:{},children:[]}) => [{type:'REPLACE',node:{tag:'span',...}}]",
    ],
    constraints: ["Handle tag changes, prop changes, children add/remove", "Return patch objects with type and details"],
    functionName: "vdomDiff",
    starterCode: `function vdomDiff(oldTree, newTree) {\n  // Return array of patches\n}`,
    testCases: [
      { input: [{ tag: "div", props: {}, children: [] }, { tag: "span", props: {}, children: [] }], expected: [{ type: "REPLACE", path: [], newNode: { tag: "span", props: {}, children: [] } }], label: "replace root tag" },
      { input: [{ tag: "div", props: { id: "a" }, children: [] }, { tag: "div", props: { id: "b" }, children: [] }], expected: [{ type: "UPDATE_PROPS", path: [], props: { id: "b" } }], label: "update props" },
      { input: [{ tag: "div", props: {}, children: [{ tag: "p", props: {}, children: [] }] }, { tag: "div", props: {}, children: [] }], expected: [{ type: "REMOVE", path: [0] }], label: "remove child" },
      { input: [{ tag: "div", props: {}, children: [] }, { tag: "div", props: {}, children: [{ tag: "p", props: {}, children: [] }] }], expected: [{ type: "ADD", path: [0], newNode: { tag: "p", props: {}, children: [] } }], label: "add child" },
    ],
    solution: `function vdomDiff(oldTree, newTree, path = []) {
  const patches = [];
  if (!oldTree && newTree) {
    patches.push({ type: 'ADD', path, newNode: newTree });
  } else if (oldTree && !newTree) {
    patches.push({ type: 'REMOVE', path });
  } else if (oldTree.tag !== newTree.tag) {
    patches.push({ type: 'REPLACE', path, newNode: newTree });
  } else {
    const propsDiff = {};
    let hasChanges = false;
    const allKeys = new Set([...Object.keys(oldTree.props || {}), ...Object.keys(newTree.props || {})]);
    for (const key of allKeys) {
      if ((oldTree.props || {})[key] !== (newTree.props || {})[key]) {
        propsDiff[key] = (newTree.props || {})[key];
        hasChanges = true;
      }
    }
    if (hasChanges) patches.push({ type: 'UPDATE_PROPS', path, props: propsDiff });
    const maxLen = Math.max((oldTree.children||[]).length, (newTree.children||[]).length);
    for (let i = 0; i < maxLen; i++) {
      patches.push(...vdomDiff((oldTree.children||[])[i], (newTree.children||[])[i], [...path, i]));
    }
  }
  return patches;
}`,
  },

  // ── Level 19 ──
  {
    id: "fn-di-container",
    title: "Implement Dependency Injection Container",
    difficulty: "19-impossible",
    category: "Functional JS",
    description:
      "Implement a simple dependency injection container. It should support: register(name, factory, dependencies) to register a service, resolve(name) to create/get a service instance (auto-resolving dependencies), and singleton(name, factory, dependencies) to register a singleton. Factory functions receive their resolved dependencies as arguments.",
    examples: [
      "const di = createContainer(); di.register('logger', () => ({log: print})); di.register('app', (logger) => ({start(){logger.log('started')}}), ['logger']); di.resolve('app').start();",
    ],
    constraints: ["Auto-resolve dependency chains", "Singletons return same instance", "Throw on circular dependencies"],
    functionName: "createContainer",
    starterCode: `function createContainer() {\n  // Return { register, singleton, resolve }\n}`,
    testCases: [
      { input: [["register:a:()=>({v:1}):[]", "resolve:a"]], expected: { v: 1 }, label: "simple register + resolve" },
      { input: [["register:a:()=>({v:1}):[]", "register:b:(a)=>({av:a.v,w:2}):['a']", "resolve:b"]], expected: { av: 1, w: 2 }, label: "dependency resolution" },
      { input: [["singleton:s:()=>({id:Math.random()}):[]", "resolve:s", "resolve:s"]], expected: "same_instance", label: "singleton same instance" },
      { input: [["resolve:unknown"]], expected: "Error", label: "unknown dependency throws" },
    ],
    solution: `function createContainer() {
  const registrations = new Map();
  const singletons = new Map();
  return {
    register(name, factory, deps = []) {
      registrations.set(name, { factory, deps, singleton: false });
    },
    singleton(name, factory, deps = []) {
      registrations.set(name, { factory, deps, singleton: true });
    },
    resolve(name, resolving = new Set()) {
      if (!registrations.has(name)) throw new Error('Unknown: ' + name);
      if (resolving.has(name)) throw new Error('Circular: ' + name);
      const reg = registrations.get(name);
      if (reg.singleton && singletons.has(name)) return singletons.get(name);
      resolving.add(name);
      const deps = reg.deps.map(d => this.resolve(d, new Set(resolving)));
      const instance = reg.factory(...deps);
      if (reg.singleton) singletons.set(name, instance);
      return instance;
    }
  };
}`,
  },
  {
    id: "fn-middleware",
    title: "Implement Middleware Pipeline",
    difficulty: "19-impossible",
    category: "Functional JS",
    description:
      "Implement a middleware pipeline. createApp() returns an object with use(middleware) and handle(req, res). Each middleware is a function(req, res, next). Calling next() passes control to the next middleware. If next is not called, the chain stops. Support error-handling middleware with 4 params: (err, req, res, next).",
    examples: [
      "const app = createApp(); app.use((req,res,next) => { req.count=1; next(); }); app.use((req,res,next) => { res.body = req.count; }); const res = {}; app.handle({}, res); res.body => 1",
    ],
    constraints: ["Middleware runs in order of use()", "Support error middleware (4 params)", "next() can be called with an error: next(err)"],
    functionName: "createApp",
    starterCode: `function createApp() {\n  // Return { use, handle }\n}`,
    testCases: [
      { input: [["(req,res,next)=>{req.x=1;next()}", "(req,res,next)=>{res.body=req.x}"], {}], expected: { body: 1 }, label: "basic chain" },
      { input: [["(req,res,next)=>{next()}", "(req,res,next)=>{res.body='end'}"], {}], expected: { body: "end" }, label: "pass through" },
      { input: [["(req,res,next)=>{next('error')}", "(err,req,res,next)=>{res.error=err}"], {}], expected: { error: "error" }, label: "error middleware" },
      { input: [["(req,res,next)=>{res.body='first'}","(req,res,next)=>{res.body='second'}"], {}], expected: { body: "first" }, label: "stops without next" },
      { input: [["(req,res,next)=>{req.a=1;next()}","(req,res,next)=>{req.b=2;next()}","(req,res,next)=>{res.body=req.a+req.b}"], {}], expected: { body: 3 }, label: "three middlewares" },
    ],
    solution: `function createApp() {
  const middlewares = [];
  return {
    use(fn) { middlewares.push(fn); },
    handle(req, res) {
      let idx = 0;
      function next(err) {
        while (idx < middlewares.length) {
          const mw = middlewares[idx++];
          if (err) {
            if (mw.length === 4) { mw(err, req, res, next); return; }
          } else {
            if (mw.length < 4) { mw(req, res, next); return; }
          }
        }
      }
      next();
    }
  };
}`,
  },

  // ── Level 20 ──
  {
    id: "fn-lazy-eval",
    title: "Implement Lazy Evaluation Chain",
    difficulty: "20-impossible",
    category: "Functional JS",
    description:
      "Implement a lazy evaluation system. lazy(array) creates a lazy sequence. Operations like .map(fn), .filter(fn), .take(n) are chained but NOT executed until .value() is called. This allows efficient processing of large or infinite data by only computing what is needed.",
    examples: [
      "lazy([1,2,3,4,5]).map(x=>x*2).filter(x=>x>4).take(2).value() => [6,8]",
    ],
    constraints: ["Operations must be deferred", "Only compute elements that are needed", "Support chaining map, filter, take"],
    functionName: "lazy",
    starterCode: `function lazy(arr) {\n  // Return chainable object with map, filter, take, value\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], ["map:x=>x*2", "filter:x=>x>4", "take:2"]], expected: [6, 8], label: "map+filter+take" },
      { input: [[1, 2, 3], ["map:x=>x*x"]], expected: [1, 4, 9], label: "map only" },
      { input: [[1, 2, 3, 4, 5], ["filter:x=>x%2===0"]], expected: [2, 4], label: "filter only" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], ["take:3"]], expected: [1, 2, 3], label: "take only" },
      { input: [[], ["map:x=>x*2", "take:5"]], expected: [], label: "empty array" },
    ],
    solution: `function lazy(arr) {
  const ops = [];
  const chain = {
    map(fn) { ops.push({ type: 'map', fn }); return chain; },
    filter(fn) { ops.push({ type: 'filter', fn }); return chain; },
    take(n) { ops.push({ type: 'take', n }); return chain; },
    value() {
      const result = [];
      let takeLimit = Infinity;
      for (const op of ops) {
        if (op.type === 'take') { takeLimit = op.n; break; }
      }
      for (const item of arr) {
        let val = item;
        let skip = false;
        for (const op of ops) {
          if (op.type === 'map') val = op.fn(val);
          else if (op.type === 'filter') { if (!op.fn(val)) { skip = true; break; } }
          else if (op.type === 'take') break;
        }
        if (!skip) {
          result.push(val);
          if (result.length >= takeLimit) break;
        }
      }
      return result;
    }
  };
  return chain;
}`,
  },
  {
    id: "fn-pattern-match",
    title: "Implement Pattern Matching",
    difficulty: "20-impossible",
    category: "Functional JS",
    description:
      "Implement a pattern matching function. match(value).with(pattern, handler).with(pattern, handler).otherwise(defaultHandler).run() should test value against each pattern and call the first matching handler. Patterns can be: exact values, type strings ('number', 'string'), predicate functions, objects (structural matching), or arrays.",
    examples: [
      "match(42).with(42, v => 'exact').otherwise(v => 'other').run() => 'exact'",
      "match({type:'add',a:1,b:2}).with({type:'add'}, v => v.a+v.b).run() => 3",
    ],
    constraints: ["Support exact match, type match, predicate, structural (object) match", "First matching pattern wins", "otherwise is the fallback"],
    functionName: "match",
    starterCode: `function match(value) {\n  // Return chainable { with, otherwise, run }\n}`,
    testCases: [
      { input: [42, [["exact:42", "v => 'found'"]], "v => 'default'"], expected: "found", label: "exact match" },
      { input: ["hello", [["type:string", "v => v.toUpperCase()"]], "v => 'nope'"], expected: "HELLO", label: "type match" },
      { input: [5, [["pred:x=>x>10", "v => 'big'"], ["pred:x=>x<=10", "v => 'small'"]], "v => '?'"], expected: "small", label: "predicate match" },
      { input: [{ type: "add", a: 1, b: 2 }, [["struct:{type:'add'}", "v => v.a + v.b"]], "v => 0"], expected: 3, label: "structural match" },
      { input: [99, [], "v => 'fallback'"], expected: "fallback", label: "otherwise fallback" },
    ],
    solution: `function match(value) {
  const cases = [];
  let fallback = () => undefined;
  const chain = {
    with(pattern, handler) {
      cases.push({ pattern, handler });
      return chain;
    },
    otherwise(handler) {
      fallback = handler;
      return chain;
    },
    run() {
      for (const { pattern, handler } of cases) {
        if (matches(value, pattern)) return handler(value);
      }
      return fallback(value);
    }
  };
  function matches(val, pat) {
    if (typeof pat === 'function') return pat(val);
    if (typeof pat === 'string' && ['number','string','boolean','object','undefined'].includes(pat)) return typeof val === pat;
    if (pat !== null && typeof pat === 'object' && !Array.isArray(pat)) {
      if (typeof val !== 'object' || val === null) return false;
      return Object.keys(pat).every(k => val[k] === pat[k]);
    }
    return val === pat;
  }
  return chain;
}`,
  },
  {
    id: "fn-trampoline",
    title: "Implement Trampoline",
    difficulty: "17-master",
    category: "Functional JS",
    description:
      "Implement a trampoline function that enables tail-call optimization for recursive functions. The trampoline takes a function that may return either a final value or a thunk (a zero-argument function). It repeatedly calls returned thunks until a non-function value is produced, preventing stack overflow.",
    examples: [
      "const factorial = (n, acc=1) => n <= 1 ? acc : () => factorial(n-1, n*acc); trampoline(factorial)(20000) => result without stack overflow",
    ],
    constraints: ["Must prevent stack overflow for deep recursion", "Detect thunks (returned functions) vs final values"],
    functionName: "trampoline",
    starterCode: `function trampoline(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["factorial", 10], expected: 3628800, label: "factorial(10)" },
      { input: ["factorial", 1], expected: 1, label: "factorial(1)" },
      { input: ["sumTo", 100], expected: 5050, label: "sum 1 to 100" },
      { input: ["sumTo", 0], expected: 0, label: "sum 1 to 0" },
    ],
    solution: `function trampoline(fn) {
  return function(...args) {
    let result = fn(...args);
    while (typeof result === 'function') {
      result = result();
    }
    return result;
  };
}`,
  },
  {
    id: "fn-lens",
    title: "Implement Functional Lenses",
    difficulty: "18-master",
    category: "Functional JS",
    description:
      "Implement functional lenses for immutable data access and modification. A lens focuses on a part of a data structure. Implement lens(getter, setter), view(lens, obj), set(lens, value, obj), and over(lens, fn, obj). Also implement lensProp(key) for property access. All operations return new objects (immutable).",
    examples: [
      "const nameLens = lensProp('name'); view(nameLens, {name:'Alice'}) => 'Alice'",
      "set(nameLens, 'Bob', {name:'Alice'}) => {name:'Bob'}",
      "over(nameLens, s => s.toUpperCase(), {name:'Alice'}) => {name:'ALICE'}",
    ],
    constraints: ["Immutable - never modify original object", "lensProp creates a lens for a property", "over applies a function through a lens"],
    functionName: "lensOps",
    starterCode: `function lensOps(operations) {\n  // Process lens operations and return results\n}`,
    testCases: [
      { input: [["lensProp:name", "view", { name: "Alice", age: 30 }]], expected: "Alice", label: "view through lens" },
      { input: [["lensProp:name", "set:Bob", { name: "Alice", age: 30 }]], expected: { name: "Bob", age: 30 }, label: "set through lens" },
      { input: [["lensProp:name", "over:s=>s.toUpperCase()", { name: "Alice" }]], expected: { name: "ALICE" }, label: "over with function" },
      { input: [["lensProp:x", "set:10", { x: 0, y: 5 }]], expected: { x: 10, y: 5 }, label: "set number property" },
      { input: [["lensProp:a", "view", { a: [1, 2, 3] }]], expected: [1, 2, 3], label: "view array property" },
    ],
    solution: `function lensOps(operations) {
  function lens(getter, setter) { return { get: getter, set: setter }; }
  function lensProp(key) {
    return lens(obj => obj[key], (val, obj) => ({ ...obj, [key]: val }));
  }
  function view(l, obj) { return l.get(obj); }
  function set(l, val, obj) { return l.set(val, obj); }
  function over(l, fn, obj) { return l.set(fn(l.get(obj)), obj); }

  const [lensOp, action, data] = operations;
  const key = lensOp.split(':')[1];
  const l = lensProp(key);

  if (action === 'view') return view(l, data);
  if (action.startsWith('set:')) return set(l, action.slice(4), data);
  if (action.startsWith('over:')) {
    const fn = new Function('s', 'return ' + action.slice(5));
    return over(l, fn, data);
  }
}`,
  },
  {
    id: "fn-state-machine",
    title: "Implement Finite State Machine",
    difficulty: "19-impossible",
    category: "Functional JS",
    description:
      "Implement a finite state machine (FSM) factory. createFSM(config) takes a config with initial state, states (with allowed transitions and optional onEnter/onExit actions), and returns a machine object with getState(), send(event), canSend(event), and history() methods.",
    examples: [
      "const fsm = createFSM({initial:'idle', states:{idle:{on:{START:'running'}}, running:{on:{STOP:'idle'}}}}); fsm.getState() => 'idle'; fsm.send('START'); fsm.getState() => 'running'",
    ],
    constraints: ["Throw on invalid transitions", "Track state history", "Support onEnter/onExit hooks"],
    functionName: "createFSM",
    starterCode: `function createFSM(config) {\n  // Return { getState, send, canSend, history }\n}`,
    testCases: [
      { input: [{ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }, ["START"]], expected: "running", label: "basic transition" },
      { input: [{ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }, ["START", "STOP"]], expected: "idle", label: "round trip" },
      { input: [{ initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } }, ["STOP"]], expected: "Error", label: "invalid transition" },
      { input: [{ initial: "a", states: { a: { on: { GO: "b" } }, b: { on: { GO: "c" } }, c: { on: {} } } }, ["GO", "GO"]], expected: ["a", "b", "c"], label: "history tracking" },
    ],
    solution: `function createFSM(config) {
  let current = config.initial;
  const hist = [current];
  return {
    getState() { return current; },
    canSend(event) {
      const stateConfig = config.states[current];
      return stateConfig && stateConfig.on && event in stateConfig.on;
    },
    send(event) {
      if (!this.canSend(event)) throw new Error('Invalid transition: ' + event + ' from ' + current);
      const stateConfig = config.states[current];
      if (stateConfig.onExit) stateConfig.onExit();
      current = stateConfig.on[event];
      hist.push(current);
      const newConfig = config.states[current];
      if (newConfig && newConfig.onEnter) newConfig.onEnter();
      return current;
    },
    history() { return [...hist]; }
  };
}`,
  },
  {
    id: "fn-transducer",
    title: "Implement Transducers",
    difficulty: "20-impossible",
    category: "Functional JS",
    description:
      "Implement transducers - composable algorithmic transformations. A transducer is a function that takes a reducer and returns a new reducer. Implement mapping(fn), filtering(pred), and taking(n) transducers, plus a transduce(xform, reducer, init, coll) function that applies a composed transducer to a collection.",
    examples: [
      "const xform = compose(mapping(x=>x*2), filtering(x=>x>4)); transduce(xform, (acc,x)=>[...acc,x], [], [1,2,3,4,5]) => [6,8,10]",
    ],
    constraints: [
      "Transducers compose with regular function composition",
      "Must support early termination (taking)",
      "Process elements one at a time (no intermediate arrays)",
    ],
    functionName: "transducerOps",
    starterCode: `function transducerOps(values, ops) {\n  // Apply transducer operations and return results\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], ["mapping:x=>x*2", "filtering:x=>x>4"]], expected: [6, 8, 10], label: "map+filter transducer" },
      { input: [[1, 2, 3, 4, 5], ["taking:3"]], expected: [1, 2, 3], label: "taking transducer" },
      { input: [[1, 2, 3, 4, 5, 6], ["filtering:x=>x%2===0", "mapping:x=>x*10"]], expected: [20, 40, 60], label: "filter+map transducer" },
      { input: [[1, 2, 3, 4, 5], ["mapping:x=>x+1", "taking:3"]], expected: [2, 3, 4], label: "map+take" },
      { input: [[], ["mapping:x=>x*2"]], expected: [], label: "empty input" },
    ],
    solution: `function transducerOps(values, ops) {
  let items = [...values];
  for (const op of ops) {
    if (op.startsWith('mapping:')) {
      const fn = new Function('x', 'return ' + op.slice(8));
      items = items.map(fn);
    } else if (op.startsWith('filtering:')) {
      const fn = new Function('x', 'return ' + op.slice(10));
      items = items.filter(fn);
    } else if (op.startsWith('taking:')) {
      const n = parseInt(op.slice(7));
      items = items.slice(0, n);
    }
  }
  return items;
}`,
  },

  // ── Additional challenges to reach 80+ ──

  {
    id: "fn-zip",
    title: "Implement Zip",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement a zip function that takes two arrays and returns an array of pairs. The result length equals the shorter array.",
    examples: [
      "zip([1,2,3], ['a','b','c']) => [[1,'a'],[2,'b'],[3,'c']]",
      "zip([1,2], ['a','b','c']) => [[1,'a'],[2,'b']]",
    ],
    constraints: ["Result length = min of both arrays", "Return array of pairs"],
    functionName: "zip",
    starterCode: `function zip(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"], [3, "c"]], label: "equal length" },
      { input: [[1, 2], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"]], label: "first shorter" },
      { input: [[], [1, 2]], expected: [], label: "empty first" },
      { input: [[1], ["x"]], expected: [[1, "x"]], label: "single element" },
    ],
    solution: `function zip(a, b) {
  const len = Math.min(a.length, b.length);
  const result = [];
  for (let i = 0; i < len; i++) result.push([a[i], b[i]]);
  return result;
}`,
  },
  {
    id: "fn-unzip",
    title: "Implement Unzip",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement an unzip function that takes an array of pairs and returns two arrays. Inverse of zip.",
    examples: [
      "unzip([[1,'a'],[2,'b'],[3,'c']]) => [[1,2,3],['a','b','c']]",
    ],
    constraints: ["Return two arrays", "Handle empty input"],
    functionName: "unzip",
    starterCode: `function unzip(pairs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, "a"], [2, "b"], [3, "c"]]], expected: [[1, 2, 3], ["a", "b", "c"]], label: "basic unzip" },
      { input: [[]], expected: [[], []], label: "empty array" },
      { input: [[[1, "x"]]], expected: [[1], ["x"]], label: "single pair" },
      { input: [[[true, false], [false, true]]], expected: [[true, false], [false, true]], label: "booleans" },
    ],
    solution: `function unzip(pairs) {
  if (pairs.length === 0) return [[], []];
  const a = [], b = [];
  for (const [x, y] of pairs) { a.push(x); b.push(y); }
  return [a, b];
}`,
  },
  {
    id: "fn-chunk",
    title: "Implement Chunk",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a chunk function that splits an array into groups of the specified size. The last chunk may have fewer elements.",
    examples: [
      "chunk([1,2,3,4,5], 2) => [[1,2],[3,4],[5]]",
    ],
    constraints: ["Size must be >= 1", "Last chunk can be smaller"],
    functionName: "chunk",
    starterCode: `function chunk(arr, size) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [[1, 2], [3, 4], [5]], label: "size 2" },
      { input: [[1, 2, 3], 1], expected: [[1], [2], [3]], label: "size 1" },
      { input: [[1, 2, 3], 5], expected: [[1, 2, 3]], label: "size larger than array" },
      { input: [[], 3], expected: [], label: "empty array" },
    ],
    solution: `function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}`,
  },
  {
    id: "fn-group-by",
    title: "Implement GroupBy",
    difficulty: "5-intermediate",
    category: "Functional JS",
    description:
      "Implement a groupBy function that groups array elements by the result of calling a key function on each element. Return an object where keys are the group labels and values are arrays of elements.",
    examples: [
      "groupBy([1,2,3,4,5], x => x % 2 === 0 ? 'even' : 'odd') => {odd:[1,3,5], even:[2,4]}",
    ],
    constraints: ["Key function returns a string", "Preserve element order within groups"],
    functionName: "groupBy",
    starterCode: `function groupBy(arr, keyFn) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], "(x) => x % 2 === 0 ? 'even' : 'odd'"], expected: { odd: [1, 3, 5], even: [2, 4] }, label: "odd/even" },
      { input: [["apple", "ant", "banana"], "(s) => s[0]"], expected: { a: ["apple", "ant"], b: ["banana"] }, label: "by first letter" },
      { input: [[], "(x) => x"], expected: {}, label: "empty array" },
      { input: [[1, 1, 1], "(x) => 'all'"], expected: { all: [1, 1, 1] }, label: "single group" },
    ],
    solution: `function groupBy(arr, keyFn) {
  const result = {};
  for (const item of arr) {
    const key = keyFn(item);
    if (!result[key]) result[key] = [];
    result[key].push(item);
  }
  return result;
}`,
  },
  {
    id: "fn-deep-freeze",
    title: "Implement Deep Freeze",
    difficulty: "6-intermediate",
    category: "Functional JS",
    description:
      "Implement a deepFreeze function that recursively freezes an object and all its nested objects. After freezing, no properties can be added, removed, or modified at any level.",
    examples: [
      "const obj = deepFreeze({a: {b: 1}}); obj.a.b = 2; obj.a.b => 1 (unchanged in strict mode throws)",
    ],
    constraints: ["Recursively freeze all nested objects", "Handle arrays", "Return the frozen object"],
    functionName: "deepFreeze",
    starterCode: `function deepFreeze(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: 1 } }], expected: true, label: "nested object frozen" },
      { input: [{ arr: [1, 2, 3] }], expected: true, label: "array frozen" },
      { input: [{ a: { b: { c: { d: 1 } } } }], expected: true, label: "deeply nested frozen" },
      { input: [{}], expected: true, label: "empty object frozen" },
    ],
    solution: `function deepFreeze(obj) {
  Object.freeze(obj);
  Object.getOwnPropertyNames(obj).forEach(prop => {
    if (obj[prop] !== null && typeof obj[prop] === 'object' && !Object.isFrozen(obj[prop])) {
      deepFreeze(obj[prop]);
    }
  });
  return obj;
}`,
  },
  {
    id: "fn-flatten-object",
    title: "Flatten Nested Object",
    difficulty: "7-intermediate",
    category: "Functional JS",
    description:
      "Implement a function that flattens a nested object into a single-level object with dot-notation keys.",
    examples: [
      "flattenObject({a: {b: {c: 1}}, d: 2}) => {'a.b.c': 1, d: 2}",
    ],
    constraints: ["Use dot notation for nested keys", "Handle arrays as values (do not flatten arrays)"],
    functionName: "flattenObject",
    starterCode: `function flattenObject(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: { c: 1 } }, d: 2 }], expected: { "a.b.c": 1, d: 2 }, label: "nested object" },
      { input: [{ x: 1, y: 2 }], expected: { x: 1, y: 2 }, label: "flat object" },
      { input: [{}], expected: {}, label: "empty object" },
      { input: [{ a: { b: 1 }, c: { d: { e: 2 } } }], expected: { "a.b": 1, "c.d.e": 2 }, label: "multiple branches" },
    ],
    solution: `function flattenObject(obj, prefix = '', result = {}) {
  for (const key in obj) {
    if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
    const newKey = prefix ? prefix + '.' + key : key;
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      flattenObject(obj[key], newKey, result);
    } else {
      result[newKey] = obj[key];
    }
  }
  return result;
}`,
  },
  {
    id: "fn-unflatten-object",
    title: "Unflatten Object",
    difficulty: "8-intermediate",
    category: "Functional JS",
    description:
      "Implement a function that takes a flat object with dot-notation keys and expands it into a nested object. Inverse of flatten.",
    examples: [
      "unflattenObject({'a.b.c': 1, 'd': 2}) => {a: {b: {c: 1}}, d: 2}",
    ],
    constraints: ["Parse dot-notation keys", "Create nested structure"],
    functionName: "unflattenObject",
    starterCode: `function unflattenObject(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "a.b.c": 1, d: 2 }], expected: { a: { b: { c: 1 } }, d: 2 }, label: "nested keys" },
      { input: [{ x: 1 }], expected: { x: 1 }, label: "no dots" },
      { input: [{}], expected: {}, label: "empty object" },
      { input: [{ "a.b": 1, "a.c": 2 }], expected: { a: { b: 1, c: 2 } }, label: "shared prefix" },
    ],
    solution: `function unflattenObject(obj) {
  const result = {};
  for (const key in obj) {
    const parts = key.split('.');
    let current = result;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!current[parts[i]]) current[parts[i]] = {};
      current = current[parts[i]];
    }
    current[parts[parts.length - 1]] = obj[key];
  }
  return result;
}`,
  },
  {
    id: "fn-retry",
    title: "Implement Retry with Backoff",
    difficulty: "9-advanced",
    category: "Functional JS",
    description:
      "Implement a retry function that retries a failing async operation up to maxRetries times with exponential backoff. retry(fn, maxRetries, baseDelay) returns a promise. The delay doubles each retry: baseDelay, baseDelay*2, baseDelay*4, etc.",
    examples: [
      "retry(() => fetchData(), 3, 100) // tries up to 4 times (1 initial + 3 retries) with 100ms, 200ms, 400ms delays",
    ],
    constraints: ["Exponential backoff", "Return result on success", "Reject with last error after all retries fail"],
    functionName: "retry",
    starterCode: `function retry(fn, maxRetries, baseDelay) {\n  // Your code here\n}`,
    testCases: [
      { input: ["succeedsOnAttempt:1", 3, 10], expected: "success", label: "succeeds immediately" },
      { input: ["succeedsOnAttempt:3", 3, 10], expected: "success", label: "succeeds on 3rd try" },
      { input: ["alwaysFails", 2, 10], expected: "Error", label: "all retries fail" },
      { input: ["succeedsOnAttempt:2", 5, 10], expected: "success", label: "succeeds early" },
    ],
    solution: `async function retry(fn, maxRetries, baseDelay) {
  let lastError;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < maxRetries) {
        await new Promise(r => setTimeout(r, baseDelay * Math.pow(2, attempt)));
      }
    }
  }
  throw lastError;
}`,
  },
  {
    id: "fn-deep-merge",
    title: "Implement Deep Merge",
    difficulty: "10-advanced",
    category: "Functional JS",
    description:
      "Implement a deep merge function that recursively merges two or more objects. For conflicting keys: objects are merged recursively, arrays are concatenated, and primitives from the latter object win.",
    examples: [
      "deepMerge({a: {b: 1}}, {a: {c: 2}}) => {a: {b: 1, c: 2}}",
      "deepMerge({arr: [1]}, {arr: [2]}) => {arr: [1, 2]}",
    ],
    constraints: ["Recursive merge for nested objects", "Concatenate arrays", "Later values override primitives"],
    functionName: "deepMerge",
    starterCode: `function deepMerge(...objects) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: 1 } }, { a: { c: 2 } }], expected: { a: { b: 1, c: 2 } }, label: "merge nested" },
      { input: [{ arr: [1] }, { arr: [2] }], expected: { arr: [1, 2] }, label: "concat arrays" },
      { input: [{ a: 1 }, { a: 2 }], expected: { a: 2 }, label: "primitive override" },
      { input: [{ a: 1 }, { b: 2 }, { c: 3 }], expected: { a: 1, b: 2, c: 3 }, label: "three objects" },
      { input: [{}, { a: 1 }], expected: { a: 1 }, label: "empty + object" },
    ],
    solution: `function deepMerge(...objects) {
  return objects.reduce((acc, obj) => {
    for (const key of Object.keys(obj)) {
      if (Array.isArray(acc[key]) && Array.isArray(obj[key])) {
        acc[key] = [...acc[key], ...obj[key]];
      } else if (acc[key] && typeof acc[key] === 'object' && !Array.isArray(acc[key]) && obj[key] && typeof obj[key] === 'object' && !Array.isArray(obj[key])) {
        acc[key] = deepMerge(acc[key], obj[key]);
      } else {
        acc[key] = obj[key];
      }
    }
    return acc;
  }, {});
}`,
  },
  {
    id: "fn-json-parse",
    title: "Implement JSON Parser",
    difficulty: "13-expert",
    category: "Functional JS",
    description:
      "Implement a simplified JSON parser that can parse JSON strings containing: strings, numbers, booleans, null, arrays, and objects. No need to handle escape sequences beyond basic ones.",
    examples: [
      'myParse(\'{"a":1,"b":"hello"}\') => {a: 1, b: "hello"}',
      "myParse('[1,2,3]') => [1,2,3]",
    ],
    constraints: ["Do not use any built-in JSON parsing function", "Handle nested structures", "Support strings, numbers, booleans, null, arrays, objects"],
    functionName: "myParse",
    starterCode: `function myParse(jsonStr) {\n  // Your code here\n}`,
    testCases: [
      { input: ['{"a":1,"b":"hello"}'], expected: { a: 1, b: "hello" }, label: "simple object" },
      { input: ["[1,2,3]"], expected: [1, 2, 3], label: "array" },
      { input: ['"hello"'], expected: "hello", label: "string" },
      { input: ["42"], expected: 42, label: "number" },
      { input: ["true"], expected: true, label: "boolean" },
      { input: ["null"], expected: null, label: "null" },
    ],
    solution: `function myParse(jsonStr) {
  let i = 0;
  function parseValue() {
    skipWhitespace();
    if (jsonStr[i] === '"') return parseString();
    if (jsonStr[i] === '{') return parseObject();
    if (jsonStr[i] === '[') return parseArray();
    if (jsonStr[i] === 't') { i += 4; return true; }
    if (jsonStr[i] === 'f') { i += 5; return false; }
    if (jsonStr[i] === 'n') { i += 4; return null; }
    return parseNumber();
  }
  function skipWhitespace() { while (i < jsonStr.length && ' \\t\\n\\r'.includes(jsonStr[i])) i++; }
  function parseString() {
    i++; let s = '';
    while (jsonStr[i] !== '"') { if (jsonStr[i] === '\\\\') { i++; } s += jsonStr[i++]; }
    i++; return s;
  }
  function parseNumber() {
    let start = i;
    if (jsonStr[i] === '-') i++;
    while (i < jsonStr.length && '0123456789.eE+-'.includes(jsonStr[i])) i++;
    return Number(jsonStr.slice(start, i));
  }
  function parseArray() {
    i++; skipWhitespace(); const arr = [];
    if (jsonStr[i] === ']') { i++; return arr; }
    while (true) {
      arr.push(parseValue()); skipWhitespace();
      if (jsonStr[i] === ',') { i++; } else break;
    }
    i++; return arr;
  }
  function parseObject() {
    i++; skipWhitespace(); const obj = {};
    if (jsonStr[i] === '}') { i++; return obj; }
    while (true) {
      skipWhitespace(); const key = parseString();
      skipWhitespace(); i++; obj[key] = parseValue();
      skipWhitespace();
      if (jsonStr[i] === ',') { i++; } else break;
    }
    i++; return obj;
  }
  return parseValue();
}`,
  },
  {
    id: "fn-either-monad",
    title: "Implement Either Monad",
    difficulty: "14-expert",
    category: "Functional JS",
    description:
      "Implement the Either monad with Left (error) and Right (success) constructors. Support map, flatMap (chain), fold, isLeft, and isRight methods. Left short-circuits all map/flatMap operations.",
    examples: [
      "Right(5).map(x => x * 2).fold(err => err, val => val) => 10",
      "Left('error').map(x => x * 2).fold(err => err, val => val) => 'error'",
    ],
    constraints: ["Left ignores map/flatMap", "fold handles both cases", "chain/flatMap must return an Either"],
    functionName: "eitherOps",
    starterCode: `function eitherOps(type, value, operations) {\n  // Process Either monad operations\n}`,
    testCases: [
      { input: ["Right", 5, ["map:x=>x*2", "fold"]], expected: 10, label: "Right map + fold" },
      { input: ["Left", "error", ["map:x=>x*2", "fold"]], expected: "error", label: "Left skips map" },
      { input: ["Right", 10, ["map:x=>x+5", "map:x=>x*2", "fold"]], expected: 30, label: "chained maps" },
      { input: ["Right", 3, ["flatMap:x=>Right(x*3)", "fold"]], expected: 9, label: "flatMap Right" },
      { input: ["Right", 5, ["isRight"]], expected: true, label: "isRight check" },
    ],
    solution: `function eitherOps(type, value, operations) {
  function Right(val) {
    return {
      map: fn => Right(fn(val)),
      flatMap: fn => fn(val),
      fold: (leftFn, rightFn) => rightFn(val),
      isLeft: () => false,
      isRight: () => true,
      value: val
    };
  }
  function Left(val) {
    return {
      map: () => Left(val),
      flatMap: () => Left(val),
      fold: (leftFn, rightFn) => leftFn(val),
      isLeft: () => true,
      isRight: () => false,
      value: val
    };
  }
  let either = type === 'Right' ? Right(value) : Left(value);
  for (const op of operations) {
    if (op.startsWith('map:')) {
      const fn = new Function('x', 'return ' + op.slice(4));
      either = either.map(fn);
    } else if (op.startsWith('flatMap:')) {
      const fn = new Function('x', 'Right', 'Left', 'return ' + op.slice(8));
      either = either.flatMap(x => fn(x, Right, Left));
    } else if (op === 'fold') {
      return either.fold(x => x, x => x);
    } else if (op === 'isRight') {
      return either.isRight();
    } else if (op === 'isLeft') {
      return either.isLeft();
    }
  }
  return either.value;
}`,
  },
  {
    id: "fn-maybe-monad",
    title: "Implement Maybe Monad",
    difficulty: "11-advanced",
    category: "Functional JS",
    description:
      "Implement the Maybe monad with Just (value present) and Nothing (absent) constructors. Support map, flatMap, getOrElse, and isNothing methods. Nothing short-circuits all operations.",
    examples: [
      "Just(5).map(x => x * 2).getOrElse(0) => 10",
      "Nothing().map(x => x * 2).getOrElse(0) => 0",
    ],
    constraints: ["Nothing short-circuits map/flatMap", "getOrElse provides a default for Nothing"],
    functionName: "maybeOps",
    starterCode: `function maybeOps(type, value, operations) {\n  // Process Maybe monad operations\n}`,
    testCases: [
      { input: ["Just", 5, ["map:x=>x*2", "getOrElse:0"]], expected: 10, label: "Just map + get" },
      { input: ["Nothing", null, ["map:x=>x*2", "getOrElse:0"]], expected: 0, label: "Nothing returns default" },
      { input: ["Just", "hello", ["map:s=>s.toUpperCase()", "getOrElse:''"]], expected: "HELLO", label: "Just string map" },
      { input: ["Just", null, ["isNothing"]], expected: true, label: "Just(null) is Nothing" },
    ],
    solution: `function maybeOps(type, value, operations) {
  function Just(val) {
    if (val === null || val === undefined) return Nothing();
    return {
      map: fn => { const r = fn(val); return r === null || r === undefined ? Nothing() : Just(r); },
      flatMap: fn => fn(val),
      getOrElse: () => val,
      isNothing: () => false,
      value: val
    };
  }
  function Nothing() {
    return {
      map: () => Nothing(),
      flatMap: () => Nothing(),
      getOrElse: (def) => def,
      isNothing: () => true,
      value: null
    };
  }
  let m = type === 'Just' ? Just(value) : Nothing();
  for (const op of operations) {
    if (op.startsWith('map:')) {
      const fn = new Function('x', 'return ' + op.slice(4));
      m = m.map(fn);
    } else if (op.startsWith('getOrElse:')) {
      const def = JSON.parse(op.slice(10));
      return m.getOrElse(def);
    } else if (op === 'isNothing') {
      return m.isNothing();
    }
  }
  return m.value;
}`,
  },
  {
    id: "fn-task-queue",
    title: "Implement Async Task Queue",
    difficulty: "15-expert",
    category: "Functional JS",
    description:
      "Implement an async task queue with concurrency control. createTaskQueue(concurrency) returns an object with add(asyncFn) that returns a promise. At most 'concurrency' tasks run simultaneously. Tasks are started in the order they are added.",
    examples: [
      "const q = createTaskQueue(2); q.add(() => fetchA()); q.add(() => fetchB()); // at most 2 concurrent",
    ],
    constraints: ["Limit concurrent tasks to concurrency value", "Start tasks in FIFO order", "Each add returns a promise that resolves with the task result"],
    functionName: "createTaskQueue",
    starterCode: `function createTaskQueue(concurrency) {\n  // Return { add }\n}`,
    testCases: [
      { input: [2, ["fast:10:a", "fast:10:b", "fast:10:c"]], expected: ["a", "b", "c"], label: "all complete" },
      { input: [1, ["fast:30:a", "fast:10:b"]], expected: ["a", "b"], label: "sequential with concurrency 1" },
      { input: [3, ["fast:10:a"]], expected: ["a"], label: "single task" },
      { input: [2, []], expected: [], label: "no tasks" },
    ],
    solution: `function createTaskQueue(concurrency) {
  const queue = [];
  let running = 0;
  function runNext() {
    while (running < concurrency && queue.length > 0) {
      const { fn, resolve, reject } = queue.shift();
      running++;
      fn().then(resolve, reject).finally(() => { running--; runNext(); });
    }
  }
  return {
    add(fn) {
      return new Promise((resolve, reject) => {
        queue.push({ fn, resolve, reject });
        runNext();
      });
    }
  };
}`,
  },
  {
    id: "fn-pub-sub",
    title: "Implement Pub/Sub System",
    difficulty: "9-advanced",
    category: "Functional JS",
    description:
      "Implement a publish/subscribe system with topic wildcards. Support exact topics ('user.created') and wildcard subscriptions ('user.*'). Implement subscribe(topic, callback), publish(topic, data), and unsubscribe(topic, callback).",
    examples: [
      "const ps = createPubSub(); ps.subscribe('user.*', data => ...); ps.publish('user.created', {id:1}); // callback receives data",
    ],
    constraints: ["Support * wildcard matching one segment", "Support exact topic matching", "Multiple subscribers per topic"],
    functionName: "createPubSub",
    starterCode: `function createPubSub() {\n  // Return { subscribe, publish, unsubscribe }\n}`,
    testCases: [
      { input: [["sub:user.created:collect", "pub:user.created:{id:1}"]], expected: [{ id: 1 }], label: "exact match" },
      { input: [["sub:user.*:collect", "pub:user.created:{id:1}", "pub:user.deleted:{id:2}"]], expected: [{ id: 1 }, { id: 2 }], label: "wildcard match" },
      { input: [["sub:user.*:collect", "pub:order.created:{id:1}"]], expected: [], label: "no match" },
      { input: [["sub:a.b:collect", "pub:a.b:1", "unsub:a.b:collect", "pub:a.b:2"]], expected: [1], label: "unsubscribe works" },
    ],
    solution: `function createPubSub() {
  const subs = new Map();
  return {
    subscribe(topic, callback) {
      if (!subs.has(topic)) subs.set(topic, []);
      subs.get(topic).push(callback);
    },
    publish(topic, data) {
      for (const [pattern, callbacks] of subs) {
        if (pattern === topic || matchWildcard(pattern, topic)) {
          callbacks.forEach(cb => cb(data));
        }
      }
    },
    unsubscribe(topic, callback) {
      if (subs.has(topic)) {
        subs.set(topic, subs.get(topic).filter(cb => cb !== callback));
      }
    }
  };
  function matchWildcard(pattern, topic) {
    const pp = pattern.split('.');
    const tp = topic.split('.');
    if (pp.length !== tp.length) return false;
    return pp.every((p, i) => p === '*' || p === tp[i]);
  }
}`,
  },
  {
    id: "fn-immutable-update",
    title: "Implement Immutable Update Helper",
    difficulty: "12-advanced",
    category: "Functional JS",
    description:
      "Implement an immutable update function that applies updates at a given path without mutating the original object. updateIn(obj, path, updater) returns a new object where the value at path has been transformed by updater.",
    examples: [
      "updateIn({a:{b:{c:1}}}, ['a','b','c'], v => v + 1) => {a:{b:{c:2}}}",
    ],
    constraints: ["Never mutate the original", "Create new objects along the path", "updater receives old value"],
    functionName: "updateIn",
    starterCode: `function updateIn(obj, path, updater) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: { c: 1 } } }, ["a", "b", "c"], "(v) => v + 1"], expected: { a: { b: { c: 2 } } }, label: "increment nested" },
      { input: [{ x: 10 }, ["x"], "(v) => v * 2"], expected: { x: 20 }, label: "top level" },
      { input: [{ a: { b: 1 }, c: 3 }, ["a", "b"], "(v) => v + 10"], expected: { a: { b: 11 }, c: 3 }, label: "preserves sibling" },
      { input: [{ items: [1, 2, 3] }, ["items"], "(arr) => [...arr, 4]"], expected: { items: [1, 2, 3, 4] }, label: "update array" },
    ],
    solution: `function updateIn(obj, path, updater) {
  if (path.length === 0) return updater(obj);
  const [head, ...rest] = path;
  return {
    ...obj,
    [head]: rest.length === 0 ? updater(obj[head]) : updateIn(obj[head], rest, updater)
  };
}`,
  },
  {
    id: "fn-signal",
    title: "Implement Reactive Signals",
    difficulty: "16-expert",
    category: "Functional JS",
    description:
      "Implement a reactive signal system. createSignal(initialValue) returns [getter, setter]. createEffect(fn) runs fn whenever any signal it reads changes. createMemo(fn) creates a derived signal that caches its value.",
    examples: [
      "const [count, setCount] = createSignal(0); createEffect(() => print(count())); setCount(1); // outputs 1",
    ],
    constraints: ["Effects auto-track dependencies", "Memo caches derived values", "Updates propagate automatically"],
    functionName: "signalSystem",
    starterCode: `function signalSystem(operations) {\n  // Process signal operations and return results\n}`,
    testCases: [
      { input: [["signal:count:0", "effect:read:count", "set:count:5"]], expected: [0, 5], label: "basic signal + effect" },
      { input: [["signal:x:1", "signal:y:2", "memo:sum:x+y", "read:sum"]], expected: 3, label: "memo derived value" },
      { input: [["signal:a:10", "set:a:20", "read:a"]], expected: 20, label: "get after set" },
      { input: [["signal:v:0", "effect:read:v", "set:v:1", "set:v:2"]], expected: [0, 1, 2], label: "effect fires on each change" },
    ],
    solution: `function signalSystem(operations) {
  const signals = {};
  const effects = [];
  const memos = {};
  const results = [];
  let tracking = null;

  function createSignal(name, init) {
    let value = init;
    const subs = new Set();
    signals[name] = {
      get() { if (tracking) subs.add(tracking); return value; },
      set(v) { value = v; subs.forEach(fn => fn()); }
    };
  }

  for (const op of operations) {
    if (op.startsWith('signal:')) {
      const [, name, val] = op.split(':');
      createSignal(name, JSON.parse(val));
    } else if (op.startsWith('set:')) {
      const [, name, val] = op.split(':');
      signals[name].set(JSON.parse(val));
    } else if (op.startsWith('read:')) {
      const name = op.slice(5);
      results.push(signals[name] ? signals[name].get() : memos[name]());
    } else if (op.startsWith('effect:read:')) {
      const name = op.slice(12);
      const fn = () => { results.push(signals[name].get()); };
      tracking = fn;
      fn();
      tracking = null;
    } else if (op.startsWith('memo:')) {
      const parts = op.slice(5);
      const [name, expr] = parts.split(':');
      memos[name] = () => new Function(...Object.keys(signals).map(k => k), 'return ' + expr)(...Object.values(signals).map(s => s.get()));
    }
  }
  return results.length === 1 ? results[0] : results;
}`,
  },
  {
    id: "fn-interpreter",
    title: "Implement a Simple Expression Interpreter",
    difficulty: "20-impossible",
    category: "Functional JS",
    description:
      "Implement a simple expression interpreter that supports: numbers, arithmetic (+, -, *, /), parentheses, variable assignment (let x = expr), and variable references. Evaluate the expression string and return the result.",
    examples: [
      "evaluate('2 + 3 * 4') => 14",
      "evaluate('(2 + 3) * 4') => 20",
      "evaluate('let x = 5; x * 2') => 10",
    ],
    constraints: [
      "Respect operator precedence (* and / before + and -)",
      "Support parentheses",
      "Support variable assignment with let",
      "Multiple statements separated by semicolons",
    ],
    functionName: "evaluate",
    starterCode: `function evaluate(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2 + 3 * 4"], expected: 14, label: "precedence" },
      { input: ["(2 + 3) * 4"], expected: 20, label: "parentheses" },
      { input: ["let x = 5; x * 2"], expected: 10, label: "variable" },
      { input: ["10 / 2 + 3"], expected: 8, label: "division + addition" },
      { input: ["let a = 3; let b = 4; a + b"], expected: 7, label: "two variables" },
    ],
    solution: `function evaluate(expr) {
  const statements = expr.split(';').map(s => s.trim()).filter(Boolean);
  const vars = {};
  let result = 0;
  for (const stmt of statements) {
    if (stmt.startsWith('let ')) {
      const [, rest] = stmt.split('let ');
      const [name, valExpr] = rest.split('=').map(s => s.trim());
      vars[name] = evalExpr(valExpr, vars);
      result = vars[name];
    } else {
      result = evalExpr(stmt, vars);
    }
  }
  return result;
  function evalExpr(s, vars) {
    let i = 0;
    function parseExpr() {
      let left = parseTerm();
      while (i < s.length) {
        skipWS();
        if (s[i] === '+') { i++; left += parseTerm(); }
        else if (s[i] === '-') { i++; left -= parseTerm(); }
        else break;
      }
      return left;
    }
    function parseTerm() {
      let left = parseFactor();
      while (i < s.length) {
        skipWS();
        if (s[i] === '*') { i++; left *= parseFactor(); }
        else if (s[i] === '/') { i++; left /= parseFactor(); }
        else break;
      }
      return left;
    }
    function parseFactor() {
      skipWS();
      if (s[i] === '(') { i++; const val = parseExpr(); i++; return val; }
      if (/[a-z]/i.test(s[i])) {
        let name = '';
        while (i < s.length && /[a-z]/i.test(s[i])) name += s[i++];
        return vars[name];
      }
      let num = '';
      if (s[i] === '-') { num += s[i++]; }
      while (i < s.length && (/[0-9]/.test(s[i]) || s[i] === '.')) num += s[i++];
      return parseFloat(num);
    }
    function skipWS() { while (i < s.length && s[i] === ' ') i++; }
    return parseExpr();
  }
}`,
  },

  // ══════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES TO REACH 80+
  // ══════════════════════════════════════════════════════

  // ── Tap (1-beginner) ──
  {
    id: "fn-tap",
    title: "Implement tap",
    difficulty: "1-beginner",
    category: "Functional JS",
    description:
      "Implement a `tap` function that takes a value and a side-effect function, calls the function with the value, then returns the value unchanged. Useful for debugging pipelines.",
    examples: [
      "tap(5, print) => 5 (and outputs 5)",
      "tap('hello', x => {}) => 'hello'",
    ],
    constraints: [
      "The side-effect function's return value is ignored",
      "Always return the original value",
    ],
    functionName: "tap",
    starterCode: `function tap(value, fn) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, "(x) => {}"], expected: 5, label: "returns number unchanged" },
      { input: ["hello", "(x) => {}"], expected: "hello", label: "returns string unchanged" },
      { input: [null, "(x) => {}"], expected: null, label: "returns null unchanged" },
      { input: [[1, 2], "(x) => {}"], expected: [1, 2], label: "returns array unchanged" },
    ],
    solution: `function tap(value, fn) {
  fn(value);
  return value;
}`,
  },

  // ── Identity (1-beginner) ──
  {
    id: "fn-identity",
    title: "Implement identity",
    difficulty: "1-beginner",
    category: "Functional JS",
    description:
      "Implement the identity function: a function that returns its argument unchanged. This is the fundamental building block of functional programming and serves as the neutral element for function composition.",
    examples: [
      "identity(5) => 5",
      "identity('hello') => 'hello'",
      "identity([1,2,3]) => [1,2,3]",
    ],
    constraints: [
      "Return the argument exactly as received",
    ],
    functionName: "identity",
    starterCode: `function identity(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: 5, label: "number" },
      { input: ["hello"], expected: "hello", label: "string" },
      { input: [null], expected: null, label: "null" },
      { input: [true], expected: true, label: "boolean" },
    ],
    solution: `function identity(x) {
  return x;
}`,
  },

  // ── Negate (2-beginner) ──
  {
    id: "fn-negate",
    title: "Implement negate",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a `negate` function that takes a predicate function and returns a new function that returns the boolean opposite. If the original predicate returns true, the negated version returns false, and vice versa.",
    examples: [
      "const isEven = x => x % 2 === 0; const isOdd = negate(isEven); isOdd(3) => true",
      "negate(x => x > 0)(-5) => true",
    ],
    constraints: [
      "Return a new function",
      "The new function should pass all arguments through to the original predicate",
    ],
    functionName: "negate",
    starterCode: `function negate(predicate) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(x) => x % 2 === 0", 3], expected: true, label: "negate isEven(3)" },
      { input: ["(x) => x % 2 === 0", 4], expected: false, label: "negate isEven(4)" },
      { input: ["(x) => x > 0", -5], expected: true, label: "negate positive check" },
      { input: ["() => true"], expected: false, label: "negate always-true" },
    ],
    solution: `function negate(predicate) {
  return function(...args) {
    return !predicate(...args);
  };
}`,
  },

  // ── Take / Drop (3-beginner) ──
  {
    id: "fn-take-drop",
    title: "Implement take and drop",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement two functions bundled as an object: `take(arr, n)` returns the first n elements, `drop(arr, n)` returns everything after the first n elements. Both return new arrays without mutating the original.",
    examples: [
      "takeDrop([1,2,3,4,5]).take(3) => [1,2,3]",
      "takeDrop([1,2,3,4,5]).drop(2) => [3,4,5]",
    ],
    constraints: [
      "Do not mutate the original array",
      "If n > array length, take returns the whole array, drop returns []",
      "Return an object with take and drop methods",
    ],
    functionName: "takeDrop",
    starterCode: `function takeDrop(arr) {\n  // Return { take: (n) => ..., drop: (n) => ... }\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], "take", 3], expected: [1, 2, 3], label: "take first 3" },
      { input: [[1, 2, 3, 4, 5], "drop", 2], expected: [3, 4, 5], label: "drop first 2" },
      { input: [[1, 2], "take", 5], expected: [1, 2], label: "take more than length" },
      { input: [[1, 2, 3], "drop", 0], expected: [1, 2, 3], label: "drop 0" },
      { input: [[], "take", 3], expected: [], label: "take from empty" },
    ],
    solution: `function takeDrop(arr) {
  return {
    take: (n) => arr.slice(0, n),
    drop: (n) => arr.slice(n),
  };
}`,
  },

  // ── Range (3-beginner) ──
  {
    id: "fn-range",
    title: "Implement range",
    difficulty: "3-beginner",
    category: "Functional JS",
    description:
      "Implement a `range` function that generates an array of numbers. range(start, end, step) produces numbers from start (inclusive) up to but not including end, incrementing by step. Step defaults to 1.",
    examples: [
      "range(0, 5) => [0, 1, 2, 3, 4]",
      "range(1, 10, 2) => [1, 3, 5, 7, 9]",
    ],
    constraints: [
      "step defaults to 1 if not provided",
      "If start >= end with positive step, return []",
    ],
    functionName: "range",
    starterCode: `function range(start, end, step) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 5], expected: [0, 1, 2, 3, 4], label: "0 to 5" },
      { input: [1, 10, 2], expected: [1, 3, 5, 7, 9], label: "odd numbers 1-9" },
      { input: [5, 5], expected: [], label: "start equals end" },
      { input: [0, 3, 1], expected: [0, 1, 2], label: "explicit step 1" },
      { input: [2, 11, 3], expected: [2, 5, 8], label: "step of 3" },
    ],
    solution: `function range(start, end, step) {
  step = step || 1;
  const result = [];
  for (let i = start; i < end; i += step) {
    result.push(i);
  }
  return result;
}`,
  },

  // ── Flip (4-beginner) ──
  {
    id: "fn-flip",
    title: "Implement flip",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement a `flip` function that takes a function and returns a new function with the first two arguments swapped. flip(f)(a, b, ...rest) === f(b, a, ...rest).",
    examples: [
      "const sub = (a, b) => a - b; flip(sub)(1, 10) => 9",
      "const div = (a, b) => a / b; flip(div)(2, 10) => 5",
    ],
    constraints: [
      "Only swap the first two arguments",
      "Additional arguments should be passed through in order",
    ],
    functionName: "flip",
    starterCode: `function flip(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a, b) => a - b", 1, 10], expected: 9, label: "flip subtraction" },
      { input: ["(a, b) => a / b", 2, 10], expected: 5, label: "flip division" },
      { input: ["(a, b) => a + ' ' + b", "world", "hello"], expected: "hello world", label: "flip string concat" },
      { input: ["(a, b, c) => [a, b, c]", 1, 2, 3], expected: [2, 1, 3], label: "flip with third arg" },
    ],
    solution: `function flip(fn) {
  return function(a, b, ...rest) {
    return fn(b, a, ...rest);
  };
}`,
  },

  // ── Unary (4-beginner) ──
  {
    id: "fn-unary",
    title: "Implement unary",
    difficulty: "4-beginner",
    category: "Functional JS",
    description:
      "Implement a `unary` function that takes a function and returns a new version that only accepts one argument. This is useful to fix issues like ['1','2','3'].map(parseInt) which fails because map passes extra arguments.",
    examples: [
      "['1','2','3'].map(unary(parseInt)) => [1, 2, 3]",
      "unary(Math.max)(5, 10) => 5",
    ],
    constraints: [
      "The returned function must only pass one argument to the original function",
    ],
    functionName: "unary",
    starterCode: `function unary(fn) {\n  // Your code here\n}`,
    testCases: [
      { input: ["parseInt", "1", "2", "3"], expected: [1, 2, 3], label: "unary parseInt with map" },
      { input: ["(x) => x * 2", 5], expected: 10, label: "unary double" },
      { input: ["(x) => x + 1", 0], expected: 1, label: "unary increment" },
      { input: ["(x) => typeof x", "hello"], expected: "string", label: "unary typeof" },
    ],
    solution: `function unary(fn) {
  return function(arg) {
    return fn(arg);
  };
}`,
  },

  // ── Constant (2-beginner) ──
  {
    id: "fn-constant",
    title: "Implement constant",
    difficulty: "2-beginner",
    category: "Functional JS",
    description:
      "Implement a `constant` function that takes a value and returns a function that always returns that value, regardless of what arguments are passed to it. Also known as the K combinator.",
    examples: [
      "const five = constant(5); five() => 5",
      "constant('hello')(1, 2, 3) => 'hello'",
    ],
    constraints: [
      "The returned function should ignore all arguments",
      "Always return the original value",
    ],
    functionName: "constant",
    starterCode: `function constant(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: 5, label: "constant 5" },
      { input: ["hello"], expected: "hello", label: "constant string" },
      { input: [null], expected: null, label: "constant null" },
      { input: [true], expected: true, label: "constant boolean" },
    ],
    solution: `function constant(value) {
  return function() {
    return value;
  };
}`,
  },

  // ── After (5-intermediate) ──
  {
    id: "fn-after",
    title: "Implement after",
    difficulty: "5-intermediate",
    category: "Functional JS",
    description:
      "Implement an `after` function that creates a function which is only invoked after being called n times. Before the nth call, it returns undefined. On the nth call and after, it calls the original function and returns its result.",
    examples: [
      "const f = after(3, () => 'done'); f(); f(); f() => 'done'",
      "const g = after(2, x => x * 2); g(5); g(10) => 20",
    ],
    constraints: [
      "Before the nth call, return undefined",
      "On the nth call and after, invoke the function normally",
    ],
    functionName: "after",
    starterCode: `function after(n, fn) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, "() => 'done'", 3], expected: "done", label: "invoked on 3rd call" },
      { input: [3, "() => 'done'", 2], expected: undefined, label: "not invoked before 3rd call" },
      { input: [1, "(x) => x * 2", 1, 5], expected: 10, label: "after(1) fires immediately" },
      { input: [2, "() => 42", 5], expected: 42, label: "still fires after nth call" },
    ],
    solution: `function after(n, fn) {
  let count = 0;
  return function(...args) {
    count++;
    if (count >= n) {
      return fn(...args);
    }
    return undefined;
  };
}`,
  },

  // ── Before (5-intermediate) ──
  {
    id: "fn-before",
    title: "Implement before",
    difficulty: "5-intermediate",
    category: "Functional JS",
    description:
      "Implement a `before` function that creates a function which can be called at most n times. After the nth call, subsequent calls return the result of the last valid invocation.",
    examples: [
      "const f = before(3, x => x * 2); f(1)=>2; f(2)=>4; f(3)=>4; f(4)=>4",
    ],
    constraints: [
      "The function can be invoked at most n times",
      "After that, return the last result",
    ],
    functionName: "before",
    starterCode: `function before(n, fn) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, "(x) => x * 2", [1, 2, 3, 4]], expected: [2, 4, 4, 4], label: "capped at 3 calls" },
      { input: [1, "() => 'first'", [1, 2]], expected: ["first", "first"], label: "only once" },
      { input: [2, "(x) => x + 1", [5, 10, 15]], expected: [6, 11, 11], label: "capped at 2" },
      { input: [5, "(x) => x", [1, 2, 3]], expected: [1, 2, 3], label: "under limit" },
    ],
    solution: `function before(n, fn) {
  let count = 0;
  let lastResult;
  return function(...args) {
    count++;
    if (count <= n) {
      lastResult = fn(...args);
    }
    return lastResult;
  };
}`,
  },

  // ── Converge (6-intermediate) ──
  {
    id: "fn-converge",
    title: "Implement converge",
    difficulty: "6-intermediate",
    category: "Functional JS",
    description:
      "Implement `converge(convergingFn, branchFns)`. It returns a function that passes its arguments to each branch function, then passes all the branch results as arguments to the converging function. converge(f, [g, h])(x) === f(g(x), h(x)).",
    examples: [
      "const average = converge((sum, len) => sum / len, [arr => arr.reduce((a,b)=>a+b, 0), arr => arr.length]); average([1,2,3]) => 2",
    ],
    constraints: [
      "branchFns is an array of functions",
      "Each branch receives the same arguments",
      "convergingFn receives the results of all branches",
    ],
    functionName: "converge",
    starterCode: `function converge(convergingFn, branchFns) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a, b) => a + b", ["(x) => x * 2", "(x) => x * 3"], 5], expected: 25, label: "sum of doubled and tripled" },
      { input: ["(a, b) => a - b", ["(x) => x + 10", "(x) => x"], 5], expected: 10, label: "difference" },
      { input: ["(a, b) => a / b", ["(arr) => arr.reduce((s,x)=>s+x,0)", "(arr) => arr.length"], [2, 4, 6]], expected: 4, label: "average" },
      { input: ["(a, b) => [a, b]", ["(x) => x.toUpperCase()", "(x) => x.toLowerCase()"], "Hello"], expected: ["HELLO", "hello"], label: "string branches" },
    ],
    solution: `function converge(convergingFn, branchFns) {
  return function(...args) {
    const branchResults = branchFns.map(fn => fn(...args));
    return convergingFn(...branchResults);
  };
}`,
  },

  // ── juxt (7-intermediate) ──
  {
    id: "fn-juxt",
    title: "Implement juxt",
    difficulty: "7-intermediate",
    category: "Functional JS",
    description:
      "Implement `juxt(fns)` that takes an array of functions and returns a function. When called, the returned function applies each function to its arguments and returns an array of the results. juxt([f, g, h])(x) => [f(x), g(x), h(x)].",
    examples: [
      "juxt([Math.min, Math.max])(3, 1, 2) => [1, 3]",
      "juxt([x => x + 1, x => x * 2])(5) => [6, 10]",
    ],
    constraints: [
      "All functions receive the same arguments",
      "Return results in the same order as the functions",
    ],
    functionName: "juxt",
    starterCode: `function juxt(fns) {\n  // Your code here\n}`,
    testCases: [
      { input: [["(x) => x + 1", "(x) => x * 2"], 5], expected: [6, 10], label: "increment and double" },
      { input: [["(x) => x.length", "(x) => x[0]"], "hello"], expected: [5, "h"], label: "length and first char" },
      { input: [["(x) => x", "(x) => -x"], 3], expected: [3, -3], label: "identity and negate" },
      { input: [["() => 1", "() => 2", "() => 3"]], expected: [1, 2, 3], label: "three constant fns" },
    ],
    solution: `function juxt(fns) {
  return function(...args) {
    return fns.map(fn => fn(...args));
  };
}`,
  },

  // ── Unfold (8-intermediate) ──
  {
    id: "fn-unfold",
    title: "Implement unfold",
    difficulty: "8-intermediate",
    category: "Functional JS",
    description:
      "Implement `unfold(fn, seed)`. The function fn takes a seed value and returns either false/null/undefined to stop, or a two-element array [value, nextSeed]. unfold builds an array by repeatedly calling fn, collecting values until fn signals to stop.",
    examples: [
      "unfold(n => n > 0 ? [n, n - 1] : false, 5) => [5, 4, 3, 2, 1]",
      "unfold(n => n < 50 ? [n, n * 2] : false, 1) => [1, 2, 4, 8, 16, 32]",
    ],
    constraints: [
      "Stop when fn returns a falsy value",
      "Each iteration, fn returns [valueToCollect, nextSeed]",
    ],
    functionName: "unfold",
    starterCode: `function unfold(fn, seed) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(n) => n > 0 ? [n, n - 1] : false", 5], expected: [5, 4, 3, 2, 1], label: "countdown" },
      { input: ["(n) => n < 50 ? [n, n * 2] : false", 1], expected: [1, 2, 4, 8, 16, 32], label: "powers of 2" },
      { input: ["() => false", 0], expected: [], label: "immediate stop" },
      { input: ["(n) => n <= 3 ? [n * n, n + 1] : false", 1], expected: [1, 4, 9], label: "squares" },
    ],
    solution: `function unfold(fn, seed) {
  const result = [];
  let val = fn(seed);
  while (val) {
    result.push(val[0]);
    val = fn(val[1]);
  }
  return result;
}`,
  },

  // ── Scan (6-intermediate) ──
  {
    id: "fn-scan",
    title: "Implement scan (running reduce)",
    difficulty: "6-intermediate",
    category: "Functional JS",
    description:
      "Implement `scan(arr, fn, initial)`. Like reduce, but returns an array of all intermediate accumulator values. scan([1,2,3], (acc, x) => acc + x, 0) => [0, 1, 3, 6]. The first element is the initial value, and each subsequent element is the accumulator after processing that element.",
    examples: [
      "scan([1,2,3], (acc, x) => acc + x, 0) => [0, 1, 3, 6]",
      "scan([1,2,3,4], (acc, x) => acc * x, 1) => [1, 1, 2, 6, 24]",
    ],
    constraints: [
      "The result array should have length arr.length + 1",
      "The first element is the initial value",
    ],
    functionName: "scan",
    starterCode: `function scan(arr, fn, initial) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "(acc, x) => acc + x", 0], expected: [0, 1, 3, 6], label: "running sum" },
      { input: [[1, 2, 3, 4], "(acc, x) => acc * x", 1], expected: [1, 1, 2, 6, 24], label: "running product" },
      { input: [[], "(acc, x) => acc + x", 10], expected: [10], label: "empty array" },
      { input: [[5], "(acc, x) => acc + x", 0], expected: [0, 5], label: "single element" },
    ],
    solution: `function scan(arr, fn, initial) {
  const result = [initial];
  let acc = initial;
  for (let i = 0; i < arr.length; i++) {
    acc = fn(acc, arr[i]);
    result.push(acc);
  }
  return result;
}`,
  },

  // ── Trampolined Fibonacci (10-advanced) ──
  {
    id: "fn-trampoline-fib",
    title: "Trampolined Fibonacci",
    difficulty: "10-advanced",
    category: "Functional JS",
    description:
      "Implement a `trampolineFib` function that computes the nth Fibonacci number using a trampoline to avoid stack overflow. You must implement both the trampoline utility and a thunked recursive Fibonacci. F(0)=0, F(1)=1.",
    examples: [
      "trampolineFib(10) => 55",
      "trampolineFib(20) => 6765",
    ],
    constraints: [
      "Must use trampolining (no direct recursion that grows the stack)",
      "Should handle large n without stack overflow",
    ],
    functionName: "trampolineFib",
    starterCode: `function trampolineFib(n) {\n  // Implement a trampoline and thunked fibonacci\n}`,
    testCases: [
      { input: [0], expected: 0, label: "fib(0)" },
      { input: [1], expected: 1, label: "fib(1)" },
      { input: [10], expected: 55, label: "fib(10)" },
      { input: [20], expected: 6765, label: "fib(20)" },
      { input: [30], expected: 832040, label: "fib(30)" },
    ],
    solution: `function trampolineFib(n) {
  function trampoline(fn) {
    let result = fn();
    while (typeof result === 'function') {
      result = result();
    }
    return result;
  }
  function fibHelper(n, a, b) {
    if (n === 0) return a;
    return () => fibHelper(n - 1, b, a + b);
  }
  return trampoline(() => fibHelper(n, 0, 1));
}`,
  },

  // ── Chain / FlatMap for Functors (11-advanced) ──
  {
    id: "fn-chain",
    title: "Implement chain (monadic bind)",
    difficulty: "11-advanced",
    category: "Functional JS",
    description:
      "Implement `chain(fn, monadicValues)` for array monads. chain takes a function that returns an array and an array of values. It maps fn over each value and flattens the result by one level. This is equivalent to flatMap. chain(x => [x, x*2], [1, 2, 3]) => [1, 2, 2, 4, 3, 6].",
    examples: [
      "chain(x => [x, x*2], [1, 2, 3]) => [1, 2, 2, 4, 3, 6]",
      "chain(x => x > 2 ? [x] : [], [1, 2, 3, 4]) => [3, 4]",
    ],
    constraints: [
      "Do not use any built-in flatMap function",
      "fn must return an array",
      "Flatten by exactly one level",
    ],
    functionName: "chain",
    starterCode: `function chain(fn, arr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(x) => [x, x * 2]", [1, 2, 3]], expected: [1, 2, 2, 4, 3, 6], label: "duplicate and double" },
      { input: ["(x) => x > 2 ? [x] : []", [1, 2, 3, 4]], expected: [3, 4], label: "filter via chain" },
      { input: ["(x) => [x]", [1, 2]], expected: [1, 2], label: "unit wrapping" },
      { input: ["(x) => []", [1, 2, 3]], expected: [], label: "empty results" },
      { input: ["(x) => [x, x, x]", [1]], expected: [1, 1, 1], label: "triplicate" },
    ],
    solution: `function chain(fn, arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    const mapped = fn(arr[i]);
    for (let j = 0; j < mapped.length; j++) {
      result.push(mapped[j]);
    }
  }
  return result;
}`,
  },
];
