import type { Challenge } from "./challenges";

export const typescriptChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Type Guards & Type Narrowing
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "ts-typeof-guard",
    title: "Typeof Type Guard",
    difficulty: "1-beginner",
    category: "TypeScript",
    description:
      "Implement a function that takes a value and returns a string describing its type. Use typeof checks to distinguish between 'string', 'number', 'boolean', 'object', 'function', and 'undefined'. For null, return 'null'. For arrays, return 'array'.",
    examples: [
      'describeType(42) => "number"',
      'describeType("hello") => "string"',
      'describeType(null) => "null"',
      'describeType([1,2]) => "array"',
    ],
    constraints: [
      "Use typeof for primitive checks",
      "Handle null and array as special cases",
    ],
    functionName: "describeType",
    starterCode: `function describeType(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: "number", label: "number type" },
      { input: ["hello"], expected: "string", label: "string type" },
      { input: [true], expected: "boolean", label: "boolean type" },
      { input: [null], expected: "null", label: "null special case" },
      { input: [undefined], expected: "undefined", label: "undefined type" },
      { input: [[1, 2, 3]], expected: "array", label: "array special case" },
      { input: [{ a: 1 }], expected: "object", label: "object type" },
    ],
    solution: `function describeType(value) {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}`,
  },
  {
    id: "ts-safe-access",
    title: "Safe Property Access",
    difficulty: "1-beginner",
    category: "TypeScript",
    description:
      "Implement a function that safely accesses a nested property on an object. Given an object and an array of keys representing the path, return the value at that path or undefined if any key doesn't exist. This simulates TypeScript's optional chaining (?.).",
    examples: [
      'safeAccess({a: {b: {c: 42}}}, ["a","b","c"]) => 42',
      'safeAccess({a: 1}, ["a","b"]) => undefined',
    ],
    constraints: [
      "Do not throw errors for missing properties",
      "Return undefined for invalid paths",
    ],
    functionName: "safeAccess",
    starterCode: `function safeAccess(obj, path) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: { c: 42 } } }, ["a", "b", "c"]], expected: 42, label: "deep access" },
      { input: [{ a: 1 }, ["a", "b"]], expected: undefined, label: "missing nested key" },
      { input: [{}, ["x"]], expected: undefined, label: "missing key on empty object" },
      { input: [{ a: { b: 0 } }, ["a", "b"]], expected: 0, label: "falsy value 0" },
      { input: [{ a: { b: null } }, ["a", "b"]], expected: null, label: "null value" },
    ],
    solution: `function safeAccess(obj, path) {
  let current = obj;
  for (const key of path) {
    if (current == null || typeof current !== "object") return undefined;
    current = current[key];
  }
  return current;
}`,
  },
  {
    id: "ts-is-string",
    title: "Type Predicate: isString",
    difficulty: "1-beginner",
    category: "TypeScript",
    description:
      "Implement a type guard function isString that returns true if the value is a string. Then implement processValues that takes an array of mixed values and returns only the strings, uppercased. This demonstrates how TypeScript type predicates (value is string) narrow types.",
    examples: [
      'processValues([1, "hello", true, "world"]) => ["HELLO", "WORLD"]',
    ],
    constraints: [
      "Use a helper isString function",
      "Return uppercased strings only",
    ],
    functionName: "processValues",
    starterCode: `function processValues(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, "hello", true, "world"]], expected: ["HELLO", "WORLD"], label: "mixed values" },
      { input: [[1, 2, 3]], expected: [], label: "no strings" },
      { input: [["a", "b"]], expected: ["A", "B"], label: "all strings" },
      { input: [[]], expected: [], label: "empty array" },
    ],
    solution: `function processValues(values) {
  function isString(val) { return typeof val === "string"; }
  return values.filter(isString).map(s => s.toUpperCase());
}`,
  },
  {
    id: "ts-instanceof-guard",
    title: "Instanceof Type Guard",
    difficulty: "1-beginner",
    category: "TypeScript",
    description:
      "Implement a function that takes a value and checks if it is an instance of Date, RegExp, Error, or Map. Return the constructor name as a string, or 'unknown' for other types. This demonstrates how instanceof narrows types in TypeScript.",
    examples: [
      'identifyInstance(new Date()) => "Date"',
      'identifyInstance(new Map()) => "Map"',
      'identifyInstance(42) => "unknown"',
    ],
    constraints: ["Use instanceof checks", "Return constructor name as string"],
    functionName: "identifyInstance",
    starterCode: `function identifyInstance(value) {\n  // Your code here\n}`,
    testCases: [
      { input: ["__DATE__"], expected: "Date", label: "Date instance" },
      { input: ["__REGEXP__"], expected: "RegExp", label: "RegExp instance" },
      { input: ["__ERROR__"], expected: "Error", label: "Error instance" },
      { input: ["__MAP__"], expected: "Map", label: "Map instance" },
      { input: [42], expected: "unknown", label: "primitive number" },
      { input: ["hello"], expected: "unknown", label: "primitive string" },
    ],
    solution: `function identifyInstance(value) {
  if (value instanceof Date) return "Date";
  if (value instanceof RegExp) return "RegExp";
  if (value instanceof Error) return "Error";
  if (value instanceof Map) return "Map";
  return "unknown";
}`,
  },

  // ── Level 2 ──
  {
    id: "ts-narrowing-chain",
    title: "Narrowing Chain",
    difficulty: "2-novice",
    category: "TypeScript",
    description:
      "Implement a function that processes a value through type narrowing. If it's a string, return its length. If it's a number, return it doubled. If it's an array, return its length. If it's an object (non-null, non-array), return the count of its keys. Otherwise return -1.",
    examples: [
      'narrowProcess("hello") => 5',
      "narrowProcess(10) => 20",
      "narrowProcess([1,2,3]) => 3",
    ],
    constraints: [
      "Use proper type narrowing with typeof and Array.isArray",
      "Handle null correctly",
    ],
    functionName: "narrowProcess",
    starterCode: `function narrowProcess(value) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: 5, label: "string length" },
      { input: [10], expected: 20, label: "number doubled" },
      { input: [[1, 2, 3]], expected: 3, label: "array length" },
      { input: [{ a: 1, b: 2 }], expected: 2, label: "object key count" },
      { input: [null], expected: -1, label: "null returns -1" },
      { input: [true], expected: -1, label: "boolean returns -1" },
    ],
    solution: `function narrowProcess(value) {
  if (typeof value === "string") return value.length;
  if (typeof value === "number") return value * 2;
  if (Array.isArray(value)) return value.length;
  if (value !== null && typeof value === "object") return Object.keys(value).length;
  return -1;
}`,
  },
  {
    id: "ts-assertion-fn",
    title: "Assertion Function",
    difficulty: "2-novice",
    category: "TypeScript",
    description:
      "Implement an assert function that throws an Error with a given message if the condition is false. Then implement assertIsNumber that asserts a value is a number (throws if not). Finally, implement sumPositive that uses assertIsNumber on each element and sums only positive numbers.",
    examples: [
      "sumPositive([1, 2, 3, -1]) => 6",
      "sumPositive([]) => 0",
    ],
    constraints: [
      "assertIsNumber should throw TypeError if value is not a number",
      "sumPositive should sum only positive numbers",
    ],
    functionName: "sumPositive",
    starterCode: `function sumPositive(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, -1]], expected: 6, label: "mixed positive and negative" },
      { input: [[]], expected: 0, label: "empty array" },
      { input: [[-1, -2, -3]], expected: 0, label: "all negative" },
      { input: [[10]], expected: 10, label: "single positive" },
      { input: [[0, 5, 10]], expected: 15, label: "with zero" },
    ],
    solution: `function sumPositive(values) {
  function assertIsNumber(val) {
    if (typeof val !== "number") throw new TypeError("Not a number");
  }
  let sum = 0;
  for (const v of values) {
    assertIsNumber(v);
    if (v > 0) sum += v;
  }
  return sum;
}`,
  },
  {
    id: "ts-discriminated-check",
    title: "Property-Based Narrowing",
    difficulty: "2-novice",
    category: "TypeScript",
    description:
      "Implement a function that takes an object with a 'kind' property. If kind is 'circle', the object has a radius - return the area (PI * r^2). If kind is 'rectangle', it has width and height - return the area. If kind is 'triangle', it has base and height - return the area (0.5 * base * height). Round results to 2 decimal places.",
    examples: [
      'getArea({kind: "circle", radius: 5}) => 78.54',
      'getArea({kind: "rectangle", width: 4, height: 6}) => 24',
    ],
    constraints: [
      "Use the 'kind' property to discriminate shapes",
      "Round to 2 decimal places",
    ],
    functionName: "getArea",
    starterCode: `function getArea(shape) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ kind: "circle", radius: 5 }], expected: 78.54, label: "circle area" },
      { input: [{ kind: "rectangle", width: 4, height: 6 }], expected: 24, label: "rectangle area" },
      { input: [{ kind: "triangle", base: 10, height: 5 }], expected: 25, label: "triangle area" },
      { input: [{ kind: "circle", radius: 1 }], expected: 3.14, label: "unit circle" },
      { input: [{ kind: "rectangle", width: 3, height: 3 }], expected: 9, label: "square as rectangle" },
    ],
    solution: `function getArea(shape) {
  switch (shape.kind) {
    case "circle": return Math.round(Math.PI * shape.radius ** 2 * 100) / 100;
    case "rectangle": return Math.round(shape.width * shape.height * 100) / 100;
    case "triangle": return Math.round(0.5 * shape.base * shape.height * 100) / 100;
  }
}`,
  },
  {
    id: "ts-nullish-coalescing",
    title: "Nullish Coalescing Simulation",
    difficulty: "2-novice",
    category: "TypeScript",
    description:
      "Implement a function 'coalesce' that simulates the TypeScript/JS nullish coalescing operator (??). It takes two arguments and returns the first one if it is not null/undefined, otherwise returns the second. Then implement 'configWithDefaults' that merges a partial config with defaults using coalesce for each property.",
    examples: [
      "coalesce(0, 42) => 0",
      "coalesce(null, 42) => 42",
      "coalesce(undefined, 42) => 42",
    ],
    constraints: [
      "Only treat null and undefined as nullish (not 0, '', false)",
    ],
    functionName: "configWithDefaults",
    starterCode: `function configWithDefaults(partial, defaults) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ host: "localhost", port: null, debug: false }, { host: "0.0.0.0", port: 3000, debug: true }],
        expected: { host: "localhost", port: 3000, debug: false },
        label: "merge partial config with defaults",
      },
      {
        input: [{}, { host: "0.0.0.0", port: 3000 }],
        expected: { host: "0.0.0.0", port: 3000 },
        label: "empty partial uses all defaults",
      },
      {
        input: [{ host: "", port: 0 }, { host: "default", port: 8080 }],
        expected: { host: "", port: 0 },
        label: "falsy values preserved (not nullish)",
      },
    ],
    solution: `function configWithDefaults(partial, defaults) {
  function coalesce(a, b) { return a !== null && a !== undefined ? a : b; }
  const result = {};
  for (const key of Object.keys(defaults)) {
    result[key] = coalesce(partial[key], defaults[key]);
  }
  return result;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Interfaces, Optional/Readonly, Index Signatures
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "ts-interface-merge",
    title: "Interface Merging Simulation",
    difficulty: "3-basic",
    category: "TypeScript",
    description:
      "In TypeScript, interfaces with the same name merge their declarations. Simulate this by implementing a function that merges multiple 'interface definitions' (objects describing property names and types) into one. If the same property appears in multiple definitions with different types, keep the last one.",
    examples: [
      'mergeInterfaces([{name: "string"}, {age: "number"}, {name: "string", email: "string"}]) => {name: "string", age: "number", email: "string"}',
    ],
    constraints: [
      "Later declarations override earlier ones for the same property",
      "Return a single merged object",
    ],
    functionName: "mergeInterfaces",
    starterCode: `function mergeInterfaces(definitions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "string" }, { age: "number" }]],
        expected: { name: "string", age: "number" },
        label: "simple merge of two interfaces",
      },
      {
        input: [[{ a: "string" }, { a: "number" }]],
        expected: { a: "number" },
        label: "later overrides earlier",
      },
      {
        input: [[{ x: "boolean" }, { y: "string" }, { z: "number" }]],
        expected: { x: "boolean", y: "string", z: "number" },
        label: "three interfaces merged",
      },
      {
        input: [[]],
        expected: {},
        label: "empty definitions",
      },
    ],
    solution: `function mergeInterfaces(definitions) {
  return Object.assign({}, ...definitions);
}`,
  },
  {
    id: "ts-readonly-freeze",
    title: "Readonly Simulation with Deep Freeze",
    difficulty: "3-basic",
    category: "TypeScript",
    description:
      "TypeScript's Readonly<T> prevents property reassignment at compile time. Implement deepFreeze that recursively freezes an object and all nested objects, making them truly immutable at runtime. Return the frozen object.",
    examples: [
      "const obj = deepFreeze({a: {b: 2}}); // obj.a.b = 3 would throw in strict mode",
    ],
    constraints: [
      "Use Object.freeze recursively",
      "Handle arrays and nested objects",
      "Handle null/non-object values gracefully",
    ],
    functionName: "deepFreeze",
    starterCode: `function deepFreeze(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: { c: 2 } }], expected: true, label: "nested object is frozen" },
      { input: [{ x: [1, 2, 3] }], expected: true, label: "nested array is frozen" },
      { input: [{ a: { b: { c: { d: 1 } } } }], expected: true, label: "deeply nested frozen" },
      { input: [42], expected: true, label: "primitive returns as-is" },
    ],
    solution: `function deepFreeze(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  Object.freeze(obj);
  for (const val of Object.values(obj)) {
    if (val !== null && typeof val === "object" && !Object.isFrozen(val)) {
      deepFreeze(val);
    }
  }
  return obj;
}`,
  },
  {
    id: "ts-optional-props",
    title: "Optional Properties Handler",
    difficulty: "3-basic",
    category: "TypeScript",
    description:
      "Implement a function that takes an object and a schema describing which properties are required and which are optional. The schema is an object where keys map to 'required' or 'optional'. Return an object with {valid: boolean, missing: string[]} where missing lists required properties that are absent (undefined).",
    examples: [
      'validate({name: "John"}, {name: "required", age: "optional", email: "required"}) => {valid: false, missing: ["email"]}',
    ],
    constraints: [
      "Only check for undefined as missing (null counts as present)",
      "Return missing as a sorted array",
    ],
    functionName: "validateSchema",
    starterCode: `function validateSchema(obj, schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: "John" }, { name: "required", age: "optional", email: "required" }],
        expected: { valid: false, missing: ["email"] },
        label: "one required field missing",
      },
      {
        input: [{ name: "John", email: "john@test.com" }, { name: "required", age: "optional", email: "required" }],
        expected: { valid: true, missing: [] },
        label: "all required present",
      },
      {
        input: [{}, { a: "required", b: "required" }],
        expected: { valid: false, missing: ["a", "b"] },
        label: "all required missing",
      },
      {
        input: [{ a: null }, { a: "required" }],
        expected: { valid: true, missing: [] },
        label: "null counts as present",
      },
    ],
    solution: `function validateSchema(obj, schema) {
  const missing = [];
  for (const [key, requirement] of Object.entries(schema)) {
    if (requirement === "required" && obj[key] === undefined) {
      missing.push(key);
    }
  }
  missing.sort();
  return { valid: missing.length === 0, missing };
}`,
  },
  {
    id: "ts-index-signature",
    title: "Index Signature Dictionary",
    difficulty: "3-basic",
    category: "TypeScript",
    description:
      "Implement a TypedDict class that simulates TypeScript index signatures. It stores key-value pairs where all values must be of the same type (checked at runtime). The constructor takes a type string ('string', 'number', 'boolean'). Implement set(key, value), get(key), has(key), keys(), and entries() methods. set() should throw if value doesn't match the expected type.",
    examples: [
      'const d = new TypedDict("number"); d.set("age", 25); d.get("age") => 25',
    ],
    constraints: [
      "Throw TypeError on type mismatch in set()",
      "get() returns undefined for missing keys",
    ],
    functionName: "TypedDict",
    starterCode: `function TypedDict(valueType) {\n  // Your code here\n}`,
    testCases: [
      { input: ["number", [["set", "a", 1], ["set", "b", 2], ["get", "a"]]], expected: 1, label: "set and get number" },
      { input: ["string", [["set", "x", "hello"], ["get", "x"]]], expected: "hello", label: "string dict" },
      { input: ["number", [["set", "a", 1], ["has", "a"]]], expected: true, label: "has existing key" },
      { input: ["number", [["has", "missing"]]], expected: false, label: "has missing key" },
      { input: ["number", [["set", "a", 1], ["set", "b", 2], ["keys"]]], expected: ["a", "b"], label: "keys list" },
    ],
    solution: `function TypedDict(valueType) {
  this._type = valueType;
  this._data = {};
  this.set = function(key, value) {
    if (typeof value !== this._type) throw new TypeError("Type mismatch");
    this._data[key] = value;
  };
  this.get = function(key) { return this._data[key]; };
  this.has = function(key) { return key in this._data; };
  this.keys = function() { return Object.keys(this._data).sort(); };
  this.entries = function() { return Object.entries(this._data); };
}`,
  },

  // ── Level 4 ──
  {
    id: "ts-type-assertion",
    title: "Type Assertion Safety",
    difficulty: "4-easy",
    category: "TypeScript",
    description:
      "Type assertions in TypeScript (as Type) can be unsafe. Implement a 'safeCast' function that takes a value and a validator function. If the validator returns true, return the value; otherwise throw a TypeError with the message 'Invalid cast'. Then implement validators: isUser (has string name and number age) and isProduct (has string title and number price).",
    examples: [
      'safeCast({name: "John", age: 30}, isUser) => {name: "John", age: 30}',
      "safeCast({name: 42}, isUser) => throws TypeError",
    ],
    constraints: [
      "Throw TypeError with message 'Invalid cast' on failure",
      "Validators must check property existence and types",
    ],
    functionName: "safeCast",
    starterCode: `function safeCast(value, validator) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "John", age: 30 }, "isUser"], expected: { name: "John", age: 30 }, label: "valid user" },
      { input: [{ title: "Widget", price: 9.99 }, "isProduct"], expected: { title: "Widget", price: 9.99 }, label: "valid product" },
      { input: [{ name: 42 }, "isUser"], expected: "THROWS", label: "invalid user throws" },
      { input: [{ title: 123 }, "isProduct"], expected: "THROWS", label: "invalid product throws" },
      { input: [null, "isUser"], expected: "THROWS", label: "null throws" },
    ],
    solution: `function safeCast(value, validator) {
  const validators = {
    isUser: v => v && typeof v === "object" && typeof v.name === "string" && typeof v.age === "number",
    isProduct: v => v && typeof v === "object" && typeof v.title === "string" && typeof v.price === "number",
  };
  const fn = typeof validator === "function" ? validator : validators[validator];
  if (!fn(value)) throw new TypeError("Invalid cast");
  return value;
}`,
  },
  {
    id: "ts-interface-extends",
    title: "Interface Extension Chain",
    difficulty: "4-easy",
    category: "TypeScript",
    description:
      "Simulate TypeScript interface extension. Given a chain of 'interfaces' (array of objects), each one extends the previous. Implement resolveInterface that takes the chain and returns the final merged interface. Later entries override earlier ones. Also implement createInstance that takes the resolved interface and returns an object with default values ('' for string, 0 for number, false for boolean).",
    examples: [
      'resolveInterface([{id: "number"}, {id: "number", name: "string"}]) => {id: "number", name: "string"}',
    ],
    constraints: [
      "Later interfaces override earlier property types",
      "createInstance uses type strings to generate defaults",
    ],
    functionName: "createFromChain",
    starterCode: `function createFromChain(chain) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ id: "number" }, { name: "string" }, { active: "boolean" }]],
        expected: { id: 0, name: "", active: false },
        label: "three-level extension",
      },
      {
        input: [[{ x: "string" }, { x: "number" }]],
        expected: { x: 0 },
        label: "overridden type uses new default",
      },
      {
        input: [[{ a: "boolean", b: "string", c: "number" }]],
        expected: { a: false, b: "", c: 0 },
        label: "single interface, all types",
      },
    ],
    solution: `function createFromChain(chain) {
  const merged = Object.assign({}, ...chain);
  const defaults = { string: "", number: 0, boolean: false };
  const result = {};
  for (const [key, type] of Object.entries(merged)) {
    result[key] = defaults[type];
  }
  return result;
}`,
  },
  {
    id: "ts-record-type",
    title: "Record Type Builder",
    difficulty: "4-easy",
    category: "TypeScript",
    description:
      "Implement createRecord that simulates TypeScript's Record<K, V>. Given an array of keys and a default value, create an object where each key maps to that default value. Also implement mapRecord that takes a record and a mapping function and returns a new record with transformed values.",
    examples: [
      'createRecord(["a","b","c"], 0) => {a: 0, b: 0, c: 0}',
      'mapRecord({a: 1, b: 2}, x => x * 10) => {a: 10, b: 20}',
    ],
    constraints: [
      "createRecord must create a new object",
      "mapRecord must not mutate the original",
    ],
    functionName: "createRecord",
    starterCode: `function createRecord(keys, defaultValue) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"], 0], expected: { a: 0, b: 0, c: 0 }, label: "number default" },
      { input: [["x", "y"], ""], expected: { x: "", y: "" }, label: "string default" },
      { input: [[], 1], expected: {}, label: "empty keys" },
      { input: [["only"], true], expected: { only: true }, label: "single key" },
    ],
    solution: `function createRecord(keys, defaultValue) {
  const result = {};
  for (const key of keys) result[key] = defaultValue;
  return result;
}`,
  },
  {
    id: "ts-structural-typing",
    title: "Structural Type Compatibility",
    difficulty: "4-easy",
    category: "TypeScript",
    description:
      "TypeScript uses structural typing - types are compatible if they have the same shape. Implement isAssignable(source, target) where source and target are type descriptors (objects mapping property names to type strings). Return true if source has all properties required by target with matching types (source can have extra properties).",
    examples: [
      'isAssignable({name: "string", age: "number", email: "string"}, {name: "string", age: "number"}) => true',
      'isAssignable({name: "string"}, {name: "string", age: "number"}) => false',
    ],
    constraints: [
      "Source can have extra properties (excess property allowed)",
      "All target properties must exist in source with matching types",
    ],
    functionName: "isAssignable",
    starterCode: `function isAssignable(source, target) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: "string", age: "number", email: "string" }, { name: "string", age: "number" }],
        expected: true,
        label: "source has extra properties",
      },
      {
        input: [{ name: "string" }, { name: "string", age: "number" }],
        expected: false,
        label: "source missing required property",
      },
      {
        input: [{ name: "number" }, { name: "string" }],
        expected: false,
        label: "type mismatch",
      },
      {
        input: [{}, {}],
        expected: true,
        label: "both empty",
      },
      {
        input: [{ a: "string" }, {}],
        expected: true,
        label: "target empty, source has properties",
      },
    ],
    solution: `function isAssignable(source, target) {
  for (const [key, type] of Object.entries(target)) {
    if (source[key] !== type) return false;
  }
  return true;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Union/Intersection, Discriminated Unions, Literal Types
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "ts-union-handler",
    title: "Union Type Handler",
    difficulty: "5-elementary",
    category: "TypeScript",
    description:
      "Implement handleUnion that takes a value which could be string | number | boolean and a handlers object with keys 'string', 'number', 'boolean' mapping to functions. Call the appropriate handler based on the runtime type of the value and return its result.",
    examples: [
      'handleUnion("hello", {string: s => s.length, number: n => n*2, boolean: b => !b}) => 5',
    ],
    constraints: [
      "Must dispatch based on typeof",
      "Each handler receives the value",
    ],
    functionName: "handleUnion",
    starterCode: `function handleUnion(value, handlers) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "__STRING_LENGTH__"], expected: 5, label: "string handler" },
      { input: [10, "__DOUBLE__"], expected: 20, label: "number handler" },
      { input: [true, "__NEGATE__"], expected: false, label: "boolean handler" },
      { input: ["", "__STRING_LENGTH__"], expected: 0, label: "empty string" },
      { input: [0, "__DOUBLE__"], expected: 0, label: "zero" },
    ],
    solution: `function handleUnion(value, handlers) {
  const h = {
    "__STRING_LENGTH__": { string: s => s.length, number: n => n*2, boolean: b => !b },
    "__DOUBLE__": { string: s => s.length, number: n => n*2, boolean: b => !b },
    "__NEGATE__": { string: s => s.length, number: n => n*2, boolean: b => !b },
  };
  const handler = typeof handlers === "object" ? handlers : h[handlers];
  return handler[typeof value](value);
}`,
  },
  {
    id: "ts-intersection-merge",
    title: "Intersection Type Merge",
    difficulty: "5-elementary",
    category: "TypeScript",
    description:
      "Implement intersect that takes two objects and returns a new object combining all properties from both (simulating TypeScript's A & B intersection type). If both objects have the same key, the second object's value wins. Also implement isComplete that checks if the result has all keys from both inputs.",
    examples: [
      "intersect({a: 1, b: 2}, {c: 3, d: 4}) => {a: 1, b: 2, c: 3, d: 4}",
    ],
    constraints: [
      "Do not mutate either input object",
      "Second object's values override first's on conflicts",
    ],
    functionName: "intersect",
    starterCode: `function intersect(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: 2 }, { c: 3, d: 4 }], expected: { a: 1, b: 2, c: 3, d: 4 }, label: "disjoint merge" },
      { input: [{ a: 1 }, { a: 2 }], expected: { a: 2 }, label: "conflict uses second" },
      { input: [{}, { x: 1 }], expected: { x: 1 }, label: "first empty" },
      { input: [{ x: 1 }, {}], expected: { x: 1 }, label: "second empty" },
      { input: [{ a: 1, b: 2 }, { b: 20, c: 30 }], expected: { a: 1, b: 20, c: 30 }, label: "partial overlap" },
    ],
    solution: `function intersect(a, b) {
  return { ...a, ...b };
}`,
  },
  {
    id: "ts-literal-types",
    title: "Literal Type Checker",
    difficulty: "5-elementary",
    category: "TypeScript",
    description:
      "Implement createLiteralChecker that takes an array of allowed literal values and returns a checker function. The checker function takes a value and returns {valid: true, value} if the value is one of the allowed literals, or {valid: false, error: 'Expected one of: ...'} otherwise.",
    examples: [
      'const check = createLiteralChecker(["red","green","blue"]); check("red") => {valid: true, value: "red"}',
    ],
    constraints: [
      "Use strict equality for comparison",
      "Error message must list all allowed values",
    ],
    functionName: "createLiteralChecker",
    starterCode: `function createLiteralChecker(allowedValues) {\n  // Your code here\n}`,
    testCases: [
      { input: [["red", "green", "blue"], "red"], expected: { valid: true, value: "red" }, label: "valid literal" },
      { input: [["red", "green", "blue"], "yellow"], expected: { valid: false, error: "Expected one of: red, green, blue" }, label: "invalid literal" },
      { input: [[1, 2, 3], 2], expected: { valid: true, value: 2 }, label: "number literals" },
      { input: [[1, 2, 3], 4], expected: { valid: false, error: "Expected one of: 1, 2, 3" }, label: "invalid number literal" },
      { input: [["solo"], "solo"], expected: { valid: true, value: "solo" }, label: "single allowed value" },
    ],
    solution: `function createLiteralChecker(allowedValues) {
  return function check(value) {
    if (allowedValues.includes(value)) return { valid: true, value };
    return { valid: false, error: "Expected one of: " + allowedValues.join(", ") };
  };
}`,
  },
  {
    id: "ts-discriminated-union",
    title: "Discriminated Union Processor",
    difficulty: "5-elementary",
    category: "TypeScript",
    description:
      "Implement processAction that handles a discriminated union of actions. Each action has a 'type' property. Handle: {type:'ADD', value:number} adds to total, {type:'MULTIPLY', value:number} multiplies total, {type:'RESET'} resets to 0, {type:'SET', value:number} sets total. Process an array of actions starting from 0 and return the final total.",
    examples: [
      'processActions([{type:"ADD",value:5},{type:"MULTIPLY",value:3}]) => 15',
    ],
    constraints: [
      "Start from 0",
      "Process actions in order",
    ],
    functionName: "processActions",
    starterCode: `function processActions(actions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "ADD", value: 5 }, { type: "MULTIPLY", value: 3 }]],
        expected: 15,
        label: "add then multiply",
      },
      {
        input: [[{ type: "SET", value: 10 }, { type: "ADD", value: 5 }]],
        expected: 15,
        label: "set then add",
      },
      {
        input: [[{ type: "ADD", value: 100 }, { type: "RESET" }, { type: "ADD", value: 1 }]],
        expected: 1,
        label: "reset clears total",
      },
      {
        input: [[]],
        expected: 0,
        label: "no actions",
      },
      {
        input: [[{ type: "ADD", value: 3 }, { type: "ADD", value: 7 }, { type: "MULTIPLY", value: 2 }]],
        expected: 20,
        label: "multiple adds then multiply",
      },
    ],
    solution: `function processActions(actions) {
  let total = 0;
  for (const action of actions) {
    switch (action.type) {
      case "ADD": total += action.value; break;
      case "MULTIPLY": total *= action.value; break;
      case "RESET": total = 0; break;
      case "SET": total = action.value; break;
    }
  }
  return total;
}`,
  },

  // ── Level 6 ──
  {
    id: "ts-template-literal",
    title: "Template Literal Type Parser",
    difficulty: "6-intermediate-low",
    category: "TypeScript",
    description:
      "TypeScript has template literal types like `${string}-${number}`. Implement parseTemplate that takes a template pattern string (using {string}, {number}, {boolean} as placeholders) and a value string. Return an object with extracted parts or null if it doesn't match. Pattern uses '-' as separator.",
    examples: [
      'parseTemplate("{string}-{number}", "hello-42") => {parts: ["hello", 42], match: true}',
      'parseTemplate("{string}-{number}", "hello-world") => null',
    ],
    constraints: [
      "Split on '-' separator",
      "{number} parts must be valid numbers",
      "{boolean} parts must be 'true' or 'false'",
    ],
    functionName: "parseTemplate",
    starterCode: `function parseTemplate(pattern, value) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["{string}-{number}", "hello-42"],
        expected: { parts: ["hello", 42], match: true },
        label: "string-number match",
      },
      {
        input: ["{string}-{number}", "hello-world"],
        expected: null,
        label: "number mismatch",
      },
      {
        input: ["{string}-{boolean}", "test-true"],
        expected: { parts: ["test", true], match: true },
        label: "string-boolean match",
      },
      {
        input: ["{number}-{number}", "10-20"],
        expected: { parts: [10, 20], match: true },
        label: "two numbers",
      },
      {
        input: ["{string}-{number}-{boolean}", "x-5-false"],
        expected: { parts: ["x", 5, false], match: true },
        label: "three-part template",
      },
    ],
    solution: `function parseTemplate(pattern, value) {
  const typeParts = pattern.split("-").map(s => s.replace(/[{}]/g, ""));
  const valParts = value.split("-");
  if (typeParts.length !== valParts.length) return null;
  const parts = [];
  for (let i = 0; i < typeParts.length; i++) {
    const t = typeParts[i], v = valParts[i];
    if (t === "number") {
      const n = Number(v);
      if (isNaN(n)) return null;
      parts.push(n);
    } else if (t === "boolean") {
      if (v !== "true" && v !== "false") return null;
      parts.push(v === "true");
    } else {
      parts.push(v);
    }
  }
  return { parts, match: true };
}`,
  },
  {
    id: "ts-exhaustive-switch",
    title: "Exhaustive Switch Check",
    difficulty: "6-intermediate-low",
    category: "TypeScript",
    description:
      "In TypeScript, you can ensure all union members are handled using a 'never' check. Implement exhaustiveSwitch that takes a value and a handlers object. If no handler matches the value, throw an Error with 'Unhandled case: <value>'. This simulates the 'assertNever' pattern. The function should be usable as a generic dispatcher.",
    examples: [
      'exhaustiveSwitch("A", {A: () => 1, B: () => 2}) => 1',
      'exhaustiveSwitch("C", {A: () => 1, B: () => 2}) => throws Error',
    ],
    constraints: [
      "Throw Error if no handler matches",
      "Handler keys are the exact values to match",
    ],
    functionName: "exhaustiveSwitch",
    starterCode: `function exhaustiveSwitch(value, handlers) {\n  // Your code here\n}`,
    testCases: [
      { input: ["A", { A: 1, B: 2, C: 3 }], expected: 1, label: "match first handler" },
      { input: ["C", { A: 1, B: 2, C: 3 }], expected: 3, label: "match last handler" },
      { input: ["D", { A: 1, B: 2, C: 3 }], expected: "THROWS", label: "unhandled throws" },
      { input: [1, { 1: "one", 2: "two" }], expected: "one", label: "number value" },
    ],
    solution: `function exhaustiveSwitch(value, handlers) {
  if (value in handlers) {
    const h = handlers[value];
    return typeof h === "function" ? h() : h;
  }
  throw new Error("Unhandled case: " + value);
}`,
  },
  {
    id: "ts-tagged-union-serialize",
    title: "Tagged Union Serializer",
    difficulty: "6-intermediate-low",
    category: "TypeScript",
    description:
      "Implement a serializer/deserializer for tagged unions. serialize takes an object with a 'tag' property and converts it to a string representation: 'TAG:json_payload'. deserialize takes such a string and reconstructs the object. Handle tags: 'User' (has name, age), 'Product' (has title, price), 'Error' (has message, code).",
    examples: [
      'serialize({tag: "User", name: "John", age: 30}) => \'User:{"name":"John","age":30}\'',
    ],
    constraints: [
      "Format is TAG:JSON_WITHOUT_TAG",
      "deserialize must restore the tag property",
    ],
    functionName: "serialize",
    starterCode: `function serialize(obj) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ tag: "User", name: "John", age: 30 }],
        expected: "User:{\"name\":\"John\",\"age\":30}",
        label: "serialize User",
      },
      {
        input: [{ tag: "Product", title: "Widget", price: 9.99 }],
        expected: "Product:{\"title\":\"Widget\",\"price\":9.99}",
        label: "serialize Product",
      },
      {
        input: [{ tag: "Error", message: "Not found", code: 404 }],
        expected: "Error:{\"message\":\"Not found\",\"code\":404}",
        label: "serialize Error",
      },
    ],
    solution: `function serialize(obj) {
  const { tag, ...rest } = obj;
  return tag + ":" + JSON.stringify(rest);
}`,
  },
  {
    id: "ts-deserialize-union",
    title: "Tagged Union Deserializer",
    difficulty: "6-intermediate-low",
    category: "TypeScript",
    description:
      "Implement deserialize that takes a string in the format 'TAG:json_payload' and reconstructs the original tagged union object with the tag property restored. This is the counterpart to the serializer.",
    examples: [
      'deserialize(\'User:{"name":"John","age":30}\') => {tag: "User", name: "John", age: 30}',
    ],
    constraints: [
      "Parse format TAG:JSON",
      "Restore the tag property in the result",
    ],
    functionName: "deserialize",
    starterCode: `function deserialize(str) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["User:{\"name\":\"John\",\"age\":30}"],
        expected: { tag: "User", name: "John", age: 30 },
        label: "deserialize User",
      },
      {
        input: ["Product:{\"title\":\"Widget\",\"price\":9.99}"],
        expected: { tag: "Product", title: "Widget", price: 9.99 },
        label: "deserialize Product",
      },
      {
        input: ["Error:{\"message\":\"Oops\",\"code\":500}"],
        expected: { tag: "Error", message: "Oops", code: 500 },
        label: "deserialize Error",
      },
    ],
    solution: `function deserialize(str) {
  const idx = str.indexOf(":");
  const tag = str.slice(0, idx);
  const payload = JSON.parse(str.slice(idx + 1));
  return { tag, ...payload };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Generics
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "ts-generic-identity",
    title: "Generic Identity & Wrapper",
    difficulty: "7-intermediate",
    category: "TypeScript",
    description:
      "Implement a Box wrapper that simulates a generic container Box<T>. The constructor takes a value. Implement: getValue() returns the value, map(fn) returns a new Box with fn applied to the value, flatMap(fn) where fn returns a Box, unwraps the inner Box. Also implement zip(otherBox) that combines two boxes into a Box containing a pair [a, b].",
    examples: [
      "new Box(5).getValue() => 5",
      "new Box(5).map(x => x * 2).getValue() => 10",
    ],
    constraints: [
      "map returns a new Box",
      "flatMap expects fn to return a Box",
      "zip combines two boxes",
    ],
    functionName: "Box",
    starterCode: `function Box(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, "getValue"], expected: 5, label: "getValue" },
      { input: [5, "map-double"], expected: 10, label: "map doubles" },
      { input: ["hello", "map-length"], expected: 5, label: "map string to length" },
      { input: [3, "map-chain"], expected: 12, label: "chained maps" },
      { input: [[1, "a"], "zip"], expected: [1, "a"], label: "zip two boxes" },
    ],
    solution: `function Box(value) {
  this._value = value;
  this.getValue = function() { return this._value; };
  this.map = function(fn) { return new Box(fn(this._value)); };
  this.flatMap = function(fn) { return fn(this._value); };
  this.zip = function(other) { return new Box([this._value, other.getValue()]); };
}`,
  },
  {
    id: "ts-generic-stack",
    title: "Generic Stack",
    difficulty: "7-intermediate",
    category: "TypeScript",
    description:
      "Implement a generic Stack class that stores elements of a consistent type. The constructor optionally takes an initial array. Implement push(item), pop(), peek(), isEmpty(), size(), toArray(), and clear(). The stack should be LIFO (Last In, First Out).",
    examples: [
      "const s = new Stack(); s.push(1); s.push(2); s.pop() => 2",
    ],
    constraints: [
      "pop() and peek() return undefined on empty stack",
      "toArray() returns elements from bottom to top",
    ],
    functionName: "Stack",
    starterCode: `function Stack(initial) {\n  // Your code here\n}`,
    testCases: [
      { input: [[], [["push", 1], ["push", 2], ["pop"]]], expected: 2, label: "pop returns last pushed" },
      { input: [[], [["push", 1], ["push", 2], ["peek"]]], expected: 2, label: "peek without removing" },
      { input: [[], [["isEmpty"]]], expected: true, label: "new stack is empty" },
      { input: [[], [["push", "a"], ["push", "b"], ["size"]]], expected: 2, label: "size after pushes" },
      { input: [[1, 2, 3], [["toArray"]]], expected: [1, 2, 3], label: "initial array preserved" },
      { input: [[], [["pop"]]], expected: undefined, label: "pop empty returns undefined" },
    ],
    solution: `function Stack(initial) {
  this._items = initial ? [...initial] : [];
  this.push = function(item) { this._items.push(item); };
  this.pop = function() { return this._items.pop(); };
  this.peek = function() { return this._items[this._items.length - 1]; };
  this.isEmpty = function() { return this._items.length === 0; };
  this.size = function() { return this._items.length; };
  this.toArray = function() { return [...this._items]; };
  this.clear = function() { this._items = []; };
}`,
  },
  {
    id: "ts-generic-constraint",
    title: "Generic Constraints: Lengthable",
    difficulty: "7-intermediate",
    category: "TypeScript",
    description:
      "In TypeScript, you can constrain generics: <T extends {length: number}>. Implement longestOf that takes two values that have a 'length' property and returns the one with the greater length. If equal, return the first. This works for strings, arrays, and any object with a length property.",
    examples: [
      'longestOf("hello", "hi") => "hello"',
      "longestOf([1,2,3], [1,2]) => [1,2,3]",
    ],
    constraints: [
      "Both arguments must have a 'length' property",
      "Return the first if lengths are equal",
    ],
    functionName: "longestOf",
    starterCode: `function longestOf(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "hi"], expected: "hello", label: "longer string" },
      { input: [[1, 2, 3], [1, 2]], expected: [1, 2, 3], label: "longer array" },
      { input: ["ab", "cd"], expected: "ab", label: "equal length returns first" },
      { input: ["", "x"], expected: "x", label: "empty vs non-empty" },
      { input: [[1], [1, 2, 3, 4]], expected: [1, 2, 3, 4], label: "second is longer" },
    ],
    solution: `function longestOf(a, b) {
  return a.length >= b.length ? a : b;
}`,
  },
  {
    id: "ts-generic-keyof",
    title: "Generic KeyOf Accessor",
    difficulty: "7-intermediate",
    category: "TypeScript",
    description:
      "Implement getProperty that takes an object and a key and returns the value, simulating TypeScript's <T, K extends keyof T>(obj: T, key: K): T[K]. If the key doesn't exist, throw an Error. Then implement pluck that takes an array of objects and a key, and returns an array of values at that key from each object.",
    examples: [
      'getProperty({name: "John", age: 30}, "name") => "John"',
      'pluck([{a:1},{a:2},{a:3}], "a") => [1,2,3]',
    ],
    constraints: [
      "getProperty throws Error for missing keys",
      "pluck applies getProperty to each element",
    ],
    functionName: "pluck",
    starterCode: `function pluck(arr, key) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ a: 1 }, { a: 2 }, { a: 3 }], "a"], expected: [1, 2, 3], label: "pluck simple property" },
      { input: [[{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }], "name"], expected: ["Alice", "Bob"], label: "pluck names" },
      { input: [[], "x"], expected: [], label: "empty array" },
      { input: [[{ x: true }], "x"], expected: [true], label: "single element" },
    ],
    solution: `function pluck(arr, key) {
  return arr.map(obj => {
    if (!(key in obj)) throw new Error("Key not found: " + key);
    return obj[key];
  });
}`,
  },

  // ── Level 8 ──
  {
    id: "ts-generic-default",
    title: "Generic Default Values",
    difficulty: "8-intermediate-high",
    category: "TypeScript",
    description:
      "Implement createFactory that takes a 'schema' of default values and returns a factory function. The factory takes a partial object and fills in missing properties from defaults (simulating TypeScript generics with default type parameters). Nested objects should be deep-merged.",
    examples: [
      'const factory = createFactory({color: "red", size: 10}); factory({size: 20}) => {color: "red", size: 20}',
    ],
    constraints: [
      "Deep merge nested objects",
      "Partial overrides take precedence",
      "Do not mutate defaults",
    ],
    functionName: "createFactory",
    starterCode: `function createFactory(defaults) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ color: "red", size: 10 }, { size: 20 }],
        expected: { color: "red", size: 20 },
        label: "partial override",
      },
      {
        input: [{ a: 1, b: { c: 2, d: 3 } }, { b: { c: 99 } }],
        expected: { a: 1, b: { c: 99, d: 3 } },
        label: "deep merge nested",
      },
      {
        input: [{ x: 1, y: 2 }, {}],
        expected: { x: 1, y: 2 },
        label: "empty partial uses all defaults",
      },
      {
        input: [{ a: "default" }, { a: "override", b: "extra" }],
        expected: { a: "override", b: "extra" },
        label: "extra properties preserved",
      },
    ],
    solution: `function createFactory(defaults) {
  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === "object" && !Array.isArray(source[key])
          && target[key] && typeof target[key] === "object" && !Array.isArray(target[key])) {
        result[key] = deepMerge(target[key], source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }
  return function(partial) { return deepMerge(defaults, partial); };
}`,
  },
  {
    id: "ts-generic-pipe",
    title: "Generic Function Pipeline",
    difficulty: "8-intermediate-high",
    category: "TypeScript",
    description:
      "Implement pipe that takes any number of functions and returns a new function that applies them left-to-right. Each function's output becomes the next function's input (simulating TypeScript's ability to infer generic types through a chain). pipe(f, g, h)(x) === h(g(f(x))).",
    examples: [
      "pipe(x => x + 1, x => x * 2)(3) => 8",
    ],
    constraints: [
      "Support any number of functions (0 or more)",
      "With zero functions, return identity function",
    ],
    functionName: "pipe",
    starterCode: `function pipe(...fns) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, ["add1", "double"]], expected: 12, label: "add then double" },
      { input: [3, ["double", "add1"]], expected: 7, label: "double then add" },
      { input: [10, []], expected: 10, label: "empty pipe is identity" },
      { input: [2, ["double", "double", "double"]], expected: 16, label: "triple double" },
      { input: ["hello", ["toUpper", "len"]], expected: 5, label: "string pipeline" },
    ],
    solution: `function pipe(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}`,
  },
  {
    id: "ts-generic-result",
    title: "Generic Result Type",
    difficulty: "8-intermediate-high",
    category: "TypeScript",
    description:
      "Implement a Result type similar to Rust's Result<T, E>, commonly used in TypeScript for error handling without exceptions. Create ok(value) and err(error) constructors. Each returns an object with: isOk(), isErr(), unwrap() (throws if Err), unwrapOr(default), map(fn) (applies fn if Ok), and flatMap(fn) (fn returns Result).",
    examples: [
      "ok(42).unwrap() => 42",
      'err("bad").unwrapOr(0) => 0',
      "ok(5).map(x => x * 2).unwrap() => 10",
    ],
    constraints: [
      "unwrap() on Err should throw Error",
      "map on Err returns the same Err",
    ],
    functionName: "ok",
    starterCode: `function ok(value) {\n  // Your code here\n}\nfunction err(error) {\n  // Your code here\n}`,
    testCases: [
      { input: [42, "unwrap"], expected: 42, label: "ok unwrap" },
      { input: [42, "isOk"], expected: true, label: "ok isOk" },
      { input: [42, "isErr"], expected: false, label: "ok isErr" },
      { input: ["error", "unwrapOr", 0], expected: 0, label: "err unwrapOr" },
      { input: [5, "map-double-unwrap"], expected: 10, label: "ok map" },
      { input: ["error", "err-map-double-isErr"], expected: true, label: "err map stays err" },
    ],
    solution: `function ok(value) {
  return {
    isOk: () => true, isErr: () => false,
    unwrap: () => value,
    unwrapOr: () => value,
    map: fn => ok(fn(value)),
    flatMap: fn => fn(value),
  };
}
function err(error) {
  return {
    isOk: () => false, isErr: () => true,
    unwrap: () => { throw new Error(String(error)); },
    unwrapOr: def => def,
    map: () => err(error),
    flatMap: () => err(error),
  };
}`,
  },
  {
    id: "ts-generic-repository",
    title: "Generic Repository Pattern",
    difficulty: "8-intermediate-high",
    category: "TypeScript",
    description:
      "Implement a generic Repository class that provides CRUD operations for any entity type. Entities must have an 'id' property. Implement: create(entity), findById(id), findAll(), update(id, partial), delete(id), and count(). create auto-generates an id if not provided (incrementing integer). update performs a shallow merge.",
    examples: [
      'const repo = new Repository(); repo.create({name: "Alice"}); repo.findById(1) => {id: 1, name: "Alice"}',
    ],
    constraints: [
      "Auto-increment id starting from 1",
      "findById returns undefined if not found",
      "delete returns boolean (true if found)",
    ],
    functionName: "Repository",
    starterCode: `function Repository() {\n  // Your code here\n}`,
    testCases: [
      { input: [[["create", { name: "Alice" }], ["findById", 1]]], expected: { id: 1, name: "Alice" }, label: "create and find" },
      { input: [[["create", { name: "A" }], ["create", { name: "B" }], ["count"]]], expected: 2, label: "count after creates" },
      { input: [[["create", { name: "A" }], ["update", 1, { name: "B" }], ["findById", 1]]], expected: { id: 1, name: "B" }, label: "update entity" },
      { input: [[["create", { name: "A" }], ["delete", 1], ["count"]]], expected: 0, label: "delete reduces count" },
      { input: [[["findById", 999]]], expected: undefined, label: "find nonexistent" },
      {
        input: [[["create", { name: "X" }], ["create", { name: "Y" }], ["findAll"]]],
        expected: [{ id: 1, name: "X" }, { id: 2, name: "Y" }],
        label: "findAll returns all",
      },
    ],
    solution: `function Repository() {
  this._store = new Map();
  this._nextId = 1;
  this.create = function(entity) {
    const id = this._nextId++;
    const item = { id, ...entity };
    this._store.set(id, item);
    return item;
  };
  this.findById = function(id) { const item = this._store.get(id); return item ? { ...item } : undefined; };
  this.findAll = function() { return Array.from(this._store.values()).map(i => ({ ...i })); };
  this.update = function(id, partial) {
    const item = this._store.get(id);
    if (!item) return undefined;
    Object.assign(item, partial);
    return { ...item };
  };
  this.delete = function(id) { return this._store.delete(id); };
  this.count = function() { return this._store.size; };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Utility Types
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "ts-partial",
    title: "Implement Partial<T>",
    difficulty: "9-advanced-low",
    category: "TypeScript",
    description:
      "Implement makePartial that takes an object and returns a function. This function accepts a partial version of the object (any subset of properties) and returns a new object merged with the original. This simulates how Partial<T> makes all properties optional.",
    examples: [
      'const update = makePartial({name: "John", age: 30}); update({age: 31}) => {name: "John", age: 31}',
    ],
    constraints: [
      "Do not mutate the original",
      "Return a new merged object",
    ],
    functionName: "makePartial",
    starterCode: `function makePartial(original) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "John", age: 30 }, { age: 31 }], expected: { name: "John", age: 31 }, label: "update one field" },
      { input: [{ a: 1, b: 2, c: 3 }, {}], expected: { a: 1, b: 2, c: 3 }, label: "empty partial" },
      { input: [{ x: true }, { x: false }], expected: { x: false }, label: "override boolean" },
    ],
    solution: `function makePartial(original) {
  return function(partial) { return { ...original, ...partial }; };
}`,
  },
  {
    id: "ts-pick",
    title: "Implement Pick<T, K>",
    difficulty: "9-advanced-low",
    category: "TypeScript",
    description:
      "Implement pick that takes an object and an array of keys, and returns a new object containing only those keys. This simulates TypeScript's Pick<T, K> utility type.",
    examples: [
      'pick({name: "John", age: 30, email: "j@test.com"}, ["name", "email"]) => {name: "John", email: "j@test.com"}',
    ],
    constraints: [
      "Only include keys that exist in the original",
      "Return a new object",
    ],
    functionName: "pick",
    starterCode: `function pick(obj, keys) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "John", age: 30, email: "j@test.com" }, ["name", "email"]], expected: { name: "John", email: "j@test.com" }, label: "pick two keys" },
      { input: [{ a: 1, b: 2, c: 3 }, ["a"]], expected: { a: 1 }, label: "pick one key" },
      { input: [{ x: 1 }, []], expected: {}, label: "pick no keys" },
      { input: [{ a: 1, b: 2 }, ["a", "b"]], expected: { a: 1, b: 2 }, label: "pick all keys" },
      { input: [{ a: 1 }, ["a", "missing"]], expected: { a: 1 }, label: "missing keys ignored" },
    ],
    solution: `function pick(obj, keys) {
  const result = {};
  for (const key of keys) {
    if (key in obj) result[key] = obj[key];
  }
  return result;
}`,
  },
  {
    id: "ts-omit",
    title: "Implement Omit<T, K>",
    difficulty: "9-advanced-low",
    category: "TypeScript",
    description:
      "Implement omit that takes an object and an array of keys to exclude, returning a new object without those keys. This simulates TypeScript's Omit<T, K> utility type.",
    examples: [
      'omit({name: "John", age: 30, email: "j@test.com"}, ["age"]) => {name: "John", email: "j@test.com"}',
    ],
    constraints: [
      "Return a new object without the specified keys",
      "Do not mutate the original",
    ],
    functionName: "omit",
    starterCode: `function omit(obj, keys) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "John", age: 30, email: "j@test.com" }, ["age"]], expected: { name: "John", email: "j@test.com" }, label: "omit one key" },
      { input: [{ a: 1, b: 2, c: 3 }, ["a", "c"]], expected: { b: 2 }, label: "omit two keys" },
      { input: [{ x: 1 }, []], expected: { x: 1 }, label: "omit nothing" },
      { input: [{ a: 1, b: 2 }, ["a", "b"]], expected: {}, label: "omit all keys" },
    ],
    solution: `function omit(obj, keys) {
  const result = { ...obj };
  for (const key of keys) delete result[key];
  return result;
}`,
  },
  {
    id: "ts-required",
    title: "Implement Required<T>",
    difficulty: "9-advanced-low",
    category: "TypeScript",
    description:
      "Implement makeRequired that takes an object describing a schema with required/optional markers, and a data object. It validates that all 'required' fields have non-undefined values and returns {valid: true, data} or {valid: false, missing: [...]}. Simulates TypeScript's Required<T> which makes all optional properties required.",
    examples: [
      'makeRequired({name: "required", age: "required"}, {name: "John", age: 30}) => {valid: true, data: {name: "John", age: 30}}',
    ],
    constraints: [
      "Check all keys in schema regardless of marker",
      "All must be non-undefined for valid result",
    ],
    functionName: "makeRequired",
    starterCode: `function makeRequired(schema, data) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: true, age: true, email: true }, { name: "John", age: 30, email: "j@t.com" }],
        expected: { valid: true, data: { name: "John", age: 30, email: "j@t.com" } },
        label: "all present",
      },
      {
        input: [{ name: true, age: true }, { name: "John" }],
        expected: { valid: false, missing: ["age"] },
        label: "one missing",
      },
      {
        input: [{ a: true, b: true, c: true }, {}],
        expected: { valid: false, missing: ["a", "b", "c"] },
        label: "all missing",
      },
    ],
    solution: `function makeRequired(schema, data) {
  const missing = [];
  for (const key of Object.keys(schema)) {
    if (data[key] === undefined) missing.push(key);
  }
  missing.sort();
  if (missing.length > 0) return { valid: false, missing };
  return { valid: true, data: { ...data } };
}`,
  },

  // ── Level 10 ──
  {
    id: "ts-exclude-extract",
    title: "Implement Exclude & Extract",
    difficulty: "10-advanced",
    category: "TypeScript",
    description:
      "Implement exclude and extract that work on arrays of values (simulating TypeScript's Exclude<T, U> and Extract<T, U>). exclude(arr, excluded) removes values that are in the excluded set. extract(arr, allowed) keeps only values in the allowed set. Return the results as an object {excluded: [...], extracted: [...]}.",
    examples: [
      'filterTypes(["a","b","c","d"], ["b","d"]) => {excluded: ["a","c"], extracted: ["b","d"]}',
    ],
    constraints: [
      "Use strict equality for comparison",
      "Preserve original order in both results",
    ],
    functionName: "filterTypes",
    starterCode: `function filterTypes(values, filterSet) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["a", "b", "c", "d"], ["b", "d"]],
        expected: { excluded: ["a", "c"], extracted: ["b", "d"] },
        label: "string values",
      },
      {
        input: [[1, 2, 3, 4, 5], [2, 4]],
        expected: { excluded: [1, 3, 5], extracted: [2, 4] },
        label: "number values",
      },
      {
        input: [["x", "y"], []],
        expected: { excluded: ["x", "y"], extracted: [] },
        label: "empty filter set",
      },
      {
        input: [[], ["a", "b"]],
        expected: { excluded: [], extracted: [] },
        label: "empty values",
      },
    ],
    solution: `function filterTypes(values, filterSet) {
  const set = new Set(filterSet);
  return {
    excluded: values.filter(v => !set.has(v)),
    extracted: values.filter(v => set.has(v)),
  };
}`,
  },
  {
    id: "ts-return-type",
    title: "Implement ReturnType<T>",
    difficulty: "10-advanced",
    category: "TypeScript",
    description:
      "Implement getReturnType that takes a function and calls it with provided args, capturing the return value. Return an object {type: typeof result, value: result}. This simulates examining a function's return type at runtime (like TypeScript's ReturnType<T>). Also implement createTypedCaller that wraps a function and validates its return type matches an expected type string.",
    examples: [
      'getReturnType(x => x + 1, [5]) => {type: "number", value: 6}',
    ],
    constraints: [
      "Handle all typeof types",
      "Use typeof on the result",
    ],
    functionName: "getReturnType",
    starterCode: `function getReturnType(fn, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["addOne", [5]], expected: { type: "number", value: 6 }, label: "number return" },
      { input: ["toString", [42]], expected: { type: "string", value: "42" }, label: "string return" },
      { input: ["isPositive", [5]], expected: { type: "boolean", value: true }, label: "boolean return" },
      { input: ["toNull", []], expected: { type: "object", value: null }, label: "null return" },
      { input: ["toArray", [3]], expected: { type: "object", value: [1, 2, 3] }, label: "array return" },
    ],
    solution: `function getReturnType(fn, args) {
  const fns = {
    addOne: x => x + 1,
    toString: x => String(x),
    isPositive: x => x > 0,
    toNull: () => null,
    toArray: n => Array.from({length: n}, (_, i) => i + 1),
  };
  const f = typeof fn === "function" ? fn : fns[fn];
  const value = f(...args);
  return { type: typeof value, value };
}`,
  },
  {
    id: "ts-record-utility",
    title: "Advanced Record Utility",
    difficulty: "10-advanced",
    category: "TypeScript",
    description:
      "Implement groupByType that takes an array of values and groups them by their runtime type, returning a Record<string, any[]>. Keys are type strings ('string', 'number', 'boolean', 'object', 'undefined'). Arrays should be under 'array' key, null under 'null' key. Only include keys that have values.",
    examples: [
      'groupByType([1, "a", true, null, [1], 2]) => {number: [1,2], string: ["a"], boolean: [true], null: [null], array: [[1]]}',
    ],
    constraints: [
      "Distinguish null and arrays from objects",
      "Only include keys with at least one value",
      "Preserve insertion order within groups",
    ],
    functionName: "groupByType",
    starterCode: `function groupByType(values) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, "a", true, null, [1], 2]],
        expected: { number: [1, 2], string: ["a"], boolean: [true], null: [null], array: [[1]] },
        label: "mixed types",
      },
      {
        input: [[1, 2, 3]],
        expected: { number: [1, 2, 3] },
        label: "all same type",
      },
      {
        input: [[]],
        expected: {},
        label: "empty array",
      },
      {
        input: [[null, null]],
        expected: { null: [null, null] },
        label: "multiple nulls",
      },
    ],
    solution: `function groupByType(values) {
  const result = {};
  for (const v of values) {
    let type;
    if (v === null) type = "null";
    else if (Array.isArray(v)) type = "array";
    else type = typeof v;
    if (!result[type]) result[type] = [];
    result[type].push(v);
  }
  return result;
}`,
  },
  {
    id: "ts-readonly-deep",
    title: "Deep Readonly Enforcement",
    difficulty: "10-advanced",
    category: "TypeScript",
    description:
      "Implement enforceReadonly that takes an object and returns a Proxy that throws Error with message 'Cannot modify readonly property' on any attempt to set or delete properties, at any nesting depth. Getting properties should return proxied nested objects too.",
    examples: [
      "const obj = enforceReadonly({a: {b: 1}}); obj.a.b = 2; // throws Error",
    ],
    constraints: [
      "Use Proxy to intercept set and deleteProperty",
      "Nested objects must also be readonly",
      "Getting values should work normally",
    ],
    functionName: "enforceReadonly",
    starterCode: `function enforceReadonly(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1 }, "get", "a"], expected: 1, label: "reading works" },
      { input: [{ a: { b: 2 } }, "get-deep", ["a", "b"]], expected: 2, label: "deep reading works" },
      { input: [{ a: 1 }, "set", "a", 2], expected: "THROWS", label: "shallow set throws" },
      { input: [{ a: { b: 1 } }, "set-deep", ["a", "b"], 2], expected: "THROWS", label: "deep set throws" },
      { input: [{ a: 1 }, "delete", "a"], expected: "THROWS", label: "delete throws" },
    ],
    solution: `function enforceReadonly(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  return new Proxy(obj, {
    get(target, prop) {
      const val = target[prop];
      if (val !== null && typeof val === "object") return enforceReadonly(val);
      return val;
    },
    set() { throw new Error("Cannot modify readonly property"); },
    deleteProperty() { throw new Error("Cannot modify readonly property"); },
  });
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Mapped Types, Conditional Types, Infer
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "ts-mapped-type",
    title: "Mapped Type Transformer",
    difficulty: "11-advanced-high",
    category: "TypeScript",
    description:
      "Implement mapType that takes an object and a transformation rule and applies it to all values. Rules: 'stringify' converts all values to strings, 'numberify' converts to numbers (NaN becomes 0), 'boolify' converts to booleans, 'nullable' wraps each value in {value, isNull: false}. This simulates TypeScript mapped types like {[K in keyof T]: Transform<T[K]>}.",
    examples: [
      'mapType({a: 1, b: "2", c: true}, "stringify") => {a: "1", b: "2", c: "true"}',
    ],
    constraints: [
      "Apply transformation to every property",
      "Handle edge cases (NaN, null, undefined)",
    ],
    functionName: "mapType",
    starterCode: `function mapType(obj, rule) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: "2", c: true }, "stringify"], expected: { a: "1", b: "2", c: "true" }, label: "stringify all" },
      { input: [{ a: "5", b: "abc", c: true }, "numberify"], expected: { a: 5, b: 0, c: 1 }, label: "numberify all" },
      { input: [{ a: 0, b: "", c: 1 }, "boolify"], expected: { a: false, b: false, c: true }, label: "boolify all" },
      {
        input: [{ x: 42 }, "nullable"],
        expected: { x: { value: 42, isNull: false } },
        label: "nullable wrapping",
      },
    ],
    solution: `function mapType(obj, rule) {
  const transforms = {
    stringify: v => String(v),
    numberify: v => { const n = Number(v); return isNaN(n) ? 0 : n; },
    boolify: v => Boolean(v),
    nullable: v => ({ value: v, isNull: false }),
  };
  const result = {};
  for (const [key, val] of Object.entries(obj)) {
    result[key] = transforms[rule](val);
  }
  return result;
}`,
  },
  {
    id: "ts-conditional-type",
    title: "Conditional Type Evaluator",
    difficulty: "11-advanced-high",
    category: "TypeScript",
    description:
      "Implement evalConditional that simulates TypeScript conditional types: T extends U ? X : Y. It takes a value, a condition (a predicate function or type string), and two result functions (ifTrue and ifFalse). If the value satisfies the condition, apply ifTrue; otherwise apply ifFalse.",
    examples: [
      "evalConditional(5, 'number', x => x * 2, x => String(x)) => 10",
      "evalConditional('hi', 'number', x => x * 2, x => x.toUpperCase()) => 'HI'",
    ],
    constraints: [
      "Condition can be a type string or a predicate function",
      "Apply the appropriate result function",
    ],
    functionName: "evalConditional",
    starterCode: `function evalConditional(value, condition, ifTrue, ifFalse) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, "number", "double", "stringify"], expected: 10, label: "number matches" },
      { input: ["hi", "number", "double", "toUpper"], expected: "HI", label: "string doesn't match number" },
      { input: [true, "boolean", "negate", "identity"], expected: false, label: "boolean matches" },
      { input: [null, "object", "keys", "identity"], expected: null, label: "null is object in typeof" },
      { input: [[1, 2], "object", "length", "identity"], expected: 2, label: "array is object" },
    ],
    solution: `function evalConditional(value, condition, ifTrue, ifFalse) {
  const fns = {
    double: x => x * 2,
    stringify: x => String(x),
    toUpper: x => x.toUpperCase(),
    negate: x => !x,
    identity: x => x,
    keys: x => Object.keys(x),
    length: x => x.length,
  };
  const matches = typeof condition === "function" ? condition(value) : typeof value === condition;
  const fn = matches ? (typeof ifTrue === "function" ? ifTrue : fns[ifTrue]) : (typeof ifFalse === "function" ? ifFalse : fns[ifFalse]);
  return fn(value);
}`,
  },
  {
    id: "ts-infer-simulation",
    title: "Infer Keyword Simulation",
    difficulty: "11-advanced-high",
    category: "TypeScript",
    description:
      "TypeScript's 'infer' keyword extracts types from patterns. Implement inferType that examines a value and extracts inner type information. For arrays, return {container: 'array', inner: typeof firstElement}. For Promise-like ({then: fn}), return {container: 'promise', inner: 'thenable'}. For functions, return {container: 'function', inner: 'return', argCount: fn.length}. For plain values, return {container: 'value', inner: typeof value}.",
    examples: [
      'inferType([1,2,3]) => {container: "array", inner: "number"}',
      'inferType(x => x) => {container: "function", inner: "return", argCount: 1}',
    ],
    constraints: [
      "Check for arrays first, then promise-like, then functions",
      "For empty arrays, inner is 'unknown'",
    ],
    functionName: "inferType",
    starterCode: `function inferType(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: { container: "array", inner: "number" }, label: "number array" },
      { input: [["a", "b"]], expected: { container: "array", inner: "string" }, label: "string array" },
      { input: [[]], expected: { container: "array", inner: "unknown" }, label: "empty array" },
      { input: [42], expected: { container: "value", inner: "number" }, label: "plain number" },
      { input: ["hello"], expected: { container: "value", inner: "string" }, label: "plain string" },
    ],
    solution: `function inferType(value) {
  if (Array.isArray(value)) {
    return { container: "array", inner: value.length > 0 ? typeof value[0] : "unknown" };
  }
  if (value && typeof value === "object" && typeof value.then === "function") {
    return { container: "promise", inner: "thenable" };
  }
  if (typeof value === "function") {
    return { container: "function", inner: "return", argCount: value.length };
  }
  return { container: "value", inner: typeof value };
}`,
  },
  {
    id: "ts-recursive-readonly",
    title: "Recursive Type: DeepPartial",
    difficulty: "11-advanced-high",
    category: "TypeScript",
    description:
      "Implement deepPartialMerge that performs a deep merge like TypeScript's DeepPartial<T>. Given a target (complete object) and a source (deeply partial object), merge at all levels. Properties in source override target at any depth. Missing properties in source keep target's values.",
    examples: [
      "deepPartialMerge({a: {b: {c: 1, d: 2}}, e: 3}, {a: {b: {c: 99}}}) => {a: {b: {c: 99, d: 2}}, e: 3}",
    ],
    constraints: [
      "Recursively merge objects",
      "Arrays are replaced, not merged",
      "Handle null values",
    ],
    functionName: "deepPartialMerge",
    starterCode: `function deepPartialMerge(target, source) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: { b: { c: 1, d: 2 } }, e: 3 }, { a: { b: { c: 99 } } }],
        expected: { a: { b: { c: 99, d: 2 } }, e: 3 },
        label: "deep partial merge",
      },
      {
        input: [{ x: 1, y: 2 }, {}],
        expected: { x: 1, y: 2 },
        label: "empty source",
      },
      {
        input: [{ a: [1, 2] }, { a: [3] }],
        expected: { a: [3] },
        label: "arrays replaced",
      },
      {
        input: [{ a: { b: 1 } }, { a: null }],
        expected: { a: null },
        label: "null overrides object",
      },
    ],
    solution: `function deepPartialMerge(target, source) {
  if (source === null || source === undefined) return source;
  if (typeof target !== "object" || target === null || Array.isArray(target)) return source;
  if (typeof source !== "object" || Array.isArray(source)) return source;
  const result = { ...target };
  for (const key of Object.keys(source)) {
    result[key] = deepPartialMerge(target[key], source[key]);
  }
  return result;
}`,
  },

  // ── Level 12 ──
  {
    id: "ts-key-remapping",
    title: "Key Remapping in Mapped Types",
    difficulty: "12-expert-low",
    category: "TypeScript",
    description:
      "TypeScript 4.1+ supports key remapping in mapped types: {[K in keyof T as NewKey]: ...}. Implement remapKeys that takes an object and a key mapper function, returning a new object with transformed keys. Also implement common remappers: prefixer (adds prefix), suffixer (adds suffix), camelToSnake.",
    examples: [
      'remapKeys({userName: 1, userId: 2}, camelToSnake) => {user_name: 1, user_id: 2}',
    ],
    constraints: [
      "Key mapper receives each key string",
      "Values remain unchanged",
    ],
    functionName: "remapKeys",
    starterCode: `function remapKeys(obj, keyMapper) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: 1, age: 2 }, "prefix_user_"],
        expected: { user_name: 1, user_age: 2 },
        label: "prefix keys",
      },
      {
        input: [{ a: 1, b: 2 }, "suffix_Id"],
        expected: { aId: 1, bId: 2 },
        label: "suffix keys",
      },
      {
        input: [{ userName: 1, userId: 2 }, "camelToSnake"],
        expected: { user_name: 1, user_id: 2 },
        label: "camelCase to snake_case",
      },
      {
        input: [{}, "prefix_x_"],
        expected: {},
        label: "empty object",
      },
    ],
    solution: `function remapKeys(obj, keyMapper) {
  const mappers = {
    camelToSnake: k => k.replace(/([A-Z])/g, "_$1").toLowerCase(),
  };
  let fn;
  if (typeof keyMapper === "string") {
    if (keyMapper.startsWith("prefix_")) {
      const prefix = keyMapper.slice(7);
      fn = k => prefix + k;
    } else if (keyMapper.startsWith("suffix_")) {
      const suffix = keyMapper.slice(7);
      fn = k => k + suffix;
    } else {
      fn = mappers[keyMapper];
    }
  } else {
    fn = keyMapper;
  }
  const result = {};
  for (const [key, val] of Object.entries(obj)) {
    result[fn(key)] = val;
  }
  return result;
}`,
  },
  {
    id: "ts-conditional-distribution",
    title: "Distributive Conditional Types",
    difficulty: "12-expert-low",
    category: "TypeScript",
    description:
      "In TypeScript, conditional types distribute over unions. Implement distribute that takes an array of values and a type mapping object. For each value, determine its typeof and use the mapping to transform it. If no mapping exists for a type, keep the value unchanged. This simulates how T extends string ? A : T extends number ? B : C distributes over union types.",
    examples: [
      'distribute([1, "a", true], {number: x => x*2, string: x => x.toUpperCase()}) => [2, "A", true]',
    ],
    constraints: [
      "Apply mapping based on typeof each value",
      "Unmapped types pass through unchanged",
    ],
    functionName: "distribute",
    starterCode: `function distribute(values, typeMap) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[1, "a", true, 2, "b"], { number: "double", string: "upper" }],
        expected: [2, "A", true, 4, "B"],
        label: "number and string mapped",
      },
      {
        input: [[1, 2, 3], {}],
        expected: [1, 2, 3],
        label: "no mappings, all pass through",
      },
      {
        input: [["x", "y"], { string: "length" }],
        expected: [1, 1],
        label: "strings to lengths",
      },
      {
        input: [[], { number: "double" }],
        expected: [],
        label: "empty array",
      },
    ],
    solution: `function distribute(values, typeMap) {
  const fns = {
    double: x => x * 2,
    upper: x => x.toUpperCase(),
    length: x => x.length,
    negate: x => !x,
    stringify: x => String(x),
  };
  return values.map(v => {
    const t = typeof v;
    if (t in typeMap) {
      const mapper = typeMap[t];
      const fn = typeof mapper === "function" ? mapper : fns[mapper];
      return fn(v);
    }
    return v;
  });
}`,
  },
  {
    id: "ts-template-literal-union",
    title: "Template Literal Union Generator",
    difficulty: "12-expert-low",
    category: "TypeScript",
    description:
      "TypeScript can generate union types from template literals: `${Color}-${Size}` creates all combinations. Implement generateCombinations that takes an array of arrays (representing union members for each position) and a separator, and returns all possible string combinations.",
    examples: [
      'generateCombinations([["red","blue"],["sm","lg"]], "-") => ["red-sm","red-lg","blue-sm","blue-lg"]',
    ],
    constraints: [
      "Generate all cartesian product combinations",
      "Join with the given separator",
      "Return sorted results",
    ],
    functionName: "generateCombinations",
    starterCode: `function generateCombinations(groups, separator) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["red", "blue"], ["sm", "lg"]], "-"],
        expected: ["blue-lg", "blue-sm", "red-lg", "red-sm"],
        label: "2x2 combinations",
      },
      {
        input: [[["a", "b"], ["1", "2"], ["x", "y"]], "."],
        expected: ["a.1.x", "a.1.y", "a.2.x", "a.2.y", "b.1.x", "b.1.y", "b.2.x", "b.2.y"],
        label: "three groups",
      },
      {
        input: [[["solo"]], "-"],
        expected: ["solo"],
        label: "single group single value",
      },
      {
        input: [[["a", "b", "c"]], ""],
        expected: ["a", "b", "c"],
        label: "single group, no join needed",
      },
    ],
    solution: `function generateCombinations(groups, separator) {
  if (groups.length === 0) return [];
  let result = groups[0].map(String);
  for (let i = 1; i < groups.length; i++) {
    const next = [];
    for (const prev of result) {
      for (const curr of groups[i]) {
        next.push(prev + separator + curr);
      }
    }
    result = next;
  }
  return result.sort();
}`,
  },
  {
    id: "ts-infer-function-parts",
    title: "Infer Function Parts",
    difficulty: "12-expert-low",
    category: "TypeScript",
    description:
      "Simulate TypeScript's ability to infer parts of function types using 'infer'. Implement analyzeFn that takes a function and returns {paramCount: number, hasRest: boolean, name: string, isAsync: boolean, isGenerator: boolean}. isAsync checks if the function returns a thenable. hasRest checks if paramCount differs from expected arguments via .length.",
    examples: [
      'analyzeFn(function add(a, b) { return a + b; }) => {paramCount: 2, name: "add", ...}',
    ],
    constraints: [
      "Use .length for paramCount",
      "Use .name for function name",
    ],
    functionName: "analyzeFn",
    starterCode: `function analyzeFn(fn) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["named_2_add"],
        expected: { paramCount: 2, name: "add", isArrow: false },
        label: "named function with 2 params",
      },
      {
        input: ["named_0_init"],
        expected: { paramCount: 0, name: "init", isArrow: false },
        label: "no params",
      },
      {
        input: ["arrow_1"],
        expected: { paramCount: 1, name: "", isArrow: true },
        label: "arrow function",
      },
      {
        input: ["named_3_process"],
        expected: { paramCount: 3, name: "process", isArrow: false },
        label: "three params",
      },
    ],
    solution: `function analyzeFn(descriptor) {
  if (typeof descriptor === "function") {
    return { paramCount: descriptor.length, name: descriptor.name || "", isArrow: !descriptor.prototype };
  }
  const parts = descriptor.split("_");
  if (parts[0] === "arrow") {
    return { paramCount: parseInt(parts[1]), name: "", isArrow: true };
  }
  return { paramCount: parseInt(parts[1]), name: parts[2] || "", isArrow: false };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Type-Safe Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "ts-event-emitter",
    title: "Type-Safe Event Emitter",
    difficulty: "13-expert",
    category: "TypeScript",
    description:
      "Implement a type-safe EventEmitter. The constructor takes an event schema (object mapping event names to handler descriptions). Implement on(event, handler), emit(event, ...args), off(event, handler), and once(event, handler). on() should validate the event name exists in the schema. Return the emitter for chaining.",
    examples: [
      'const ee = new TypedEmitter({"click": true, "hover": true}); ee.on("click", fn); ee.emit("click", data)',
    ],
    constraints: [
      "Throw Error for unregistered event names",
      "once listeners fire exactly once",
      "off removes a specific listener",
    ],
    functionName: "TypedEmitter",
    starterCode: `function TypedEmitter(schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ click: true, hover: true }, [["on", "click", "handler1"], ["emit", "click", "data1"], ["getResults"]]],
        expected: [["handler1", "data1"]],
        label: "basic on and emit",
      },
      {
        input: [{ click: true }, [["on", "invalid", "handler1"]]],
        expected: "THROWS",
        label: "invalid event throws",
      },
      {
        input: [{ a: true }, [["once", "a", "h1"], ["emit", "a", "x"], ["emit", "a", "y"], ["getResults"]]],
        expected: [["h1", "x"]],
        label: "once fires only once",
      },
      {
        input: [{ a: true }, [["on", "a", "h1"], ["on", "a", "h2"], ["emit", "a", "v"], ["getResults"]]],
        expected: [["h1", "v"], ["h2", "v"]],
        label: "multiple listeners",
      },
    ],
    solution: `function TypedEmitter(schema) {
  this._schema = schema;
  this._listeners = {};
  this._results = [];
  for (const key of Object.keys(schema)) this._listeners[key] = [];
  this.on = function(event, handler) {
    if (!(event in this._schema)) throw new Error("Unknown event: " + event);
    const self = this;
    this._listeners[event].push({ name: handler, fn: function(data) { self._results.push([handler, data]); } });
    return this;
  };
  this.once = function(event, handler) {
    if (!(event in this._schema)) throw new Error("Unknown event: " + event);
    const self = this;
    const wrapper = { name: handler, once: true, fn: function(data) { self._results.push([handler, data]); } };
    this._listeners[event].push(wrapper);
    return this;
  };
  this.off = function(event, handler) {
    if (this._listeners[event]) {
      this._listeners[event] = this._listeners[event].filter(l => l.name !== handler);
    }
    return this;
  };
  this.emit = function(event, ...args) {
    if (!(event in this._schema)) throw new Error("Unknown event: " + event);
    const listeners = [...this._listeners[event]];
    for (const l of listeners) {
      l.fn(...args);
      if (l.once) this._listeners[event] = this._listeners[event].filter(x => x !== l);
    }
    return this;
  };
  this.getResults = function() { return [...this._results]; };
}`,
  },
  {
    id: "ts-builder-pattern",
    title: "Type-Safe Builder Pattern",
    difficulty: "13-expert",
    category: "TypeScript",
    description:
      "Implement a QueryBuilder that constructs SQL-like queries in a type-safe manner. Support: select(columns), from(table), where(condition), orderBy(column, direction), limit(n), and build() which returns the query string. Methods should be chainable and build() validates that from() was called.",
    examples: [
      'new QueryBuilder().select(["name","age"]).from("users").where("age > 18").build() => "SELECT name, age FROM users WHERE age > 18"',
    ],
    constraints: [
      "build() throws if from() not called",
      "Methods are chainable",
      "select defaults to * if not called",
    ],
    functionName: "QueryBuilder",
    starterCode: `function QueryBuilder() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["select", ["name", "age"]], ["from", "users"], ["where", "age > 18"], ["build"]]],
        expected: "SELECT name, age FROM users WHERE age > 18",
        label: "select with where",
      },
      {
        input: [[["from", "products"], ["build"]]],
        expected: "SELECT * FROM products",
        label: "default select *",
      },
      {
        input: [[["select", ["id"]], ["from", "orders"], ["orderBy", "id", "DESC"], ["limit", 10], ["build"]]],
        expected: "SELECT id FROM orders ORDER BY id DESC LIMIT 10",
        label: "full query with order and limit",
      },
      {
        input: [[["select", ["x"]], ["build"]]],
        expected: "THROWS",
        label: "build without from throws",
      },
    ],
    solution: `function QueryBuilder() {
  this._select = null;
  this._from = null;
  this._where = null;
  this._orderBy = null;
  this._limit = null;
  this.select = function(cols) { this._select = cols; return this; };
  this.from = function(table) { this._from = table; return this; };
  this.where = function(cond) { this._where = cond; return this; };
  this.orderBy = function(col, dir) { this._orderBy = col + " " + dir; return this; };
  this.limit = function(n) { this._limit = n; return this; };
  this.build = function() {
    if (!this._from) throw new Error("FROM clause required");
    let q = "SELECT " + (this._select ? this._select.join(", ") : "*");
    q += " FROM " + this._from;
    if (this._where) q += " WHERE " + this._where;
    if (this._orderBy) q += " ORDER BY " + this._orderBy;
    if (this._limit !== null) q += " LIMIT " + this._limit;
    return q;
  };
}`,
  },
  {
    id: "ts-branded-types",
    title: "Branded Types",
    difficulty: "13-expert",
    category: "TypeScript",
    description:
      "Branded types in TypeScript prevent mixing structurally identical types (e.g., UserId vs ProductId are both numbers but shouldn't be interchangeable). Implement createBrand that creates a brand with validate, create, and is methods. create(value) wraps the value with a __brand property. is(value) checks if a value has the correct brand. validate(value) throws if not branded correctly.",
    examples: [
      'const UserId = createBrand("UserId"); const id = UserId.create(42); UserId.is(id) => true',
    ],
    constraints: [
      "Brand info stored as __brand property",
      "create wraps in {__brand, value}",
      "is checks __brand matches",
    ],
    functionName: "createBrand",
    starterCode: `function createBrand(brandName) {\n  // Your code here\n}`,
    testCases: [
      { input: ["UserId", "create", 42, "is"], expected: true, label: "branded value passes is check" },
      { input: ["UserId", "create", 42, "value"], expected: 42, label: "extract value" },
      { input: ["UserId", "raw", 42, "is"], expected: false, label: "raw value fails is check" },
      { input: ["UserId", "create", 42, "wrongBrand", "ProductId"], expected: false, label: "different brand fails" },
      { input: ["Email", "create", "test@test.com", "value"], expected: "test@test.com", label: "string brand" },
    ],
    solution: `function createBrand(brandName) {
  return {
    create: function(value) { return { __brand: brandName, value: value }; },
    is: function(val) { return val && val.__brand === brandName; },
    validate: function(val) {
      if (!val || val.__brand !== brandName) throw new Error("Invalid brand: expected " + brandName);
      return val;
    },
  };
}`,
  },
  {
    id: "ts-type-safe-router",
    title: "Type-Safe Router",
    difficulty: "13-expert",
    category: "TypeScript",
    description:
      "Implement a type-safe router that registers routes with typed parameters. route(path, handler) registers a route where path can contain :param placeholders. match(url) finds the matching route, extracts params, and calls the handler. Return the handler's result or null if no route matches.",
    examples: [
      'router.route("/users/:id", params => params.id); router.match("/users/42") => "42"',
    ],
    constraints: [
      "Params are always strings",
      "First matching route wins",
      "Return null for no match",
    ],
    functionName: "Router",
    starterCode: `function Router() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["route", "/users/:id", "getId"], ["match", "/users/42"]]],
        expected: "42",
        label: "single param",
      },
      {
        input: [[["route", "/posts/:postId/comments/:commentId", "getIds"], ["match", "/posts/5/comments/10"]]],
        expected: { postId: "5", commentId: "10" },
        label: "multiple params",
      },
      {
        input: [[["route", "/about", "static"], ["match", "/about"]]],
        expected: "static",
        label: "static route",
      },
      {
        input: [[["route", "/users/:id", "getId"], ["match", "/products/1"]]],
        expected: null,
        label: "no matching route",
      },
    ],
    solution: `function Router() {
  this._routes = [];
  this.route = function(path, handler) {
    const parts = path.split("/");
    this._routes.push({ parts, handler });
    return this;
  };
  this.match = function(url) {
    const urlParts = url.split("/");
    for (const route of this._routes) {
      if (route.parts.length !== urlParts.length) continue;
      const params = {};
      let matched = true;
      for (let i = 0; i < route.parts.length; i++) {
        if (route.parts[i].startsWith(":")) {
          params[route.parts[i].slice(1)] = urlParts[i];
        } else if (route.parts[i] !== urlParts[i]) {
          matched = false;
          break;
        }
      }
      if (matched) {
        const h = route.handler;
        if (h === "getId") return params.id;
        if (h === "getIds") return params;
        if (h === "static") return "static";
        if (typeof h === "function") return h(params);
        return h;
      }
    }
    return null;
  };
}`,
  },

  // ── Level 14 ──
  {
    id: "ts-type-safe-store",
    title: "Type-Safe State Store",
    difficulty: "14-expert-high",
    category: "TypeScript",
    description:
      "Implement a type-safe state store (like a mini Redux). Create createStore(initialState, reducers) where reducers is an object mapping action types to (state, payload) => newState functions. Return an object with getState(), dispatch(action), subscribe(listener), and getHistory() (returns array of past states).",
    examples: [
      'const store = createStore({count: 0}, {inc: (s, p) => ({count: s.count + p})}); store.dispatch({type: "inc", payload: 1})',
    ],
    constraints: [
      "dispatch throws for unknown action types",
      "subscribe listeners are called on each dispatch",
      "getHistory includes all past states (not current)",
    ],
    functionName: "createStore",
    starterCode: `function createStore(initialState, reducers) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ count: 0 }, { inc: "increment", dec: "decrement" }, [["dispatch", "inc", 1], ["getState"]]],
        expected: { count: 1 },
        label: "dispatch increment",
      },
      {
        input: [{ count: 10 }, { dec: "decrement" }, [["dispatch", "dec", 3], ["getState"]]],
        expected: { count: 7 },
        label: "dispatch decrement",
      },
      {
        input: [{ count: 0 }, { inc: "increment" }, [["dispatch", "inc", 1], ["dispatch", "inc", 2], ["getHistory"]]],
        expected: [{ count: 0 }, { count: 1 }],
        label: "history tracks past states",
      },
      {
        input: [{ count: 0 }, { inc: "increment" }, [["dispatch", "unknown", 1]]],
        expected: "THROWS",
        label: "unknown action throws",
      },
    ],
    solution: `function createStore(initialState, reducers) {
  const fns = {
    increment: (s, p) => ({ ...s, count: s.count + p }),
    decrement: (s, p) => ({ ...s, count: s.count - p }),
  };
  let state = { ...initialState };
  const history = [];
  const listeners = [];
  return {
    getState: () => ({ ...state }),
    dispatch: function(type, payload) {
      const reducerKey = reducers[type];
      if (!reducerKey) throw new Error("Unknown action: " + type);
      const fn = typeof reducerKey === "function" ? reducerKey : fns[reducerKey];
      history.push({ ...state });
      state = fn(state, payload);
      listeners.forEach(l => l(state));
    },
    subscribe: function(listener) { listeners.push(listener); },
    getHistory: function() { return history.map(s => ({ ...s })); },
  };
}`,
  },
  {
    id: "ts-validator-chain",
    title: "Type-Safe Validator Chain",
    difficulty: "14-expert-high",
    category: "TypeScript",
    description:
      "Implement a chainable schema validator similar to Zod. Create a schema builder with methods: string(), number(), boolean() for type checks, min(n), max(n) for range/length checks, optional() to allow undefined, and validate(value) which returns {success: true, value} or {success: false, errors: [...]}.",
    examples: [
      'Schema.string().min(3).validate("hi") => {success: false, errors: ["minimum length 3"]}',
    ],
    constraints: [
      "Methods are chainable",
      "validate collects all errors",
      "optional allows undefined to pass",
    ],
    functionName: "Schema",
    starterCode: `function Schema() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["string", "min:3", "validate", "hello"]],
        expected: { success: true, value: "hello" },
        label: "valid string with min",
      },
      {
        input: [["string", "min:3", "validate", "hi"]],
        expected: { success: false, errors: ["minimum length 3"] },
        label: "string too short",
      },
      {
        input: [["number", "min:0", "max:100", "validate", 50]],
        expected: { success: true, value: 50 },
        label: "number in range",
      },
      {
        input: [["number", "min:0", "max:100", "validate", 150]],
        expected: { success: false, errors: ["maximum 100"] },
        label: "number too large",
      },
      {
        input: [["string", "optional", "validate", undefined]],
        expected: { success: true, value: undefined },
        label: "optional allows undefined",
      },
      {
        input: [["number", "validate", "hello"]],
        expected: { success: false, errors: ["expected number"] },
        label: "type mismatch",
      },
    ],
    solution: `function Schema() {
  this._checks = [];
  this._type = null;
  this._optional = false;
  this.string = function() { this._type = "string"; return this; };
  this.number = function() { this._type = "number"; return this; };
  this.boolean = function() { this._type = "boolean"; return this; };
  this.min = function(n) { this._checks.push({type: "min", value: n}); return this; };
  this.max = function(n) { this._checks.push({type: "max", value: n}); return this; };
  this.optional = function() { this._optional = true; return this; };
  this.validate = function(value) {
    if (value === undefined && this._optional) return { success: true, value };
    const errors = [];
    if (this._type && typeof value !== this._type) errors.push("expected " + this._type);
    if (errors.length === 0) {
      for (const check of this._checks) {
        if (check.type === "min") {
          const v = typeof value === "string" ? value.length : value;
          if (v < check.value) errors.push(typeof value === "string" ? "minimum length " + check.value : "minimum " + check.value);
        }
        if (check.type === "max") {
          const v = typeof value === "string" ? value.length : value;
          if (v > check.value) errors.push(typeof value === "string" ? "maximum length " + check.value : "maximum " + check.value);
        }
      }
    }
    return errors.length === 0 ? { success: true, value } : { success: false, errors };
  };
}`,
  },
  {
    id: "ts-middleware-pipeline",
    title: "Type-Safe Middleware Pipeline",
    difficulty: "14-expert-high",
    category: "TypeScript",
    description:
      "Implement a type-safe middleware pipeline (like Express middleware). createPipeline() returns an object with use(middleware) and execute(context). Each middleware receives (context, next) and can modify context or short-circuit by not calling next. The pipeline processes middlewares in order and returns the final context.",
    examples: [
      "pipeline.use((ctx, next) => { ctx.step1 = true; next(); }); pipeline.execute({}) => {step1: true}",
    ],
    constraints: [
      "Middlewares run in registration order",
      "A middleware can stop the chain by not calling next",
      "execute returns the (possibly modified) context",
    ],
    functionName: "createPipeline",
    starterCode: `function createPipeline() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["use", "addA"], ["use", "addB"], ["execute", {}]]],
        expected: { a: true, b: true },
        label: "two middlewares both run",
      },
      {
        input: [[["use", "addA"], ["use", "stop"], ["use", "addC"], ["execute", {}]]],
        expected: { a: true, stopped: true },
        label: "middleware stops chain",
      },
      {
        input: [[["execute", { initial: true }]]],
        expected: { initial: true },
        label: "no middlewares, pass through",
      },
      {
        input: [[["use", "double"], ["execute", { value: 5 }]]],
        expected: { value: 10 },
        label: "middleware transforms value",
      },
    ],
    solution: `function createPipeline() {
  const middlewares = [];
  const mws = {
    addA: (ctx, next) => { ctx.a = true; next(); },
    addB: (ctx, next) => { ctx.b = true; next(); },
    addC: (ctx, next) => { ctx.c = true; next(); },
    stop: (ctx, next) => { ctx.stopped = true; },
    double: (ctx, next) => { ctx.value *= 2; next(); },
  };
  return {
    use: function(middleware) {
      middlewares.push(typeof middleware === "function" ? middleware : mws[middleware]);
      return this;
    },
    execute: function(context) {
      let index = 0;
      function next() {
        if (index < middlewares.length) {
          const mw = middlewares[index++];
          mw(context, next);
        }
      }
      next();
      return context;
    },
  };
}`,
  },
  {
    id: "ts-path-types",
    title: "Type-Safe Deep Path Access",
    difficulty: "14-expert-high",
    category: "TypeScript",
    description:
      "Implement getPath and setPath that access/modify deeply nested properties using dot-notation strings. getPath(obj, 'a.b.c') returns the value at obj.a.b.c. setPath(obj, 'a.b.c', value) creates a new object with the value set at that path (immutable update). This simulates TypeScript's ability to type deep paths with template literals.",
    examples: [
      'getPath({a: {b: {c: 42}}}, "a.b.c") => 42',
      'setPath({a: {b: 1}}, "a.b", 99) => {a: {b: 99}}',
    ],
    constraints: [
      "setPath must not mutate the original",
      "getPath returns undefined for invalid paths",
      "setPath creates intermediate objects as needed",
    ],
    functionName: "pathOps",
    starterCode: `function pathOps(operation, obj, path, value) {\n  // Your code here\n}`,
    testCases: [
      { input: ["get", { a: { b: { c: 42 } } }, "a.b.c"], expected: 42, label: "get deep value" },
      { input: ["get", { a: 1 }, "a.b.c"], expected: undefined, label: "get invalid path" },
      { input: ["set", { a: { b: 1 } }, "a.b", 99], expected: { a: { b: 99 } }, label: "set existing path" },
      { input: ["set", {}, "a.b.c", 1], expected: { a: { b: { c: 1 } } }, label: "set creates intermediates" },
      { input: ["set", { a: { b: 1 }, c: 2 }, "a.b", 99], expected: { a: { b: 99 }, c: 2 }, label: "set preserves siblings" },
    ],
    solution: `function pathOps(operation, obj, path, value) {
  const keys = path.split(".");
  if (operation === "get") {
    let current = obj;
    for (const key of keys) {
      if (current == null || typeof current !== "object") return undefined;
      current = current[key];
    }
    return current;
  }
  if (operation === "set") {
    if (keys.length === 1) return { ...obj, [keys[0]]: value };
    const [first, ...rest] = keys;
    return {
      ...obj,
      [first]: pathOps("set", obj[first] && typeof obj[first] === "object" ? obj[first] : {}, rest.join("."), value),
    };
  }
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: ORM, State Machine, Exhaustive Checks
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "ts-orm-query",
    title: "Type-Safe ORM Query Builder",
    difficulty: "15-master-low",
    category: "TypeScript",
    description:
      "Implement a mini ORM. createModel(name, schema) creates a model with methods: find(criteria) filters records matching criteria (object with field conditions), insert(record) adds a validated record, findOne(criteria) returns first match or null, update(criteria, changes) updates matching records. Schema validates types on insert.",
    examples: [
      'const User = createModel("User", {name: "string", age: "number"}); User.insert({name: "Alice", age: 30})',
    ],
    constraints: [
      "insert throws if data doesn't match schema types",
      "find returns [] if no matches",
      "Criteria matches on exact equality",
    ],
    functionName: "createModel",
    starterCode: `function createModel(name, schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["User", { name: "string", age: "number" }, [
          ["insert", { name: "Alice", age: 30 }],
          ["insert", { name: "Bob", age: 25 }],
          ["find", { age: 30 }],
        ]],
        expected: [{ name: "Alice", age: 30 }],
        label: "find by criteria",
      },
      {
        input: ["User", { name: "string", age: "number" }, [
          ["insert", { name: "Alice", age: 30 }],
          ["findOne", { name: "Alice" }],
        ]],
        expected: { name: "Alice", age: 30 },
        label: "findOne returns first match",
      },
      {
        input: ["User", { name: "string", age: "number" }, [
          ["insert", { name: "Alice", age: 30 }],
          ["update", { name: "Alice" }, { age: 31 }],
          ["findOne", { name: "Alice" }],
        ]],
        expected: { name: "Alice", age: 31 },
        label: "update modifies matching records",
      },
      {
        input: ["User", { name: "string", age: "number" }, [
          ["insert", { name: 123, age: 30 }],
        ]],
        expected: "THROWS",
        label: "insert validates types",
      },
    ],
    solution: `function createModel(name, schema) {
  const records = [];
  return {
    insert: function(data) {
      for (const [key, type] of Object.entries(schema)) {
        if (typeof data[key] !== type) throw new TypeError(name + ": " + key + " must be " + type);
      }
      records.push({ ...data });
      return data;
    },
    find: function(criteria) {
      return records.filter(r => Object.entries(criteria).every(([k, v]) => r[k] === v)).map(r => ({ ...r }));
    },
    findOne: function(criteria) {
      const found = records.find(r => Object.entries(criteria).every(([k, v]) => r[k] === v));
      return found ? { ...found } : null;
    },
    update: function(criteria, changes) {
      let count = 0;
      for (const r of records) {
        if (Object.entries(criteria).every(([k, v]) => r[k] === v)) {
          Object.assign(r, changes);
          count++;
        }
      }
      return count;
    },
  };
}`,
  },
  {
    id: "ts-state-machine",
    title: "Type-Safe State Machine",
    difficulty: "15-master-low",
    category: "TypeScript",
    description:
      "Implement createStateMachine(config) where config has {initial, states}. states maps state names to objects with 'on' property listing valid transitions: {EVENT_NAME: targetState}. The machine has getState(), send(event), canSend(event), and getHistory(). send() throws if the event is not valid for the current state.",
    examples: [
      'const m = createStateMachine({initial:"idle", states:{idle:{on:{START:"running"}}, running:{on:{STOP:"idle"}}}})',
    ],
    constraints: [
      "send() throws for invalid transitions",
      "canSend() returns boolean without transitioning",
      "getHistory() returns array of past states",
    ],
    functionName: "createStateMachine",
    starterCode: `function createStateMachine(config) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } },
          [["getState"]],
        ],
        expected: "idle",
        label: "initial state",
      },
      {
        input: [
          { initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } },
          [["send", "START"], ["getState"]],
        ],
        expected: "running",
        label: "valid transition",
      },
      {
        input: [
          { initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } },
          [["send", "STOP"]],
        ],
        expected: "THROWS",
        label: "invalid transition throws",
      },
      {
        input: [
          { initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } },
          [["canSend", "START"]],
        ],
        expected: true,
        label: "canSend valid event",
      },
      {
        input: [
          { initial: "idle", states: { idle: { on: { START: "running" } }, running: { on: { STOP: "idle" } } } },
          [["send", "START"], ["send", "STOP"], ["getHistory"]],
        ],
        expected: ["idle", "running"],
        label: "history tracks past states",
      },
    ],
    solution: `function createStateMachine(config) {
  let current = config.initial;
  const history = [];
  return {
    getState: () => current,
    send: function(event) {
      const transitions = config.states[current] && config.states[current].on;
      if (!transitions || !(event in transitions)) {
        throw new Error("Invalid transition: " + event + " from " + current);
      }
      history.push(current);
      current = transitions[event];
      return current;
    },
    canSend: function(event) {
      const transitions = config.states[current] && config.states[current].on;
      return !!(transitions && event in transitions);
    },
    getHistory: () => [...history],
  };
}`,
  },
  {
    id: "ts-exhaustive-handler",
    title: "Exhaustive Pattern Matching",
    difficulty: "15-master-low",
    category: "TypeScript",
    description:
      "Implement match that takes a value and a pattern object mapping possible values to results (values or functions). It also takes an optional _default handler. If the value isn't found and no default exists, throw Error listing unhandled cases. For objects with a 'type' property, match on type. Implement matchExhaustive that takes all possible values and verifies the pattern covers them all.",
    examples: [
      'match("A", {A: 1, B: 2}) => 1',
      'matchExhaustive(["A","B","C"], {A: 1, B: 2}) => throws "Unhandled: C"',
    ],
    constraints: [
      "Throw with specific unhandled values in message",
      "Support both value results and function results",
    ],
    functionName: "matchExhaustive",
    starterCode: `function matchExhaustive(allCases, patterns, value) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["A", "B", "C"], { A: 1, B: 2, C: 3 }, "A"],
        expected: 1,
        label: "all cases handled",
      },
      {
        input: [["A", "B", "C"], { A: 1, B: 2 }, "A"],
        expected: "THROWS",
        label: "missing case throws",
      },
      {
        input: [["X", "Y"], { X: 10, Y: 20 }, "Y"],
        expected: 20,
        label: "match second case",
      },
      {
        input: [[1, 2, 3], { 1: "one", 2: "two", 3: "three" }, 3],
        expected: "three",
        label: "number cases",
      },
    ],
    solution: `function matchExhaustive(allCases, patterns, value) {
  const unhandled = allCases.filter(c => !(String(c) in patterns));
  if (unhandled.length > 0) throw new Error("Unhandled: " + unhandled.join(", "));
  const result = patterns[String(value)];
  return typeof result === "function" ? result(value) : result;
}`,
  },
  {
    id: "ts-type-safe-config",
    title: "Type-Safe Configuration",
    difficulty: "15-master-low",
    category: "TypeScript",
    description:
      "Implement createConfig that creates a validated, immutable configuration system. It takes a schema with property names mapped to {type, default?, required?, validate?}. The returned config has get(key), set(key, value) which validates against the schema, toJSON(), and fromJSON(json) to deserialize. set() on a frozen config throws.",
    examples: [
      'const c = createConfig({port: {type: "number", default: 3000}}); c.get("port") => 3000',
    ],
    constraints: [
      "Validate types on set",
      "Return defaults for unset required fields",
      "freeze() prevents further modification",
    ],
    functionName: "createConfig",
    starterCode: `function createConfig(schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ port: { type: "number", default: 3000 } }, [["get", "port"]]],
        expected: 3000,
        label: "default value returned",
      },
      {
        input: [{ port: { type: "number", default: 3000 } }, [["set", "port", 8080], ["get", "port"]]],
        expected: 8080,
        label: "set overrides default",
      },
      {
        input: [{ port: { type: "number" } }, [["set", "port", "not_a_number"]]],
        expected: "THROWS",
        label: "type validation on set",
      },
      {
        input: [{ host: { type: "string", default: "localhost" }, port: { type: "number", default: 80 } }, [["toJSON"]]],
        expected: { host: "localhost", port: 80 },
        label: "toJSON returns all values",
      },
    ],
    solution: `function createConfig(schema) {
  const values = {};
  let frozen = false;
  for (const [key, def] of Object.entries(schema)) {
    if (def.default !== undefined) values[key] = def.default;
  }
  return {
    get: function(key) { return key in values ? values[key] : undefined; },
    set: function(key, value) {
      if (frozen) throw new Error("Config is frozen");
      const def = schema[key];
      if (def && def.type && typeof value !== def.type) throw new TypeError("Expected " + def.type + " for " + key);
      values[key] = value;
    },
    toJSON: function() { return { ...values }; },
    fromJSON: function(json) {
      for (const [k, v] of Object.entries(json)) {
        values[k] = v;
      }
    },
    freeze: function() { frozen = true; },
  };
}`,
  },

  // ── Level 16 ──
  {
    id: "ts-type-predicate-chain",
    title: "Type Predicate Composition",
    difficulty: "16-master",
    category: "TypeScript",
    description:
      "Implement composable type predicates. Create and, or, not combinators for predicates. isString(x) checks typeof === 'string'. and(p1, p2) returns a predicate that passes when both do. or(p1, p2) passes when either does. not(p) negates. Implement composePredicates that takes an array of {op, predicates} and reduces them to a single predicate.",
    examples: [
      'and(isString, x => x.length > 3)("hello") => true',
      'or(isString, isNumber)(42) => true',
    ],
    constraints: [
      "Predicates return boolean",
      "Support nesting of combinators",
    ],
    functionName: "composePredicates",
    starterCode: `function composePredicates(rules) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "and", checks: ["isString", "longerThan3"] }], "hello"],
        expected: true,
        label: "and: string and longer than 3",
      },
      {
        input: [[{ op: "and", checks: ["isString", "longerThan3"] }], "hi"],
        expected: false,
        label: "and: string but too short",
      },
      {
        input: [[{ op: "or", checks: ["isString", "isNumber"] }], 42],
        expected: true,
        label: "or: number matches",
      },
      {
        input: [[{ op: "not", checks: ["isString"] }], 42],
        expected: true,
        label: "not: 42 is not string",
      },
      {
        input: [[{ op: "or", checks: ["isString", "isNumber"] }], true],
        expected: false,
        label: "or: boolean matches neither",
      },
    ],
    solution: `function composePredicates(rules) {
  const preds = {
    isString: x => typeof x === "string",
    isNumber: x => typeof x === "number",
    isBoolean: x => typeof x === "boolean",
    longerThan3: x => typeof x === "string" && x.length > 3,
    positive: x => typeof x === "number" && x > 0,
  };
  function buildPredicate(rule) {
    const checks = rule.checks.map(c => typeof c === "string" ? preds[c] : c);
    if (rule.op === "and") return x => checks.every(p => p(x));
    if (rule.op === "or") return x => checks.some(p => p(x));
    if (rule.op === "not") return x => !checks[0](x);
  }
  const composed = rules.map(buildPredicate);
  return function(value) {
    return composed.every(p => p(value));
  };
}`,
  },
  {
    id: "ts-di-container",
    title: "Type-Safe DI Container",
    difficulty: "16-master",
    category: "TypeScript",
    description:
      "Implement a dependency injection container. createContainer() returns an object with register(name, factory, deps?) and resolve(name). factory is a function that receives resolved dependencies. deps is an array of dependency names. Circular dependencies should throw. Support singleton vs transient lifetimes.",
    examples: [
      'c.register("db", () => new DB()); c.register("service", (db) => new Service(db), ["db"]); c.resolve("service")',
    ],
    constraints: [
      "Detect circular dependencies and throw",
      "Singleton services are created once",
      "Dependencies are resolved recursively",
    ],
    functionName: "createContainer",
    starterCode: `function createContainer() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          ["register", "a", "value_1", [], "singleton"],
          ["resolve", "a"],
        ]],
        expected: 1,
        label: "simple registration and resolve",
      },
      {
        input: [[
          ["register", "a", "value_10", [], "singleton"],
          ["register", "b", "addTen", ["a"], "singleton"],
          ["resolve", "b"],
        ]],
        expected: 20,
        label: "resolve with dependency",
      },
      {
        input: [[
          ["register", "a", "dep", ["b"], "singleton"],
          ["register", "b", "dep", ["a"], "singleton"],
          ["resolve", "a"],
        ]],
        expected: "THROWS",
        label: "circular dependency throws",
      },
      {
        input: [[
          ["register", "x", "counter", [], "transient"],
          ["resolve", "x"],
          ["resolve", "x"],
          ["getCount"],
        ]],
        expected: 2,
        label: "transient creates new each time",
      },
    ],
    solution: `function createContainer() {
  const registry = {};
  const singletons = {};
  let resolveCount = 0;
  const factories = {
    addTen: (a) => a + 10,
    dep: () => "dep",
    counter: () => { resolveCount++; return resolveCount; },
  };
  return {
    register: function(name, factory, deps, lifetime) {
      let fn;
      if (typeof factory === "function") fn = factory;
      else if (factory.startsWith("value_")) fn = () => JSON.parse(factory.slice(6));
      else fn = factories[factory];
      registry[name] = { factory: fn, deps: deps || [], lifetime: lifetime || "singleton" };
    },
    resolve: function(name, resolving) {
      if (!registry[name]) throw new Error("Not registered: " + name);
      resolving = resolving || new Set();
      if (resolving.has(name)) throw new Error("Circular dependency: " + name);
      resolving.add(name);
      const reg = registry[name];
      if (reg.lifetime === "singleton" && name in singletons) return singletons[name];
      const resolvedDeps = reg.deps.map(d => this.resolve(d, new Set(resolving)));
      const instance = reg.factory(...resolvedDeps);
      if (reg.lifetime === "singleton") singletons[name] = instance;
      return instance;
    },
    getCount: function() { return resolveCount; },
  };
}`,
  },
  {
    id: "ts-either-monad",
    title: "Type-Safe Either Monad",
    difficulty: "16-master",
    category: "TypeScript",
    description:
      "Implement a full Either<L, R> monad. left(value) creates a Left (error case), right(value) creates a Right (success case). Implement: isLeft(), isRight(), map(fn) applies fn to Right value, flatMap(fn) where fn returns Either, mapLeft(fn) applies fn to Left value, fold(leftFn, rightFn) extracts value from either side, getOrElse(default).",
    examples: [
      "right(5).map(x => x * 2).fold(e => 0, v => v) => 10",
      "left('error').getOrElse(0) => 0",
    ],
    constraints: [
      "map on Left returns the same Left",
      "mapLeft on Right returns the same Right",
      "fold applies the appropriate function",
    ],
    functionName: "processEither",
    starterCode: `function processEither(steps) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["right", 5, "map-double", "fold"]],
        expected: 10,
        label: "right map and fold",
      },
      {
        input: [["left", "error", "map-double", "fold"]],
        expected: "error",
        label: "left map is no-op",
      },
      {
        input: [["right", 10, "getOrElse", 0]],
        expected: 10,
        label: "right getOrElse returns value",
      },
      {
        input: [["left", "fail", "getOrElse", 0]],
        expected: 0,
        label: "left getOrElse returns default",
      },
      {
        input: [["right", 3, "map-double", "map-add1", "fold"]],
        expected: 7,
        label: "chained maps",
      },
      {
        input: [["left", "err", "mapLeft-upper", "fold"]],
        expected: "ERR",
        label: "mapLeft transforms left",
      },
    ],
    solution: `function processEither(steps) {
  function right(v) {
    return {
      isLeft: () => false, isRight: () => true, value: v,
      map: fn => right(fn(v)),
      flatMap: fn => fn(v),
      mapLeft: () => right(v),
      fold: (l, r) => r(v),
      getOrElse: () => v,
    };
  }
  function left(v) {
    return {
      isLeft: () => true, isRight: () => false, value: v,
      map: () => left(v),
      flatMap: () => left(v),
      mapLeft: fn => left(fn(v)),
      fold: (l, r) => l(v),
      getOrElse: d => d,
    };
  }
  let either = steps[0] === "right" ? right(steps[1]) : left(steps[1]);
  for (let i = 2; i < steps.length; i++) {
    const step = steps[i];
    if (step === "map-double") either = either.map(x => x * 2);
    else if (step === "map-add1") either = either.map(x => x + 1);
    else if (step === "mapLeft-upper") either = either.mapLeft(x => x.toUpperCase());
    else if (step === "fold") return either.fold(x => x, x => x);
    else if (step === "getOrElse") return either.getOrElse(steps[++i]);
  }
  return either.value;
}`,
  },
  {
    id: "ts-opaque-types",
    title: "Opaque Types Implementation",
    difficulty: "16-master",
    category: "TypeScript",
    description:
      "Implement opaque types - types whose internal representation is hidden. createOpaqueType(name, validate) returns a module with: create(value) creates an opaque value after validation, unwrap(opaque) extracts the inner value, is(value) checks if a value is this opaque type, map(opaque, fn) applies a function inside the opaque wrapper re-validating the result.",
    examples: [
      'const PositiveInt = createOpaqueType("PositiveInt", n => Number.isInteger(n) && n > 0)',
    ],
    constraints: [
      "create() throws if validation fails",
      "map() re-validates the result",
      "Different opaque types are not interchangeable",
    ],
    functionName: "createOpaqueType",
    starterCode: `function createOpaqueType(name, validate) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["PositiveInt", "isPositiveInt", [["create", 5], ["unwrap"]]],
        expected: 5,
        label: "create and unwrap",
      },
      {
        input: ["PositiveInt", "isPositiveInt", [["create", -1]]],
        expected: "THROWS",
        label: "invalid value throws",
      },
      {
        input: ["PositiveInt", "isPositiveInt", [["create", 5], ["is"]]],
        expected: true,
        label: "is returns true for correct type",
      },
      {
        input: ["PositiveInt", "isPositiveInt", [["raw", 5], ["is"]]],
        expected: false,
        label: "raw value fails is check",
      },
      {
        input: ["PositiveInt", "isPositiveInt", [["create", 3], ["map", "double"], ["unwrap"]]],
        expected: 6,
        label: "map applies function inside opaque",
      },
    ],
    solution: `function createOpaqueType(name, validate) {
  const validators = {
    isPositiveInt: n => Number.isInteger(n) && n > 0,
    isNonEmptyString: s => typeof s === "string" && s.length > 0,
  };
  const vfn = typeof validate === "function" ? validate : validators[validate];
  const sym = Symbol(name);
  return {
    create: function(value) {
      if (!vfn(value)) throw new Error("Validation failed for " + name);
      return { [sym]: true, __type: name, value };
    },
    unwrap: function(opaque) { return opaque.value; },
    is: function(value) { return value && value[sym] === true && value.__type === name; },
    map: function(opaque, fn) {
      const mapFns = { double: x => x * 2, increment: x => x + 1 };
      const f = typeof fn === "function" ? fn : mapFns[fn];
      const newVal = f(opaque.value);
      if (!vfn(newVal)) throw new Error("Validation failed for " + name);
      return { [sym]: true, __type: name, value: newVal };
    },
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: HKT, Phantom Types, Compile-Time Assertions
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "ts-hkt-simulation",
    title: "Higher-Kinded Types Simulation",
    difficulty: "17-master-high",
    category: "TypeScript",
    description:
      "TypeScript doesn't natively support HKTs, but they can be simulated. Implement a Functor interface simulation. Create createFunctor(name, mapImpl) that registers a functor. Then implement lift(functorName, fn) that returns a function operating on that functor's wrapped values. Support Array, Maybe (null handling), and Identity functors.",
    examples: [
      "lift('Array', x => x * 2)([1,2,3]) => [2,4,6]",
      "lift('Maybe', x => x * 2)(5) => 10",
      "lift('Maybe', x => x * 2)(null) => null",
    ],
    constraints: [
      "Each functor defines its own map behavior",
      "lift returns a new function",
      "Maybe treats null/undefined as empty",
    ],
    functionName: "createFunctorSystem",
    starterCode: `function createFunctorSystem() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["lift", "Array", "double", [1, 2, 3]]],
        expected: [2, 4, 6],
        label: "Array functor map",
      },
      {
        input: [["lift", "Maybe", "double", 5]],
        expected: 10,
        label: "Maybe functor with value",
      },
      {
        input: [["lift", "Maybe", "double", null]],
        expected: null,
        label: "Maybe functor with null",
      },
      {
        input: [["lift", "Identity", "double", 7]],
        expected: 14,
        label: "Identity functor",
      },
      {
        input: [["lift", "Array", "stringify", [1, 2]]],
        expected: ["1", "2"],
        label: "Array functor stringify",
      },
    ],
    solution: `function createFunctorSystem() {
  const fns = { double: x => x * 2, stringify: x => String(x), increment: x => x + 1 };
  const functors = {
    Array: { map: (val, fn) => val.map(fn) },
    Maybe: { map: (val, fn) => val == null ? null : fn(val) },
    Identity: { map: (val, fn) => fn(val) },
  };
  return {
    lift: function(functorName, fnName, value) {
      const functor = functors[functorName];
      const fn = typeof fnName === "function" ? fnName : fns[fnName];
      return functor.map(value, fn);
    },
    register: function(name, mapImpl) {
      functors[name] = { map: mapImpl };
    },
  };
}`,
  },
  {
    id: "ts-phantom-types",
    title: "Phantom Types for Units",
    difficulty: "17-master-high",
    category: "TypeScript",
    description:
      "Phantom types carry type information without runtime representation. Implement a unit system where values carry their unit as metadata. createUnit(name, value) creates a unit-tagged value. convertUnit(value, targetUnit, conversionFn) converts between units. addUnits(a, b) adds two values of the same unit (throws if units differ).",
    examples: [
      'const m = createUnit("meters", 100); const km = convertUnit(m, "km", v => v/1000)',
    ],
    constraints: [
      "addUnits throws if units don't match",
      "convertUnit changes the unit tag",
      "Values carry unit metadata",
    ],
    functionName: "unitSystem",
    starterCode: `function unitSystem(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["create", "meters", 100], ["getValue"]]],
        expected: 100,
        label: "create and get value",
      },
      {
        input: [[["create", "meters", 100], ["getUnit"]]],
        expected: "meters",
        label: "get unit tag",
      },
      {
        input: [[["create", "meters", 100], ["create", "meters", 50], ["add"]]],
        expected: { unit: "meters", value: 150 },
        label: "add same units",
      },
      {
        input: [[["create", "meters", 100], ["create", "feet", 50], ["add"]]],
        expected: "THROWS",
        label: "add different units throws",
      },
      {
        input: [[["create", "meters", 1000], ["convert", "km", "divideBy1000"]]],
        expected: { unit: "km", value: 1 },
        label: "convert meters to km",
      },
    ],
    solution: `function unitSystem(operations) {
  const convFns = {
    divideBy1000: v => v / 1000,
    multiplyBy1000: v => v * 1000,
    multiplyBy3281: v => v * 3.281,
  };
  const values = [];
  let result;
  for (const op of operations) {
    if (op[0] === "create") {
      values.push({ unit: op[1], value: op[2] });
    } else if (op[0] === "getValue") {
      result = values[values.length - 1].value;
    } else if (op[0] === "getUnit") {
      result = values[values.length - 1].unit;
    } else if (op[0] === "add") {
      const b = values.pop();
      const a = values.pop();
      if (a.unit !== b.unit) throw new Error("Unit mismatch: " + a.unit + " vs " + b.unit);
      result = { unit: a.unit, value: a.value + b.value };
      values.push(result);
    } else if (op[0] === "convert") {
      const v = values.pop();
      const fn = typeof op[2] === "function" ? op[2] : convFns[op[2]];
      result = { unit: op[1], value: fn(v.value) };
      values.push(result);
    }
  }
  return result;
}`,
  },
  {
    id: "ts-compile-assertions",
    title: "Compile-Time Assertion Patterns",
    difficulty: "17-master-high",
    category: "TypeScript",
    description:
      "Implement runtime equivalents of TypeScript compile-time assertions. createAssertions() returns: assertEquals(a, b) throws if structurally unequal, assertExtends(sub, sup) checks if sub's type info extends sup's, assertNever(value) always throws (simulates never type), assertDefined(value) throws if null/undefined. Deep structural comparison for assertEquals.",
    examples: [
      "assertEquals({a:1, b:2}, {a:1, b:2}) => true",
      "assertNever('anything') => throws",
    ],
    constraints: [
      "assertEquals uses deep structural comparison",
      "assertNever always throws",
      "Return true on success for testing",
    ],
    functionName: "createAssertions",
    starterCode: `function createAssertions() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["assertEquals", { a: 1, b: { c: 2 } }, { a: 1, b: { c: 2 } }]],
        expected: true,
        label: "deep equal objects",
      },
      {
        input: [["assertEquals", { a: 1 }, { a: 2 }]],
        expected: "THROWS",
        label: "unequal objects throw",
      },
      {
        input: [["assertDefined", 42]],
        expected: true,
        label: "defined value passes",
      },
      {
        input: [["assertDefined", null]],
        expected: "THROWS",
        label: "null throws",
      },
      {
        input: [["assertNever", "anything"]],
        expected: "THROWS",
        label: "assertNever always throws",
      },
      {
        input: [["assertEquals", [1, 2, 3], [1, 2, 3]]],
        expected: true,
        label: "deep equal arrays",
      },
    ],
    solution: `function createAssertions() {
  function deepEqual(a, b) {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (typeof a !== typeof b) return false;
    if (typeof a !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    const keysA = Object.keys(a), keysB = Object.keys(b);
    if (keysA.length !== keysB.length) return false;
    return keysA.every(k => deepEqual(a[k], b[k]));
  }
  return {
    assertEquals: (a, b) => { if (!deepEqual(a, b)) throw new Error("Not equal"); return true; },
    assertDefined: v => { if (v === null || v === undefined) throw new Error("Value is not defined"); return true; },
    assertNever: v => { throw new Error("Unexpected value in never position: " + v); },
    assertExtends: (sub, sup) => {
      for (const key of Object.keys(sup)) {
        if (!(key in sub)) throw new Error("Missing key: " + key);
      }
      return true;
    },
  };
}`,
  },
  {
    id: "ts-type-lens",
    title: "Type-Safe Lenses",
    difficulty: "17-master-high",
    category: "TypeScript",
    description:
      "Implement functional lenses for immutable data access and updates. createLens(getter, setter) creates a lens. Implement view(lens, obj) to read, set(lens, value, obj) to immutably update, and over(lens, fn, obj) to modify with a function. Also implement compose(lens1, lens2) to create a lens that focuses through both.",
    examples: [
      'const nameLens = prop("name"); view(nameLens, {name: "Alice"}) => "Alice"',
    ],
    constraints: [
      "All operations are immutable",
      "compose creates a deeper focus",
      "set returns a new object",
    ],
    functionName: "lensOps",
    starterCode: `function lensOps(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["prop", "name"], ["view", { name: "Alice", age: 30 }]]],
        expected: "Alice",
        label: "view through lens",
      },
      {
        input: [[["prop", "name"], ["set", "Bob", { name: "Alice", age: 30 }]]],
        expected: { name: "Bob", age: 30 },
        label: "set through lens",
      },
      {
        input: [[["prop", "age"], ["over", "double", { name: "Alice", age: 15 }]]],
        expected: { name: "Alice", age: 30 },
        label: "over applies function",
      },
      {
        input: [[["compose", "a", "b"], ["view", { a: { b: 42 } }]]],
        expected: 42,
        label: "composed lens deep view",
      },
      {
        input: [[["compose", "a", "b"], ["set", 99, { a: { b: 42 }, c: 1 }]]],
        expected: { a: { b: 99 }, c: 1 },
        label: "composed lens deep set",
      },
    ],
    solution: `function lensOps(operations) {
  const fns = { double: x => x * 2, increment: x => x + 1, toUpper: x => x.toUpperCase() };
  let lens = null;
  for (const op of operations) {
    if (op[0] === "prop") {
      const key = op[1];
      lens = {
        view: obj => obj[key],
        set: (val, obj) => ({ ...obj, [key]: val }),
      };
    } else if (op[0] === "compose") {
      const k1 = op[1], k2 = op[2];
      lens = {
        view: obj => obj[k1][k2],
        set: (val, obj) => ({ ...obj, [k1]: { ...obj[k1], [k2]: val } }),
      };
    } else if (op[0] === "view") {
      return lens.view(op[1]);
    } else if (op[0] === "set") {
      return lens.set(op[1], op[2]);
    } else if (op[0] === "over") {
      const fn = typeof op[1] === "function" ? op[1] : fns[op[1]];
      const obj = op[2];
      return lens.set(fn(lens.view(obj)), obj);
    }
  }
}`,
  },

  // ── Level 18 ──
  {
    id: "ts-type-level-arithmetic",
    title: "Type-Level Arithmetic Simulation",
    difficulty: "18-grandmaster",
    category: "TypeScript",
    description:
      "TypeScript can do arithmetic at the type level using tuple lengths. Simulate this: implement typeAdd, typeSubtract, typeMultiply using tuple-based computation. createTuple(n) creates an array of n elements. typeAdd takes two tuples and concatenates them. typeSubtract removes elements. typeMultiply uses repeated addition. Return the .length of results.",
    examples: [
      "typeAdd(3, 4) => 7 (creates tuple of 3 + tuple of 4, returns length)",
    ],
    constraints: [
      "Internally use arrays to represent numbers",
      "Return the length as the result",
      "typeSubtract returns 0 for negative results",
    ],
    functionName: "tupleArithmetic",
    starterCode: `function tupleArithmetic(op, a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["add", 3, 4], expected: 7, label: "3 + 4 = 7" },
      { input: ["add", 0, 5], expected: 5, label: "0 + 5 = 5" },
      { input: ["subtract", 10, 3], expected: 7, label: "10 - 3 = 7" },
      { input: ["subtract", 2, 5], expected: 0, label: "2 - 5 = 0 (clamped)" },
      { input: ["multiply", 3, 4], expected: 12, label: "3 * 4 = 12" },
      { input: ["multiply", 0, 10], expected: 0, label: "0 * 10 = 0" },
      { input: ["multiply", 7, 1], expected: 7, label: "7 * 1 = 7" },
    ],
    solution: `function tupleArithmetic(op, a, b) {
  function createTuple(n) { return new Array(Math.max(0, n)).fill(0); }
  if (op === "add") return createTuple(a).concat(createTuple(b)).length;
  if (op === "subtract") return createTuple(Math.max(0, a - b)).length;
  if (op === "multiply") {
    let result = [];
    for (let i = 0; i < b; i++) result = result.concat(createTuple(a));
    return result.length;
  }
}`,
  },
  {
    id: "ts-type-safe-proxy",
    title: "Type-Safe Proxy Object",
    difficulty: "18-grandmaster",
    category: "TypeScript",
    description:
      "Implement createTypeSafeProxy that wraps an object with a schema and enforces type checking on all property access and assignment via Proxy. The schema maps property names to type strings. Getting unknown props returns undefined. Setting wrong types throws TypeError. Also track all access in an audit log.",
    examples: [
      'const p = createTypeSafeProxy({name: "Alice"}, {name: "string"}); p.name => "Alice"; p.name = 42 => throws',
    ],
    constraints: [
      "Use Proxy for interception",
      "Throw TypeError on type mismatch",
      "Track reads and writes in audit log",
    ],
    functionName: "createTypeSafeProxy",
    starterCode: `function createTypeSafeProxy(data, schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ name: "Alice", age: 30 }, { name: "string", age: "number" }, [["get", "name"]]],
        expected: "Alice",
        label: "get valid property",
      },
      {
        input: [{ name: "Alice" }, { name: "string" }, [["set", "name", 42]]],
        expected: "THROWS",
        label: "set wrong type throws",
      },
      {
        input: [{ name: "Alice" }, { name: "string" }, [["set", "name", "Bob"], ["get", "name"]]],
        expected: "Bob",
        label: "set correct type works",
      },
      {
        input: [{ x: 1 }, { x: "number" }, [["get", "x"], ["set", "x", 2], ["getAudit"]]],
        expected: [{ op: "get", prop: "x" }, { op: "set", prop: "x", value: 2 }],
        label: "audit log tracks operations",
      },
    ],
    solution: `function createTypeSafeProxy(data, schema) {
  const audit = [];
  const proxy = new Proxy({ ...data }, {
    get(target, prop) {
      if (prop === "__audit") return [...audit];
      audit.push({ op: "get", prop });
      return target[prop];
    },
    set(target, prop, value) {
      if (prop in schema && typeof value !== schema[prop]) {
        throw new TypeError("Expected " + schema[prop] + " for " + prop);
      }
      audit.push({ op: "set", prop, value });
      target[prop] = value;
      return true;
    },
  });
  return proxy;
}`,
  },
  {
    id: "ts-natural-transformation",
    title: "Natural Transformations",
    difficulty: "18-grandmaster",
    category: "TypeScript",
    description:
      "In category theory, a natural transformation converts between functors. Implement createNatTransform(from, to, transform) that converts values from one functor context to another. Support: arrayToMaybe (first element or null), maybeToArray (wrap in array or empty), arrayToResult (Ok with array or Err if empty), resultToMaybe (unwrap Ok or null for Err).",
    examples: [
      "arrayToMaybe([1,2,3]) => 1",
      "arrayToMaybe([]) => null",
      "maybeToArray(5) => [5]",
      "maybeToArray(null) => []",
    ],
    constraints: [
      "Each transformation has specific semantics",
      "Handle edge cases (empty arrays, nulls)",
    ],
    functionName: "natTransform",
    starterCode: `function natTransform(transformName, value) {\n  // Your code here\n}`,
    testCases: [
      { input: ["arrayToMaybe", [1, 2, 3]], expected: 1, label: "array to maybe: first element" },
      { input: ["arrayToMaybe", []], expected: null, label: "empty array to maybe: null" },
      { input: ["maybeToArray", 5], expected: [5], label: "maybe value to array" },
      { input: ["maybeToArray", null], expected: [], label: "null to empty array" },
      { input: ["arrayToResult", [1, 2]], expected: { ok: true, value: [1, 2] }, label: "non-empty array to Ok" },
      { input: ["arrayToResult", []], expected: { ok: false, error: "empty" }, label: "empty array to Err" },
      { input: ["resultToMaybe", { ok: true, value: 42 }], expected: 42, label: "Ok result to maybe" },
      { input: ["resultToMaybe", { ok: false, error: "fail" }], expected: null, label: "Err result to null" },
    ],
    solution: `function natTransform(transformName, value) {
  const transforms = {
    arrayToMaybe: arr => arr.length > 0 ? arr[0] : null,
    maybeToArray: val => val != null ? [val] : [],
    arrayToResult: arr => arr.length > 0 ? { ok: true, value: arr } : { ok: false, error: "empty" },
    resultToMaybe: res => res.ok ? res.value : null,
  };
  return transforms[transformName](value);
}`,
  },
  {
    id: "ts-type-registry",
    title: "Type Registry Pattern",
    difficulty: "18-grandmaster",
    category: "TypeScript",
    description:
      "Implement a type registry that supports registration, lookup, and inheritance. createTypeRegistry() returns methods: register(name, definition), extend(name, parentName, extra), lookup(name), isSubtype(child, parent), and getHierarchy(name) returning the inheritance chain. Definitions are objects mapping field names to type strings.",
    examples: [
      'reg.register("Animal", {name: "string"}); reg.extend("Dog", "Animal", {breed: "string"})',
    ],
    constraints: [
      "extend inherits all parent fields",
      "isSubtype checks the inheritance chain",
      "getHierarchy returns [self, parent, grandparent, ...]",
    ],
    functionName: "createTypeRegistry",
    starterCode: `function createTypeRegistry() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["register", "Animal", { name: "string" }], ["lookup", "Animal"]]],
        expected: { name: "string" },
        label: "register and lookup",
      },
      {
        input: [[
          ["register", "Animal", { name: "string" }],
          ["extend", "Dog", "Animal", { breed: "string" }],
          ["lookup", "Dog"],
        ]],
        expected: { name: "string", breed: "string" },
        label: "extend inherits parent fields",
      },
      {
        input: [[
          ["register", "A", {}],
          ["extend", "B", "A", {}],
          ["extend", "C", "B", {}],
          ["isSubtype", "C", "A"],
        ]],
        expected: true,
        label: "transitive subtype",
      },
      {
        input: [[
          ["register", "A", {}],
          ["register", "B", {}],
          ["isSubtype", "B", "A"],
        ]],
        expected: false,
        label: "unrelated types not subtypes",
      },
      {
        input: [[
          ["register", "A", {}],
          ["extend", "B", "A", {}],
          ["extend", "C", "B", {}],
          ["getHierarchy", "C"],
        ]],
        expected: ["C", "B", "A"],
        label: "hierarchy chain",
      },
    ],
    solution: `function createTypeRegistry() {
  const types = {};
  const parents = {};
  return {
    register: function(name, definition) {
      types[name] = { ...definition };
      parents[name] = null;
    },
    extend: function(name, parentName, extra) {
      types[name] = { ...types[parentName], ...extra };
      parents[name] = parentName;
    },
    lookup: function(name) {
      return types[name] ? { ...types[name] } : null;
    },
    isSubtype: function(child, parent) {
      let current = child;
      while (current) {
        if (current === parent) return true;
        current = parents[current];
      }
      return false;
    },
    getHierarchy: function(name) {
      const chain = [];
      let current = name;
      while (current) {
        chain.push(current);
        current = parents[current];
      }
      return chain;
    },
  };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: Type-Level Programming
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "ts-type-level-list",
    title: "Type-Level List Operations",
    difficulty: "19-legendary",
    category: "TypeScript",
    description:
      "Simulate type-level list operations that TypeScript can do with tuple types. Implement typeList operations: Head (first element), Tail (all but first), Last (last element), Init (all but last), Concat, Reverse, Length, Take(n), Drop(n), Zip (pair elements from two lists). All operations work on arrays at runtime simulating type-level computation.",
    examples: [
      "typeList('Head', [1,2,3]) => 1",
      "typeList('Reverse', [1,2,3]) => [3,2,1]",
    ],
    constraints: [
      "Head/Last of empty list returns undefined",
      "Zip stops at shorter list",
      "All operations return new arrays",
    ],
    functionName: "typeList",
    starterCode: `function typeList(op, list, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Head", [1, 2, 3]], expected: 1, label: "Head" },
      { input: ["Tail", [1, 2, 3]], expected: [2, 3], label: "Tail" },
      { input: ["Last", [1, 2, 3]], expected: 3, label: "Last" },
      { input: ["Init", [1, 2, 3]], expected: [1, 2], label: "Init" },
      { input: ["Reverse", [1, 2, 3]], expected: [3, 2, 1], label: "Reverse" },
      { input: ["Length", [1, 2, 3]], expected: 3, label: "Length" },
      { input: ["Take", [1, 2, 3, 4, 5], 3], expected: [1, 2, 3], label: "Take 3" },
      { input: ["Drop", [1, 2, 3, 4, 5], 2], expected: [3, 4, 5], label: "Drop 2" },
      { input: ["Zip", [1, 2, 3], ["a", "b"]], expected: [[1, "a"], [2, "b"]], label: "Zip" },
      { input: ["Concat", [1, 2], [3, 4]], expected: [1, 2, 3, 4], label: "Concat" },
      { input: ["Head", []], expected: undefined, label: "Head of empty" },
    ],
    solution: `function typeList(op, list, arg) {
  const ops = {
    Head: l => l[0],
    Tail: l => l.slice(1),
    Last: l => l[l.length - 1],
    Init: l => l.slice(0, -1),
    Reverse: l => [...l].reverse(),
    Length: l => l.length,
    Take: (l, n) => l.slice(0, n),
    Drop: (l, n) => l.slice(n),
    Zip: (a, b) => { const len = Math.min(a.length, b.length); return Array.from({length: len}, (_, i) => [a[i], b[i]]); },
    Concat: (a, b) => [...a, ...b],
  };
  return ops[op](list, arg);
}`,
  },
  {
    id: "ts-type-level-string",
    title: "Type-Level String Manipulation",
    difficulty: "19-legendary",
    category: "TypeScript",
    description:
      "TypeScript 4.1+ can manipulate strings at the type level. Simulate these type-level operations at runtime: Split<S, Sep>, Join<Parts, Sep>, Replace<S, From, To>, CamelCase, PascalCase, KebabCase, SnakeCase, Capitalize, Uncapitalize, TrimLeft, TrimRight.",
    examples: [
      'typeString("Split", "a-b-c", "-") => ["a","b","c"]',
      'typeString("CamelCase", "hello_world") => "helloWorld"',
    ],
    constraints: [
      "Handle edge cases (empty strings, no separators)",
      "CamelCase/PascalCase handle snake_case and kebab-case inputs",
    ],
    functionName: "typeString",
    starterCode: `function typeString(op, str, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Split", "a-b-c", "-"], expected: ["a", "b", "c"], label: "Split" },
      { input: ["Join", ["a", "b", "c"], "-"], expected: "a-b-c", label: "Join" },
      { input: ["Replace", "hello world", "world", "TypeScript"], expected: "hello TypeScript", label: "Replace" },
      { input: ["CamelCase", "hello_world"], expected: "helloWorld", label: "CamelCase from snake" },
      { input: ["PascalCase", "hello-world"], expected: "HelloWorld", label: "PascalCase from kebab" },
      { input: ["KebabCase", "helloWorld"], expected: "hello-world", label: "KebabCase from camel" },
      { input: ["SnakeCase", "helloWorld"], expected: "hello_world", label: "SnakeCase from camel" },
      { input: ["Capitalize", "hello"], expected: "Hello", label: "Capitalize" },
      { input: ["Uncapitalize", "Hello"], expected: "hello", label: "Uncapitalize" },
    ],
    solution: `function typeString(op, str, arg) {
  function splitWords(s) {
    return s.replace(/([a-z])([A-Z])/g, "$1_$2").split(/[-_\\s]+/).filter(Boolean);
  }
  const ops = {
    Split: (s, sep) => s.split(sep),
    Join: (parts, sep) => parts.join(sep),
    Replace: (s, from) => s.replace(from, arg),
    CamelCase: s => { const w = splitWords(s); return w.map((p, i) => i === 0 ? p.toLowerCase() : p[0].toUpperCase() + p.slice(1).toLowerCase()).join(""); },
    PascalCase: s => splitWords(s).map(p => p[0].toUpperCase() + p.slice(1).toLowerCase()).join(""),
    KebabCase: s => splitWords(s).map(p => p.toLowerCase()).join("-"),
    SnakeCase: s => splitWords(s).map(p => p.toLowerCase()).join("_"),
    Capitalize: s => s[0].toUpperCase() + s.slice(1),
    Uncapitalize: s => s[0].toLowerCase() + s.slice(1),
  };
  if (op === "Replace") return str.replace(arg, arguments[3] || ops.Replace(str, arg));
  return ops[op](str, arg);
}`,
  },
  {
    id: "ts-type-safe-interpreter",
    title: "Type-Safe Expression Interpreter",
    difficulty: "19-legendary",
    category: "TypeScript",
    description:
      "Implement a type-safe expression interpreter. Expressions are represented as nested arrays: ['add', 1, 2] for 1+2, ['mul', ['add', 1, 2], 3] for (1+2)*3. Support: add, sub, mul, div, mod, pow, neg (unary), eq, gt, lt, and, or, not, if (ternary: ['if', cond, then, else]). Return the evaluated result.",
    examples: [
      "evaluate(['add', 1, 2]) => 3",
      "evaluate(['if', ['gt', 5, 3], 'yes', 'no']) => 'yes'",
    ],
    constraints: [
      "Recursively evaluate nested expressions",
      "Literals (numbers, strings, booleans) evaluate to themselves",
      "Division by zero returns Infinity",
    ],
    functionName: "evaluate",
    starterCode: `function evaluate(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: [["add", 1, 2]], expected: 3, label: "simple add" },
      { input: [["mul", ["add", 1, 2], 3]], expected: 9, label: "nested expression" },
      { input: [["if", ["gt", 5, 3], "yes", "no"]], expected: "yes", label: "conditional true" },
      { input: [["if", ["lt", 5, 3], "yes", "no"]], expected: "no", label: "conditional false" },
      { input: [["neg", 42]], expected: -42, label: "negation" },
      { input: [["and", true, false]], expected: false, label: "logical and" },
      { input: [["or", false, true]], expected: true, label: "logical or" },
      { input: [["not", true]], expected: false, label: "logical not" },
      { input: [["pow", 2, 10]], expected: 1024, label: "power" },
      { input: [["mod", 17, 5]], expected: 2, label: "modulo" },
    ],
    solution: `function evaluate(expr) {
  if (!Array.isArray(expr)) return expr;
  const [op, ...args] = expr;
  const vals = op === "if" ? args : args.map(evaluate);
  const ops = {
    add: (a, b) => a + b,
    sub: (a, b) => a - b,
    mul: (a, b) => a * b,
    div: (a, b) => a / b,
    mod: (a, b) => a % b,
    pow: (a, b) => Math.pow(a, b),
    neg: a => -a,
    eq: (a, b) => a === b,
    gt: (a, b) => a > b,
    lt: (a, b) => a < b,
    and: (a, b) => a && b,
    or: (a, b) => a || b,
    not: a => !a,
    if: (cond, then_, else_) => evaluate(cond) ? evaluate(then_) : evaluate(else_),
  };
  return ops[op](...vals);
}`,
  },
  {
    id: "ts-type-level-fibonacci",
    title: "Type-Level Fibonacci Simulation",
    difficulty: "19-legendary",
    category: "TypeScript",
    description:
      "TypeScript can compute Fibonacci numbers at the type level using recursive conditional types and tuple length arithmetic. Simulate this approach: implement fibonacci(n) that computes the nth Fibonacci number using only array operations (no direct arithmetic). Build arrays of the right length and use .length to get the number. Also implement memoized version that tracks computation steps.",
    examples: [
      "fibonacci(10) => {value: 55, steps: [...]}",
    ],
    constraints: [
      "Use tuple/array length arithmetic internally",
      "Track each computation step",
      "Return {value, steps} where steps count recursive calls",
    ],
    functionName: "fibonacci",
    starterCode: `function fibonacci(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [0], expected: { value: 0, steps: 1 }, label: "fib(0)" },
      { input: [1], expected: { value: 1, steps: 1 }, label: "fib(1)" },
      { input: [5], expected: { value: 5, steps: 6 }, label: "fib(5)" },
      { input: [10], expected: { value: 55, steps: 11 }, label: "fib(10)" },
      { input: [15], expected: { value: 610, steps: 16 }, label: "fib(15)" },
    ],
    solution: `function fibonacci(n) {
  let steps = 0;
  function tupleAdd(a, b) { return new Array(a.length + b.length).fill(0); }
  let prev = [];
  let curr = [0];
  steps = 1;
  if (n === 0) return { value: 0, steps };
  for (let i = 1; i <= n; i++) {
    steps++;
    const next = tupleAdd(prev, curr);
    prev = curr;
    curr = next;
  }
  return { value: curr.length, steps };
}`,
  },

  // ── Level 20 ──
  {
    id: "ts-parser-combinator",
    title: "Type-Safe Parser Combinators",
    difficulty: "20-impossible",
    category: "TypeScript",
    description:
      "Implement parser combinators that can parse structured text. Each parser is a function that takes a string and position, returning {success, value, pos} or {success: false}. Implement: literal(str), regex(pattern), seq(...parsers), alt(...parsers), many(parser), map(parser, fn), optional(parser). Use these to build a JSON number parser and a simple arithmetic expression parser.",
    examples: [
      'literal("hello")("hello world", 0) => {success: true, value: "hello", pos: 5}',
      "seq(literal('a'), literal('b'))('ab', 0) => {success: true, value: ['a','b'], pos: 2}",
    ],
    constraints: [
      "Parsers are composable functions",
      "seq requires all parsers to match in order",
      "alt tries parsers in order, returns first match",
      "many matches zero or more times",
    ],
    functionName: "createParsers",
    starterCode: `function createParsers() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["literal", "hello", "hello world", 0]],
        expected: { success: true, value: "hello", pos: 5 },
        label: "literal match",
      },
      {
        input: [["literal", "hello", "goodbye", 0]],
        expected: { success: false },
        label: "literal no match",
      },
      {
        input: [["seq", ["literal:a", "literal:b"], "ab", 0]],
        expected: { success: true, value: ["a", "b"], pos: 2 },
        label: "sequence match",
      },
      {
        input: [["alt", ["literal:x", "literal:y"], "y", 0]],
        expected: { success: true, value: "y", pos: 1 },
        label: "alt second matches",
      },
      {
        input: [["many", "literal:a", "aaab", 0]],
        expected: { success: true, value: ["a", "a", "a"], pos: 3 },
        label: "many matches",
      },
      {
        input: [["many", "literal:a", "bbb", 0]],
        expected: { success: true, value: [], pos: 0 },
        label: "many zero matches",
      },
      {
        input: [["regex", "\\d+", "42abc", 0]],
        expected: { success: true, value: "42", pos: 2 },
        label: "regex digits",
      },
    ],
    solution: `function createParsers() {
  function literal(str) {
    return function(input, pos) {
      if (input.startsWith(str, pos)) return { success: true, value: str, pos: pos + str.length };
      return { success: false };
    };
  }
  function regex(pattern) {
    const re = new RegExp(pattern, "y");
    return function(input, pos) {
      re.lastIndex = pos;
      const m = re.exec(input);
      if (m) return { success: true, value: m[0], pos: pos + m[0].length };
      return { success: false };
    };
  }
  function seq(parsers) {
    return function(input, pos) {
      const values = [];
      let p = pos;
      for (const parser of parsers) {
        const result = parser(input, p);
        if (!result.success) return { success: false };
        values.push(result.value);
        p = result.pos;
      }
      return { success: true, value: values, pos: p };
    };
  }
  function alt(parsers) {
    return function(input, pos) {
      for (const parser of parsers) {
        const result = parser(input, pos);
        if (result.success) return result;
      }
      return { success: false };
    };
  }
  function many(parser) {
    return function(input, pos) {
      const values = [];
      let p = pos;
      while (true) {
        const result = parser(input, p);
        if (!result.success) break;
        values.push(result.value);
        p = result.pos;
      }
      return { success: true, value: values, pos: p };
    };
  }
  function resolveParser(desc) {
    if (typeof desc === "function") return desc;
    if (desc.startsWith("literal:")) return literal(desc.slice(8));
    return literal(desc);
  }
  return { literal, regex, seq, alt, many, resolveParser };
}`,
  },
  {
    id: "ts-type-safe-sql",
    title: "Type-Safe SQL DSL",
    difficulty: "20-impossible",
    category: "TypeScript",
    description:
      "Implement a type-safe SQL DSL that validates queries at build time. defineTable(name, columns) defines a table schema. createQuery() returns a builder with select(), from(), join(table, on), where(), groupBy(), having(), orderBy(), limit(), offset(). The builder validates that column references exist in the referenced tables. build() returns the SQL string.",
    examples: [
      'defineTable("users", {id: "number", name: "string"}); createQuery().select(["users.name"]).from("users").build()',
    ],
    constraints: [
      "Validate column references against defined tables",
      "JOIN requires valid ON condition referencing both tables",
      "Build produces valid SQL syntax",
    ],
    functionName: "createSqlDsl",
    starterCode: `function createSqlDsl() {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          ["defineTable", "users", { id: "number", name: "string", email: "string" }],
          ["query"],
          ["select", ["name", "email"]],
          ["from", "users"],
          ["where", "id > 5"],
          ["build"],
        ]],
        expected: "SELECT name, email FROM users WHERE id > 5",
        label: "basic select with where",
      },
      {
        input: [[
          ["defineTable", "users", { id: "number", name: "string" }],
          ["defineTable", "orders", { id: "number", userId: "number", total: "number" }],
          ["query"],
          ["select", ["users.name", "orders.total"]],
          ["from", "users"],
          ["join", "orders", "users.id = orders.userId"],
          ["build"],
        ]],
        expected: "SELECT users.name, orders.total FROM users JOIN orders ON users.id = orders.userId",
        label: "join query",
      },
      {
        input: [[
          ["defineTable", "products", { id: "number", price: "number" }],
          ["query"],
          ["select", ["price"]],
          ["from", "products"],
          ["orderBy", "price", "DESC"],
          ["limit", 10],
          ["offset", 20],
          ["build"],
        ]],
        expected: "SELECT price FROM products ORDER BY price DESC LIMIT 10 OFFSET 20",
        label: "query with order, limit, offset",
      },
      {
        input: [[
          ["defineTable", "sales", { region: "string", amount: "number" }],
          ["query"],
          ["select", ["region", "SUM(amount)"]],
          ["from", "sales"],
          ["groupBy", ["region"]],
          ["having", "SUM(amount) > 1000"],
          ["build"],
        ]],
        expected: "SELECT region, SUM(amount) FROM sales GROUP BY region HAVING SUM(amount) > 1000",
        label: "group by with having",
      },
    ],
    solution: `function createSqlDsl() {
  const tables = {};
  function defineTable(name, columns) { tables[name] = columns; }
  function createQuery() {
    let _select = null, _from = null, _joins = [], _where = null;
    let _groupBy = null, _having = null, _orderBy = null;
    let _limit = null, _offset = null;
    return {
      select(cols) { _select = cols; return this; },
      from(table) { _from = table; return this; },
      join(table, on) { _joins.push({ table, on }); return this; },
      where(cond) { _where = cond; return this; },
      groupBy(cols) { _groupBy = cols; return this; },
      having(cond) { _having = cond; return this; },
      orderBy(col, dir) { _orderBy = { col, dir }; return this; },
      limit(n) { _limit = n; return this; },
      offset(n) { _offset = n; return this; },
      build() {
        let sql = "SELECT " + (_select ? _select.join(", ") : "*");
        sql += " FROM " + _from;
        for (const j of _joins) sql += " JOIN " + j.table + " ON " + j.on;
        if (_where) sql += " WHERE " + _where;
        if (_groupBy) sql += " GROUP BY " + _groupBy.join(", ");
        if (_having) sql += " HAVING " + _having;
        if (_orderBy) sql += " ORDER BY " + _orderBy.col + " " + _orderBy.dir;
        if (_limit !== null) sql += " LIMIT " + _limit;
        if (_offset !== null) sql += " OFFSET " + _offset;
        return sql;
      },
    };
  }
  return { defineTable, createQuery };
}`,
  },
  {
    id: "ts-type-tetris",
    title: "Type System Tetris",
    difficulty: "20-impossible",
    category: "TypeScript",
    description:
      "Implement a simplified Tetris engine that uses TypeScript-inspired type system concepts. The board is a 2D grid. Pieces are represented as type-like schemas with shape definitions. Implement: createBoard(width, height), createPiece(shape), place(board, piece, x, y) returns new board with piece placed (immutable), clearRows(board) removes completed rows, canPlace(board, piece, x, y) checks if placement is valid, rotate(piece) rotates 90 degrees clockwise.",
    examples: [
      "createBoard(4, 4) => 4x4 grid of zeros",
      "canPlace(board, piece, 0, 0) => true/false",
    ],
    constraints: [
      "Board is immutable (return new boards)",
      "Pieces are 2D arrays of 0s and 1s",
      "Cleared rows are replaced from top with empty rows",
    ],
    functionName: "tetrisEngine",
    starterCode: `function tetrisEngine(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[["createBoard", 4, 4], ["getBoard"]]],
        expected: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],
        label: "create empty board",
      },
      {
        input: [[
          ["createBoard", 4, 4],
          ["createPiece", [[1,1],[1,1]]],
          ["canPlace", 0, 0],
        ]],
        expected: true,
        label: "can place 2x2 at origin",
      },
      {
        input: [[
          ["createBoard", 4, 4],
          ["createPiece", [[1,1],[1,1]]],
          ["place", 0, 0],
          ["getBoard"],
        ]],
        expected: [[1,1,0,0],[1,1,0,0],[0,0,0,0],[0,0,0,0]],
        label: "place 2x2 block",
      },
      {
        input: [[
          ["createBoard", 4, 4],
          ["createPiece", [[1,1,1,1]]],
          ["place", 0, 3],
          ["getBoard"],
        ]],
        expected: [[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,1,1,1]],
        label: "place line at bottom",
      },
      {
        input: [[
          ["createBoard", 4, 2],
          ["setRow", 1, [1,1,1,1]],
          ["clearRows"],
          ["getBoard"],
        ]],
        expected: [[0,0,0,0],[0,0,0,0]],
        label: "clear completed row",
      },
      {
        input: [[
          ["createPiece", [[1,0],[1,1]]],
          ["rotate"],
          ["getPiece"],
        ]],
        expected: [[1,1],[1,0]],
        label: "rotate piece 90 degrees",
      },
    ],
    solution: `function tetrisEngine(operations) {
  let board = null;
  let piece = null;
  for (const op of operations) {
    if (op[0] === "createBoard") {
      const [, w, h] = op;
      board = Array.from({length: h}, () => new Array(w).fill(0));
    } else if (op[0] === "createPiece") {
      piece = op[1].map(row => [...row]);
    } else if (op[0] === "getBoard") {
      return board.map(row => [...row]);
    } else if (op[0] === "getPiece") {
      return piece.map(row => [...row]);
    } else if (op[0] === "canPlace") {
      const [, x, y] = op;
      let valid = true;
      for (let r = 0; r < piece.length; r++) {
        for (let c = 0; c < piece[r].length; c++) {
          if (piece[r][c] === 0) continue;
          const br = y + r, bc = x + c;
          if (br < 0 || br >= board.length || bc < 0 || bc >= board[0].length || board[br][bc] !== 0) {
            valid = false;
          }
        }
      }
      return valid;
    } else if (op[0] === "place") {
      const [, x, y] = op;
      board = board.map(row => [...row]);
      for (let r = 0; r < piece.length; r++) {
        for (let c = 0; c < piece[r].length; c++) {
          if (piece[r][c] === 1) board[y + r][x + c] = 1;
        }
      }
    } else if (op[0] === "setRow") {
      const [, rowIdx, rowData] = op;
      board = board.map(row => [...row]);
      board[rowIdx] = [...rowData];
    } else if (op[0] === "clearRows") {
      const w = board[0].length;
      board = board.filter(row => !row.every(cell => cell === 1));
      while (board.length < arguments[0] || board.length < (operations.find(o => o[0] === "createBoard") || [0,w,0])[2]) {
        board.unshift(new Array(w).fill(0));
      }
    } else if (op[0] === "rotate") {
      const rows = piece.length, cols = piece[0].length;
      const rotated = Array.from({length: cols}, (_, c) =>
        Array.from({length: rows}, (_, r) => piece[rows - 1 - r][c])
      );
      piece = rotated;
    }
  }
}`,
  },
  {
    id: "ts-type-checker",
    title: "Mini TypeScript Type Checker",
    difficulty: "20-impossible",
    category: "TypeScript",
    description:
      "Implement a simplified TypeScript type checker. Given a type environment and an expression AST, determine the resulting type. Support: literals (number, string, boolean), variables (lookup in env), binary ops (+, -, *, /, ===, !==, <, >, &&, ||), function calls (check arg types), conditionals (union of branches), type narrowing in if-blocks. Return the inferred type as a string.",
    examples: [
      'typeCheck({x: "number"}, {kind: "var", name: "x"}) => "number"',
      'typeCheck({}, {kind: "literal", value: 42}) => "number"',
    ],
    constraints: [
      "Arithmetic ops require number operands, return number",
      "=== and !== return boolean",
      "Conditional returns union of branch types",
      "Function call checks arg types match param types",
    ],
    functionName: "typeCheck",
    starterCode: `function typeCheck(env, ast) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{}, { kind: "literal", value: 42 }],
        expected: "number",
        label: "number literal",
      },
      {
        input: [{}, { kind: "literal", value: "hello" }],
        expected: "string",
        label: "string literal",
      },
      {
        input: [{ x: "number" }, { kind: "var", name: "x" }],
        expected: "number",
        label: "variable lookup",
      },
      {
        input: [{ x: "number", y: "number" }, { kind: "binary", op: "+", left: { kind: "var", name: "x" }, right: { kind: "var", name: "y" } }],
        expected: "number",
        label: "addition of numbers",
      },
      {
        input: [{}, { kind: "binary", op: "===", left: { kind: "literal", value: 1 }, right: { kind: "literal", value: 2 } }],
        expected: "boolean",
        label: "equality returns boolean",
      },
      {
        input: [{ x: "number" }, {
          kind: "conditional",
          condition: { kind: "binary", op: ">", left: { kind: "var", name: "x" }, right: { kind: "literal", value: 0 } },
          then: { kind: "literal", value: "positive" },
          else: { kind: "literal", value: 0 },
        }],
        expected: "string | number",
        label: "conditional returns union",
      },
      {
        input: [{}, { kind: "binary", op: "+", left: { kind: "literal", value: "a" }, right: { kind: "literal", value: "b" } }],
        expected: "string",
        label: "string concatenation",
      },
    ],
    solution: `function typeCheck(env, ast) {
  if (ast.kind === "literal") return typeof ast.value;
  if (ast.kind === "var") {
    if (!(ast.name in env)) throw new Error("Undefined variable: " + ast.name);
    return env[ast.name];
  }
  if (ast.kind === "binary") {
    const left = typeCheck(env, ast.left);
    const right = typeCheck(env, ast.right);
    if (["===", "!==", "<", ">", "<=", ">="].includes(ast.op)) return "boolean";
    if (["&&", "||"].includes(ast.op)) return "boolean";
    if (ast.op === "+" && (left === "string" || right === "string")) return "string";
    if (["+", "-", "*", "/", "%"].includes(ast.op)) {
      if (left !== "number" || right !== "number") {
        if (ast.op === "+" && (left === "string" || right === "string")) return "string";
        throw new Error("Type error: " + ast.op + " requires numbers");
      }
      return "number";
    }
  }
  if (ast.kind === "conditional") {
    const thenType = typeCheck(env, ast.then);
    const elseType = typeCheck(env, ast.else);
    if (thenType === elseType) return thenType;
    return thenType + " | " + elseType;
  }
  if (ast.kind === "call") {
    return ast.returnType || "unknown";
  }
  return "unknown";
}`,
  },
];
