import type { Challenge } from "./challenges";

export const javascriptChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Scope, Hoisting, var vs let vs const, TDZ
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "js-scope-chain",
    title: "Scope Chain Resolution",
    difficulty: "1-beginner",
    category: "JavaScript",
    description:
      "Implement a function that simulates scope chain lookup. Given an array of scope objects (from innermost to outermost) and a variable name, return the value from the first scope that contains the variable, or undefined if not found.",
    examples: [
      'scopeLookup([{a:1}, {a:2, b:3}, {c:4}], "a") => 1',
      'scopeLookup([{x:10}, {y:20}], "y") => 20',
      'scopeLookup([{x:10}], "z") => undefined',
    ],
    constraints: [
      "Search from innermost scope (index 0) outward",
      "Return undefined if variable not found in any scope",
    ],
    functionName: "scopeLookup",
    starterCode: `function scopeLookup(scopes, varName) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ a: 1 }, { a: 2, b: 3 }, { c: 4 }], "a"], expected: 1, label: "found in inner scope" },
      { input: [[{ x: 10 }, { y: 20 }], "y"], expected: 20, label: "found in outer scope" },
      { input: [[{ x: 10 }], "z"], expected: undefined, label: "not found" },
      { input: [[{}, {}, { deep: 42 }], "deep"], expected: 42, label: "found in outermost" },
    ],
    solution: `function scopeLookup(scopes, varName) {\n  for (const scope of scopes) {\n    if (varName in scope) return scope[varName];\n  }\n  return undefined;\n}`,
  },

  // ── Level 2 ──
  {
    id: "js-tdz-detector",
    title: "Temporal Dead Zone Detector",
    difficulty: "2-novice",
    category: "JavaScript",
    description:
      "Given an array of operations (objects with type 'access' or 'declare' and a variable name), determine which access operations would throw due to accessing a variable before its declaration. Return an array of booleans (one per access operation): true if it would throw, false if safe.",
    examples: [
      'tdzDetect([{type:"access",var:"x"},{type:"declare",var:"x"},{type:"access",var:"x"}]) => [true, false]',
    ],
    constraints: [
      "Only evaluate 'access' operations (skip 'declare' in output)",
      "A variable is in TDZ until its 'declare' operation is encountered",
    ],
    functionName: "tdzDetect",
    starterCode: `function tdzDetect(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "access", var: "x" }, { type: "declare", var: "x" }, { type: "access", var: "x" }]],
        expected: [true, false],
        label: "access before and after declaration",
      },
      {
        input: [[{ type: "declare", var: "x" }, { type: "access", var: "x" }]],
        expected: [false],
        label: "access after declaration is fine",
      },
      {
        input: [[{ type: "access", var: "x" }, { type: "access", var: "y" }, { type: "declare", var: "x" }]],
        expected: [true, true],
        label: "both in TDZ",
      },
      {
        input: [[{ type: "declare", var: "a" }, { type: "declare", var: "b" }, { type: "access", var: "a" }, { type: "access", var: "b" }]],
        expected: [false, false],
        label: "both declared before access",
      },
    ],
    solution: `function tdzDetect(operations) {\n  const declared = new Set();\n  const result = [];\n  for (const op of operations) {\n    if (op.type === 'declare') {\n      declared.add(op.var);\n    } else {\n      result.push(!declared.has(op.var));\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "js-hoisting-order",
    title: "Hoisting Priority Simulator",
    difficulty: "2-novice",
    category: "JavaScript",
    description:
      "Function declarations are hoisted above var declarations. Given an array of declaration objects with type ('function' or 'var') and name, simulate hoisting by returning the declarations reordered: function declarations first (in original order), then var declarations (in original order), filtering out var declarations whose names conflict with function declarations.",
    examples: [
      'hoistOrder([{type:"var",name:"a"},{type:"function",name:"b"},{type:"var",name:"b"}]) => [{type:"function",name:"b"},{type:"var",name:"a"}]',
    ],
    constraints: [
      "Function declarations take priority over var declarations of the same name",
      "Preserve relative order within each group",
    ],
    functionName: "hoistOrder",
    starterCode: `function hoistOrder(declarations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "var", name: "a" }, { type: "function", name: "b" }, { type: "var", name: "b" }]],
        expected: [{ type: "function", name: "b" }, { type: "var", name: "a" }],
        label: "function shadows var of same name",
      },
      {
        input: [[{ type: "function", name: "x" }, { type: "function", name: "y" }]],
        expected: [{ type: "function", name: "x" }, { type: "function", name: "y" }],
        label: "only functions",
      },
      {
        input: [[{ type: "var", name: "a" }, { type: "var", name: "b" }]],
        expected: [{ type: "var", name: "a" }, { type: "var", name: "b" }],
        label: "only vars",
      },
    ],
    solution: `function hoistOrder(declarations) {\n  const fns = declarations.filter(d => d.type === 'function');\n  const fnNames = new Set(fns.map(d => d.name));\n  const vars = declarations.filter(d => d.type === 'var' && !fnNames.has(d.name));\n  return [...fns, ...vars];\n}`,
  },
  {
    id: "js-block-scoping",
    title: "Block Scoping Simulator",
    difficulty: "2-novice",
    category: "JavaScript",
    description:
      "Simulate block scoping rules. Given a flat array of operations with 'let' declarations and 'read' operations, determine the value each read sees. Return an array of values for each 'read' operation in order. A redeclared variable uses its latest value; reading an undeclared variable yields undefined.",
    examples: [
      'blockScope([{op:"let",name:"x",val:1},{op:"read",name:"x"}]) => [1]',
    ],
    constraints: [
      "Inner blocks shadow outer variables of the same name",
      "Return values in the order reads are encountered",
    ],
    functionName: "blockScope",
    starterCode: `function blockScope(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "let", name: "x", val: 1 }, { op: "read", name: "x" }]],
        expected: [1],
        label: "simple read",
      },
      {
        input: [[{ op: "let", name: "x", val: 1 }, { op: "let", name: "x", val: 2 }, { op: "read", name: "x" }]],
        expected: [2],
        label: "redeclared variable uses latest",
      },
      {
        input: [[{ op: "let", name: "x", val: 10 }, { op: "read", name: "x" }, { op: "read", name: "y" }]],
        expected: [10, undefined],
        label: "undefined for undeclared",
      },
    ],
    solution: `function blockScope(operations) {\n  const vars = {};\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'let') {\n      vars[op.name] = op.val;\n    } else if (op.op === 'read') {\n      results.push(vars[op.name] !== undefined ? vars[op.name] : undefined);\n    }\n  }\n  return results;\n}`,
  },
  {
    id: "js-var-function-scope",
    title: "Var Function Scoping",
    difficulty: "2-novice",
    category: "JavaScript",
    description:
      "Unlike block-scoped declarations, var is function-scoped. Given an array representing nested blocks with var declarations (each block is {block: [...operations]}), flatten all var declarations to function scope level. Return an object mapping variable names to their last assigned value.",
    examples: [
      'varFunctionScope([{op:"var",name:"x",val:1},{block:[{op:"var",name:"x",val:2}]}]) => {x:2}',
    ],
    constraints: [
      "var ignores block boundaries",
      "Last assignment wins",
    ],
    functionName: "varFunctionScope",
    starterCode: `function varFunctionScope(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "var", name: "x", val: 1 }, { block: [{ op: "var", name: "x", val: 2 }] }]],
        expected: { x: 2 },
        label: "var leaks out of block",
      },
      {
        input: [[{ op: "var", name: "a", val: 1 }, { op: "var", name: "b", val: 2 }]],
        expected: { a: 1, b: 2 },
        label: "multiple vars",
      },
      {
        input: [[{ block: [{ block: [{ op: "var", name: "deep", val: 42 }] }] }]],
        expected: { deep: 42 },
        label: "deeply nested var still hoists",
      },
    ],
    solution: `function varFunctionScope(operations) {\n  const result = {};\n  function walk(ops) {\n    for (const op of ops) {\n      if (op.op === 'var') result[op.name] = op.val;\n      if (op.block) walk(op.block);\n    }\n  }\n  walk(operations);\n  return result;\n}`,
  },
  {
    id: "js-equality-coercion",
    title: "Equality Coercion Rules",
    difficulty: "2-novice",
    category: "JavaScript",
    description:
      "Model the == coercion rules. Given pairs of values with their types, determine if == would return true or false. Rules: null == undefined is true; number vs string converts string to number; boolean is converted to number first; null only equals undefined.",
    examples: [
      'eqCoerce([{a:{val:0,type:"number"},b:{val:"",type:"string"}}]) => [true]',
    ],
    constraints: [
      "null == undefined => true",
      "0 == '' => true (both become 0)",
      "false == 0 => true",
      "null == 0 => false (null only == undefined)",
    ],
    functionName: "eqCoerce",
    starterCode: `function eqCoerce(pairs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ a: { val: 0, type: "number" }, b: { val: "", type: "string" } }]],
        expected: [true],
        label: "0 == '' is true",
      },
      {
        input: [[{ a: { val: null, type: "null" }, b: { val: undefined, type: "undefined" } }]],
        expected: [true],
        label: "null == undefined",
      },
      {
        input: [[{ a: { val: false, type: "boolean" }, b: { val: 0, type: "number" } }, { a: { val: null, type: "null" }, b: { val: 0, type: "number" } }]],
        expected: [true, false],
        label: "false==0 true, null==0 false",
      },
    ],
    solution: `function eqCoerce(pairs) {\n  return pairs.map(p => {\n    const a = p.a, b = p.b;\n    if ((a.type === 'null' && b.type === 'undefined') || (a.type === 'undefined' && b.type === 'null')) return true;\n    if (a.type === 'null' || b.type === 'null' || a.type === 'undefined' || b.type === 'undefined') return false;\n    const toNum = (v) => {\n      if (v.type === 'boolean') return v.val ? 1 : 0;\n      if (v.type === 'string') return Number(v.val);\n      return v.val;\n    };\n    return toNum(a) === toNum(b);\n  });\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Closures, IIFE, Module Pattern
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "js-closure-counter",
    title: "Closure Counter",
    difficulty: "3-basic",
    category: "JavaScript",
    description:
      "Create a function that returns a counter object using closures. The counter should have increment(), decrement(), and getCount() methods. The internal count should not be directly accessible. Methods should be chainable (except getCount).",
    examples: [
      "closureCounter(0).increment().increment().getCount() => 2",
      "closureCounter(10).decrement().getCount() => 9",
    ],
    constraints: [
      "The count variable must be private (enclosed)",
      "Methods should be chainable (except getCount)",
    ],
    functionName: "closureCounter",
    starterCode: `function closureCounter(initial) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, "increment,increment,getCount"], expected: 2, label: "increment twice from 0" },
      { input: [10, "decrement,getCount"], expected: 9, label: "decrement from 10" },
      { input: [5, "increment,decrement,increment,getCount"], expected: 6, label: "mixed operations" },
      { input: [0, "getCount"], expected: 0, label: "no operations" },
    ],
    solution: `function closureCounter(initial) {\n  let count = initial;\n  const counter = {\n    increment() { count++; return counter; },\n    decrement() { count--; return counter; },\n    getCount() { return count; }\n  };\n  return counter;\n}`,
  },
  {
    id: "js-private-vars",
    title: "Private Variables with Closures",
    difficulty: "3-basic",
    category: "JavaScript",
    description:
      "Implement a function createBankAccount that uses closures to create a bank account with a private balance. It should return an object with deposit(amount), withdraw(amount), and getBalance() methods. Withdraw should not allow the balance to go negative (return false if insufficient funds, true otherwise). Deposit returns the new balance.",
    examples: [
      "createBankAccount(100).deposit(50) => 150",
      "createBankAccount(100).withdraw(200) => false",
    ],
    constraints: [
      "Balance must be private",
      "Cannot withdraw more than current balance",
    ],
    functionName: "createBankAccount",
    starterCode: `function createBankAccount(initialBalance) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, "deposit,50,getBalance"], expected: 150, label: "deposit 50" },
      { input: [100, "withdraw,200"], expected: false, label: "insufficient funds" },
      { input: [100, "withdraw,50,getBalance"], expected: 50, label: "valid withdrawal" },
      { input: [0, "deposit,100,withdraw,30,getBalance"], expected: 70, label: "multiple operations" },
    ],
    solution: `function createBankAccount(initialBalance) {\n  let balance = initialBalance;\n  return {\n    deposit(amount) { balance += amount; return balance; },\n    withdraw(amount) {\n      if (amount > balance) return false;\n      balance -= amount;\n      return true;\n    },\n    getBalance() { return balance; }\n  };\n}`,
  },
  {
    id: "js-closure-trap",
    title: "Closure Loop Trap Fix",
    difficulty: "3-basic",
    category: "JavaScript",
    description:
      "The classic closure-in-loop bug: when closures in a loop all capture the same variable, they all see its final value. Implement a function that correctly creates n closures, each returning its own index. Return an array of the results of calling each closure.",
    examples: [
      "fixClosureTrap(3) => [0, 1, 2]",
    ],
    constraints: [
      "Each closure must capture its own copy of the index",
      "Use an IIFE or similar technique to capture each value",
    ],
    functionName: "fixClosureTrap",
    starterCode: `function fixClosureTrap(n) {\n  // Use var and IIFE to fix the closure trap\n}`,
    testCases: [
      { input: [3], expected: [0, 1, 2], label: "3 closures" },
      { input: [5], expected: [0, 1, 2, 3, 4], label: "5 closures" },
      { input: [1], expected: [0], label: "single closure" },
      { input: [0], expected: [], label: "no closures" },
    ],
    solution: `function fixClosureTrap(n) {\n  var closures = [];\n  for (var i = 0; i < n; i++) {\n    (function(j) {\n      closures.push(function() { return j; });\n    })(i);\n  }\n  return closures.map(fn => fn());\n}`,
  },
  {
    id: "js-memoize",
    title: "Memoize with Closures",
    difficulty: "3-basic",
    category: "JavaScript",
    description:
      "Implement a memoize function that caches results of function calls. Given a function name ('add' for a+b, 'multiply' for a*b) and an array of argument arrays, return the results. The function should only be called once for each unique set of arguments (use JSON.stringify for cache keys).",
    examples: [
      'memoizeTest("add", [[1,2],[3,4],[1,2]]) => [3, 7, 3]  // add called only twice',
    ],
    constraints: [
      "Use a closure to maintain the cache",
      "Use JSON.stringify for cache keys",
    ],
    functionName: "memoizeTest",
    starterCode: `function memoizeTest(fnName, calls) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add", [[1, 2], [3, 4], [1, 2]]], expected: [3, 7, 3], label: "add with cache hit" },
      { input: ["multiply", [[2, 3], [4, 5], [2, 3]]], expected: [6, 20, 6], label: "multiply with cache hit" },
      { input: ["add", [[1, 1]]], expected: [2], label: "single call" },
    ],
    solution: `function memoizeTest(fnName, calls) {\n  const fns = {\n    add: (a, b) => a + b,\n    multiply: (a, b) => a * b,\n  };\n  const fn = fns[fnName];\n  const cache = {};\n  return calls.map(args => {\n    const key = JSON.stringify(args);\n    if (key in cache) return cache[key];\n    cache[key] = fn(...args);\n    return cache[key];\n  });\n}`,
  },

  // ── Level 4 ──
  {
    id: "js-module-pattern",
    title: "Module Pattern",
    difficulty: "4-easy",
    category: "JavaScript",
    description:
      "Implement a module pattern that creates a simple todo manager with private internal state. Given a series of operations (\"add:text\", \"remove:index\", \"getTodos\", \"getCount\"), return the final result of the last read operation.",
    examples: [
      'moduleTest(["add:Buy milk", "add:Clean house", "getCount"]) => 2',
    ],
    constraints: [
      "Use the revealing module pattern",
      "Internal state must not be directly accessible",
    ],
    functionName: "moduleTest",
    starterCode: `function moduleTest(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [["add:Buy milk", "add:Clean house", "getCount"]], expected: 2, label: "add and count" },
      { input: [["add:A", "add:B", "remove:0", "getCount"]], expected: 1, label: "add, remove, count" },
      { input: [["add:A", "add:B", "getTodos"]], expected: ["A", "B"], label: "get todos list" },
      { input: [["getCount"]], expected: 0, label: "empty module" },
    ],
    solution: `function moduleTest(operations) {\n  const todos = [];\n  const module = {\n    addTodo(text) { todos.push(text); },\n    removeTodo(index) { todos.splice(index, 1); },\n    getTodos() { return [...todos]; },\n    getCount() { return todos.length; },\n  };\n  let result;\n  for (const op of operations) {\n    if (op.startsWith('add:')) module.addTodo(op.slice(4));\n    else if (op.startsWith('remove:')) module.removeTodo(parseInt(op.slice(7)));\n    else if (op === 'getTodos') result = module.getTodos();\n    else if (op === 'getCount') result = module.getCount();\n  }\n  return result;\n}`,
  },
  {
    id: "js-revealing-module",
    title: "Calculator with History",
    difficulty: "4-easy",
    category: "JavaScript",
    description:
      "Implement a calculator module with private history. Public methods: add(n), subtract(n), multiply(n), getResult(), getHistory(). History records each operation as a string. Given initial value and operations, return the requested output.",
    examples: [
      "revealingModule(10, ['add:5', 'multiply:2', 'getResult']) => 30",
    ],
    constraints: [
      "Only expose methods, keep result and history private",
      "History format: 'add 5', 'subtract 3', 'multiply 2'",
    ],
    functionName: "revealingModule",
    starterCode: `function revealingModule(initial, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, ["add:5", "multiply:2", "getResult"]], expected: 30, label: "add then multiply" },
      { input: [20, ["subtract:5", "getResult"]], expected: 15, label: "subtract" },
      { input: [10, ["add:5", "getHistory"]], expected: ["add 5"], label: "check history" },
      { input: [0, ["getResult"]], expected: 0, label: "no operations" },
    ],
    solution: `function revealingModule(initial, operations) {\n  let result = initial;\n  const history = [];\n  const api = {\n    add(n) { result += n; history.push('add ' + n); },\n    subtract(n) { result -= n; history.push('subtract ' + n); },\n    multiply(n) { result *= n; history.push('multiply ' + n); },\n    getResult() { return result; },\n    getHistory() { return [...history]; },\n  };\n  let output;\n  for (const op of operations) {\n    if (op === 'getResult') output = api.getResult();\n    else if (op === 'getHistory') output = api.getHistory();\n    else {\n      const [method, val] = op.split(':');\n      api[method](Number(val));\n    }\n  }\n  return output;\n}`,
  },
  {
    id: "js-currying",
    title: "Function Currying",
    difficulty: "4-easy",
    category: "JavaScript",
    description:
      "Implement a curry function that transforms a function taking multiple arguments into a sequence of functions each taking a single argument. Given a function name ('add3' for a+b+c, 'multiply3' for a*b*c) and an array of arguments applied one at a time, return the final result.",
    examples: [
      "curryTest('add3', [1, 2, 3]) => 6",
      "curryTest('multiply3', [2, 3, 4]) => 24",
    ],
    constraints: [
      "Must support partial application",
      "Each call takes exactly one argument",
    ],
    functionName: "curryTest",
    starterCode: `function curryTest(fnName, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add3", [1, 2, 3]], expected: 6, label: "curry add" },
      { input: ["multiply3", [2, 3, 4]], expected: 24, label: "curry multiply" },
      { input: ["add3", [0, 0, 0]], expected: 0, label: "curry add zeros" },
      { input: ["multiply3", [1, 1, 1]], expected: 1, label: "curry multiply ones" },
    ],
    solution: `function curryTest(fnName, args) {\n  function curry(fn) {\n    return function curried(a) {\n      return function(b) {\n        return function(c) {\n          return fn(a, b, c);\n        };\n      };\n    };\n  }\n  const fns = {\n    add3: (a, b, c) => a + b + c,\n    multiply3: (a, b, c) => a * b * c,\n  };\n  let result = curry(fns[fnName]);\n  for (const arg of args) result = result(arg);\n  return result;\n}`,
  },
  {
    id: "js-partial-application",
    title: "Partial Application",
    difficulty: "4-easy",
    category: "JavaScript",
    description:
      "Implement a partial function that pre-fills some arguments of a function. Given a function name, an array of pre-filled args, and an array of remaining args, return the result.",
    examples: [
      "partialApply('add', [1], [2]) => 3",
      "partialApply('greet', ['Hello'], ['World']) => 'Hello, World!'",
    ],
    constraints: [
      "Support placeholder (undefined) in pre-filled args",
    ],
    functionName: "partialApply",
    starterCode: `function partialApply(fnName, preArgs, laterArgs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add", [1], [2]], expected: 3, label: "partial add" },
      { input: ["greet", ["Hello"], ["World"]], expected: "Hello, World!", label: "partial greet" },
      { input: ["add", [10], [20]], expected: 30, label: "partial add larger" },
      { input: ["multiply", [3], [7]], expected: 21, label: "partial multiply" },
    ],
    solution: `function partialApply(fnName, preArgs, laterArgs) {\n  const fns = {\n    add: (a, b) => a + b,\n    multiply: (a, b) => a * b,\n    greet: (greeting, name) => greeting + ', ' + name + '!',\n  };\n  return fns[fnName](...preArgs, ...laterArgs);\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Prototypal Inheritance, Prototype Chain
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "js-prototype-chain",
    title: "Prototype Chain Lookup",
    difficulty: "5-elementary",
    category: "JavaScript",
    description:
      "Simulate prototype chain property lookup. Given an array of prototype objects (from the object itself up the chain) and a property name, find the first object in the chain that has the property and return its value. Return undefined if not found.",
    examples: [
      'protoLookup([{}, {toString: "custom"}], "toString") => "custom"',
    ],
    constraints: [
      "Search from the object (index 0) up the chain",
      "Use hasOwnProperty semantics",
    ],
    functionName: "protoLookup",
    starterCode: `function protoLookup(chain, prop) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ a: 1 }, { b: 2 }, { a: 3 }], "a"], expected: 1, label: "found on own object" },
      { input: [[{}, { b: 2 }, { c: 3 }], "c"], expected: 3, label: "found up the chain" },
      { input: [[{}, {}], "x"], expected: undefined, label: "not found" },
      { input: [[{ x: null }, { x: 5 }], "x"], expected: null, label: "null is a valid value" },
    ],
    solution: `function protoLookup(chain, prop) {\n  for (const obj of chain) {\n    if (Object.prototype.hasOwnProperty.call(obj, prop)) return obj[prop];\n  }\n  return undefined;\n}`,
  },
  {
    id: "js-proto-inheritance",
    title: "Build Prototype Chain Method Map",
    difficulty: "5-elementary",
    category: "JavaScript",
    description:
      "Given a class hierarchy as an array of {name, parent, methods} objects and a target class name, determine which methods are available and which class provides each one (nearest in the chain wins). Return an object mapping method names to the class that provides them.",
    examples: [
      'protoInheritance([{name:"Animal",parent:null,methods:["eat"]},{name:"Dog",parent:"Animal",methods:["bark"]}], "Dog") => {bark:"Dog",eat:"Animal"}',
    ],
    constraints: [
      "Most derived class's own methods shadow parent methods",
      "Return all accessible methods",
    ],
    functionName: "protoInheritance",
    starterCode: `function protoInheritance(hierarchy, className) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "Animal", parent: null, methods: ["eat"] }, { name: "Dog", parent: "Animal", methods: ["bark"] }], "Dog"],
        expected: { bark: "Dog", eat: "Animal" },
        label: "Dog inherits from Animal",
      },
      {
        input: [[{ name: "A", parent: null, methods: ["x"] }, { name: "B", parent: "A", methods: ["x", "y"] }], "B"],
        expected: { x: "B", y: "B" },
        label: "B shadows A's x method",
      },
      {
        input: [[{ name: "Base", parent: null, methods: ["a", "b", "c"] }], "Base"],
        expected: { a: "Base", b: "Base", c: "Base" },
        label: "no inheritance",
      },
    ],
    solution: `function protoInheritance(hierarchy, className) {\n  const map = {};\n  for (const cls of hierarchy) map[cls.name] = cls;\n  const result = {};\n  let current = className;\n  while (current) {\n    const cls = map[current];\n    for (const method of cls.methods) {\n      if (!(method in result)) result[method] = cls.name;\n    }\n    current = cls.parent;\n  }\n  return result;\n}`,
  },
  {
    id: "js-event-emitter",
    title: "Event Emitter Pattern",
    difficulty: "5-elementary",
    category: "JavaScript",
    description:
      "Implement a simplified event emitter. Given a series of operations (on, emit, off), track which handlers fire for each emit. Return an array of results for each emit operation, where each result is the list of handler names that fired.",
    examples: [
      'eventEmitter([{op:"on",event:"click",handler:"h1"},{op:"emit",event:"click"},{op:"off",event:"click",handler:"h1"},{op:"emit",event:"click"}]) => [["h1"],[]]',
    ],
    constraints: [
      "Handlers fire in the order they were registered",
      "Only return results for emit operations",
    ],
    functionName: "eventEmitter",
    starterCode: `function eventEmitter(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "on", event: "click", handler: "h1" }, { op: "emit", event: "click" }, { op: "off", event: "click", handler: "h1" }, { op: "emit", event: "click" }]],
        expected: [["h1"], []],
        label: "register, emit, unregister, emit",
      },
      {
        input: [[{ op: "on", event: "a", handler: "h1" }, { op: "on", event: "a", handler: "h2" }, { op: "emit", event: "a" }]],
        expected: [["h1", "h2"]],
        label: "multiple handlers",
      },
      {
        input: [[{ op: "emit", event: "x" }]],
        expected: [[]],
        label: "emit with no handlers",
      },
    ],
    solution: `function eventEmitter(operations) {\n  const listeners = {};\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'on') {\n      if (!listeners[op.event]) listeners[op.event] = [];\n      listeners[op.event].push(op.handler);\n    } else if (op.op === 'off') {\n      if (listeners[op.event]) {\n        listeners[op.event] = listeners[op.event].filter(h => h !== op.handler);\n      }\n    } else if (op.op === 'emit') {\n      results.push(listeners[op.event] ? [...listeners[op.event]] : []);\n    }\n  }\n  return results;\n}`,
  },

  // ── Level 6 ──
  {
    id: "js-property-shadowing",
    title: "Property Shadowing",
    difficulty: "6-intermediate-low",
    category: "JavaScript",
    description:
      "Given an object's own properties and its prototype chain (array of objects), resolve all accessible properties accounting for shadowing. Own properties take precedence over earlier prototypes, which take precedence over later ones.",
    examples: [
      "shadowResolve({a:1, b:2}, [{a:10, c:3}]) => {a:1, b:2, c:3}",
    ],
    constraints: [
      "Own properties take precedence",
      "Earlier prototype objects shadow later ones",
    ],
    functionName: "shadowResolve",
    starterCode: `function shadowResolve(own, protoChain) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: 2 }, [{ a: 10, c: 3 }]], expected: { a: 1, b: 2, c: 3 }, label: "own shadows proto" },
      { input: [{}, [{ x: 1 }, { x: 2, y: 3 }]], expected: { x: 1, y: 3 }, label: "first proto shadows second" },
      { input: [{ a: 1 }, []], expected: { a: 1 }, label: "no prototype" },
      { input: [{}, []], expected: {}, label: "empty everything" },
    ],
    solution: `function shadowResolve(own, protoChain) {\n  const result = {};\n  for (let i = protoChain.length - 1; i >= 0; i--) {\n    Object.assign(result, protoChain[i]);\n  }\n  Object.assign(result, own);\n  return result;\n}`,
  },
  {
    id: "js-mixin-pattern",
    title: "Mixin Pattern",
    difficulty: "6-intermediate-low",
    category: "JavaScript",
    description:
      "Implement a mixin function that copies methods from multiple source objects into a target. Given a target object and an array of mixin objects, merge all methods into the target. Later mixins override earlier ones for conflicting keys. Return an object mapping each key to its source: -1 for original target props, or the mixin index.",
    examples: [
      'mixinMerge({a:1}, [{b:2},{c:3}]) => {a:-1, b:0, c:1}',
    ],
    constraints: [
      "Later mixins override earlier ones",
      "Target's own properties have lowest priority",
    ],
    functionName: "mixinMerge",
    starterCode: `function mixinMerge(target, mixins) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1 }, [{ b: 2 }, { c: 3 }]],
        expected: { a: -1, b: 0, c: 1 },
        label: "basic mixin",
      },
      {
        input: [{ a: 1 }, [{ a: 2 }, { a: 3 }]],
        expected: { a: 1 },
        label: "later mixin overrides but target wins... wait no",
      },
      {
        input: [{}, [{ x: 1 }, { y: 2 }, { x: 3 }]],
        expected: { x: 2, y: 1 },
        label: "last mixin overrides first for x",
      },
    ],
    solution: `function mixinMerge(target, mixins) {\n  const result = {};\n  for (const key of Object.keys(target)) result[key] = -1;\n  for (let i = 0; i < mixins.length; i++) {\n    for (const key of Object.keys(mixins[i])) {\n      if (!(key in result) || result[key] !== -1) result[key] = i;\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "js-tagged-templates",
    title: "Tagged Template Literals",
    difficulty: "6-intermediate-low",
    category: "JavaScript",
    description:
      "Implement a 'highlight' tag for template literals: wrap each interpolated value in **bold** markers. Given strings and values arrays, interleave them and return the combined result.",
    examples: [
      'taggedTemplate(["Hello, ","! You are "," years old."], ["Alice", 30]) => "Hello, **Alice**! You are **30** years old."',
    ],
    constraints: [
      "Interleave strings and bolded values",
      "strings.length === values.length + 1",
    ],
    functionName: "taggedTemplate",
    starterCode: `function taggedTemplate(strings, values) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["Hello, ", "! You are ", " years old."], ["Alice", 30]],
        expected: "Hello, **Alice**! You are **30** years old.",
        label: "basic tagged template",
      },
      {
        input: [["Result: ", ""], [42]],
        expected: "Result: **42**",
        label: "single interpolation",
      },
      {
        input: [["no interpolation"], []],
        expected: "no interpolation",
        label: "no values",
      },
    ],
    solution: `function taggedTemplate(strings, values) {\n  let result = '';\n  for (let i = 0; i < strings.length; i++) {\n    result += strings[i];\n    if (i < values.length) result += '**' + values[i] + '**';\n  }\n  return result;\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: this Binding, Arrow vs Regular, call/apply/bind
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "js-this-rules",
    title: "Determine this Binding",
    difficulty: "7-intermediate",
    category: "JavaScript",
    description:
      "Given an array of function call description strings, determine which 'this' binding rule applies to each: 'default' (plain call), 'implicit' (method call with dot), 'explicit' (call/apply/bind), 'new' (constructor). Return an array of rule names.",
    examples: [
      'thisRules(["obj.method()","func()","func.call(obj)","new Func()"]) => ["implicit","default","explicit","new"]',
    ],
    constraints: [
      "Recognize: 'default' (plain call), 'implicit' (method call), 'explicit' (call/apply/bind), 'new' (constructor)",
    ],
    functionName: "thisRules",
    starterCode: `function thisRules(calls) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["obj.method()", "func()", "func.call(obj)", "new Func()"]],
        expected: ["implicit", "default", "explicit", "new"],
        label: "all four rules",
      },
      {
        input: [["a.b.c()", "foo()", "bar.apply(null)", "new Bar()"]],
        expected: ["implicit", "default", "explicit", "new"],
        label: "nested method, apply",
      },
      {
        input: [["func.bind(obj)()", "standalone()"]],
        expected: ["explicit", "default"],
        label: "bind and standalone",
      },
    ],
    solution: `function thisRules(calls) {\n  return calls.map(call => {\n    if (call.startsWith('new ')) return 'new';\n    if (call.includes('.call(') || call.includes('.apply(') || call.includes('.bind(')) return 'explicit';\n    const beforeParen = call.split('(')[0];\n    if (beforeParen.includes('.')) return 'implicit';\n    return 'default';\n  });\n}`,
  },
  {
    id: "js-arrow-this",
    title: "Arrow vs Regular this",
    difficulty: "7-intermediate",
    category: "JavaScript",
    description:
      "Arrow functions don't have their own 'this' - they inherit from the enclosing lexical scope. Given a nested call structure of {level, type: 'arrow'|'regular', context} objects, determine what 'this' refers to at each level. Regular functions get their own context; arrow functions inherit from the nearest enclosing regular function.",
    examples: [
      'arrowThis([{level:0,type:"regular",context:"obj"},{level:1,type:"arrow",context:"inner"}]) => ["obj","obj"]',
    ],
    constraints: [
      "Arrow functions inherit this from enclosing scope",
      "Regular functions get their own context",
    ],
    functionName: "arrowThis",
    starterCode: `function arrowThis(levels) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ level: 0, type: "regular", context: "obj" }, { level: 1, type: "arrow", context: "inner" }]],
        expected: ["obj", "obj"],
        label: "arrow inherits from regular",
      },
      {
        input: [[{ level: 0, type: "regular", context: "A" }, { level: 1, type: "regular", context: "B" }]],
        expected: ["A", "B"],
        label: "both regular get own this",
      },
      {
        input: [[{ level: 0, type: "regular", context: "X" }, { level: 1, type: "arrow", context: "Y" }, { level: 2, type: "arrow", context: "Z" }]],
        expected: ["X", "X", "X"],
        label: "nested arrows all inherit",
      },
      {
        input: [[{ level: 0, type: "regular", context: "A" }, { level: 1, type: "arrow", context: "B" }, { level: 2, type: "regular", context: "C" }]],
        expected: ["A", "A", "C"],
        label: "regular breaks arrow chain",
      },
    ],
    solution: `function arrowThis(levels) {\n  const result = [];\n  let currentThis = 'global';\n  for (const level of levels) {\n    if (level.type === 'regular') {\n      currentThis = level.context;\n    }\n    result.push(currentThis);\n  }\n  return result;\n}`,
  },
  {
    id: "js-call-apply",
    title: "Simulate call and apply",
    difficulty: "7-intermediate",
    category: "JavaScript",
    description:
      "Simulate Function.prototype.call and apply. Given a function name, a context object, and arguments, compute the result as if the function were called with that context. Functions: 'fullName' returns this.first + ' ' + this.last; 'greetAge' returns this.name + ' is ' + age.",
    examples: [
      'simulateCall("fullName", {first:"John",last:"Doe"}, []) => "John Doe"',
    ],
    constraints: [
      "Simulate this binding correctly",
    ],
    functionName: "simulateCall",
    starterCode: `function simulateCall(fnName, context, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["fullName", { first: "John", last: "Doe" }, []], expected: "John Doe", label: "fullName" },
      { input: ["fullName", { first: "Jane", last: "Smith" }, []], expected: "Jane Smith", label: "fullName different context" },
      { input: ["greetAge", { name: "Alice" }, [30]], expected: "Alice is 30", label: "greetAge with arg" },
      { input: ["greetAge", { name: "Bob" }, [25]], expected: "Bob is 25", label: "greetAge different" },
    ],
    solution: `function simulateCall(fnName, context, args) {\n  const fns = {\n    fullName: function() { return this.first + ' ' + this.last; },\n    greetAge: function(age) { return this.name + ' is ' + age; },\n  };\n  return fns[fnName].apply(context, args);\n}`,
  },
  {
    id: "js-bind-polyfill",
    title: "Simulate bind with Partial Application",
    difficulty: "7-intermediate",
    category: "JavaScript",
    description:
      "Given a function name, a context, optional pre-filled arguments, and additional arguments, return the result of calling the bound function. Support partial application by combining pre-filled args with later args.",
    examples: [
      'simulateBind("add", null, [1], [2]) => 3',
    ],
    constraints: [
      "Combine pre-filled args with later args",
      "Handle this binding",
    ],
    functionName: "simulateBind",
    starterCode: `function simulateBind(fnName, context, preArgs, laterArgs) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add", null, [1], [2]], expected: 3, label: "bind with partial args" },
      { input: ["greet", { prefix: "Hello" }, [], ["World"]], expected: "Hello, World!", label: "bind with context" },
      { input: ["add", null, [10], [20]], expected: 30, label: "bind add larger" },
      { input: ["add", null, [], [3, 7]], expected: 10, label: "no pre-filled args" },
    ],
    solution: `function simulateBind(fnName, context, preArgs, laterArgs) {\n  const fns = {\n    add: function(a, b) { return a + b; },\n    greet: function(name) { return this.prefix + ', ' + name + '!'; },\n  };\n  const fn = fns[fnName];\n  const allArgs = [...preArgs, ...laterArgs];\n  return fn.apply(context, allArgs);\n}`,
  },

  // ── Level 8 ──
  {
    id: "js-method-borrowing",
    title: "Method Borrowing",
    difficulty: "8-intermediate-high",
    category: "JavaScript",
    description:
      "Method borrowing lets you use a method from one object on another. Given an arguments-like object (with numeric keys and length), borrow Array methods to convert it and perform operations. Return the result.",
    examples: [
      'borrowMethod({0:"a",1:"b",2:"c",length:3}, "slice", [1]) => ["b","c"]',
    ],
    constraints: [
      "Use Array.prototype methods on array-like objects",
    ],
    functionName: "borrowMethod",
    starterCode: `function borrowMethod(arrayLike, method, args) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ 0: "a", 1: "b", 2: "c", length: 3 }, "slice", [1]], expected: ["b", "c"], label: "slice from index 1" },
      { input: [{ 0: 1, 1: 2, 2: 3, length: 3 }, "slice", [0, 2]], expected: [1, 2], label: "slice range" },
      { input: [{ 0: "x", 1: "y", length: 2 }, "join", ["-"]], expected: "x-y", label: "join with separator" },
      { input: [{ 0: 3, 1: 1, 2: 2, length: 3 }, "slice", []], expected: [3, 1, 2], label: "slice all" },
    ],
    solution: `function borrowMethod(arrayLike, method, args) {\n  return Array.prototype[method].apply(arrayLike, args);\n}`,
  },
  {
    id: "js-explicit-binding-priority",
    title: "Binding Priority Order",
    difficulty: "8-intermediate-high",
    category: "JavaScript",
    description:
      "The this binding rules have a priority: new > explicit (call/apply/bind) > implicit (method) > default (global). Given an array of scenarios, each with an array of applicable rules, determine which rule wins for each scenario.",
    examples: [
      'bindingPriority([{rules:["implicit","explicit"]},{rules:["default","new"]}]) => ["explicit","new"]',
    ],
    constraints: [
      "Priority: new > explicit > implicit > default",
    ],
    functionName: "bindingPriority",
    starterCode: `function bindingPriority(scenarios) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ rules: ["implicit", "explicit"] }, { rules: ["default", "new"] }]],
        expected: ["explicit", "new"],
        label: "explicit beats implicit, new beats default",
      },
      {
        input: [[{ rules: ["default"] }, { rules: ["new", "explicit", "implicit", "default"] }]],
        expected: ["default", "new"],
        label: "single rule and all four",
      },
      {
        input: [[{ rules: ["implicit", "default"] }, { rules: ["explicit", "new"] }]],
        expected: ["implicit", "new"],
        label: "implicit beats default, new beats explicit",
      },
    ],
    solution: `function bindingPriority(scenarios) {\n  const priority = { 'new': 4, 'explicit': 3, 'implicit': 2, 'default': 1 };\n  return scenarios.map(s => s.rules.reduce((winner, rule) => priority[rule] > priority[winner] ? rule : winner));\n}`,
  },
  {
    id: "js-soft-bind",
    title: "Soft Binding",
    difficulty: "8-intermediate-high",
    category: "JavaScript",
    description:
      "Soft binding provides a fallback this context but still allows implicit/explicit overrides (unlike hard bind). Given a default context name and call scenarios, determine what 'this' would be. If callType is 'default', use the soft-bound fallback. Otherwise, use the scenario's context.",
    examples: [
      'softBind("fallback", [{callType:"default",context:"global"},{callType:"implicit",context:"obj"}]) => ["fallback","obj"]',
    ],
    constraints: [
      "Only override when callType is 'default'",
    ],
    functionName: "softBind",
    starterCode: `function softBind(fallback, scenarios) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["fallback", [{ callType: "default", context: "global" }, { callType: "implicit", context: "obj" }]],
        expected: ["fallback", "obj"],
        label: "default uses fallback, implicit uses context",
      },
      {
        input: ["myDefault", [{ callType: "explicit", context: "explicit" }, { callType: "default", context: "window" }]],
        expected: ["explicit", "myDefault"],
        label: "explicit overrides, default uses fallback",
      },
      {
        input: ["fb", [{ callType: "default", context: "g" }, { callType: "default", context: "g" }]],
        expected: ["fb", "fb"],
        label: "both default use fallback",
      },
    ],
    solution: `function softBind(fallback, scenarios) {\n  return scenarios.map(s => s.callType === 'default' ? fallback : s.context);\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Event Loop, Microtasks, Promise Execution
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "js-event-loop-order",
    title: "Event Loop Execution Order",
    difficulty: "9-advanced-low",
    category: "JavaScript",
    description:
      "Given an array of tasks with their types ('sync', 'microtask', 'macrotask') and labels, determine the execution order. Synchronous code runs first, then microtasks, then macrotasks. Return the labels in execution order.",
    examples: [
      'eventLoopOrder([{type:"sync",label:"A"},{type:"macrotask",label:"B"},{type:"microtask",label:"C"}]) => ["A","C","B"]',
    ],
    constraints: [
      "Sync first, then all microtasks, then macrotasks",
      "Preserve order within each category",
    ],
    functionName: "eventLoopOrder",
    starterCode: `function eventLoopOrder(tasks) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "sync", label: "A" }, { type: "macrotask", label: "B" }, { type: "microtask", label: "C" }]],
        expected: ["A", "C", "B"],
        label: "basic order",
      },
      {
        input: [[{ type: "macrotask", label: "T1" }, { type: "sync", label: "S1" }, { type: "microtask", label: "M1" }, { type: "sync", label: "S2" }, { type: "microtask", label: "M2" }]],
        expected: ["S1", "S2", "M1", "M2", "T1"],
        label: "multiple of each",
      },
      {
        input: [[{ type: "sync", label: "1" }, { type: "sync", label: "2" }, { type: "sync", label: "3" }]],
        expected: ["1", "2", "3"],
        label: "all synchronous",
      },
    ],
    solution: `function eventLoopOrder(tasks) {\n  const sync = tasks.filter(t => t.type === 'sync').map(t => t.label);\n  const micro = tasks.filter(t => t.type === 'microtask').map(t => t.label);\n  const macro = tasks.filter(t => t.type === 'macrotask').map(t => t.label);\n  return [...sync, ...micro, ...macro];\n}`,
  },
  {
    id: "js-microtask-nesting",
    title: "Nested Microtask Order",
    difficulty: "9-advanced-low",
    category: "JavaScript",
    description:
      "When a microtask schedules another microtask, the inner one runs before any macrotask. Given a tree of tasks where each task can have children (scheduled when the parent runs), flatten them in execution order. Microtask children are queued after current microtask batch. Macrotask children wait for the macro queue.",
    examples: [
      'nestedMicrotasks({val:"A",type:"sync",children:[{val:"B",type:"microtask",children:[]},{val:"D",type:"macrotask",children:[]}]}) => ["A","B","D"]',
    ],
    constraints: [
      "Process all microtasks (including newly added) before macrotasks",
    ],
    functionName: "nestedMicrotasks",
    starterCode: `function nestedMicrotasks(root) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ val: "A", type: "sync", children: [{ val: "B", type: "microtask", children: [{ val: "C", type: "microtask", children: [] }] }, { val: "D", type: "macrotask", children: [] }] }],
        expected: ["A", "B", "C", "D"],
        label: "nested microtask before macrotask",
      },
      {
        input: [{ val: "X", type: "sync", children: [{ val: "Y", type: "macrotask", children: [{ val: "Z", type: "microtask", children: [] }] }] }],
        expected: ["X", "Y", "Z"],
        label: "macrotask then its microtask",
      },
    ],
    solution: `function nestedMicrotasks(root) {\n  const result = [];\n  const microQueue = [];\n  const macroQueue = [];\n  function process(task) {\n    result.push(task.val);\n    for (const child of task.children) {\n      if (child.type === 'microtask') microQueue.push(child);\n      else macroQueue.push(child);\n    }\n  }\n  process(root);\n  while (microQueue.length > 0) process(microQueue.shift());\n  while (macroQueue.length > 0) {\n    process(macroQueue.shift());\n    while (microQueue.length > 0) process(microQueue.shift());\n  }\n  return result;\n}`,
  },

  // ── Level 10 ──
  {
    id: "js-promise-chain",
    title: "Promise Chain Resolution",
    difficulty: "10-advanced",
    category: "JavaScript",
    description:
      "Trace through a promise chain and determine the final resolved value. Given a starting value and an array of transformations (each either {type:'then', fn:'double'|'add10'|'stringify'|'throw'} or {type:'catch', fn:'default'}), compute the result. If a 'throw' occurs, subsequent thens are skipped until a catch.",
    examples: [
      'promiseChain(5, [{type:"then",fn:"double"},{type:"then",fn:"add10"}]) => 20',
    ],
    constraints: [
      "Follow promise chaining semantics",
      "Catch resets error state",
    ],
    functionName: "promiseChain",
    starterCode: `function promiseChain(start, transforms) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [5, [{ type: "then", fn: "double" }, { type: "then", fn: "add10" }]],
        expected: 20,
        label: "chain then operations",
      },
      {
        input: [5, [{ type: "then", fn: "throw" }, { type: "then", fn: "double" }, { type: "catch", fn: "default" }]],
        expected: 0,
        label: "error skips then, caught by catch",
      },
      {
        input: [3, [{ type: "then", fn: "double" }, { type: "then", fn: "stringify" }]],
        expected: "6",
        label: "double then stringify",
      },
      {
        input: [10, [{ type: "then", fn: "throw" }, { type: "catch", fn: "default" }, { type: "then", fn: "add10" }]],
        expected: 10,
        label: "catch then continue",
      },
    ],
    solution: `function promiseChain(start, transforms) {\n  const fns = {\n    double: v => v * 2,\n    add10: v => v + 10,\n    stringify: v => String(v),\n    throw: () => { throw new Error(); },\n    default: () => 0,\n  };\n  let value = start;\n  let error = false;\n  for (const t of transforms) {\n    if (t.type === 'then') {\n      if (error) continue;\n      try { value = fns[t.fn](value); } catch { error = true; }\n    } else if (t.type === 'catch') {\n      if (!error) continue;\n      error = false;\n      value = fns[t.fn](value);\n    }\n  }\n  return value;\n}`,
  },
  {
    id: "js-async-scheduler",
    title: "Async Task Scheduler",
    difficulty: "10-advanced",
    category: "JavaScript",
    description:
      "Implement a task scheduler that processes tasks respecting the event loop model. Given an array of tasks with {id, type: 'sync'|'micro'|'macro', spawns: [...task ids]}, compute the execution order. A spawned task inherits the type specified in the tasks array. Sync runs first, spawned microtasks run before existing macrotasks.",
    examples: [
      'asyncScheduler([{id:"A",type:"sync",spawns:["B"]},{id:"B",type:"micro",spawns:[]},{id:"C",type:"macro",spawns:[]}]) => ["A","B","C"]',
    ],
    constraints: [
      "Sync runs immediately",
      "Spawned microtasks run before existing macrotasks",
    ],
    functionName: "asyncScheduler",
    starterCode: `function asyncScheduler(tasks) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: "A", type: "sync", spawns: ["B"] }, { id: "B", type: "micro", spawns: [] }, { id: "C", type: "macro", spawns: [] }]],
        expected: ["A", "B", "C"],
        label: "sync spawns micro before macro",
      },
      {
        input: [[{ id: "S1", type: "sync", spawns: [] }, { id: "S2", type: "sync", spawns: [] }, { id: "M1", type: "micro", spawns: [] }]],
        expected: ["S1", "S2", "M1"],
        label: "sync first then micro",
      },
      {
        input: [[{ id: "A", type: "sync", spawns: ["C"] }, { id: "B", type: "macro", spawns: [] }, { id: "C", type: "micro", spawns: ["D"] }, { id: "D", type: "micro", spawns: [] }]],
        expected: ["A", "C", "D", "B"],
        label: "chained microtasks before macro",
      },
    ],
    solution: `function asyncScheduler(tasks) {\n  const taskMap = {};\n  for (const t of tasks) taskMap[t.id] = t;\n  const result = [];\n  const microQueue = [];\n  const macroQueue = [];\n  const syncTasks = tasks.filter(t => t.type === 'sync');\n  const initialMicro = tasks.filter(t => t.type === 'micro' && !tasks.some(s => s.spawns.includes(t.id)));\n  const initialMacro = tasks.filter(t => t.type === 'macro' && !tasks.some(s => s.spawns.includes(t.id)));\n  function runTask(task) {\n    result.push(task.id);\n    for (const sid of task.spawns) {\n      const spawned = taskMap[sid];\n      if (spawned.type === 'micro') microQueue.push(spawned);\n      else macroQueue.push(spawned);\n    }\n  }\n  for (const t of syncTasks) runTask(t);\n  microQueue.push(...initialMicro);\n  macroQueue.push(...initialMacro);\n  while (microQueue.length) runTask(microQueue.shift());\n  while (macroQueue.length) {\n    runTask(macroQueue.shift());\n    while (microQueue.length) runTask(microQueue.shift());\n  }\n  return result;\n}`,
  },
  {
    id: "js-promise-allsettled",
    title: "Promise.allSettled Simulation",
    difficulty: "10-advanced",
    category: "JavaScript",
    description:
      "Simulate Promise.allSettled behavior. Given an array of results (each {status:'fulfilled', value} or {status:'rejected', reason}), apply a mapper function to fulfilled values only. Return the transformed allSettled result array.",
    examples: [
      'allSettledSim([{status:"fulfilled",value:1},{status:"rejected",reason:"err"}], "double") => [{status:"fulfilled",value:2},{status:"rejected",reason:"err"}]',
    ],
    constraints: [
      "Never throw, always return all results",
      "Only transform fulfilled values",
    ],
    functionName: "allSettledSim",
    starterCode: `function allSettledSim(results, mapperName) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ status: "fulfilled", value: 1 }, { status: "rejected", reason: "err" }], "double"],
        expected: [{ status: "fulfilled", value: 2 }, { status: "rejected", reason: "err" }],
        label: "mixed results with double",
      },
      {
        input: [[{ status: "fulfilled", value: 5 }, { status: "fulfilled", value: 10 }], "add10"],
        expected: [{ status: "fulfilled", value: 15 }, { status: "fulfilled", value: 20 }],
        label: "all fulfilled",
      },
      {
        input: [[{ status: "rejected", reason: "fail" }], "double"],
        expected: [{ status: "rejected", reason: "fail" }],
        label: "all rejected",
      },
    ],
    solution: `function allSettledSim(results, mapperName) {\n  const mappers = { double: v => v * 2, add10: v => v + 10, stringify: v => String(v) };\n  const mapper = mappers[mapperName];\n  return results.map(r => {\n    if (r.status === 'fulfilled') return { status: 'fulfilled', value: mapper(r.value) };\n    return { ...r };\n  });\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Generators, Iterators, Symbol.iterator
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "js-basic-generator",
    title: "Generator Protocol Simulation",
    difficulty: "11-advanced-high",
    category: "JavaScript",
    description:
      "Simulate a generator that yields values one at a time. Given an array of values and a number of next() calls to make, return an array of the yielded results. Each result is {value, done}. After all values are yielded, return {value: undefined, done: true}.",
    examples: [
      'genBasic([1,2,3], 4) => [{value:1,done:false},{value:2,done:false},{value:3,done:false},{value:undefined,done:true}]',
    ],
    constraints: [
      "After all values are yielded, return {value: undefined, done: true}",
    ],
    functionName: "genBasic",
    starterCode: `function genBasic(values, calls) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3], 4],
        expected: [{ value: 1, done: false }, { value: 2, done: false }, { value: 3, done: false }, { value: undefined, done: true }],
        label: "exhaust generator",
      },
      {
        input: [[10, 20], 2],
        expected: [{ value: 10, done: false }, { value: 20, done: false }],
        label: "partial consumption",
      },
      {
        input: [[], 1],
        expected: [{ value: undefined, done: true }],
        label: "empty generator",
      },
    ],
    solution: `function genBasic(values, calls) {\n  const result = [];\n  for (let i = 0; i < calls; i++) {\n    if (i < values.length) result.push({ value: values[i], done: false });\n    else result.push({ value: undefined, done: true });\n  }\n  return result;\n}`,
  },
  {
    id: "js-custom-iterator",
    title: "Range Iterator",
    difficulty: "11-advanced-high",
    category: "JavaScript",
    description:
      "Given start, end, and step, create a range and return an array of all values from start to end (inclusive if step lands exactly on it).",
    examples: [
      "rangeIterator(1, 5, 1) => [1, 2, 3, 4, 5]",
      "rangeIterator(0, 10, 3) => [0, 3, 6, 9]",
    ],
    constraints: [
      "Include the end value if step lands exactly on it",
    ],
    functionName: "rangeIterator",
    starterCode: `function rangeIterator(start, end, step) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 5, 1], expected: [1, 2, 3, 4, 5], label: "range 1 to 5" },
      { input: [0, 10, 3], expected: [0, 3, 6, 9], label: "range with step 3" },
      { input: [5, 5, 1], expected: [5], label: "single value range" },
      { input: [0, 6, 2], expected: [0, 2, 4, 6], label: "even step lands on end" },
    ],
    solution: `function rangeIterator(start, end, step) {\n  const result = [];\n  let current = start;\n  while (current <= end) {\n    result.push(current);\n    current += step;\n  }\n  return result;\n}`,
  },
  {
    id: "js-infinite-generator",
    title: "Infinite Sequence Generator",
    difficulty: "11-advanced-high",
    category: "JavaScript",
    description:
      "Simulate an infinite generator pattern. Given a generator type ('naturals', 'fibonacci', 'powers2') and a count n, return the first n values.",
    examples: [
      "infiniteGen('naturals', 5) => [0, 1, 2, 3, 4]",
      "infiniteGen('fibonacci', 7) => [0, 1, 1, 2, 3, 5, 8]",
    ],
    constraints: [
      "Must handle conceptually infinite sequences",
      "Only produce n values",
    ],
    functionName: "infiniteGen",
    starterCode: `function infiniteGen(type, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["naturals", 5], expected: [0, 1, 2, 3, 4], label: "first 5 naturals" },
      { input: ["fibonacci", 7], expected: [0, 1, 1, 2, 3, 5, 8], label: "first 7 fibonacci" },
      { input: ["powers2", 5], expected: [1, 2, 4, 8, 16], label: "first 5 powers of 2" },
      { input: ["naturals", 0], expected: [], label: "take 0" },
    ],
    solution: `function infiniteGen(type, n) {\n  const result = [];\n  if (type === 'naturals') {\n    for (let i = 0; i < n; i++) result.push(i);\n  } else if (type === 'fibonacci') {\n    let a = 0, b = 1;\n    for (let i = 0; i < n; i++) {\n      result.push(a);\n      [a, b] = [b, a + b];\n    }\n  } else if (type === 'powers2') {\n    let v = 1;\n    for (let i = 0; i < n; i++) {\n      result.push(v);\n      v *= 2;\n    }\n  }\n  return result;\n}`,
  },

  // ── Level 12 ──
  {
    id: "js-iterator-compose",
    title: "Composable Iterator Pipeline",
    difficulty: "12-expert-low",
    category: "JavaScript",
    description:
      "Build composable iterator operations: map, filter, take. Given an array of values and a pipeline of operations [{op:'map',fn:'double'},{op:'filter',fn:'isEven'},{op:'take',n:3}], apply them in pipeline order and return the result.",
    examples: [
      "iterPipeline([1,2,3,4,5,6], [{op:'map',fn:'double'},{op:'take',n:3}]) => [2,4,6]",
    ],
    constraints: [
      "Apply operations in pipeline order",
      "take limits the output count",
    ],
    functionName: "iterPipeline",
    starterCode: `function iterPipeline(values, pipeline) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, 2, 3, 4, 5, 6], [{ op: "map", fn: "double" }, { op: "take", n: 3 }]],
        expected: [2, 4, 6],
        label: "map then take",
      },
      {
        input: [[1, 2, 3, 4, 5, 6], [{ op: "filter", fn: "isEven" }, { op: "map", fn: "double" }]],
        expected: [4, 8, 12],
        label: "filter then map",
      },
      {
        input: [[1, 2, 3, 4, 5], [{ op: "filter", fn: "isOdd" }, { op: "take", n: 2 }]],
        expected: [1, 3],
        label: "filter odd then take 2",
      },
    ],
    solution: `function iterPipeline(values, pipeline) {\n  const fns = {\n    double: x => x * 2,\n    isEven: x => x % 2 === 0,\n    isOdd: x => x % 2 !== 0,\n  };\n  let result = values;\n  for (const step of pipeline) {\n    if (step.op === 'map') result = result.map(fns[step.fn]);\n    else if (step.op === 'filter') result = result.filter(fns[step.fn]);\n    else if (step.op === 'take') result = result.slice(0, step.n);\n  }\n  return result;\n}`,
  },
  {
    id: "js-coroutine",
    title: "Generator Coroutine Simulation",
    difficulty: "12-expert-low",
    category: "JavaScript",
    description:
      "Generators can receive values via next(value). Simulate a coroutine: given an initial value and an array of values to send, the generator doubles each received value and yields it. Return all yielded values (including the initial doubled value).",
    examples: [
      "coroutine(1, [10, 20, 30]) => [2, 20, 40, 60]",
    ],
    constraints: [
      "First next() starts the generator (no value sent)",
      "Subsequent next(val) sends val, which becomes the result of yield",
    ],
    functionName: "coroutine",
    starterCode: `function coroutine(initial, sends) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, [10, 20, 30]], expected: [2, 20, 40, 60], label: "doubling coroutine" },
      { input: [5, []], expected: [10], label: "no sends after initial" },
      { input: [0, [1, 2]], expected: [0, 2, 4], label: "starting from 0" },
    ],
    solution: `function coroutine(initial, sends) {\n  const result = [initial * 2];\n  for (const val of sends) {\n    result.push(val * 2);\n  }\n  return result;\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Proxy, Reflect, Metaprogramming
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "js-proxy-validator",
    title: "Proxy Validator",
    difficulty: "13-expert",
    category: "JavaScript",
    description:
      "Simulate a Proxy set trap that validates property assignments. Given a schema {propName: 'string'|'number'|'boolean'} and a list of assignments [{prop, value}], determine which would succeed (type matches) and which would be rejected. Unknown props are allowed. Return an array of booleans.",
    examples: [
      'proxyValidate({name:"string",age:"number"}, [{prop:"name",value:"Alice"},{prop:"age",value:"old"}]) => [true, false]',
    ],
    constraints: [
      "Type check using typeof",
      "Reject assignments that don't match the schema type",
    ],
    functionName: "proxyValidate",
    starterCode: `function proxyValidate(schema, assignments) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: "string", age: "number" }, [{ prop: "name", value: "Alice" }, { prop: "age", value: "old" }]],
        expected: [true, false],
        label: "string ok, number rejected",
      },
      {
        input: [{ active: "boolean" }, [{ prop: "active", value: true }, { prop: "active", value: 1 }]],
        expected: [true, false],
        label: "boolean validation",
      },
      {
        input: [{ x: "number" }, [{ prop: "x", value: 42 }, { prop: "y", value: "test" }]],
        expected: [true, true],
        label: "unknown props are allowed",
      },
    ],
    solution: `function proxyValidate(schema, assignments) {\n  return assignments.map(a => {\n    if (a.prop in schema) return typeof a.value === schema[a.prop];\n    return true;\n  });\n}`,
  },
  {
    id: "js-proxy-logging",
    title: "Proxy Access Logger",
    difficulty: "13-expert",
    category: "JavaScript",
    description:
      "Simulate a Proxy get trap that logs property accesses. Given an object and a sequence of property accesses, return an array of {prop, value, exists} for each access.",
    examples: [
      'proxyLog({a:1,b:2}, ["a","c","b"]) => [{prop:"a",value:1,exists:true},{prop:"c",value:undefined,exists:false},{prop:"b",value:2,exists:true}]',
    ],
    constraints: [
      "Log every property access",
      "Track whether property exists on the object",
    ],
    functionName: "proxyLog",
    starterCode: `function proxyLog(obj, accesses) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1, b: 2 }, ["a", "c", "b"]],
        expected: [{ prop: "a", value: 1, exists: true }, { prop: "c", value: undefined, exists: false }, { prop: "b", value: 2, exists: true }],
        label: "mixed existing and missing",
      },
      {
        input: [{}, ["x"]],
        expected: [{ prop: "x", value: undefined, exists: false }],
        label: "empty object",
      },
      {
        input: [{ x: null }, ["x"]],
        expected: [{ prop: "x", value: null, exists: true }],
        label: "null value exists",
      },
    ],
    solution: `function proxyLog(obj, accesses) {\n  return accesses.map(prop => ({\n    prop,\n    value: obj[prop] !== undefined ? obj[prop] : (prop in obj ? obj[prop] : undefined),\n    exists: prop in obj,\n  }));\n}`,
  },
  {
    id: "js-property-descriptors",
    title: "Property Descriptor Permissions",
    difficulty: "13-expert",
    category: "JavaScript",
    description:
      "Given an object definition with property descriptors (writable, enumerable, configurable) and operations [{op:'write'|'delete'|'enumerate', prop}], determine which operations would succeed. Return an array of booleans.",
    examples: [
      'propDescriptors({x:{writable:true,enumerable:true,configurable:true}}, [{op:"write",prop:"x"}]) => [true]',
    ],
    constraints: [
      "Non-writable properties reject writes",
      "Non-configurable properties reject deletes",
      "Non-enumerable properties don't appear in enumeration",
    ],
    functionName: "propDescriptors",
    starterCode: `function propDescriptors(descriptors, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ x: { writable: true, enumerable: true, configurable: true } }, [{ op: "write", prop: "x" }, { op: "delete", prop: "x" }, { op: "enumerate", prop: "x" }]],
        expected: [true, true, true],
        label: "all allowed",
      },
      {
        input: [{ y: { writable: false, enumerable: false, configurable: false } }, [{ op: "write", prop: "y" }, { op: "delete", prop: "y" }, { op: "enumerate", prop: "y" }]],
        expected: [false, false, false],
        label: "all blocked",
      },
      {
        input: [{ z: { writable: true, enumerable: false, configurable: true } }, [{ op: "write", prop: "z" }, { op: "enumerate", prop: "z" }, { op: "delete", prop: "z" }]],
        expected: [true, false, true],
        label: "mixed permissions",
      },
    ],
    solution: `function propDescriptors(descriptors, operations) {\n  return operations.map(op => {\n    const desc = descriptors[op.prop];\n    if (!desc) return false;\n    if (op.op === 'write') return desc.writable;\n    if (op.op === 'delete') return desc.configurable;\n    if (op.op === 'enumerate') return desc.enumerable;\n    return false;\n  });\n}`,
  },

  // ── Level 14 ──
  {
    id: "js-reflect-api",
    title: "Reflect API Operations",
    difficulty: "14-expert-high",
    category: "JavaScript",
    description:
      "Simulate Reflect API operations. Given an object and a sequence of Reflect operations ({method: 'get'|'set'|'has'|'deleteProperty'|'ownKeys', args}), return the result of each operation. Operations mutate the object in sequence.",
    examples: [
      'reflectOps({a:1}, [{method:"has",args:["a"]},{method:"get",args:["a"]}]) => [true, 1]',
    ],
    constraints: [
      "Reflect.get returns the value",
      "Reflect.set returns boolean",
      "Reflect.has returns boolean",
      "Reflect.deleteProperty returns boolean",
      "Reflect.ownKeys returns array of keys",
    ],
    functionName: "reflectOps",
    starterCode: `function reflectOps(obj, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1 }, [{ method: "has", args: ["a"] }, { method: "get", args: ["a"] }]],
        expected: [true, 1],
        label: "has and get",
      },
      {
        input: [{ x: 10 }, [{ method: "set", args: ["y", 20] }, { method: "get", args: ["y"] }, { method: "ownKeys", args: [] }]],
        expected: [true, 20, ["x", "y"]],
        label: "set, get, ownKeys",
      },
      {
        input: [{ a: 1, b: 2 }, [{ method: "deleteProperty", args: ["a"] }, { method: "has", args: ["a"] }, { method: "ownKeys", args: [] }]],
        expected: [true, false, ["b"]],
        label: "delete then check",
      },
    ],
    solution: `function reflectOps(obj, operations) {\n  const result = [];\n  for (const op of operations) {\n    switch (op.method) {\n      case 'get': result.push(obj[op.args[0]]); break;\n      case 'set': obj[op.args[0]] = op.args[1]; result.push(true); break;\n      case 'has': result.push(op.args[0] in obj); break;\n      case 'deleteProperty': delete obj[op.args[0]]; result.push(true); break;\n      case 'ownKeys': result.push(Object.keys(obj)); break;\n    }\n  }\n  return result;\n}`,
  },
  {
    id: "js-revocable-proxy",
    title: "Revocable Proxy",
    difficulty: "14-expert-high",
    category: "JavaScript",
    description:
      "Simulate a revocable proxy. Given an object and a sequence of operations (including 'revoke'), after revocation all subsequent operations return 'REVOKED'. Return the result of each operation.",
    examples: [
      'revocableProxy({a:1}, [{op:"get",prop:"a"},{op:"revoke"},{op:"get",prop:"a"}]) => [1, "REVOKED", "REVOKED"]',
    ],
    constraints: [
      "After revoke, all operations return 'REVOKED'",
      "Revoke itself returns 'REVOKED' (as acknowledgment)",
    ],
    functionName: "revocableProxy",
    starterCode: `function revocableProxy(obj, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1 }, [{ op: "get", prop: "a" }, { op: "revoke" }, { op: "get", prop: "a" }]],
        expected: [1, "REVOKED", "REVOKED"],
        label: "get before and after revoke",
      },
      {
        input: [{ x: 10, y: 20 }, [{ op: "get", prop: "x" }, { op: "get", prop: "y" }, { op: "revoke" }, { op: "get", prop: "x" }]],
        expected: [10, 20, "REVOKED", "REVOKED"],
        label: "multiple gets then revoke",
      },
      {
        input: [{ a: 1 }, [{ op: "get", prop: "a" }]],
        expected: [1],
        label: "no revocation",
      },
    ],
    solution: `function revocableProxy(obj, operations) {\n  let revoked = false;\n  return operations.map(op => {\n    if (revoked) return "REVOKED";\n    if (op.op === 'revoke') { revoked = true; return "REVOKED"; }\n    return obj[op.prop];\n  });\n}`,
  },
  {
    id: "js-observable-proxy",
    title: "Observable Object",
    difficulty: "14-expert-high",
    category: "JavaScript",
    description:
      "Create an observable pattern: given an initial object, a list of 'watched' properties, and a series of mutations, return a log of all changes to watched properties. Each log entry is {prop, oldValue, newValue}.",
    examples: [
      'observeChanges({a:1,b:2}, ["a"], [{prop:"a",value:10},{prop:"b",value:20}]) => [{prop:"a",oldValue:1,newValue:10}]',
    ],
    constraints: [
      "Only log changes to watched properties",
      "Include the old and new values",
    ],
    functionName: "observeChanges",
    starterCode: `function observeChanges(obj, watched, mutations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1, b: 2 }, ["a"], [{ prop: "a", value: 10 }, { prop: "b", value: 20 }]],
        expected: [{ prop: "a", oldValue: 1, newValue: 10 }],
        label: "only watched prop logged",
      },
      {
        input: [{ x: 0 }, ["x"], [{ prop: "x", value: 1 }, { prop: "x", value: 2 }]],
        expected: [{ prop: "x", oldValue: 0, newValue: 1 }, { prop: "x", oldValue: 1, newValue: 2 }],
        label: "multiple changes to watched",
      },
      {
        input: [{ a: 1 }, ["b"], [{ prop: "a", value: 2 }]],
        expected: [],
        label: "no watched changes",
      },
    ],
    solution: `function observeChanges(obj, watched, mutations) {\n  const log = [];\n  const watchSet = new Set(watched);\n  const current = { ...obj };\n  for (const m of mutations) {\n    if (watchSet.has(m.prop)) {\n      log.push({ prop: m.prop, oldValue: current[m.prop], newValue: m.value });\n    }\n    current[m.prop] = m.value;\n  }\n  return log;\n}`,
  },
  {
    id: "js-meta-define-property",
    title: "Computed Property Simulation",
    difficulty: "14-expert-high",
    category: "JavaScript",
    description:
      "Simulate computed properties with getters. Given an object, a computed property name, dependency property names (whose sum computes the value), and a series of set/get operations, return the get results. The computed property always reflects current values.",
    examples: [
      'definePropertySim({a:1,b:2}, "sum", ["a","b"], [{op:"get",prop:"sum"},{op:"set",prop:"a",val:10},{op:"get",prop:"sum"}]) => [3, 12]',
    ],
    constraints: [
      "Computed property should always reflect current values",
      "Only return results for get operations",
    ],
    functionName: "definePropertySim",
    starterCode: `function definePropertySim(obj, computedName, deps, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1, b: 2 }, "sum", ["a", "b"], [{ op: "get", prop: "sum" }, { op: "set", prop: "a", val: 10 }, { op: "get", prop: "sum" }]],
        expected: [3, 12],
        label: "computed sum updates",
      },
      {
        input: [{ x: 5, y: 3 }, "total", ["x", "y"], [{ op: "get", prop: "total" }, { op: "set", prop: "x", val: 0 }, { op: "set", prop: "y", val: 0 }, { op: "get", prop: "total" }]],
        expected: [8, 0],
        label: "total after zeroing",
      },
    ],
    solution: `function definePropertySim(obj, computedName, deps, operations) {\n  const current = { ...obj };\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'set') {\n      current[op.prop] = op.val;\n    } else if (op.op === 'get') {\n      if (op.prop === computedName) {\n        results.push(deps.reduce((sum, d) => sum + current[d], 0));\n      } else {\n        results.push(current[op.prop]);\n      }\n    }\n  }\n  return results;\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: WeakMap, WeakSet, WeakRef, Memory Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "js-weakmap-cache",
    title: "Cache with Hit/Miss Tracking",
    difficulty: "15-master-low",
    category: "JavaScript",
    description:
      "Simulate a cache with set/get/delete operations. For each 'get' operation, return {key, hit, val} indicating whether the key was found. Return only results for 'get' operations.",
    examples: [
      'weakCache([{op:"set",key:"obj1",val:10},{op:"get",key:"obj1"},{op:"get",key:"obj2"}]) => [{key:"obj1",hit:true,val:10},{key:"obj2",hit:false,val:null}]',
    ],
    constraints: [
      "Only return results for 'get' operations",
      "Track hits and misses",
    ],
    functionName: "weakCache",
    starterCode: `function weakCache(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "set", key: "obj1", val: 10 }, { op: "get", key: "obj1" }, { op: "get", key: "obj2" }]],
        expected: [{ key: "obj1", hit: true, val: 10 }, { key: "obj2", hit: false, val: null }],
        label: "hit and miss",
      },
      {
        input: [[{ op: "set", key: "a", val: 1 }, { op: "set", key: "b", val: 2 }, { op: "delete", key: "a" }, { op: "get", key: "a" }, { op: "get", key: "b" }]],
        expected: [{ key: "a", hit: false, val: null }, { key: "b", hit: true, val: 2 }],
        label: "delete then lookup",
      },
      {
        input: [[{ op: "get", key: "x" }]],
        expected: [{ key: "x", hit: false, val: null }],
        label: "miss on empty cache",
      },
    ],
    solution: `function weakCache(operations) {\n  const cache = new Map();\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'set') cache.set(op.key, op.val);\n    else if (op.op === 'delete') cache.delete(op.key);\n    else if (op.op === 'get') {\n      results.push({\n        key: op.key,\n        hit: cache.has(op.key),\n        val: cache.has(op.key) ? cache.get(op.key) : null,\n      });\n    }\n  }\n  return results;\n}`,
  },
  {
    id: "js-weakset-tracking",
    title: "Deduplication Tracker",
    difficulty: "15-master-low",
    category: "JavaScript",
    description:
      "Simulate a deduplication tracker: given an array of items (some with the same id), mark items as 'new' on first encounter and 'duplicate' on subsequent encounters. Return the classification for each item.",
    examples: [
      'weakTrack([{id:1},{id:2},{id:1}]) => ["new","new","duplicate"]',
    ],
    constraints: [
      "Use id field for identity comparison",
      "First occurrence is 'new', subsequent are 'duplicate'",
    ],
    functionName: "weakTrack",
    starterCode: `function weakTrack(items) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: 1 }, { id: 2 }, { id: 1 }]],
        expected: ["new", "new", "duplicate"],
        label: "basic tracking",
      },
      {
        input: [[{ id: 1 }, { id: 1 }, { id: 1 }]],
        expected: ["new", "duplicate", "duplicate"],
        label: "all same",
      },
      {
        input: [[{ id: 1 }, { id: 2 }, { id: 3 }]],
        expected: ["new", "new", "new"],
        label: "all unique",
      },
      {
        input: [[]],
        expected: [],
        label: "empty input",
      },
    ],
    solution: `function weakTrack(items) {\n  const seen = new Set();\n  return items.map(item => {\n    if (seen.has(item.id)) return 'duplicate';\n    seen.add(item.id);\n    return 'new';\n  });\n}`,
  },
  {
    id: "js-weakref-pattern",
    title: "WeakRef Cache Pattern",
    difficulty: "15-master-low",
    category: "JavaScript",
    description:
      "Simulate a cache where objects can be 'collected' (simulating GC). Given set, collect, and get operations, after a 'collect' the key's value becomes undefined. Return results for get operations only.",
    examples: [
      'weakRefCache([{op:"set",key:"a",val:1},{op:"collect",key:"a"},{op:"get",key:"a"}]) => [undefined]',
    ],
    constraints: [
      "After 'collect', the key's value becomes undefined (simulating GC)",
      "Only return results for get operations",
    ],
    functionName: "weakRefCache",
    starterCode: `function weakRefCache(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "set", key: "a", val: 1 }, { op: "collect", key: "a" }, { op: "get", key: "a" }]],
        expected: [undefined],
        label: "collected value is undefined",
      },
      {
        input: [[{ op: "set", key: "a", val: 1 }, { op: "get", key: "a" }]],
        expected: [1],
        label: "uncollected value available",
      },
      {
        input: [[{ op: "set", key: "x", val: 42 }, { op: "set", key: "y", val: 99 }, { op: "collect", key: "x" }, { op: "get", key: "x" }, { op: "get", key: "y" }]],
        expected: [undefined, 99],
        label: "partial collection",
      },
    ],
    solution: `function weakRefCache(operations) {\n  const cache = new Map();\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'set') cache.set(op.key, op.val);\n    else if (op.op === 'collect') cache.delete(op.key);\n    else if (op.op === 'get') results.push(cache.has(op.key) ? cache.get(op.key) : undefined);\n  }\n  return results;\n}`,
  },

  // ── Level 16 ──
  {
    id: "js-finalization-registry",
    title: "Finalization Registry Pattern",
    difficulty: "16-master",
    category: "JavaScript",
    description:
      "Simulate a FinalizationRegistry: given object registrations (with cleanup messages) and GC events, determine which cleanup callbacks fire. 'unregister' prevents the callback. Return the cleanup messages in order.",
    examples: [
      'finalizationSim([{op:"register",id:"obj1",msg:"cleaned obj1"},{op:"gc",id:"obj1"}]) => ["cleaned obj1"]',
    ],
    constraints: [
      "Only registered objects trigger cleanup on GC",
      "Unregistered objects don't trigger cleanup",
    ],
    functionName: "finalizationSim",
    starterCode: `function finalizationSim(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "register", id: "obj1", msg: "cleaned obj1" }, { op: "gc", id: "obj1" }]],
        expected: ["cleaned obj1"],
        label: "basic finalization",
      },
      {
        input: [[{ op: "register", id: "a", msg: "bye a" }, { op: "register", id: "b", msg: "bye b" }, { op: "gc", id: "b" }, { op: "gc", id: "a" }]],
        expected: ["bye b", "bye a"],
        label: "multiple finalizations",
      },
      {
        input: [[{ op: "register", id: "x", msg: "bye x" }, { op: "unregister", id: "x" }, { op: "gc", id: "x" }]],
        expected: [],
        label: "unregistered before GC",
      },
    ],
    solution: `function finalizationSim(operations) {\n  const registry = new Map();\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'register') registry.set(op.id, op.msg);\n    else if (op.op === 'unregister') registry.delete(op.id);\n    else if (op.op === 'gc' && registry.has(op.id)) {\n      results.push(registry.get(op.id));\n      registry.delete(op.id);\n    }\n  }\n  return results;\n}`,
  },
  {
    id: "js-memory-leak-detector",
    title: "Memory Leak Detector",
    difficulty: "16-master",
    category: "JavaScript",
    description:
      "Detect potential memory leaks. Given object allocations (with optional reference lists) and deallocations, identify: leaks (allocated but never deallocated) and dangling references (live objects referencing deallocated objects). Return {leaks: string[], dangling: string[]} (sorted).",
    examples: [
      'memoryLeaks([{op:"alloc",id:"a"},{op:"alloc",id:"b",refs:["a"]},{op:"dealloc",id:"a"}]) => {leaks:["b"],dangling:["b"]}',
    ],
    constraints: [
      "A leak is an object never deallocated",
      "A dangling reference is a live object referencing a deallocated object",
    ],
    functionName: "memoryLeaks",
    starterCode: `function memoryLeaks(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "alloc", id: "a" }, { op: "alloc", id: "b", refs: ["a"] }, { op: "dealloc", id: "a" }]],
        expected: { leaks: ["b"], dangling: ["b"] },
        label: "b leaks and has dangling ref to a",
      },
      {
        input: [[{ op: "alloc", id: "x" }, { op: "dealloc", id: "x" }]],
        expected: { leaks: [], dangling: [] },
        label: "clean allocation",
      },
      {
        input: [[{ op: "alloc", id: "a" }, { op: "alloc", id: "b" }, { op: "alloc", id: "c", refs: ["a", "b"] }]],
        expected: { leaks: ["a", "b", "c"], dangling: [] },
        label: "all leaked but no dangling",
      },
    ],
    solution: `function memoryLeaks(operations) {\n  const alive = new Map();\n  const deallocated = new Set();\n  for (const op of operations) {\n    if (op.op === 'alloc') alive.set(op.id, op.refs || []);\n    else if (op.op === 'dealloc') { alive.delete(op.id); deallocated.add(op.id); }\n  }\n  const leaks = [...alive.keys()].sort();\n  const dangling = [...alive.entries()]\n    .filter(([, refs]) => refs.some(r => deallocated.has(r)))\n    .map(([id]) => id).sort();\n  return { leaks, dangling };\n}`,
  },
  {
    id: "js-gc-reference-counting",
    title: "Reference Counting GC",
    difficulty: "16-master",
    category: "JavaScript",
    description:
      "Implement a simple reference counting garbage collector. Given object allocations, reference additions (ref), and reference removals (unref), determine which objects become collectible (refcount reaches 0). Return their ids in the order they become collectible.",
    examples: [
      'refCountGC([{op:"alloc",id:"a"},{op:"ref",from:"root",to:"a"},{op:"unref",from:"root",to:"a"}]) => ["a"]',
    ],
    constraints: [
      "Object starts with refcount 0 unless referenced",
      "Collectible when refcount drops to 0",
    ],
    functionName: "refCountGC",
    starterCode: `function refCountGC(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "alloc", id: "a" }, { op: "ref", from: "root", to: "a" }, { op: "unref", from: "root", to: "a" }]],
        expected: ["a"],
        label: "simple ref/unref cycle",
      },
      {
        input: [[{ op: "alloc", id: "a" }, { op: "ref", from: "root", to: "a" }, { op: "ref", from: "b", to: "a" }, { op: "unref", from: "root", to: "a" }]],
        expected: [],
        label: "still referenced by b",
      },
      {
        input: [[{ op: "alloc", id: "x" }, { op: "alloc", id: "y" }, { op: "ref", from: "root", to: "x" }, { op: "ref", from: "root", to: "y" }, { op: "unref", from: "root", to: "y" }, { op: "unref", from: "root", to: "x" }]],
        expected: ["y", "x"],
        label: "two objects collected in order",
      },
    ],
    solution: `function refCountGC(operations) {\n  const refCounts = {};\n  const collected = [];\n  for (const op of operations) {\n    if (op.op === 'alloc') refCounts[op.id] = 0;\n    else if (op.op === 'ref') refCounts[op.to] = (refCounts[op.to] || 0) + 1;\n    else if (op.op === 'unref') {\n      refCounts[op.to]--;\n      if (refCounts[op.to] === 0) collected.push(op.to);\n    }\n  }\n  return collected;\n}`,
  },
  {
    id: "js-circular-ref-detect",
    title: "Circular Reference Detection",
    difficulty: "16-master",
    category: "JavaScript",
    description:
      "Detect circular references in an object graph. Given an adjacency list representing object references, find all objects that are part of a circular reference chain. Return their ids sorted alphabetically.",
    examples: [
      'circularRefs({a:["b"],b:["a"],c:["d"],d:[]}) => ["a","b"]',
    ],
    constraints: [
      "Use cycle detection (DFS with coloring)",
      "Return all nodes that participate in any cycle",
    ],
    functionName: "circularRefs",
    starterCode: `function circularRefs(graph) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: ["b"], b: ["a"], c: ["d"], d: [] }],
        expected: ["a", "b"],
        label: "simple cycle a->b->a",
      },
      {
        input: [{ a: ["b"], b: ["c"], c: ["a"] }],
        expected: ["a", "b", "c"],
        label: "3-node cycle",
      },
      {
        input: [{ a: ["b"], b: [], c: [] }],
        expected: [],
        label: "no cycles",
      },
      {
        input: [{ a: ["a"] }],
        expected: ["a"],
        label: "self-cycle",
      },
    ],
    solution: `function circularRefs(graph) {\n  const nodes = Object.keys(graph);\n  const inCycle = new Set();\n  for (const start of nodes) {\n    const visited = new Set();\n    const stack = [start];\n    const path = [];\n    function dfs(node, pathSet) {\n      if (pathSet.has(node)) {\n        let i = path.indexOf(node);\n        for (; i < path.length; i++) inCycle.add(path[i]);\n        return;\n      }\n      if (visited.has(node)) return;\n      visited.add(node);\n      pathSet.add(node);\n      path.push(node);\n      for (const neighbor of (graph[node] || [])) dfs(neighbor, pathSet);\n      path.pop();\n      pathSet.delete(node);\n    }\n    dfs(start, new Set());\n  }\n  return [...inCycle].sort();\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Concurrency, Atomics, Message Passing
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "js-structured-clone",
    title: "Structured Clone Type Checker",
    difficulty: "17-master-high",
    category: "JavaScript",
    description:
      "The structured clone algorithm can deep-clone most values but fails on functions, DOM nodes, and symbols. Given an object description with property types, classify each as cloneable or not. Return {cloneable: string[], nonCloneable: string[]} (sorted).",
    examples: [
      'structuredCloneCheck({a:"number",b:"function",c:"string"}) => {cloneable:["a","c"],nonCloneable:["b"]}',
    ],
    constraints: [
      "Cloneable: number, string, boolean, object, array, Date, RegExp, Map, Set, ArrayBuffer",
      "Non-cloneable: function, symbol, WeakMap, WeakSet, DOM nodes (type 'dom')",
    ],
    functionName: "structuredCloneCheck",
    starterCode: `function structuredCloneCheck(propTypes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: "number", b: "function", c: "string" }],
        expected: { cloneable: ["a", "c"], nonCloneable: ["b"] },
        label: "basic types",
      },
      {
        input: [{ x: "Map", y: "WeakMap", z: "Set" }],
        expected: { cloneable: ["x", "z"], nonCloneable: ["y"] },
        label: "collection types",
      },
      {
        input: [{ f: "function", s: "symbol", d: "dom", w: "WeakSet" }],
        expected: { cloneable: [], nonCloneable: ["d", "f", "s", "w"] },
        label: "all non-cloneable",
      },
      {
        input: [{ a: "ArrayBuffer", r: "RegExp", d: "Date" }],
        expected: { cloneable: ["a", "d", "r"], nonCloneable: [] },
        label: "all cloneable special types",
      },
    ],
    solution: `function structuredCloneCheck(propTypes) {\n  const nonCloneableTypes = new Set(['function', 'symbol', 'WeakMap', 'WeakSet', 'dom']);\n  const cloneable = [];\n  const nonCloneable = [];\n  for (const [key, type] of Object.entries(propTypes)) {\n    if (nonCloneableTypes.has(type)) nonCloneable.push(key);\n    else cloneable.push(key);\n  }\n  return { cloneable: cloneable.sort(), nonCloneable: nonCloneable.sort() };\n}`,
  },
  {
    id: "js-transferable",
    title: "Transferable Object Simulation",
    difficulty: "17-master-high",
    category: "JavaScript",
    description:
      "When posting messages between workers, transferable objects are moved, not copied. Simulate this: given a sender's and receiver's resources and a list of resources to transfer, return the state after transfer.",
    examples: [
      'transfer({sender:["buf1","buf2","data"],receiver:[]}, ["buf1"]) => {sender:["buf2","data"],receiver:["buf1"]}',
    ],
    constraints: [
      "Transferred resources are removed from sender and added to receiver",
      "Non-transferred resources remain with sender",
    ],
    functionName: "transfer",
    starterCode: `function transfer(state, toTransfer) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ sender: ["buf1", "buf2", "data"], receiver: [] }, ["buf1"]],
        expected: { sender: ["buf2", "data"], receiver: ["buf1"] },
        label: "transfer one buffer",
      },
      {
        input: [{ sender: ["a", "b", "c"], receiver: ["x"] }, ["a", "c"]],
        expected: { sender: ["b"], receiver: ["x", "a", "c"] },
        label: "transfer multiple",
      },
      {
        input: [{ sender: ["only"], receiver: [] }, ["only"]],
        expected: { sender: [], receiver: ["only"] },
        label: "transfer everything",
      },
      {
        input: [{ sender: ["a", "b"], receiver: [] }, []],
        expected: { sender: ["a", "b"], receiver: [] },
        label: "transfer nothing",
      },
    ],
    solution: `function transfer(state, toTransfer) {\n  const transferSet = new Set(toTransfer);\n  return {\n    sender: state.sender.filter(r => !transferSet.has(r)),\n    receiver: [...state.receiver, ...toTransfer],\n  };\n}`,
  },
  {
    id: "js-atomics-sim",
    title: "Atomics Operations Simulation",
    difficulty: "17-master-high",
    category: "JavaScript",
    description:
      "Simulate Atomics operations on a shared array. Operations: add/sub return the OLD value before the operation; load returns current value; store returns the new value; compareExchange sets value only if current === expected, returns old value.",
    examples: [
      'atomicsSim([0,0,0], [{op:"add",index:0,value:5},{op:"load",index:0}]) => [0, 5]',
    ],
    constraints: [
      "add/sub return the OLD value before the operation",
      "load returns the current value",
      "store returns the new value",
      "compareExchange: if current === expected, set to value, return old value",
    ],
    functionName: "atomicsSim",
    starterCode: `function atomicsSim(arr, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[0, 0, 0], [{ op: "add", index: 0, value: 5 }, { op: "load", index: 0 }]],
        expected: [0, 5],
        label: "add then load",
      },
      {
        input: [[10, 20], [{ op: "sub", index: 0, value: 3 }, { op: "load", index: 0 }]],
        expected: [10, 7],
        label: "sub then load",
      },
      {
        input: [[0], [{ op: "store", index: 0, value: 42 }, { op: "load", index: 0 }]],
        expected: [42, 42],
        label: "store then load",
      },
      {
        input: [[5], [{ op: "compareExchange", index: 0, expected: 5, value: 10 }, { op: "compareExchange", index: 0, expected: 5, value: 20 }]],
        expected: [5, 10],
        label: "compareExchange success and fail",
      },
    ],
    solution: `function atomicsSim(arr, operations) {\n  const data = [...arr];\n  return operations.map(op => {\n    const old = data[op.index];\n    switch (op.op) {\n      case 'add': data[op.index] += op.value; return old;\n      case 'sub': data[op.index] -= op.value; return old;\n      case 'load': return data[op.index];\n      case 'store': data[op.index] = op.value; return op.value;\n      case 'compareExchange':\n        if (data[op.index] === op.expected) data[op.index] = op.value;\n        return old;\n    }\n  });\n}`,
  },

  // ── Level 18 ──
  {
    id: "js-race-condition",
    title: "Race Condition Detector",
    difficulty: "18-grandmaster",
    category: "JavaScript",
    description:
      "Detect potential race conditions in concurrent access patterns. Given operations from multiple threads [{thread, op: 'read'|'write', variable}], determine which variables have conflicting accesses (a write and any other access from a different thread). Return conflicting variable names sorted.",
    examples: [
      'raceDetect([{thread:1,op:"write",variable:"x"},{thread:2,op:"read",variable:"x"}]) => ["x"]',
    ],
    constraints: [
      "A race exists when two different threads access the same variable and at least one is a write",
      "Return unique variable names sorted alphabetically",
    ],
    functionName: "raceDetect",
    starterCode: `function raceDetect(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ thread: 1, op: "write", variable: "x" }, { thread: 2, op: "read", variable: "x" }]],
        expected: ["x"],
        label: "write-read race",
      },
      {
        input: [[{ thread: 1, op: "read", variable: "x" }, { thread: 2, op: "read", variable: "x" }]],
        expected: [],
        label: "read-read is safe",
      },
      {
        input: [[{ thread: 1, op: "write", variable: "a" }, { thread: 2, op: "write", variable: "a" }, { thread: 1, op: "read", variable: "b" }, { thread: 2, op: "write", variable: "b" }]],
        expected: ["a", "b"],
        label: "multiple races",
      },
      {
        input: [[{ thread: 1, op: "write", variable: "x" }, { thread: 1, op: "read", variable: "x" }]],
        expected: [],
        label: "same thread, no race",
      },
    ],
    solution: `function raceDetect(operations) {\n  const varAccess = {};\n  for (const op of operations) {\n    if (!varAccess[op.variable]) varAccess[op.variable] = [];\n    varAccess[op.variable].push(op);\n  }\n  const races = [];\n  for (const [varName, ops] of Object.entries(varAccess)) {\n    const threads = new Set(ops.map(o => o.thread));\n    if (threads.size < 2) continue;\n    const hasWrite = ops.some(o => o.op === 'write');\n    if (hasWrite) races.push(varName);\n  }\n  return races.sort();\n}`,
  },
  {
    id: "js-mutex-sim",
    title: "Mutex Simulation",
    difficulty: "18-grandmaster",
    category: "JavaScript",
    description:
      "Simulate a mutex for shared resources. Given lock/unlock/access operations from multiple threads, determine which access operations succeed ('ok' if the thread holds the lock) or are 'blocked'. Return results for access operations only.",
    examples: [
      'mutexSim([{thread:1,op:"lock"},{thread:1,op:"access"},{thread:2,op:"access"},{thread:1,op:"unlock"}]) => ["ok","blocked"]',
    ],
    constraints: [
      "Only the thread holding the lock can access",
      "Only return results for 'access' operations",
    ],
    functionName: "mutexSim",
    starterCode: `function mutexSim(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ thread: 1, op: "lock" }, { thread: 1, op: "access" }, { thread: 2, op: "access" }, { thread: 1, op: "unlock" }]],
        expected: ["ok", "blocked"],
        label: "basic mutex",
      },
      {
        input: [[{ thread: 1, op: "lock" }, { thread: 1, op: "access" }, { thread: 1, op: "unlock" }, { thread: 2, op: "lock" }, { thread: 2, op: "access" }]],
        expected: ["ok", "ok"],
        label: "sequential lock/unlock",
      },
      {
        input: [[{ thread: 1, op: "access" }]],
        expected: ["blocked"],
        label: "access without lock",
      },
    ],
    solution: `function mutexSim(operations) {\n  let lockedBy = null;\n  const results = [];\n  for (const op of operations) {\n    if (op.op === 'lock' && lockedBy === null) lockedBy = op.thread;\n    else if (op.op === 'unlock' && lockedBy === op.thread) lockedBy = null;\n    else if (op.op === 'access') results.push(lockedBy === op.thread ? 'ok' : 'blocked');\n  }\n  return results;\n}`,
  },
  {
    id: "js-message-channel",
    title: "MessageChannel Communication",
    difficulty: "18-grandmaster",
    category: "JavaScript",
    description:
      "Simulate MessageChannel communication between two ports. Messages sent from port1 arrive at port2 and vice versa. Given send operations [{from, message}], return what each port's queue contains after all operations.",
    examples: [
      'messageChannel([{from:"port1",message:"hello"},{from:"port2",message:"world"}]) => {port1Queue:["world"],port2Queue:["hello"]}',
    ],
    constraints: [
      "Messages sent from port1 arrive at port2 and vice versa",
      "Messages arrive in order",
    ],
    functionName: "messageChannel",
    starterCode: `function messageChannel(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ from: "port1", message: "hello" }, { from: "port2", message: "world" }]],
        expected: { port1Queue: ["world"], port2Queue: ["hello"] },
        label: "basic exchange",
      },
      {
        input: [[{ from: "port1", message: "a" }, { from: "port1", message: "b" }, { from: "port1", message: "c" }]],
        expected: { port1Queue: [], port2Queue: ["a", "b", "c"] },
        label: "all from port1",
      },
      {
        input: [[]],
        expected: { port1Queue: [], port2Queue: [] },
        label: "no messages",
      },
    ],
    solution: `function messageChannel(operations) {\n  const port1Queue = [];\n  const port2Queue = [];\n  for (const op of operations) {\n    if (op.from === 'port1') port2Queue.push(op.message);\n    else port1Queue.push(op.message);\n  }\n  return { port1Queue, port2Queue };\n}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: V8 Optimization, Hidden Classes, JIT
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "js-hidden-classes",
    title: "Hidden Class Grouping",
    difficulty: "19-legendary",
    category: "JavaScript",
    description:
      "V8 creates hidden classes (shapes) for objects. Objects with the same property additions in the same order share hidden classes. Given an array of object creation sequences (each a list of property names added in order), group objects that would share the same hidden class. Return groups as arrays of indices, sorted by first index.",
    examples: [
      'hiddenClasses([["a","b"],["a","b"],["b","a"],["a","c"]]) => [[0,1],[2],[3]]',
    ],
    constraints: [
      "Same properties in the same order = same hidden class",
      "Different order = different hidden class",
      "Sort groups by their first index",
    ],
    functionName: "hiddenClasses",
    starterCode: `function hiddenClasses(sequences) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["a", "b"], ["a", "b"], ["b", "a"], ["a", "c"]]],
        expected: [[0, 1], [2], [3]],
        label: "order matters",
      },
      {
        input: [[["x"], ["x"], ["x"]]],
        expected: [[0, 1, 2]],
        label: "all same",
      },
      {
        input: [[["a"], ["b"], ["c"]]],
        expected: [[0], [1], [2]],
        label: "all different",
      },
      {
        input: [[["a", "b", "c"], ["a", "b", "c"], ["a", "b"], ["a", "b"]]],
        expected: [[0, 1], [2, 3]],
        label: "two groups",
      },
    ],
    solution: `function hiddenClasses(sequences) {\n  const groups = {};\n  sequences.forEach((seq, i) => {\n    const key = JSON.stringify(seq);\n    if (!groups[key]) groups[key] = [];\n    groups[key].push(i);\n  });\n  return Object.values(groups).sort((a, b) => a[0] - b[0]);\n}`,
  },
  {
    id: "js-inline-caching",
    title: "Inline Cache State Tracker",
    difficulty: "19-legendary",
    category: "JavaScript",
    description:
      "V8 uses inline caching for property lookups. Given a sequence of object shapes used at a call site, classify the IC state at each step: 1 unique shape = 'mono' (monomorphic), 2-4 = 'poly' (polymorphic), 5+ = 'mega' (megamorphic).",
    examples: [
      'inlineCache([["a"],["a"],["b"]]) => ["mono","mono","poly"]',
    ],
    constraints: [
      "1 unique shape = monomorphic",
      "2-4 unique shapes = polymorphic",
      "5+ unique shapes = megamorphic",
    ],
    functionName: "inlineCache",
    starterCode: `function inlineCache(shapes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["a"], ["a"], ["b"]]],
        expected: ["mono", "mono", "poly"],
        label: "mono to poly",
      },
      {
        input: [[["a"], ["b"], ["c"], ["d"], ["e"]]],
        expected: ["mono", "poly", "poly", "poly", "mega"],
        label: "mono to poly to mega",
      },
      {
        input: [[["a"], ["a"], ["a"]]],
        expected: ["mono", "mono", "mono"],
        label: "stays monomorphic",
      },
    ],
    solution: `function inlineCache(shapes) {\n  const seen = new Set();\n  return shapes.map(shape => {\n    seen.add(JSON.stringify(shape));\n    if (seen.size === 1) return 'mono';\n    if (seen.size <= 4) return 'poly';\n    return 'mega';\n  });\n}`,
  },
  {
    id: "js-deopt-detector",
    title: "Deoptimization Detector",
    difficulty: "19-legendary",
    category: "JavaScript",
    description:
      "V8 optimizes 'hot' functions but deoptimizes when type assumptions are violated. Given a sequence of call argument types, return the 0-based index of the first call with a different type than the initial call (triggering deopt), or -1 if no deopt occurs.",
    examples: [
      'deoptDetect(["number","number","string","number"]) => 2',
    ],
    constraints: [
      "Deopt occurs on the first type change after initial calls",
      "The function is 'hot' (optimized) after the first call",
    ],
    functionName: "deoptDetect",
    starterCode: `function deoptDetect(callTypes) {\n  // Your code here\n}`,
    testCases: [
      { input: [["number", "number", "string", "number"]], expected: 2, label: "deopt at string" },
      { input: [["number", "number", "number"]], expected: -1, label: "no deopt" },
      { input: [["string", "number"]], expected: 1, label: "immediate deopt" },
      { input: [["object", "object", "object", "number"]], expected: 3, label: "deopt at number" },
    ],
    solution: `function deoptDetect(callTypes) {\n  if (callTypes.length === 0) return -1;\n  const initial = callTypes[0];\n  for (let i = 1; i < callTypes.length; i++) {\n    if (callTypes[i] !== initial) return i;\n  }\n  return -1;\n}`,
  },

  // ── Level 20 ──
  {
    id: "js-jit-pipeline",
    title: "JIT Compilation Tier Tracker",
    difficulty: "20-impossible",
    category: "JavaScript",
    description:
      "V8's JIT pipeline: Ignition (interpreter) -> Sparkplug (baseline) -> Maglev (mid-tier) -> Turbofan (optimizing). Given checkpoints with call counts (and optional deopt flag), determine the tier at each checkpoint. Thresholds: <10 = Ignition, 10-99 = Sparkplug, 100-999 = Maglev, 1000+ = Turbofan. Deopt resets to Ignition.",
    examples: [
      'jitPipeline([{calls:5},{calls:50},{calls:500},{calls:1500}]) => ["Ignition","Sparkplug","Maglev","Turbofan"]',
    ],
    constraints: [
      "Deopt resets call count to 0 and tier to Ignition",
      "Return the tier name at each checkpoint",
    ],
    functionName: "jitPipeline",
    starterCode: `function jitPipeline(checkpoints) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ calls: 5 }, { calls: 50 }, { calls: 500 }, { calls: 1500 }]],
        expected: ["Ignition", "Sparkplug", "Maglev", "Turbofan"],
        label: "full pipeline progression",
      },
      {
        input: [[{ calls: 1000 }, { calls: 0, deopt: true }, { calls: 5 }]],
        expected: ["Turbofan", "Ignition", "Ignition"],
        label: "deopt resets to Ignition",
      },
      {
        input: [[{ calls: 100 }, { calls: 200 }, { calls: 0, deopt: true }, { calls: 100 }]],
        expected: ["Maglev", "Maglev", "Ignition", "Maglev"],
        label: "deopt and re-optimize",
      },
    ],
    solution: `function jitPipeline(checkpoints) {\n  return checkpoints.map(cp => {\n    if (cp.deopt) return 'Ignition';\n    if (cp.calls >= 1000) return 'Turbofan';\n    if (cp.calls >= 100) return 'Maglev';\n    if (cp.calls >= 10) return 'Sparkplug';\n    return 'Ignition';\n  });\n}`,
  },
  {
    id: "js-escape-analysis",
    title: "Escape Analysis",
    difficulty: "20-impossible",
    category: "JavaScript",
    description:
      "V8's Turbofan performs escape analysis to determine if an object can be stack-allocated. An object 'escapes' if it's returned, stored globally, or passed to an external function. Given a function's operations (alloc, use, return, global, external), classify each allocation as escaped or stackAllocatable.",
    examples: [
      'escapeAnalysis([{op:"alloc",id:"a"},{op:"return",id:"a"},{op:"alloc",id:"b"},{op:"use",id:"b"}]) => {escaped:["a"],stackAllocatable:["b"]}',
    ],
    constraints: [
      "Escaped: returned, stored in global, passed to unknown function",
      "Stack allocatable: only used locally and never escapes",
    ],
    functionName: "escapeAnalysis",
    starterCode: `function escapeAnalysis(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "alloc", id: "a" }, { op: "use", id: "a" }, { op: "return", id: "a" }, { op: "alloc", id: "b" }, { op: "use", id: "b" }]],
        expected: { escaped: ["a"], stackAllocatable: ["b"] },
        label: "a escapes via return, b is local",
      },
      {
        input: [[{ op: "alloc", id: "x" }, { op: "global", id: "x" }, { op: "alloc", id: "y" }, { op: "external", id: "y" }]],
        expected: { escaped: ["x", "y"], stackAllocatable: [] },
        label: "both escape",
      },
      {
        input: [[{ op: "alloc", id: "temp" }, { op: "use", id: "temp" }]],
        expected: { escaped: [], stackAllocatable: ["temp"] },
        label: "purely local",
      },
    ],
    solution: `function escapeAnalysis(operations) {\n  const allocated = new Set();\n  const escaped = new Set();\n  const escapeOps = new Set(['return', 'global', 'external']);\n  for (const op of operations) {\n    if (op.op === 'alloc') allocated.add(op.id);\n    if (escapeOps.has(op.op) && allocated.has(op.id)) escaped.add(op.id);\n  }\n  return {\n    escaped: [...escaped].sort(),\n    stackAllocatable: [...allocated].filter(id => !escaped.has(id)).sort(),\n  };\n}`,
  },
  {
    id: "js-turbofan-speculate",
    title: "Speculative Type Optimization",
    difficulty: "20-impossible",
    category: "JavaScript",
    description:
      "Turbofan speculates on types based on profiling feedback. Given type feedback (expected parameter type) and actual call arguments, determine if each call matches the speculation ('speculated') or would trigger a bailout. Return an array of {call, status}.",
    examples: [
      'speculate({param:"number"}, [{val:5,type:"number"},{val:"hi",type:"string"}]) => [{call:0,status:"speculated"},{call:1,status:"bailout"}]',
    ],
    constraints: [
      "Speculation is based on the feedback type",
      "Any type mismatch causes bailout",
    ],
    functionName: "speculate",
    starterCode: `function speculate(feedback, calls) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ param: "number" }, [{ val: 5, type: "number" }, { val: "hi", type: "string" }]],
        expected: [{ call: 0, status: "speculated" }, { call: 1, status: "bailout" }],
        label: "number speculation, string bailout",
      },
      {
        input: [{ param: "string" }, [{ val: "a", type: "string" }, { val: "b", type: "string" }]],
        expected: [{ call: 0, status: "speculated" }, { call: 1, status: "speculated" }],
        label: "all match speculation",
      },
      {
        input: [{ param: "object" }, [{ val: null, type: "null" }, { val: {}, type: "object" }]],
        expected: [{ call: 0, status: "bailout" }, { call: 1, status: "speculated" }],
        label: "null is not object for speculation",
      },
    ],
    solution: `function speculate(feedback, calls) {\n  return calls.map((call, i) => ({\n    call: i,\n    status: call.type === feedback.param ? 'speculated' : 'bailout',\n  }));\n}`,
  },
];
