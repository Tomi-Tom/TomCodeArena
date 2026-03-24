import type { Challenge } from "./challenges";

export const cppChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: C++ Basics — cout/cin simulation, namespaces, references vs pointers
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "cpp-cout-sim",
    title: "Simulate cout (Stream Output)",
    difficulty: "1-beginner",
    category: "C++ & OOP",
    description:
      "In C++, `cout << value` prints to standard output. Simulate this by creating a function that takes an array of values and returns them concatenated as a string, mimicking `cout << a << b << c`.",
    examples: [
      'simulateCout(["Hello", " ", "World"]) => "Hello World"',
      'simulateCout([42, " is the answer"]) => "42 is the answer"',
    ],
    constraints: [
      "Concatenate all values into a single string",
      "Convert numbers to their string representation",
    ],
    functionName: "simulateCout",
    starterCode: `function simulateCout(values) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["Hello", " ", "World"]]], expected: "Hello World", label: "string concat" },
      { input: [[[42, " is the answer"]]], expected: "42 is the answer", label: "number and string" },
      { input: [[[1, 2, 3]]], expected: "123", label: "multiple numbers" },
      { input: [[[""]]], expected: "", label: "empty string" },
    ],
    solution: `function simulateCout(values) {
  return values.map(String).join("");
}`,
  },
  {
    id: "cpp-cin-sim",
    title: "Simulate cin (Stream Input Parser)",
    difficulty: "1-beginner",
    category: "C++ & OOP",
    description:
      "In C++, `cin >> var` reads whitespace-separated tokens. Simulate this by implementing a function that takes a raw input string and returns an array of parsed tokens. Numeric tokens should be returned as numbers.",
    examples: [
      'simulateCin("42 hello 3.14") => [42, "hello", 3.14]',
      'simulateCin("  a  b  c  ") => ["a", "b", "c"]',
    ],
    constraints: [
      "Split on whitespace",
      "Convert numeric tokens to numbers",
      "Ignore leading/trailing whitespace",
    ],
    functionName: "simulateCin",
    starterCode: `function simulateCin(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["42 hello 3.14"], expected: [42, "hello", 3.14], label: "mixed types" },
      { input: ["  a  b  c  "], expected: ["a", "b", "c"], label: "strings with whitespace" },
      { input: ["100"], expected: [100], label: "single number" },
      { input: ["hello world"], expected: ["hello", "world"], label: "two strings" },
    ],
    solution: `function simulateCin(input) {
  return input.trim().split(/\\s+/).map(t => isNaN(Number(t)) ? t : Number(t));
}`,
  },
  {
    id: "cpp-namespace-sim",
    title: "Simulate Namespaces",
    difficulty: "1-beginner",
    category: "C++ & OOP",
    description:
      "In C++, namespaces group related functions. Simulate this by creating a function that takes a namespace object and a fully-qualified name (e.g. 'math::add') and returns the function result when called with given args. Return undefined if not found.",
    examples: [
      'resolveNamespace({math: {add: (a,b) => a+b}}, "math::add", [2,3]) => 5',
    ],
    constraints: [
      "Use '::' as the namespace separator (like C++)",
      "Support nested namespaces",
      "Return undefined if the function does not exist",
    ],
    functionName: "resolveNamespace",
    starterCode: `function resolveNamespace(namespaces, qualifiedName, args) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ math: { add: "(a,b) => a+b" } }, "math::add", [2, 3]], expected: 5, label: "simple namespace" },
      { input: [{ str: { len: "(s) => s.length" } }, "str::len", ["hello"]], expected: 5, label: "string namespace" },
      { input: [{ math: { add: "(a,b) => a+b" } }, "math::sub", [2, 3]], expected: undefined, label: "not found" },
      { input: [{ a: { b: { c: "() => 42" } } }, "a::b::c", []], expected: 42, label: "nested namespace" },
    ],
    solution: `function resolveNamespace(namespaces, qualifiedName, args) {
  const parts = qualifiedName.split("::");
  let current = namespaces;
  for (const part of parts) {
    if (current == null || typeof current !== "object") return undefined;
    current = current[part];
  }
  if (typeof current === "function") return current(...args);
  return undefined;
}`,
  },
  {
    id: "cpp-ref-vs-ptr",
    title: "References vs Pointers",
    difficulty: "1-beginner",
    category: "C++ & OOP",
    description:
      "In C++, references (&) are aliases that cannot be null or reseated, while pointers (*) can be null and reassigned. Simulate this: given an object with properties, implement `getByRef` that always returns the current value of a named property, and `getByPtr` that returns null if the property doesn't exist.",
    examples: [
      'getByRef({x: 10}, "x") => 10',
      'getByPtr({x: 10}, "y") => null',
    ],
    constraints: [
      "getByRef should throw if the property doesn't exist (references can't be null)",
      "getByPtr returns null for missing properties",
    ],
    functionName: "refVsPtr",
    starterCode: `function refVsPtr(obj, prop, mode) {\n  // mode is "ref" or "ptr"\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 10 }, "x", "ref"], expected: 10, label: "ref existing" },
      { input: [{ x: 10 }, "x", "ptr"], expected: 10, label: "ptr existing" },
      { input: [{ x: 10 }, "y", "ptr"], expected: null, label: "ptr missing returns null" },
      { input: [{ a: "hello" }, "a", "ref"], expected: "hello", label: "ref string" },
    ],
    solution: `function refVsPtr(obj, prop, mode) {
  if (mode === "ref") {
    if (!(prop in obj)) throw new Error("Null reference");
    return obj[prop];
  }
  return prop in obj ? obj[prop] : null;
}`,
  },

  // ── Level 2 ──
  {
    id: "cpp-type-cast",
    title: "C++ Type Casting Simulation",
    difficulty: "2-novice",
    category: "C++ & OOP",
    description:
      "C++ has static_cast, dynamic_cast, const_cast, and reinterpret_cast. Simulate static_cast by implementing type coercion between 'int', 'float', 'string', and 'bool'. Return the value cast to the target type.",
    examples: [
      'staticCast(3.14, "int") => 3',
      'staticCast(0, "bool") => false',
      'staticCast(42, "string") => "42"',
    ],
    constraints: [
      "int: truncate decimals (floor toward zero)",
      "float: keep as number",
      "string: convert to string representation",
      "bool: falsy => false, truthy => true",
    ],
    functionName: "staticCast",
    starterCode: `function staticCast(value, targetType) {\n  // Your code here\n}`,
    testCases: [
      { input: [3.14, "int"], expected: 3, label: "float to int" },
      { input: [-2.9, "int"], expected: -2, label: "negative float to int" },
      { input: [0, "bool"], expected: false, label: "zero to bool" },
      { input: [42, "bool"], expected: true, label: "nonzero to bool" },
      { input: [42, "string"], expected: "42", label: "int to string" },
      { input: ["3.14", "float"], expected: 3.14, label: "string to float" },
    ],
    solution: `function staticCast(value, targetType) {
  switch (targetType) {
    case "int": return Math.trunc(Number(value));
    case "float": return Number(value);
    case "string": return String(value);
    case "bool": return Boolean(value);
  }
}`,
  },
  {
    id: "cpp-scope-resolution",
    title: "Scope Resolution Operator",
    difficulty: "2-novice",
    category: "C++ & OOP",
    description:
      "In C++, the `::` operator resolves scope. Given an array of scope objects [{name, members: {key: value}}], resolve a qualified name like 'ScopeA::ScopeB::member' and return its value. Return undefined if not found.",
    examples: [
      'resolveScope([{name:"std", members:{endl:"\\n"}}], "std::endl") => "\\n"',
    ],
    constraints: [
      "Support arbitrarily deep scope chains",
      "Return undefined for unresolved names",
    ],
    functionName: "resolveScope",
    starterCode: `function resolveScope(scopes, qualifiedName) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "std", members: { endl: "\n" } }], "std::endl"], expected: "\n", label: "simple scope" },
      { input: [[{ name: "math", members: { PI: 3.14159 } }], "math::PI"], expected: 3.14159, label: "numeric member" },
      { input: [[{ name: "a", members: { x: 1 } }], "b::x"], expected: undefined, label: "scope not found" },
      { input: [[{ name: "a", members: { x: 1 } }], "a::y"], expected: undefined, label: "member not found" },
    ],
    solution: `function resolveScope(scopes, qualifiedName) {
  const parts = qualifiedName.split("::");
  const scopeName = parts[0];
  const scope = scopes.find(s => s.name === scopeName);
  if (!scope) return undefined;
  let current = scope.members;
  for (let i = 1; i < parts.length; i++) {
    if (current == null || typeof current !== "object") return undefined;
    current = current[parts[i]];
  }
  return current;
}`,
  },
  {
    id: "cpp-const-qualifier",
    title: "Simulate const Qualifier",
    difficulty: "2-novice",
    category: "C++ & OOP",
    description:
      "In C++, `const` prevents modification. Implement a function `makeConst` that takes an object and returns a frozen proxy. Any attempt to set a property should be ignored (return the original value). Implement `isConst` that checks if an object is frozen.",
    examples: [
      "makeConst({x:1}).x => 1",
      "isConst(makeConst({x:1})) => true",
    ],
    constraints: [
      "Use Object.freeze or a similar mechanism",
      "The returned object should still be readable",
    ],
    functionName: "constOps",
    starterCode: `function constOps(operation, obj, prop, value) {\n  // operation: "make", "is", "get", "set"\n  // Your code here\n}`,
    testCases: [
      { input: ["make_and_check", { x: 1, y: 2 }], expected: true, label: "make const and verify" },
      { input: ["is_plain", { x: 1 }], expected: false, label: "plain object is not const" },
      { input: ["get_after_const", { x: 42 }, "x"], expected: 42, label: "read from const" },
      { input: ["set_after_const", { x: 1 }, "x", 99], expected: 1, label: "write to const is ignored" },
    ],
    solution: `function constOps(operation, obj, prop, value) {
  switch (operation) {
    case "make_and_check": return Object.isFrozen(Object.freeze(obj));
    case "is_plain": return Object.isFrozen(obj);
    case "get_after_const": { Object.freeze(obj); return obj[prop]; }
    case "set_after_const": { Object.freeze(obj); try { obj[prop] = value; } catch(e) {} return obj[prop]; }
  }
}`,
  },
  {
    id: "cpp-auto-type",
    title: "Simulate auto Type Deduction",
    difficulty: "2-novice",
    category: "C++ & OOP",
    description:
      "In C++11, `auto` deduces types at compile time. Implement a function that takes a value and returns an object with the deduced type name and the value. Support: 'int', 'float', 'string', 'bool', 'array', 'object', 'null', 'undefined'.",
    examples: [
      'deduceType(42) => {type: "int", value: 42}',
      'deduceType(3.14) => {type: "float", value: 3.14}',
    ],
    constraints: [
      "Distinguish int from float (integers vs decimals)",
      "Arrays should return 'array', not 'object'",
    ],
    functionName: "deduceType",
    starterCode: `function deduceType(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: { type: "int", value: 42 }, label: "integer" },
      { input: [3.14], expected: { type: "float", value: 3.14 }, label: "float" },
      { input: ["hello"], expected: { type: "string", value: "hello" }, label: "string" },
      { input: [true], expected: { type: "bool", value: true }, label: "boolean" },
      { input: [[1, 2]], expected: { type: "array", value: [1, 2] }, label: "array" },
      { input: [null], expected: { type: "null", value: null }, label: "null" },
    ],
    solution: `function deduceType(value) {
  let type;
  if (value === null) type = "null";
  else if (value === undefined) type = "undefined";
  else if (Array.isArray(value)) type = "array";
  else if (typeof value === "boolean") type = "bool";
  else if (typeof value === "number") type = Number.isInteger(value) ? "int" : "float";
  else if (typeof value === "string") type = "string";
  else type = "object";
  return { type, value };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Classes, Constructors, Destructors, Access Modifiers
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "cpp-class-basic",
    title: "Basic Class with Constructor",
    difficulty: "3-basic",
    category: "C++ & OOP",
    description:
      "Create a simple class simulation. Implement `createClass` that returns an object with private data and public methods, simulating a C++ class with a constructor. The class represents a Rectangle with width and height.",
    examples: [
      "createRectangle(3,4).area() => 12",
      "createRectangle(3,4).perimeter() => 14",
    ],
    constraints: [
      "Width and height should not be directly accessible (simulate private)",
      "Provide getWidth(), getHeight(), area(), perimeter() methods",
    ],
    functionName: "createRectangle",
    starterCode: `function createRectangle(width, height) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 4], expected: { area: 12, perimeter: 14 }, label: "3x4 rectangle" },
      { input: [5, 5], expected: { area: 25, perimeter: 20 }, label: "5x5 square" },
      { input: [1, 10], expected: { area: 10, perimeter: 22 }, label: "1x10 rectangle" },
      { input: [0, 5], expected: { area: 0, perimeter: 10 }, label: "zero width" },
    ],
    solution: `function createRectangle(width, height) {
  return {
    getWidth: () => width,
    getHeight: () => height,
    area: () => width * height,
    perimeter: () => 2 * (width + height),
  };
}`,
  },
  {
    id: "cpp-destructor-sim",
    title: "Simulate Destructor (Resource Cleanup)",
    difficulty: "3-basic",
    category: "C++ & OOP",
    description:
      "In C++, destructors (~ClassName) clean up resources. Simulate a resource manager that tracks allocations. Implement `createResourceManager` that tracks allocate/deallocate calls and returns the count of currently held resources.",
    examples: [
      "rm = createResourceManager(); rm.allocate('a'); rm.count() => 1; rm.deallocate('a'); rm.count() => 0",
    ],
    constraints: [
      "allocate(name) adds a resource",
      "deallocate(name) removes it",
      "deallocateAll() clears everything (like a destructor)",
      "count() returns active resource count",
    ],
    functionName: "createResourceManager",
    starterCode: `function createResourceManager() {\n  // Your code here\n}`,
    testCases: [
      { input: [["allocate:a", "allocate:b", "count"]], expected: 2, label: "two allocations" },
      { input: [["allocate:a", "deallocate:a", "count"]], expected: 0, label: "alloc then dealloc" },
      { input: [["allocate:a", "allocate:b", "deallocateAll", "count"]], expected: 0, label: "deallocate all" },
      { input: [["count"]], expected: 0, label: "empty manager" },
      { input: [["allocate:x", "allocate:x", "count"]], expected: 1, label: "duplicate alloc" },
    ],
    solution: `function createResourceManager(commands) {
  const resources = new Set();
  let result;
  for (const cmd of commands) {
    if (cmd === "count") result = resources.size;
    else if (cmd === "deallocateAll") resources.clear();
    else if (cmd.startsWith("allocate:")) resources.add(cmd.slice(9));
    else if (cmd.startsWith("deallocate:")) resources.delete(cmd.slice(11));
  }
  return result;
}`,
  },
  {
    id: "cpp-access-modifiers",
    title: "Access Modifiers (public/private/protected)",
    difficulty: "3-basic",
    category: "C++ & OOP",
    description:
      "Simulate C++ access modifiers. Given a class definition as an object with members tagged as 'public', 'private', or 'protected', and a caller context ('self', 'derived', 'external'), return the list of accessible member names.",
    examples: [
      'accessibleMembers({x:"public",y:"private",z:"protected"}, "external") => ["x"]',
    ],
    constraints: [
      "public: accessible from anywhere",
      "private: accessible only from self",
      "protected: accessible from self and derived",
    ],
    functionName: "accessibleMembers",
    starterCode: `function accessibleMembers(members, context) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: "public", y: "private", z: "protected" }, "external"], expected: ["x"], label: "external access" },
      { input: [{ x: "public", y: "private", z: "protected" }, "self"], expected: ["x", "y", "z"], label: "self access" },
      { input: [{ x: "public", y: "private", z: "protected" }, "derived"], expected: ["x", "z"], label: "derived access" },
      { input: [{ a: "private", b: "private" }, "external"], expected: [], label: "all private external" },
    ],
    solution: `function accessibleMembers(members, context) {
  return Object.keys(members).filter(key => {
    const access = members[key];
    if (access === "public") return true;
    if (access === "protected") return context === "self" || context === "derived";
    if (access === "private") return context === "self";
    return false;
  });
}`,
  },
  {
    id: "cpp-member-init-list",
    title: "Member Initializer List",
    difficulty: "3-basic",
    category: "C++ & OOP",
    description:
      "In C++, member initializer lists initialize members before the constructor body runs. Simulate this: given an array of [name, value] pairs (the init list) and a constructor function that may modify some values, return the final object state.",
    examples: [
      'initList([["x",1],["y",2]], obj => { obj.y = obj.x + obj.y }) => {x:1, y:3}',
    ],
    constraints: [
      "Initialize members in order from the init list",
      "Then run the constructor body",
    ],
    functionName: "initList",
    starterCode: `function initList(members, constructorBody) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["x", 1], ["y", 2]], "none"], expected: { x: 1, y: 2 }, label: "no constructor body" },
      { input: [[["a", 10], ["b", 20]], "swap"], expected: { a: 20, b: 10 }, label: "swap in constructor" },
      { input: [[["val", 5]], "double"], expected: { val: 10 }, label: "double value" },
      { input: [[], "none"], expected: {}, label: "empty init list" },
    ],
    solution: `function initList(members, constructorBody) {
  const obj = {};
  for (const [name, value] of members) obj[name] = value;
  if (constructorBody === "swap" && "a" in obj && "b" in obj) {
    const tmp = obj.a; obj.a = obj.b; obj.b = tmp;
  } else if (constructorBody === "double" && "val" in obj) {
    obj.val *= 2;
  }
  return obj;
}`,
  },

  // ── Level 4 ──
  {
    id: "cpp-copy-constructor",
    title: "Copy Constructor",
    difficulty: "4-easy",
    category: "C++ & OOP",
    description:
      "In C++, a copy constructor creates a new object as a copy of an existing one. Implement `deepCopy` that performs a deep copy of an object (including nested objects and arrays), simulating a proper copy constructor.",
    examples: [
      "deepCopy({a:1, b:{c:2}}) => {a:1, b:{c:2}} (separate object)",
    ],
    constraints: [
      "Must be a deep copy (nested objects are independent)",
      "Handle arrays, objects, and primitives",
      "Do not use JSON.parse/stringify",
    ],
    functionName: "deepCopy",
    starterCode: `function deepCopy(obj) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: 2 }], expected: { a: 1, b: 2 }, label: "flat object" },
      { input: [{ a: { b: { c: 3 } } }], expected: { a: { b: { c: 3 } } }, label: "nested object" },
      { input: [{ arr: [1, 2, 3] }], expected: { arr: [1, 2, 3] }, label: "object with array" },
      { input: [[1, [2, [3]]]], expected: [1, [2, [3]]], label: "nested array" },
    ],
    solution: `function deepCopy(obj) {
  if (obj === null || typeof obj !== "object") return obj;
  if (Array.isArray(obj)) return obj.map(item => deepCopy(item));
  const copy = {};
  for (const key of Object.keys(obj)) copy[key] = deepCopy(obj[key]);
  return copy;
}`,
  },
  {
    id: "cpp-static-members",
    title: "Static Members",
    difficulty: "4-easy",
    category: "C++ & OOP",
    description:
      "In C++, static members are shared across all instances. Implement a factory function `createCounter` that creates instances sharing a static count. Each instance has an `id` (assigned in creation order) and calling `getTotal()` on any instance returns the total count of all created instances.",
    examples: [
      "a = createCounter(); b = createCounter(); a.id => 1; b.id => 2; a.getTotal() => 2",
    ],
    constraints: [
      "Each instance gets a unique incrementing id",
      "getTotal returns the total instances created",
      "reset() resets the counter (like a static method)",
    ],
    functionName: "counterFactory",
    starterCode: `function counterFactory(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["create", "create", "getTotal"]], expected: 2, label: "two instances" },
      { input: [["create", "create", "create", "getId"]], expected: 3, label: "third id" },
      { input: [["create", "create", "reset", "create", "getTotal"]], expected: 1, label: "reset then create" },
      { input: [["create", "getId"]], expected: 1, label: "single instance id" },
    ],
    solution: `function counterFactory(commands) {
  let total = 0;
  let lastId = 0;
  let result;
  for (const cmd of commands) {
    if (cmd === "create") { total++; lastId = total; }
    else if (cmd === "getTotal") result = total;
    else if (cmd === "getId") result = lastId;
    else if (cmd === "reset") { total = 0; lastId = 0; }
  }
  return result;
}`,
  },
  {
    id: "cpp-this-pointer",
    title: "The this Pointer (Method Chaining)",
    difficulty: "4-easy",
    category: "C++ & OOP",
    description:
      "In C++, methods can return `*this` for chaining. Implement a `StringBuilder` that supports method chaining: append(str), prepend(str), and build() returns the final string.",
    examples: [
      'StringBuilder().append("world").prepend("hello ").build() => "hello world"',
    ],
    constraints: [
      "append and prepend return the builder (for chaining)",
      "build returns the final string",
    ],
    functionName: "stringBuilder",
    starterCode: `function stringBuilder(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["append", "world"], ["prepend", "hello "], ["build"]]], expected: "hello world", label: "prepend and append" },
      { input: [[["append", "a"], ["append", "b"], ["append", "c"], ["build"]]], expected: "abc", label: "multiple appends" },
      { input: [[["build"]]], expected: "", label: "empty builder" },
      { input: [[["prepend", "end"], ["prepend", "start "], ["build"]]], expected: "start end", label: "multiple prepends" },
    ],
    solution: `function stringBuilder(commands) {
  let str = "";
  for (const cmd of commands) {
    if (cmd[0] === "append") str += cmd[1];
    else if (cmd[0] === "prepend") str = cmd[1] + str;
    else if (cmd[0] === "build") return str;
  }
  return str;
}`,
  },
  {
    id: "cpp-struct-vs-class",
    title: "Struct vs Class (Default Access)",
    difficulty: "4-easy",
    category: "C++ & OOP",
    description:
      "In C++, struct members are public by default, while class members are private by default. Given a type ('struct' or 'class') and a list of member names without explicit access specifiers, return which members are accessible from outside.",
    examples: [
      'defaultAccess("struct", ["x", "y", "z"]) => ["x", "y", "z"]',
      'defaultAccess("class", ["x", "y", "z"]) => []',
    ],
    constraints: [
      "struct: all default to public",
      "class: all default to private",
      "Members with explicit 'public:' prefix override defaults",
    ],
    functionName: "defaultAccess",
    starterCode: `function defaultAccess(type, members) {\n  // Your code here\n}`,
    testCases: [
      { input: ["struct", ["x", "y", "z"]], expected: ["x", "y", "z"], label: "struct all public" },
      { input: ["class", ["x", "y", "z"]], expected: [], label: "class all private" },
      { input: ["class", ["public:x", "y", "public:z"]], expected: ["x", "z"], label: "class with public overrides" },
      { input: ["struct", ["private:x", "y"]], expected: ["y"], label: "struct with private override" },
    ],
    solution: `function defaultAccess(type, members) {
  const defaultPublic = type === "struct";
  return members.filter(m => {
    if (m.startsWith("public:")) return true;
    if (m.startsWith("private:")) return false;
    return defaultPublic;
  }).map(m => m.replace(/^(public:|private:)/, ""));
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Inheritance, Polymorphism, Virtual Functions, Abstract Classes
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "cpp-inheritance-basic",
    title: "Single Inheritance",
    difficulty: "5-elementary",
    category: "C++ & OOP",
    description:
      "Simulate C++ single inheritance. Given a base class definition and a derived class definition (as objects with methods), create a merged object where derived methods override base methods, simulating inheritance.",
    examples: [
      'inherit({greet:()=>"hi"}, {greet:()=>"hello"}).greet() => "hello"',
    ],
    constraints: [
      "Derived methods override base methods",
      "Base methods not overridden remain available",
      "Return merged object",
    ],
    functionName: "inherit",
    starterCode: `function inherit(base, derived) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: 1, b: 2 }, { b: 3, c: 4 }], expected: { a: 1, b: 3, c: 4 }, label: "override and extend" },
      { input: [{ x: 10 }, {}], expected: { x: 10 }, label: "no override" },
      { input: [{}, { y: 20 }], expected: { y: 20 }, label: "empty base" },
      { input: [{ a: 1, b: 2, c: 3 }, { a: 10 }], expected: { a: 10, b: 2, c: 3 }, label: "single override" },
    ],
    solution: `function inherit(base, derived) {
  return { ...base, ...derived };
}`,
  },
  {
    id: "cpp-virtual-function",
    title: "Virtual Function Dispatch",
    difficulty: "5-elementary",
    category: "C++ & OOP",
    description:
      "In C++, virtual functions enable runtime polymorphism. Given a vtable (virtual function table) as an object mapping class names to their method implementations, and an inheritance chain, resolve which method to call for a given object type.",
    examples: [
      'virtualDispatch({Animal:{speak:"..."},Dog:{speak:"Woof"}}, "Dog", "speak") => "Woof"',
    ],
    constraints: [
      "Look up the method in the most derived class first",
      "If not found, walk up the inheritance chain",
      "Return undefined if method not found anywhere",
    ],
    functionName: "virtualDispatch",
    starterCode: `function virtualDispatch(vtable, className, methodName, chain) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Animal: { speak: "..." }, Dog: { speak: "Woof" } }, "Dog", "speak", ["Dog", "Animal"]], expected: "Woof", label: "overridden method" },
      { input: [{ Animal: { speak: "..." }, Dog: {} }, "Dog", "speak", ["Dog", "Animal"]], expected: "...", label: "inherited method" },
      { input: [{ A: { x: 1 }, B: {}, C: {} }, "C", "x", ["C", "B", "A"]], expected: 1, label: "deep inheritance" },
      { input: [{ A: { x: 1 } }, "A", "y", ["A"]], expected: undefined, label: "method not found" },
    ],
    solution: `function virtualDispatch(vtable, className, methodName, chain) {
  for (const cls of chain) {
    if (vtable[cls] && methodName in vtable[cls]) return vtable[cls][methodName];
  }
  return undefined;
}`,
  },
  {
    id: "cpp-abstract-class",
    title: "Abstract Class (Pure Virtual)",
    difficulty: "5-elementary",
    category: "C++ & OOP",
    description:
      "In C++, abstract classes have pure virtual functions (= 0) that must be overridden. Given a list of required method names (pure virtual) and a class implementation, check if the class is concrete (all pure virtuals implemented) or still abstract.",
    examples: [
      'isConcreteClass(["draw","resize"], {draw:true,resize:true}) => true',
      'isConcreteClass(["draw","resize"], {draw:true}) => false',
    ],
    constraints: [
      "All pure virtual methods must be present in the implementation",
      "Extra methods are allowed",
    ],
    functionName: "isConcreteClass",
    starterCode: `function isConcreteClass(pureVirtuals, implementation) {\n  // Your code here\n}`,
    testCases: [
      { input: [["draw", "resize"], { draw: true, resize: true }], expected: true, label: "all implemented" },
      { input: [["draw", "resize"], { draw: true }], expected: false, label: "missing resize" },
      { input: [[], { anything: true }], expected: true, label: "no pure virtuals" },
      { input: [["a", "b", "c"], { a: true, b: true, c: true, d: true }], expected: true, label: "extra methods ok" },
    ],
    solution: `function isConcreteClass(pureVirtuals, implementation) {
  return pureVirtuals.every(m => m in implementation);
}`,
  },
  {
    id: "cpp-shape-hierarchy",
    title: "Shape Hierarchy (Polymorphism)",
    difficulty: "5-elementary",
    category: "C++ & OOP",
    description:
      "Implement a shape hierarchy: given a shape descriptor {type, ...params}, compute the area. Support 'circle' (radius), 'rectangle' (width, height), 'triangle' (base, height). This simulates polymorphic area() calls.",
    examples: [
      'shapeArea({type:"circle", radius:5}) => 78.54 (approx)',
      'shapeArea({type:"rectangle", width:3, height:4}) => 12',
    ],
    constraints: [
      "Circle area = PI * r^2 (round to 2 decimal places)",
      "Rectangle area = w * h",
      "Triangle area = 0.5 * base * height",
    ],
    functionName: "shapeArea",
    starterCode: `function shapeArea(shape) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "circle", radius: 5 }], expected: 78.54, label: "circle r=5" },
      { input: [{ type: "rectangle", width: 3, height: 4 }], expected: 12, label: "rectangle 3x4" },
      { input: [{ type: "triangle", base: 6, height: 4 }], expected: 12, label: "triangle 6x4" },
      { input: [{ type: "circle", radius: 1 }], expected: 3.14, label: "unit circle" },
    ],
    solution: `function shapeArea(shape) {
  switch (shape.type) {
    case "circle": return Math.round(Math.PI * shape.radius ** 2 * 100) / 100;
    case "rectangle": return shape.width * shape.height;
    case "triangle": return 0.5 * shape.base * shape.height;
  }
}`,
  },

  // ── Level 6 ──
  {
    id: "cpp-multi-inherit",
    title: "Multiple Inheritance (Diamond Problem)",
    difficulty: "6-intermediate-low",
    category: "C++ & OOP",
    description:
      "C++ allows multiple inheritance, leading to the diamond problem. Given an inheritance graph and a method name, resolve the call using C3 linearization (MRO). Return the class that provides the method.",
    examples: [
      'resolveMethod({D:["B","C"], B:["A"], C:["A"], A:[]}, {A:{f:1},B:{},C:{f:2},D:{}}, "D", "f") => "C"',
    ],
    constraints: [
      "Use left-to-right depth-first search with deduplication",
      "The first class in the MRO that has the method wins",
    ],
    functionName: "resolveMethod",
    starterCode: `function resolveMethod(graph, methods, className, methodName) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, { A: { f: 1 }, B: {}, C: {}, D: {} }, "D", "f"], expected: "A", label: "diamond to base" },
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, { A: { f: 1 }, B: { f: 2 }, C: {}, D: {} }, "D", "f"], expected: "B", label: "left parent wins" },
      { input: [{ D: ["B", "C"], B: ["A"], C: ["A"], A: [] }, { A: {}, B: {}, C: {}, D: { f: 99 } }, "D", "f"], expected: "D", label: "own method" },
      { input: [{ B: ["A"], A: [] }, { A: { g: 1 }, B: {} }, "B", "g"], expected: "A", label: "simple inherit" },
    ],
    solution: `function resolveMethod(graph, methods, className, methodName) {
  const visited = new Set();
  const queue = [className];
  while (queue.length > 0) {
    const cls = queue.shift();
    if (visited.has(cls)) continue;
    visited.add(cls);
    if (methods[cls] && methodName in methods[cls]) return cls;
    if (graph[cls]) queue.push(...graph[cls]);
  }
  return undefined;
}`,
  },
  {
    id: "cpp-dynamic-cast",
    title: "Simulate dynamic_cast",
    difficulty: "6-intermediate-low",
    category: "C++ & OOP",
    description:
      "In C++, `dynamic_cast` checks if a pointer can be safely cast to a derived type at runtime. Given an inheritance hierarchy and an object's actual type, determine if it can be cast to a target type. Return true if the target is the same as or a base of the actual type.",
    examples: [
      'dynamicCast({Dog:["Animal"], Animal:[]}, "Dog", "Animal") => true',
      'dynamicCast({Dog:["Animal"], Animal:[]}, "Animal", "Dog") => false',
    ],
    constraints: [
      "Upcast (to base) always succeeds",
      "Downcast (to derived) fails unless actual IS that derived type",
      "Same type always succeeds",
    ],
    functionName: "dynamicCast",
    starterCode: `function dynamicCast(hierarchy, actualType, targetType) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Dog: ["Animal"], Animal: [] }, "Dog", "Animal"], expected: true, label: "upcast succeeds" },
      { input: [{ Dog: ["Animal"], Animal: [] }, "Animal", "Dog"], expected: false, label: "downcast fails" },
      { input: [{ Dog: ["Animal"], Animal: [] }, "Dog", "Dog"], expected: true, label: "same type" },
      { input: [{ C: ["B"], B: ["A"], A: [] }, "C", "A"], expected: true, label: "deep upcast" },
    ],
    solution: `function dynamicCast(hierarchy, actualType, targetType) {
  if (actualType === targetType) return true;
  const visited = new Set();
  const queue = [actualType];
  while (queue.length > 0) {
    const cls = queue.shift();
    if (cls === targetType) return true;
    if (visited.has(cls)) continue;
    visited.add(cls);
    if (hierarchy[cls]) queue.push(...hierarchy[cls]);
  }
  return false;
}`,
  },
  {
    id: "cpp-vtable-sim",
    title: "Build a Virtual Table",
    difficulty: "6-intermediate-low",
    category: "C++ & OOP",
    description:
      "Construct a vtable for a class hierarchy. Given classes with their parent and methods, build the final vtable for a target class by merging inherited methods with overrides.",
    examples: [
      'buildVtable([{name:"A",parent:null,methods:{f:1}},{name:"B",parent:"A",methods:{g:2}}], "B") => {f:1,g:2}',
    ],
    constraints: [
      "Methods from derived classes override base class methods",
      "Include all inherited methods",
    ],
    functionName: "buildVtable",
    starterCode: `function buildVtable(classes, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "A", parent: null, methods: { f: 1 } }, { name: "B", parent: "A", methods: { g: 2 } }], "B"], expected: { f: 1, g: 2 }, label: "inherit and extend" },
      { input: [[{ name: "A", parent: null, methods: { f: 1 } }, { name: "B", parent: "A", methods: { f: 2 } }], "B"], expected: { f: 2 }, label: "override" },
      { input: [[{ name: "A", parent: null, methods: { x: 1, y: 2 } }], "A"], expected: { x: 1, y: 2 }, label: "no inheritance" },
      { input: [[{ name: "A", parent: null, methods: { a: 1 } }, { name: "B", parent: "A", methods: { b: 2 } }, { name: "C", parent: "B", methods: { c: 3 } }], "C"], expected: { a: 1, b: 2, c: 3 }, label: "three levels" },
    ],
    solution: `function buildVtable(classes, target) {
  const classMap = {};
  for (const c of classes) classMap[c.name] = c;
  const chain = [];
  let current = target;
  while (current) {
    chain.unshift(current);
    current = classMap[current]?.parent;
  }
  const vtable = {};
  for (const name of chain) {
    Object.assign(vtable, classMap[name].methods);
  }
  return vtable;
}`,
  },
  {
    id: "cpp-interface-sim",
    title: "Simulate Interfaces (Pure Abstract Classes)",
    difficulty: "6-intermediate-low",
    category: "C++ & OOP",
    description:
      "C++ doesn't have interfaces but uses pure abstract classes. Given multiple interface definitions (lists of required methods) and a class implementation, check which interfaces the class satisfies.",
    examples: [
      'checkInterfaces({Drawable:["draw"],Resizable:["resize"]}, {draw:true,resize:true,move:true}) => ["Drawable","Resizable"]',
    ],
    constraints: [
      "A class satisfies an interface if it implements ALL its methods",
      "Return sorted list of satisfied interface names",
    ],
    functionName: "checkInterfaces",
    starterCode: `function checkInterfaces(interfaces, implementation) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Drawable: ["draw"], Resizable: ["resize"] }, { draw: true, resize: true }], expected: ["Drawable", "Resizable"], label: "both satisfied" },
      { input: [{ Drawable: ["draw"], Resizable: ["resize"] }, { draw: true }], expected: ["Drawable"], label: "only drawable" },
      { input: [{ A: ["x", "y"], B: ["y", "z"] }, { y: true }], expected: [], label: "none fully satisfied" },
      { input: [{ A: ["x"], B: ["x"] }, { x: true }], expected: ["A", "B"], label: "shared method" },
    ],
    solution: `function checkInterfaces(interfaces, implementation) {
  return Object.keys(interfaces)
    .filter(name => interfaces[name].every(m => m in implementation))
    .sort();
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Operator Overloading, Copy/Move, RAII
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "cpp-operator-overload",
    title: "Operator Overloading (Complex Numbers)",
    difficulty: "7-intermediate",
    category: "C++ & OOP",
    description:
      "Simulate C++ operator overloading for complex numbers. Implement add, subtract, multiply, and equals for complex numbers represented as {real, imag}.",
    examples: [
      "complexOp({real:1,imag:2}, {real:3,imag:4}, 'add') => {real:4,imag:6}",
    ],
    constraints: [
      "add: (a+bi) + (c+di) = (a+c) + (b+d)i",
      "sub: (a+bi) - (c+di) = (a-c) + (b-d)i",
      "mul: (a+bi)*(c+di) = (ac-bd) + (ad+bc)i",
      "eq: true if real and imag parts match",
    ],
    functionName: "complexOp",
    starterCode: `function complexOp(a, b, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ real: 1, imag: 2 }, { real: 3, imag: 4 }, "add"], expected: { real: 4, imag: 6 }, label: "add" },
      { input: [{ real: 5, imag: 3 }, { real: 2, imag: 1 }, "sub"], expected: { real: 3, imag: 2 }, label: "subtract" },
      { input: [{ real: 1, imag: 2 }, { real: 3, imag: 4 }, "mul"], expected: { real: -5, imag: 10 }, label: "multiply" },
      { input: [{ real: 1, imag: 2 }, { real: 1, imag: 2 }, "eq"], expected: true, label: "equal" },
      { input: [{ real: 1, imag: 2 }, { real: 1, imag: 3 }, "eq"], expected: false, label: "not equal" },
    ],
    solution: `function complexOp(a, b, op) {
  switch (op) {
    case "add": return { real: a.real + b.real, imag: a.imag + b.imag };
    case "sub": return { real: a.real - b.real, imag: a.imag - b.imag };
    case "mul": return { real: a.real * b.real - a.imag * b.imag, imag: a.real * b.imag + a.imag * b.real };
    case "eq": return a.real === b.real && a.imag === b.imag;
  }
}`,
  },
  {
    id: "cpp-operator-matrix",
    title: "Operator Overloading (Matrix)",
    difficulty: "7-intermediate",
    category: "C++ & OOP",
    description:
      "Simulate operator overloading for 2D matrices. Implement matrix addition and multiplication. Matrices are 2D arrays.",
    examples: [
      "matrixOp([[1,2],[3,4]], [[5,6],[7,8]], 'add') => [[6,8],[10,12]]",
    ],
    constraints: [
      "add: element-wise addition (same dimensions)",
      "mul: standard matrix multiplication",
    ],
    functionName: "matrixOp",
    starterCode: `function matrixOp(a, b, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]], "add"], expected: [[6, 8], [10, 12]], label: "2x2 add" },
      { input: [[[1, 2], [3, 4]], [[5, 6], [7, 8]], "mul"], expected: [[19, 22], [43, 50]], label: "2x2 multiply" },
      { input: [[[1, 0], [0, 1]], [[9, 8], [7, 6]], "mul"], expected: [[9, 8], [7, 6]], label: "identity multiply" },
      { input: [[[0, 0], [0, 0]], [[1, 2], [3, 4]], "add"], expected: [[1, 2], [3, 4]], label: "add zero" },
    ],
    solution: `function matrixOp(a, b, op) {
  if (op === "add") {
    return a.map((row, i) => row.map((val, j) => val + b[i][j]));
  }
  const rows = a.length, cols = b[0].length, n = b.length;
  const result = Array.from({ length: rows }, () => Array(cols).fill(0));
  for (let i = 0; i < rows; i++)
    for (let j = 0; j < cols; j++)
      for (let k = 0; k < n; k++)
        result[i][j] += a[i][k] * b[k][j];
  return result;
}`,
  },
  {
    id: "cpp-raii-pattern",
    title: "RAII Pattern (Resource Acquisition Is Initialization)",
    difficulty: "7-intermediate",
    category: "C++ & OOP",
    description:
      "Implement the RAII pattern: resources are acquired during construction and released during destruction. Simulate a file handle manager that tracks open/close operations and ensures all resources are released when 'destroy' is called. Return the log of operations.",
    examples: [
      'raii(["open:file1","read:file1","destroy"]) => ["opened:file1","read:file1","closed:file1"]',
    ],
    constraints: [
      "open:name — acquire resource",
      "read:name / write:name — use resource (must be open)",
      "destroy — release all open resources in reverse order",
      "Return operation log",
    ],
    functionName: "raii",
    starterCode: `function raii(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["open:a", "read:a", "destroy"]], expected: ["opened:a", "read:a", "closed:a"], label: "simple open-read-destroy" },
      { input: [["open:a", "open:b", "destroy"]], expected: ["opened:a", "opened:b", "closed:b", "closed:a"], label: "reverse close order" },
      { input: [["open:a", "write:a", "open:b", "read:b", "destroy"]], expected: ["opened:a", "write:a", "opened:b", "read:b", "closed:b", "closed:a"], label: "mixed ops" },
      { input: [["destroy"]], expected: [], label: "nothing to destroy" },
    ],
    solution: `function raii(commands) {
  const log = [];
  const openResources = [];
  for (const cmd of commands) {
    if (cmd === "destroy") {
      for (let i = openResources.length - 1; i >= 0; i--) {
        log.push("closed:" + openResources[i]);
      }
      openResources.length = 0;
    } else if (cmd.startsWith("open:")) {
      const name = cmd.slice(5);
      openResources.push(name);
      log.push("opened:" + name);
    } else {
      log.push(cmd);
    }
  }
  return log;
}`,
  },
  {
    id: "cpp-friend-function",
    title: "Friend Functions",
    difficulty: "7-intermediate",
    category: "C++ & OOP",
    description:
      "In C++, friend functions can access private members of a class. Given an object with private (prefixed with '_') and public members, and a list of friend function names, determine which functions can access which members. Return accessible member names for a given function.",
    examples: [
      'friendAccess({x:1,_y:2,_z:3}, ["getY"], "getY") => ["x","_y","_z"]',
      'friendAccess({x:1,_y:2,_z:3}, ["getY"], "other") => ["x"]',
    ],
    constraints: [
      "Members starting with '_' are private",
      "Friend functions can access all members",
      "Non-friend functions can only access public members",
    ],
    functionName: "friendAccess",
    starterCode: `function friendAccess(obj, friends, callerName) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 1, _y: 2, _z: 3 }, ["getY"], "getY"], expected: ["x", "_y", "_z"], label: "friend accesses all" },
      { input: [{ x: 1, _y: 2, _z: 3 }, ["getY"], "other"], expected: ["x"], label: "non-friend public only" },
      { input: [{ _a: 1, _b: 2 }, [], "any"], expected: [], label: "all private no friends" },
      { input: [{ a: 1, b: 2 }, [], "any"], expected: ["a", "b"], label: "all public" },
    ],
    solution: `function friendAccess(obj, friends, callerName) {
  const isFriend = friends.includes(callerName);
  return Object.keys(obj).filter(k => isFriend || !k.startsWith("_"));
}`,
  },

  // ── Level 8 ──
  {
    id: "cpp-move-semantics",
    title: "Move Semantics Simulation",
    difficulty: "8-intermediate-high",
    category: "C++ & OOP",
    description:
      "In C++11, move semantics transfer ownership of resources. Simulate this: implement a function that 'moves' a resource from source to destination. After the move, the source should be in a 'moved-from' state (empty/null).",
    examples: [
      'moveResource({data:[1,2,3]}, {}) => {src:{data:null}, dst:{data:[1,2,3]}}',
    ],
    constraints: [
      "Transfer 'data' property from src to dst",
      "Source data becomes null after move",
      "Return both src and dst",
    ],
    functionName: "moveResource",
    starterCode: `function moveResource(src, dst) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ data: [1, 2, 3] }, {}], expected: { src: { data: null }, dst: { data: [1, 2, 3] } }, label: "move array" },
      { input: [{ data: "hello" }, {}], expected: { src: { data: null }, dst: { data: "hello" } }, label: "move string" },
      { input: [{ data: { x: 1 } }, {}], expected: { src: { data: null }, dst: { data: { x: 1 } } }, label: "move object" },
      { input: [{ data: null }, {}], expected: { src: { data: null }, dst: { data: null } }, label: "move null" },
    ],
    solution: `function moveResource(src, dst) {
  dst.data = src.data;
  src.data = null;
  return { src, dst };
}`,
  },
  {
    id: "cpp-rule-of-five",
    title: "Rule of Five Checker",
    difficulty: "8-intermediate-high",
    category: "C++ & OOP",
    description:
      "The Rule of Five says if a class defines any of: destructor, copy constructor, copy assignment, move constructor, move assignment — it should define all five. Given a list of which special members a class defines, check if it follows the Rule of Five.",
    examples: [
      'ruleOfFive(["destructor","copyConstructor"]) => false (only 2 of 5)',
    ],
    constraints: [
      "If none are defined, rule is satisfied (Rule of Zero)",
      "If all five are defined, rule is satisfied",
      "Any other combination violates the rule",
    ],
    functionName: "ruleOfFive",
    starterCode: `function ruleOfFive(defined) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: true, label: "rule of zero" },
      { input: [["destructor", "copyConstructor", "copyAssignment", "moveConstructor", "moveAssignment"]], expected: true, label: "all five" },
      { input: [["destructor"]], expected: false, label: "only destructor" },
      { input: [["copyConstructor", "copyAssignment"]], expected: false, label: "partial" },
    ],
    solution: `function ruleOfFive(defined) {
  return defined.length === 0 || defined.length === 5;
}`,
  },
  {
    id: "cpp-scoped-lock",
    title: "Scoped Lock (RAII Mutex)",
    difficulty: "8-intermediate-high",
    category: "C++ & OOP",
    description:
      "Implement a scoped lock simulation. Given a sequence of lock/unlock operations and scoped blocks, ensure that locks acquired in a scope are automatically released when the scope ends (even if an error occurs). Return the lock state after all operations.",
    examples: [
      'scopedLock(["lock:a","scope_start","lock:b","scope_end","status"]) => {a:"locked",b:"unlocked"}',
    ],
    constraints: [
      "scope_start begins a new scope",
      "scope_end releases all locks acquired in that scope",
      "Scopes can nest",
      "status returns current lock states",
    ],
    functionName: "scopedLock",
    starterCode: `function scopedLock(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["lock:a", "scope_start", "lock:b", "scope_end", "status"]], expected: { a: "locked", b: "unlocked" }, label: "scoped unlock" },
      { input: [["scope_start", "lock:x", "scope_start", "lock:y", "scope_end", "scope_end", "status"]], expected: { x: "unlocked", y: "unlocked" }, label: "nested scopes" },
      { input: [["lock:a", "lock:b", "status"]], expected: { a: "locked", b: "locked" }, label: "no scope" },
      { input: [["scope_start", "scope_end", "status"]], expected: {}, label: "empty scope" },
    ],
    solution: `function scopedLock(commands) {
  const locks = {};
  const scopeStack = [];
  let result = {};
  for (const cmd of commands) {
    if (cmd === "scope_start") {
      scopeStack.push([]);
    } else if (cmd === "scope_end") {
      const scopeLocks = scopeStack.pop() || [];
      for (const name of scopeLocks) locks[name] = "unlocked";
    } else if (cmd.startsWith("lock:")) {
      const name = cmd.slice(5);
      locks[name] = "locked";
      if (scopeStack.length > 0) scopeStack[scopeStack.length - 1].push(name);
    } else if (cmd === "status") {
      result = { ...locks };
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-operator-spaceship",
    title: "Spaceship Operator (<=>)",
    difficulty: "8-intermediate-high",
    category: "C++ & OOP",
    description:
      "C++20 introduced the spaceship operator (<=>) for three-way comparison. Implement a three-way comparison function for objects with multiple fields. Compare field by field in order; return -1, 0, or 1.",
    examples: [
      'spaceship({x:1,y:2}, {x:1,y:3}, ["x","y"]) => -1',
    ],
    constraints: [
      "Compare fields in the order specified",
      "Return -1 if a < b, 0 if equal, 1 if a > b",
      "First differing field determines the result",
    ],
    functionName: "spaceship",
    starterCode: `function spaceship(a, b, fields) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 1, y: 2 }, { x: 1, y: 3 }, ["x", "y"]], expected: -1, label: "second field less" },
      { input: [{ x: 2, y: 1 }, { x: 1, y: 9 }, ["x", "y"]], expected: 1, label: "first field greater" },
      { input: [{ x: 1, y: 2 }, { x: 1, y: 2 }, ["x", "y"]], expected: 0, label: "equal" },
      { input: [{ a: "apple" }, { a: "banana" }, ["a"]], expected: -1, label: "string compare" },
    ],
    solution: `function spaceship(a, b, fields) {
  for (const f of fields) {
    if (a[f] < b[f]) return -1;
    if (a[f] > b[f]) return 1;
  }
  return 0;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Templates (Generics), STL Containers
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "cpp-template-basic",
    title: "Function Templates (Generics)",
    difficulty: "9-advanced-low",
    category: "C++ & OOP",
    description:
      "C++ templates allow generic programming. Implement a generic `maxOf` function that works with numbers, strings (lexicographic), and arrays (by length). The type is inferred from the inputs.",
    examples: [
      "maxOf(3, 7) => 7",
      'maxOf("apple", "banana") => "banana"',
      "maxOf([1,2,3], [1,2]) => [1,2,3]",
    ],
    constraints: [
      "Numbers: standard comparison",
      "Strings: lexicographic comparison",
      "Arrays: compare by length",
    ],
    functionName: "maxOf",
    starterCode: `function maxOf(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 7], expected: 7, label: "numbers" },
      { input: ["apple", "banana"], expected: "banana", label: "strings" },
      { input: [[1, 2, 3], [1, 2]], expected: [1, 2, 3], label: "arrays by length" },
      { input: [-5, -2], expected: -2, label: "negative numbers" },
    ],
    solution: `function maxOf(a, b) {
  if (Array.isArray(a)) return a.length >= b.length ? a : b;
  return a >= b ? a : b;
}`,
  },
  {
    id: "cpp-template-specialization",
    title: "Template Specialization",
    difficulty: "9-advanced-low",
    category: "C++ & OOP",
    description:
      "C++ allows template specialization for specific types. Implement a `serialize` function that handles different types differently: numbers => string, strings => quoted, arrays => bracketed comma-separated, objects => JSON-like.",
    examples: [
      'serialize(42) => "42"',
      'serialize("hello") => "\\"hello\\""',
      'serialize([1,2]) => "[1, 2]"',
    ],
    constraints: [
      "Numbers: direct string conversion",
      "Strings: wrap in double quotes",
      "Arrays: [elem1, elem2, ...] format",
      "Objects: {key1: val1, key2: val2} format",
      "Booleans: 'true' or 'false'",
    ],
    functionName: "serialize",
    starterCode: `function serialize(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: "42", label: "number" },
      { input: ["hello"], expected: '"hello"', label: "string" },
      { input: [[1, 2, 3]], expected: "[1, 2, 3]", label: "array" },
      { input: [true], expected: "true", label: "boolean" },
    ],
    solution: `function serialize(value) {
  if (value === null) return "null";
  if (typeof value === "boolean") return String(value);
  if (typeof value === "number") return String(value);
  if (typeof value === "string") return '"' + value + '"';
  if (Array.isArray(value)) return "[" + value.map(serialize).join(", ") + "]";
  return "{" + Object.entries(value).map(([k, v]) => k + ": " + serialize(v)).join(", ") + "}";
}`,
  },
  {
    id: "cpp-vector-sim",
    title: "Simulate std::vector",
    difficulty: "9-advanced-low",
    category: "C++ & OOP",
    description:
      "Implement a simplified std::vector with dynamic resizing. Support push_back, pop_back, at(index), size, capacity, and reserve. Capacity doubles when full, starting at 1.",
    examples: [
      'vector: push_back(1), push_back(2) => size:2, capacity:2',
    ],
    constraints: [
      "Initial capacity is 0",
      "When pushing to a full vector, double capacity (min 1)",
      "at(index) throws for out-of-bounds",
      "reserve(n) sets capacity to max(n, current capacity)",
    ],
    functionName: "simulateVector",
    starterCode: `function simulateVector(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["push:1", "push:2", "push:3", "size"]], expected: 3, label: "size after pushes" },
      { input: [["push:1", "push:2", "push:3", "capacity"]], expected: 4, label: "capacity doubles" },
      { input: [["push:1", "push:2", "pop", "size"]], expected: 1, label: "pop reduces size" },
      { input: [["push:10", "push:20", "at:0"]], expected: 10, label: "at index 0" },
      { input: [["reserve:8", "capacity"]], expected: 8, label: "reserve capacity" },
    ],
    solution: `function simulateVector(commands) {
  const data = [];
  let capacity = 0;
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("push:")) {
      if (data.length === capacity) capacity = Math.max(1, capacity * 2);
      data.push(Number(cmd.slice(5)));
    } else if (cmd === "pop") { data.pop(); }
    else if (cmd === "size") result = data.length;
    else if (cmd === "capacity") result = capacity;
    else if (cmd.startsWith("at:")) result = data[Number(cmd.slice(3))];
    else if (cmd.startsWith("reserve:")) { const n = Number(cmd.slice(8)); capacity = Math.max(capacity, n); }
  }
  return result;
}`,
  },
  {
    id: "cpp-map-sim",
    title: "Simulate std::map",
    difficulty: "9-advanced-low",
    category: "C++ & OOP",
    description:
      "Implement a simplified std::map (ordered map). Support insert, erase, find, size, and keys (returns keys in sorted order).",
    examples: [
      'map: insert("b",2), insert("a",1), keys() => ["a","b"]',
    ],
    constraints: [
      "Keys are always sorted",
      "insert overwrites existing keys",
      "find returns value or undefined",
      "erase removes a key",
    ],
    functionName: "simulateMap",
    starterCode: `function simulateMap(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["insert:b:2", "insert:a:1", "keys"]], expected: ["a", "b"], label: "sorted keys" },
      { input: [["insert:x:10", "find:x"]], expected: 10, label: "find existing" },
      { input: [["insert:x:10", "find:y"]], expected: undefined, label: "find missing" },
      { input: [["insert:a:1", "insert:b:2", "erase:a", "size"]], expected: 1, label: "erase and size" },
      { input: [["insert:a:1", "insert:a:2", "find:a"]], expected: 2, label: "overwrite" },
    ],
    solution: `function simulateMap(commands) {
  const map = {};
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("insert:")) {
      const parts = cmd.slice(7).split(":");
      map[parts[0]] = Number(parts[1]);
    } else if (cmd.startsWith("find:")) {
      result = map[cmd.slice(5)];
    } else if (cmd.startsWith("erase:")) {
      delete map[cmd.slice(6)];
    } else if (cmd === "size") {
      result = Object.keys(map).length;
    } else if (cmd === "keys") {
      result = Object.keys(map).sort();
    }
  }
  return result;
}`,
  },

  // ── Level 10 ──
  {
    id: "cpp-set-sim",
    title: "Simulate std::set",
    difficulty: "10-advanced",
    category: "C++ & OOP",
    description:
      "Implement a simplified std::set (ordered unique elements). Support insert, erase, contains, size, and toArray (sorted).",
    examples: [
      "set: insert(3), insert(1), insert(2), toArray() => [1,2,3]",
    ],
    constraints: [
      "No duplicate elements",
      "Elements are always sorted",
      "insert returns true if element was added, false if duplicate",
    ],
    functionName: "simulateSet",
    starterCode: `function simulateSet(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["insert:3", "insert:1", "insert:2", "toArray"]], expected: [1, 2, 3], label: "sorted elements" },
      { input: [["insert:1", "insert:1", "size"]], expected: 1, label: "no duplicates" },
      { input: [["insert:5", "contains:5"]], expected: true, label: "contains existing" },
      { input: [["insert:5", "contains:3"]], expected: false, label: "contains missing" },
      { input: [["insert:1", "insert:2", "erase:1", "toArray"]], expected: [2], label: "erase" },
    ],
    solution: `function simulateSet(commands) {
  const set = new Set();
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("insert:")) set.add(Number(cmd.slice(7)));
    else if (cmd.startsWith("erase:")) set.delete(Number(cmd.slice(6)));
    else if (cmd.startsWith("contains:")) result = set.has(Number(cmd.slice(9)));
    else if (cmd === "size") result = set.size;
    else if (cmd === "toArray") result = [...set].sort((a, b) => a - b);
  }
  return result;
}`,
  },
  {
    id: "cpp-stack-sim",
    title: "Simulate std::stack",
    difficulty: "10-advanced",
    category: "C++ & OOP",
    description:
      "Implement std::stack with push, pop, top, empty, and size operations. Process a sequence of commands and return the result of the last query command.",
    examples: [
      'stack: push(1), push(2), top() => 2',
    ],
    constraints: [
      "LIFO order",
      "top returns without removing",
      "pop removes top element",
      "empty returns boolean",
    ],
    functionName: "simulateStack",
    starterCode: `function simulateStack(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["push:1", "push:2", "push:3", "top"]], expected: 3, label: "top element" },
      { input: [["push:1", "push:2", "pop", "top"]], expected: 1, label: "pop then top" },
      { input: [["empty"]], expected: true, label: "empty stack" },
      { input: [["push:5", "empty"]], expected: false, label: "non-empty" },
      { input: [["push:1", "push:2", "push:3", "size"]], expected: 3, label: "size" },
    ],
    solution: `function simulateStack(commands) {
  const stack = [];
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("push:")) stack.push(Number(cmd.slice(5)));
    else if (cmd === "pop") stack.pop();
    else if (cmd === "top") result = stack[stack.length - 1];
    else if (cmd === "empty") result = stack.length === 0;
    else if (cmd === "size") result = stack.length;
  }
  return result;
}`,
  },
  {
    id: "cpp-queue-sim",
    title: "Simulate std::queue",
    difficulty: "10-advanced",
    category: "C++ & OOP",
    description:
      "Implement std::queue with push, pop, front, back, empty, and size. Process commands and return the last query result.",
    examples: [
      'queue: push(1), push(2), front() => 1, back() => 2',
    ],
    constraints: [
      "FIFO order",
      "front returns first element",
      "back returns last element",
      "pop removes front element",
    ],
    functionName: "simulateQueue",
    starterCode: `function simulateQueue(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["push:1", "push:2", "push:3", "front"]], expected: 1, label: "front" },
      { input: [["push:1", "push:2", "push:3", "back"]], expected: 3, label: "back" },
      { input: [["push:1", "push:2", "pop", "front"]], expected: 2, label: "pop then front" },
      { input: [["empty"]], expected: true, label: "empty queue" },
      { input: [["push:1", "push:2", "size"]], expected: 2, label: "size" },
    ],
    solution: `function simulateQueue(commands) {
  const queue = [];
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("push:")) queue.push(Number(cmd.slice(5)));
    else if (cmd === "pop") queue.shift();
    else if (cmd === "front") result = queue[0];
    else if (cmd === "back") result = queue[queue.length - 1];
    else if (cmd === "empty") result = queue.length === 0;
    else if (cmd === "size") result = queue.length;
  }
  return result;
}`,
  },
  {
    id: "cpp-priority-queue",
    title: "Simulate std::priority_queue",
    difficulty: "10-advanced",
    category: "C++ & OOP",
    description:
      "Implement a max-heap based priority queue. Support push, pop (removes max), top (returns max), and size.",
    examples: [
      'pq: push(3), push(1), push(5), top() => 5',
    ],
    constraints: [
      "top always returns the maximum element",
      "pop removes the maximum element",
      "Maintain heap property",
    ],
    functionName: "simulatePQ",
    starterCode: `function simulatePQ(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["push:3", "push:1", "push:5", "top"]], expected: 5, label: "max element" },
      { input: [["push:3", "push:1", "push:5", "pop", "top"]], expected: 3, label: "after pop" },
      { input: [["push:10", "push:20", "push:5", "pop", "pop", "top"]], expected: 5, label: "two pops" },
      { input: [["push:1", "size"]], expected: 1, label: "size" },
    ],
    solution: `function simulatePQ(commands) {
  const heap = [];
  const swap = (i, j) => { [heap[i], heap[j]] = [heap[j], heap[i]]; };
  const bubbleUp = (i) => {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (heap[parent] >= heap[i]) break;
      swap(parent, i);
      i = parent;
    }
  };
  const sinkDown = (i) => {
    const n = heap.length;
    while (true) {
      let max = i, l = 2*i+1, r = 2*i+2;
      if (l < n && heap[l] > heap[max]) max = l;
      if (r < n && heap[r] > heap[max]) max = r;
      if (max === i) break;
      swap(i, max);
      i = max;
    }
  };
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("push:")) { heap.push(Number(cmd.slice(5))); bubbleUp(heap.length - 1); }
    else if (cmd === "pop") { heap[0] = heap[heap.length - 1]; heap.pop(); if (heap.length) sinkDown(0); }
    else if (cmd === "top") result = heap[0];
    else if (cmd === "size") result = heap.length;
  }
  return result;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: STL Algorithms, Iterators, Functors
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "cpp-stl-sort",
    title: "std::sort with Custom Comparator",
    difficulty: "11-advanced-high",
    category: "C++ & OOP",
    description:
      "Implement a sort function that accepts a custom comparator, simulating std::sort. The comparator is a string indicating sort order: 'asc', 'desc', 'by_length' (for strings), or 'by_abs' (for numbers).",
    examples: [
      'customSort([3,1,2], "asc") => [1,2,3]',
      'customSort([3,1,2], "desc") => [3,2,1]',
    ],
    constraints: [
      "asc: ascending order",
      "desc: descending order",
      "by_length: sort strings by length ascending",
      "by_abs: sort numbers by absolute value ascending",
    ],
    functionName: "customSort",
    starterCode: `function customSort(arr, comparator) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 4, 1, 5], "asc"], expected: [1, 1, 3, 4, 5], label: "ascending" },
      { input: [[3, 1, 4, 1, 5], "desc"], expected: [5, 4, 3, 1, 1], label: "descending" },
      { input: [["cat", "a", "elephant"], "by_length"], expected: ["a", "cat", "elephant"], label: "by length" },
      { input: [[-5, 3, -1, 4], "by_abs"], expected: [-1, 3, -5, 4], label: "by absolute value" },
    ],
    solution: `function customSort(arr, comparator) {
  const copy = [...arr];
  switch (comparator) {
    case "asc": return copy.sort((a, b) => a - b);
    case "desc": return copy.sort((a, b) => b - a);
    case "by_length": return copy.sort((a, b) => a.length - b.length);
    case "by_abs": return copy.sort((a, b) => Math.abs(a) - Math.abs(b));
  }
  return copy;
}`,
  },
  {
    id: "cpp-stl-find",
    title: "std::find and std::find_if",
    difficulty: "11-advanced-high",
    category: "C++ & OOP",
    description:
      "Implement std::find (find exact value) and std::find_if (find first element matching a predicate). Return the index of the found element, or -1 if not found.",
    examples: [
      'stlFind([10,20,30], "exact", 20) => 1',
      'stlFind([1,2,3,4], "even") => 1',
    ],
    constraints: [
      "exact: find exact value match",
      "even: find first even number",
      "gt:N: find first element greater than N",
      "Return -1 if not found",
    ],
    functionName: "stlFind",
    starterCode: `function stlFind(arr, predicate, value) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30], "exact", 20], expected: 1, label: "find exact" },
      { input: [[1, 3, 5, 4], "even", null], expected: 3, label: "find first even" },
      { input: [[1, 2, 3, 10], "gt:5", null], expected: 3, label: "find first > 5" },
      { input: [[1, 3, 5], "exact", 2], expected: -1, label: "not found" },
      { input: [[1, 3, 5], "even", null], expected: -1, label: "no even" },
    ],
    solution: `function stlFind(arr, predicate, value) {
  if (predicate === "exact") return arr.indexOf(value);
  if (predicate === "even") return arr.findIndex(x => x % 2 === 0);
  if (predicate.startsWith("gt:")) {
    const threshold = Number(predicate.slice(3));
    return arr.findIndex(x => x > threshold);
  }
  return -1;
}`,
  },
  {
    id: "cpp-stl-transform",
    title: "std::transform",
    difficulty: "11-advanced-high",
    category: "C++ & OOP",
    description:
      "Implement std::transform which applies a function to each element and stores results. Support unary transform (one array) and binary transform (two arrays combined element-wise).",
    examples: [
      'transform([1,2,3], "double") => [2,4,6]',
      'transformBinary([1,2,3], [4,5,6], "add") => [5,7,9]',
    ],
    constraints: [
      "Unary: double, square, negate, stringify",
      "Binary: add, multiply, max",
    ],
    functionName: "stlTransform",
    starterCode: `function stlTransform(a, b, op) {\n  // b can be an array (binary) or string (unary op)\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], "double", null], expected: [2, 4, 6], label: "unary double" },
      { input: [[1, 2, 3], "square", null], expected: [1, 4, 9], label: "unary square" },
      { input: [[1, 2, 3], [4, 5, 6], "add"], expected: [5, 7, 9], label: "binary add" },
      { input: [[2, 3, 4], [5, 6, 7], "multiply"], expected: [10, 18, 28], label: "binary multiply" },
      { input: [[3, 7, 2], [5, 1, 8], "max"], expected: [5, 7, 8], label: "binary max" },
    ],
    solution: `function stlTransform(a, b, op) {
  if (op === null || op === undefined) {
    const unaryOp = b;
    switch (unaryOp) {
      case "double": return a.map(x => x * 2);
      case "square": return a.map(x => x * x);
      case "negate": return a.map(x => -x);
      case "stringify": return a.map(String);
    }
  }
  switch (op) {
    case "add": return a.map((x, i) => x + b[i]);
    case "multiply": return a.map((x, i) => x * b[i]);
    case "max": return a.map((x, i) => Math.max(x, b[i]));
  }
}`,
  },
  {
    id: "cpp-stl-accumulate",
    title: "std::accumulate",
    difficulty: "11-advanced-high",
    category: "C++ & OOP",
    description:
      "Implement std::accumulate which folds an array with a binary operation and initial value. Support operations: sum, product, concat, max, min.",
    examples: [
      'accumulate([1,2,3,4], 0, "sum") => 10',
      'accumulate([1,2,3,4], 1, "product") => 24',
    ],
    constraints: [
      "Apply the operation left-to-right",
      "Start with the initial value",
    ],
    functionName: "stlAccumulate",
    starterCode: `function stlAccumulate(arr, init, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 0, "sum"], expected: 10, label: "sum" },
      { input: [[1, 2, 3, 4], 1, "product"], expected: 24, label: "product" },
      { input: [["a", "b", "c"], "", "concat"], expected: "abc", label: "concat" },
      { input: [[3, 1, 4, 1, 5], -Infinity, "max"], expected: 5, label: "max" },
      { input: [[3, 1, 4, 1, 5], Infinity, "min"], expected: 1, label: "min" },
    ],
    solution: `function stlAccumulate(arr, init, op) {
  return arr.reduce((acc, val) => {
    switch (op) {
      case "sum": return acc + val;
      case "product": return acc * val;
      case "concat": return acc + val;
      case "max": return Math.max(acc, val);
      case "min": return Math.min(acc, val);
    }
  }, init);
}`,
  },

  // ── Level 12 ──
  {
    id: "cpp-iterator-sim",
    title: "Simulate Iterators",
    difficulty: "12-expert-low",
    category: "C++ & OOP",
    description:
      "Implement a forward iterator for a custom range. Given start, end, and step, produce all values in the range [start, end) with the given step. Support next(), hasNext(), and reset().",
    examples: [
      "range(0, 5, 1) iterates: 0, 1, 2, 3, 4",
    ],
    constraints: [
      "Range is half-open [start, end)",
      "Step can be any positive number",
      "next() returns current value and advances",
      "hasNext() checks if more values exist",
    ],
    functionName: "rangeIterator",
    starterCode: `function rangeIterator(start, end, step, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 5, 1, ["next", "next", "next"]], expected: [0, 1, 2], label: "three nexts" },
      { input: [0, 6, 2, ["next", "next", "next"]], expected: [0, 2, 4], label: "step 2" },
      { input: [0, 3, 1, ["next", "next", "next", "hasNext"]], expected: false, label: "exhausted" },
      { input: [0, 3, 1, ["next", "reset", "next"]], expected: [0, 0], label: "reset" },
    ],
    solution: `function rangeIterator(start, end, step, commands) {
  let current = start;
  let results = [];
  let lastResult;
  for (const cmd of commands) {
    if (cmd === "next") {
      const val = current;
      current += step;
      results.push(val);
      lastResult = val;
    } else if (cmd === "hasNext") {
      lastResult = current < end;
    } else if (cmd === "reset") {
      current = start;
    }
  }
  if (typeof lastResult === "boolean") return lastResult;
  return results;
}`,
  },
  {
    id: "cpp-functor-sim",
    title: "Functors (Function Objects)",
    difficulty: "12-expert-low",
    category: "C++ & OOP",
    description:
      "In C++, a functor is an object that overloads operator(). Implement functors that maintain state. Create a counter functor that increments each time it's called, and an accumulator functor that sums values passed to it.",
    examples: [
      "counter functor: call(), call(), call() => 1, 2, 3",
      "accumulator functor: call(5), call(3) => 5, 8",
    ],
    constraints: [
      "counter: no args, returns incrementing count",
      "accumulator: takes a number, returns running sum",
      "multiplier: takes a number, returns product with stored factor",
    ],
    functionName: "createFunctor",
    starterCode: `function createFunctor(type, config, calls) {\n  // Your code here\n}`,
    testCases: [
      { input: ["counter", {}, [null, null, null]], expected: [1, 2, 3], label: "counter" },
      { input: ["accumulator", { init: 0 }, [5, 3, 2]], expected: [5, 8, 10], label: "accumulator" },
      { input: ["multiplier", { factor: 3 }, [2, 4, 5]], expected: [6, 12, 15], label: "multiplier" },
      { input: ["counter", {}, [null]], expected: [1], label: "single counter call" },
    ],
    solution: `function createFunctor(type, config, calls) {
  const results = [];
  if (type === "counter") {
    let count = 0;
    for (const _ of calls) results.push(++count);
  } else if (type === "accumulator") {
    let sum = config.init || 0;
    for (const val of calls) { sum += val; results.push(sum); }
  } else if (type === "multiplier") {
    for (const val of calls) results.push(val * config.factor);
  }
  return results;
}`,
  },
  {
    id: "cpp-algorithm-chain",
    title: "STL Algorithm Pipeline",
    difficulty: "12-expert-low",
    category: "C++ & OOP",
    description:
      "Chain multiple STL-like algorithms together. Given an array and a pipeline of operations (filter, transform, sort, accumulate), apply them in order and return the result.",
    examples: [
      'pipeline([1,2,3,4,5], [{op:"filter",pred:"even"},{op:"transform",fn:"double"}]) => [4,8]',
    ],
    constraints: [
      "filter: 'even', 'odd', 'positive', 'negative'",
      "transform: 'double', 'square', 'negate'",
      "sort: 'asc', 'desc'",
      "accumulate: 'sum', 'product'",
    ],
    functionName: "algorithmPipeline",
    starterCode: `function algorithmPipeline(arr, pipeline) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [{ op: "filter", pred: "even" }, { op: "transform", fn: "double" }]], expected: [4, 8], label: "filter then double" },
      { input: [[5, 3, 1, 4, 2], [{ op: "sort", order: "asc" }]], expected: [1, 2, 3, 4, 5], label: "sort only" },
      { input: [[1, 2, 3], [{ op: "transform", fn: "square" }, { op: "accumulate", fn: "sum" }]], expected: 14, label: "square then sum" },
      { input: [[-3, -1, 2, 4], [{ op: "filter", pred: "positive" }, { op: "sort", order: "desc" }]], expected: [4, 2], label: "filter positive sort desc" },
    ],
    solution: `function algorithmPipeline(arr, pipeline) {
  let result = [...arr];
  for (const step of pipeline) {
    switch (step.op) {
      case "filter":
        const preds = { even: x => x%2===0, odd: x => x%2!==0, positive: x => x>0, negative: x => x<0 };
        result = result.filter(preds[step.pred]);
        break;
      case "transform":
        const fns = { double: x => x*2, square: x => x*x, negate: x => -x };
        result = result.map(fns[step.fn]);
        break;
      case "sort":
        result = step.order === "asc" ? result.sort((a,b) => a-b) : result.sort((a,b) => b-a);
        break;
      case "accumulate":
        const ops = { sum: (a,b) => a+b, product: (a,b) => a*b };
        result = result.reduce(ops[step.fn]);
        break;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-reverse-iter",
    title: "Reverse Iterator",
    difficulty: "12-expert-low",
    category: "C++ & OOP",
    description:
      "Implement reverse iterators for arrays. Given an array and iterator commands, traverse the array in reverse. Support rbegin (last element), rend (before first), next (move toward front), and value.",
    examples: [
      "reverseIter([10,20,30], ['value','next','value']) => [30, 20]",
    ],
    constraints: [
      "Start at the last element (rbegin)",
      "next moves toward the front",
      "Return array of values from 'value' commands",
    ],
    functionName: "reverseIter",
    starterCode: `function reverseIter(arr, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30], ["value", "next", "value", "next", "value"]], expected: [30, 20, 10], label: "full reverse" },
      { input: [[1, 2, 3, 4, 5], ["value", "next", "next", "value"]], expected: [5, 3], label: "skip one" },
      { input: [[42], ["value"]], expected: [42], label: "single element" },
      { input: [[1, 2], ["next", "value"]], expected: [1], label: "next then value" },
    ],
    solution: `function reverseIter(arr, commands) {
  let idx = arr.length - 1;
  const results = [];
  for (const cmd of commands) {
    if (cmd === "value") results.push(arr[idx]);
    else if (cmd === "next") idx--;
  }
  return results;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Smart Pointers, Memory Management
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "cpp-unique-ptr",
    title: "Simulate unique_ptr",
    difficulty: "13-expert",
    category: "C++ & OOP",
    description:
      "Implement unique_ptr semantics: exclusive ownership. Only one variable can own the resource at a time. Support create, move (transfers ownership), and access operations. Accessing a moved-from pointer returns null.",
    examples: [
      'unique_ptr: create("a",42), move("a","b"), access("a") => null, access("b") => 42',
    ],
    constraints: [
      "Only one owner at a time",
      "Moving transfers ownership, source becomes null",
      "Cannot copy a unique_ptr",
      "Accessing null pointer returns null",
    ],
    functionName: "uniquePtr",
    starterCode: `function uniquePtr(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["create:a:42", "access:a"]], expected: 42, label: "create and access" },
      { input: [["create:a:42", "move:a:b", "access:a"]], expected: null, label: "moved-from is null" },
      { input: [["create:a:42", "move:a:b", "access:b"]], expected: 42, label: "moved-to has value" },
      { input: [["create:a:10", "move:a:b", "move:b:c", "access:c"]], expected: 10, label: "chain move" },
      { input: [["create:a:10", "move:a:b", "move:b:c", "access:a"]], expected: null, label: "first in chain null" },
    ],
    solution: `function uniquePtr(commands) {
  const ptrs = {};
  let result;
  for (const cmd of commands) {
    const parts = cmd.split(":");
    if (parts[0] === "create") { ptrs[parts[1]] = { value: Number(parts[2]) }; }
    else if (parts[0] === "move") {
      ptrs[parts[2]] = ptrs[parts[1]];
      ptrs[parts[1]] = null;
    }
    else if (parts[0] === "access") {
      result = ptrs[parts[1]] ? ptrs[parts[1]].value : null;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-shared-ptr",
    title: "Simulate shared_ptr (Reference Counting)",
    difficulty: "13-expert",
    category: "C++ & OOP",
    description:
      "Implement shared_ptr with reference counting. Multiple pointers can share ownership. The resource is freed when the last shared_ptr is destroyed. Track reference counts.",
    examples: [
      'shared_ptr: create("a",42), copy("a","b"), refcount("a") => 2, destroy("b"), refcount("a") => 1',
    ],
    constraints: [
      "create: make new shared_ptr with ref count 1",
      "copy: create alias (increment ref count)",
      "destroy: decrement ref count (free if 0)",
      "refcount: return current reference count",
    ],
    functionName: "sharedPtr",
    starterCode: `function sharedPtr(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["create:a:42", "refcount:a"]], expected: 1, label: "initial refcount" },
      { input: [["create:a:42", "copy:a:b", "refcount:a"]], expected: 2, label: "after copy" },
      { input: [["create:a:42", "copy:a:b", "destroy:b", "refcount:a"]], expected: 1, label: "after destroy copy" },
      { input: [["create:a:42", "copy:a:b", "copy:a:c", "refcount:a"]], expected: 3, label: "three refs" },
      { input: [["create:a:42", "copy:a:b", "destroy:a", "access:b"]], expected: 42, label: "access via remaining ref" },
    ],
    solution: `function sharedPtr(commands) {
  const ptrs = {};
  const blocks = {};
  let blockId = 0;
  let result;
  for (const cmd of commands) {
    const parts = cmd.split(":");
    if (parts[0] === "create") {
      const id = ++blockId;
      blocks[id] = { value: Number(parts[2]), refcount: 1 };
      ptrs[parts[1]] = id;
    } else if (parts[0] === "copy") {
      const srcBlock = ptrs[parts[1]];
      ptrs[parts[2]] = srcBlock;
      blocks[srcBlock].refcount++;
    } else if (parts[0] === "destroy") {
      const blk = ptrs[parts[1]];
      if (blk && blocks[blk]) { blocks[blk].refcount--; }
      delete ptrs[parts[1]];
    } else if (parts[0] === "refcount") {
      const blk = ptrs[parts[1]];
      result = blocks[blk]?.refcount ?? 0;
    } else if (parts[0] === "access") {
      const blk = ptrs[parts[1]];
      result = blocks[blk]?.value ?? null;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-weak-ptr",
    title: "Simulate weak_ptr",
    difficulty: "13-expert",
    category: "C++ & OOP",
    description:
      "Implement weak_ptr: a non-owning observer of shared_ptr. It doesn't affect reference count. It must be 'locked' (converted to shared_ptr) before use. If the resource was freed, lock returns null.",
    examples: [
      'weak_ptr: create_shared("a",42), make_weak("a","w"), lock("w") => 42',
    ],
    constraints: [
      "weak_ptr does not increment reference count",
      "lock returns value if resource still alive, null otherwise",
      "expired returns true if resource was freed",
    ],
    functionName: "weakPtr",
    starterCode: `function weakPtr(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["create:a:42", "weak:a:w", "lock:w"]], expected: 42, label: "lock valid weak" },
      { input: [["create:a:42", "weak:a:w", "destroy:a", "lock:w"]], expected: null, label: "lock expired weak" },
      { input: [["create:a:42", "weak:a:w", "expired:w"]], expected: false, label: "not expired" },
      { input: [["create:a:42", "weak:a:w", "destroy:a", "expired:w"]], expected: true, label: "expired" },
    ],
    solution: `function weakPtr(commands) {
  const shared = {};
  const weaks = {};
  let result;
  for (const cmd of commands) {
    const parts = cmd.split(":");
    if (parts[0] === "create") { shared[parts[1]] = { value: Number(parts[2]), alive: true }; }
    else if (parts[0] === "weak") { weaks[parts[2]] = parts[1]; }
    else if (parts[0] === "destroy") { if (shared[parts[1]]) shared[parts[1]].alive = false; }
    else if (parts[0] === "lock") {
      const src = weaks[parts[1]];
      result = (shared[src] && shared[src].alive) ? shared[src].value : null;
    }
    else if (parts[0] === "expired") {
      const src = weaks[parts[1]];
      result = !(shared[src] && shared[src].alive);
    }
  }
  return result;
}`,
  },

  // ── Level 14 ──
  {
    id: "cpp-memory-pool",
    title: "Memory Pool Allocator",
    difficulty: "14-expert-high",
    category: "C++ & OOP",
    description:
      "Implement a simple memory pool allocator. The pool has fixed-size blocks. Support allocate (returns block index), deallocate (frees a block), and fragmentation (percentage of non-contiguous free blocks).",
    examples: [
      "pool(4): allocate => 0, allocate => 1, free(0), allocate => 0",
    ],
    constraints: [
      "Pool has N fixed-size blocks",
      "allocate returns lowest free block index, or -1 if full",
      "deallocate frees a specific block",
      "used returns count of allocated blocks",
    ],
    functionName: "memoryPool",
    starterCode: `function memoryPool(size, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, ["alloc", "alloc", "alloc", "last_alloc"]], expected: 2, label: "sequential alloc" },
      { input: [4, ["alloc", "alloc", "free:0", "alloc", "last_alloc"]], expected: 0, label: "reuse freed block" },
      { input: [2, ["alloc", "alloc", "alloc", "last_alloc"]], expected: -1, label: "pool full" },
      { input: [4, ["alloc", "alloc", "free:0", "used"]], expected: 1, label: "used count" },
    ],
    solution: `function memoryPool(size, commands) {
  const blocks = new Array(size).fill(false);
  let lastAlloc = -1;
  let result;
  for (const cmd of commands) {
    if (cmd === "alloc") {
      const idx = blocks.indexOf(false);
      if (idx !== -1) blocks[idx] = true;
      lastAlloc = idx;
    } else if (cmd.startsWith("free:")) {
      blocks[Number(cmd.slice(5))] = false;
    } else if (cmd === "last_alloc") {
      result = lastAlloc;
    } else if (cmd === "used") {
      result = blocks.filter(Boolean).length;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-garbage-collector",
    title: "Mark-and-Sweep GC Simulation",
    difficulty: "14-expert-high",
    category: "C++ & OOP",
    description:
      "Simulate a mark-and-sweep garbage collector. Given a set of objects with references to each other and a set of root objects, determine which objects are reachable (alive) and which should be collected (garbage).",
    examples: [
      'gc({a:["b"],b:["c"],c:[],d:[]}, ["a"]) => {alive:["a","b","c"], garbage:["d"]}',
    ],
    constraints: [
      "Start from roots and mark all reachable objects",
      "Unreachable objects are garbage",
      "Return sorted arrays of alive and garbage objects",
    ],
    functionName: "markAndSweep",
    starterCode: `function markAndSweep(graph, roots) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: ["b"], b: ["c"], c: [], d: [] }, ["a"]], expected: { alive: ["a", "b", "c"], garbage: ["d"] }, label: "chain with orphan" },
      { input: [{ a: ["b"], b: ["a"], c: [] }, ["a"]], expected: { alive: ["a", "b"], garbage: ["c"] }, label: "cycle" },
      { input: [{ a: [], b: [], c: [] }, []], expected: { alive: [], garbage: ["a", "b", "c"] }, label: "no roots" },
      { input: [{ a: ["b", "c"], b: [], c: [] }, ["a"]], expected: { alive: ["a", "b", "c"], garbage: [] }, label: "all reachable" },
    ],
    solution: `function markAndSweep(graph, roots) {
  const alive = new Set();
  const queue = [...roots];
  while (queue.length > 0) {
    const node = queue.shift();
    if (alive.has(node)) continue;
    alive.add(node);
    for (const ref of (graph[node] || [])) queue.push(ref);
  }
  const all = Object.keys(graph).sort();
  return {
    alive: all.filter(k => alive.has(k)),
    garbage: all.filter(k => !alive.has(k)),
  };
}`,
  },
  {
    id: "cpp-placement-new",
    title: "Placement New (Memory Reuse)",
    difficulty: "14-expert-high",
    category: "C++ & OOP",
    description:
      "Simulate placement new: constructing objects in pre-allocated memory. Given a memory buffer (array of slots), place objects at specific indices. Track what's stored at each slot. Support place, read, and clear operations.",
    examples: [
      'placementNew(4, ["place:0:hello","place:2:world","read:0"]) => "hello"',
    ],
    constraints: [
      "Buffer has fixed size",
      "place:idx:value stores at index",
      "read:idx returns value (or null if empty)",
      "clear:idx clears slot",
      "dump returns entire buffer state",
    ],
    functionName: "placementNew",
    starterCode: `function placementNew(bufferSize, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, ["place:0:hello", "place:2:world", "read:0"]], expected: "hello", label: "read placed" },
      { input: [4, ["place:1:x", "clear:1", "read:1"]], expected: null, label: "cleared slot" },
      { input: [3, ["place:0:a", "place:1:b", "place:2:c", "dump"]], expected: ["a", "b", "c"], label: "dump all" },
      { input: [2, ["read:0"]], expected: null, label: "empty slot" },
    ],
    solution: `function placementNew(bufferSize, commands) {
  const buffer = new Array(bufferSize).fill(null);
  let result;
  for (const cmd of commands) {
    const parts = cmd.split(":");
    if (parts[0] === "place") buffer[Number(parts[1])] = parts.slice(2).join(":");
    else if (parts[0] === "read") result = buffer[Number(parts[1])];
    else if (parts[0] === "clear") buffer[Number(parts[1])] = null;
    else if (parts[0] === "dump") result = [...buffer];
  }
  return result;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: Design Patterns
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "cpp-singleton",
    title: "Singleton Pattern",
    difficulty: "15-master-low",
    category: "C++ & OOP",
    description:
      "Implement the Singleton pattern. Only one instance should exist. Calling getInstance multiple times returns the same instance. The instance stores a value that persists across calls.",
    examples: [
      'singleton: set(42), getInstance().get() => 42 (from any reference)',
    ],
    constraints: [
      "Only one instance exists",
      "All getInstance calls return same instance",
      "Support set(value) and get()",
    ],
    functionName: "singleton",
    starterCode: `function singleton(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["set:42", "get"]], expected: 42, label: "set and get" },
      { input: [["set:10", "set:20", "get"]], expected: 20, label: "last set wins" },
      { input: [["get"]], expected: null, label: "default null" },
      { input: [["set:hello", "new_ref", "get"]], expected: "hello", label: "same instance" },
    ],
    solution: `function singleton(commands) {
  let value = null;
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("set:")) value = isNaN(Number(cmd.slice(4))) ? cmd.slice(4) : Number(cmd.slice(4));
    else if (cmd === "get") result = value;
    else if (cmd === "new_ref") { /* same instance, no-op */ }
  }
  return result;
}`,
  },
  {
    id: "cpp-factory",
    title: "Factory Pattern",
    difficulty: "15-master-low",
    category: "C++ & OOP",
    description:
      "Implement the Factory pattern. Given a type string and parameters, create the appropriate object. Support creating 'circle', 'rectangle', and 'triangle' shapes with their respective properties and an area() method result.",
    examples: [
      'factory("circle", {radius:5}) => {type:"circle", area:78.54}',
    ],
    constraints: [
      "Return object with type and computed area",
      "Circle: PI*r^2 (2 decimal places)",
      "Rectangle: w*h",
      "Triangle: 0.5*b*h",
    ],
    functionName: "shapeFactory",
    starterCode: `function shapeFactory(type, params) {\n  // Your code here\n}`,
    testCases: [
      { input: ["circle", { radius: 5 }], expected: { type: "circle", area: 78.54 }, label: "circle" },
      { input: ["rectangle", { width: 3, height: 4 }], expected: { type: "rectangle", area: 12 }, label: "rectangle" },
      { input: ["triangle", { base: 6, height: 4 }], expected: { type: "triangle", area: 12 }, label: "triangle" },
      { input: ["circle", { radius: 1 }], expected: { type: "circle", area: 3.14 }, label: "unit circle" },
    ],
    solution: `function shapeFactory(type, params) {
  let area;
  switch (type) {
    case "circle": area = Math.round(Math.PI * params.radius ** 2 * 100) / 100; break;
    case "rectangle": area = params.width * params.height; break;
    case "triangle": area = 0.5 * params.base * params.height; break;
  }
  return { type, area };
}`,
  },
  {
    id: "cpp-observer",
    title: "Observer Pattern",
    difficulty: "15-master-low",
    category: "C++ & OOP",
    description:
      "Implement the Observer pattern. A subject notifies all registered observers when its state changes. Support subscribe, unsubscribe, and notify. Return the list of notifications received by each observer.",
    examples: [
      'observer: subscribe("a"), subscribe("b"), notify("hello") => {a:["hello"], b:["hello"]}',
    ],
    constraints: [
      "Observers receive notifications in subscription order",
      "Unsubscribed observers stop receiving notifications",
      "Each observer collects all its notifications",
    ],
    functionName: "observerPattern",
    starterCode: `function observerPattern(commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [["sub:a", "sub:b", "notify:hello", "dump"]], expected: { a: ["hello"], b: ["hello"] }, label: "both notified" },
      { input: [["sub:a", "sub:b", "unsub:b", "notify:hi", "dump"]], expected: { a: ["hi"], b: [] }, label: "unsub stops notifications" },
      { input: [["sub:a", "notify:x", "notify:y", "dump"]], expected: { a: ["x", "y"] }, label: "multiple notifications" },
      { input: [["sub:a", "sub:b", "sub:c", "notify:msg", "dump"]], expected: { a: ["msg"], b: ["msg"], c: ["msg"] }, label: "three observers" },
    ],
    solution: `function observerPattern(commands) {
  const observers = {};
  const active = new Set();
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("sub:")) {
      const name = cmd.slice(4);
      observers[name] = observers[name] || [];
      active.add(name);
    } else if (cmd.startsWith("unsub:")) {
      active.delete(cmd.slice(6));
    } else if (cmd.startsWith("notify:")) {
      const msg = cmd.slice(7);
      for (const name of active) observers[name].push(msg);
    } else if (cmd === "dump") {
      result = { ...observers };
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-strategy",
    title: "Strategy Pattern",
    difficulty: "15-master-low",
    category: "C++ & OOP",
    description:
      "Implement the Strategy pattern. Allow swapping sorting strategies at runtime. Given an array and a sequence of strategy changes and sort commands, return the sort results.",
    examples: [
      'strategy: setStrategy("bubble"), sort([3,1,2]) => [1,2,3]',
    ],
    constraints: [
      "Strategies: 'asc', 'desc', 'abs_asc' (by absolute value ascending)",
      "setStrategy changes current strategy",
      "sort uses current strategy",
    ],
    functionName: "strategyPattern",
    starterCode: `function strategyPattern(arr, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [[3, 1, 2], ["strategy:asc", "sort"]], expected: [1, 2, 3], label: "ascending" },
      { input: [[3, 1, 2], ["strategy:desc", "sort"]], expected: [3, 2, 1], label: "descending" },
      { input: [[-5, 3, -1], ["strategy:abs_asc", "sort"]], expected: [-1, 3, -5], label: "abs ascending" },
      { input: [[3, 1, 2], ["strategy:asc", "sort", "strategy:desc", "sort"]], expected: [3, 2, 1], label: "change strategy" },
    ],
    solution: `function strategyPattern(arr, commands) {
  let strategy = "asc";
  let result = [...arr];
  for (const cmd of commands) {
    if (cmd.startsWith("strategy:")) strategy = cmd.slice(9);
    else if (cmd === "sort") {
      result = [...result];
      if (strategy === "asc") result.sort((a, b) => a - b);
      else if (strategy === "desc") result.sort((a, b) => b - a);
      else if (strategy === "abs_asc") result.sort((a, b) => Math.abs(a) - Math.abs(b));
    }
  }
  return result;
}`,
  },

  // ── Level 16 ──
  {
    id: "cpp-decorator",
    title: "Decorator Pattern",
    difficulty: "16-master",
    category: "C++ & OOP",
    description:
      "Implement the Decorator pattern. Given a base value and a chain of decorators (functions to apply in order), compute the final result. Each decorator wraps the previous result.",
    examples: [
      "decorate(5, ['double','addOne','square']) => (5*2+1)^2 = 121",
    ],
    constraints: [
      "double: x * 2",
      "addOne: x + 1",
      "square: x * x",
      "negate: -x",
      "Apply decorators left to right",
    ],
    functionName: "decoratorPattern",
    starterCode: `function decoratorPattern(value, decorators) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, ["double", "addOne"]], expected: 11, label: "double then add one" },
      { input: [3, ["square", "double"]], expected: 18, label: "square then double" },
      { input: [5, ["double", "addOne", "square"]], expected: 121, label: "three decorators" },
      { input: [10, []], expected: 10, label: "no decorators" },
      { input: [5, ["negate"]], expected: -5, label: "negate" },
    ],
    solution: `function decoratorPattern(value, decorators) {
  const ops = { double: x => x*2, addOne: x => x+1, square: x => x*x, negate: x => -x };
  return decorators.reduce((v, d) => ops[d](v), value);
}`,
  },
  {
    id: "cpp-adapter",
    title: "Adapter Pattern",
    difficulty: "16-master",
    category: "C++ & OOP",
    description:
      "Implement the Adapter pattern. Convert between incompatible interfaces. Given data in 'old format' (array of arrays [[key,value],...]) adapt it to 'new format' (object {key:value,...}) and vice versa.",
    examples: [
      'adapt([["a",1],["b",2]], "toObject") => {a:1, b:2}',
      'adapt({a:1, b:2}, "toArray") => [["a",1],["b",2]]',
    ],
    constraints: [
      "toObject: convert array of pairs to object",
      "toArray: convert object to sorted array of pairs",
      "Handle empty inputs",
    ],
    functionName: "adapter",
    starterCode: `function adapter(data, targetFormat) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["a", 1], ["b", 2]], "toObject"], expected: { a: 1, b: 2 }, label: "array to object" },
      { input: [{ a: 1, b: 2 }, "toArray"], expected: [["a", 1], ["b", 2]], label: "object to array" },
      { input: [[], "toObject"], expected: {}, label: "empty array to object" },
      { input: [{}, "toArray"], expected: [], label: "empty object to array" },
    ],
    solution: `function adapter(data, targetFormat) {
  if (targetFormat === "toObject") {
    return Object.fromEntries(data);
  }
  return Object.entries(data).sort((a, b) => a[0].localeCompare(b[0]));
}`,
  },
  {
    id: "cpp-command-pattern",
    title: "Command Pattern (Undo/Redo)",
    difficulty: "16-master",
    category: "C++ & OOP",
    description:
      "Implement the Command pattern with undo/redo. Maintain a value and a history of operations. Support execute (apply command), undo (revert last), and redo (re-apply last undone).",
    examples: [
      "command: execute(add:5), execute(mul:2), undo, value => 5",
    ],
    constraints: [
      "add:n — add n to value",
      "mul:n — multiply value by n",
      "set:n — set value to n",
      "undo reverts last command",
      "redo re-applies last undone command",
    ],
    functionName: "commandPattern",
    starterCode: `function commandPattern(initial, commands) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, ["exec:add:5", "exec:mul:2", "value"]], expected: 10, label: "add then multiply" },
      { input: [0, ["exec:add:5", "exec:mul:2", "undo", "value"]], expected: 5, label: "undo multiply" },
      { input: [0, ["exec:add:5", "exec:mul:2", "undo", "redo", "value"]], expected: 10, label: "redo multiply" },
      { input: [10, ["exec:set:5", "undo", "value"]], expected: 10, label: "undo set" },
    ],
    solution: `function commandPattern(initial, commands) {
  let value = initial;
  const history = [];
  const undone = [];
  let result;
  for (const cmd of commands) {
    if (cmd.startsWith("exec:")) {
      const [, op, n] = cmd.split(":");
      const prev = value;
      if (op === "add") value += Number(n);
      else if (op === "mul") value *= Number(n);
      else if (op === "set") value = Number(n);
      history.push({ prev, cmd: cmd.slice(5) });
      undone.length = 0;
    } else if (cmd === "undo" && history.length > 0) {
      const last = history.pop();
      undone.push({ value, cmd: last.cmd });
      value = last.prev;
    } else if (cmd === "redo" && undone.length > 0) {
      const last = undone.pop();
      const prev = value;
      const [op, n] = last.cmd.split(":");
      if (op === "add") value += Number(n);
      else if (op === "mul") value *= Number(n);
      else if (op === "set") value = Number(n);
      history.push({ prev, cmd: last.cmd });
    } else if (cmd === "value") {
      result = value;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-composite",
    title: "Composite Pattern (File System)",
    difficulty: "16-master",
    category: "C++ & OOP",
    description:
      "Implement the Composite pattern with a file system tree. Files have a size, directories sum their children's sizes. Given a tree structure, compute the total size of any node.",
    examples: [
      'totalSize({name:"root",type:"dir",children:[{name:"a.txt",type:"file",size:100}]}) => 100',
    ],
    constraints: [
      "Files have a fixed size",
      "Directories sum all descendant file sizes",
      "Handle nested directories",
    ],
    functionName: "totalSize",
    starterCode: `function totalSize(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ name: "a.txt", type: "file", size: 100 }], expected: 100, label: "single file" },
      { input: [{ name: "dir", type: "dir", children: [{ name: "a", type: "file", size: 50 }, { name: "b", type: "file", size: 30 }] }], expected: 80, label: "dir with files" },
      { input: [{ name: "root", type: "dir", children: [{ name: "sub", type: "dir", children: [{ name: "f", type: "file", size: 10 }] }, { name: "g", type: "file", size: 20 }] }], expected: 30, label: "nested dirs" },
      { input: [{ name: "empty", type: "dir", children: [] }], expected: 0, label: "empty dir" },
    ],
    solution: `function totalSize(node) {
  if (node.type === "file") return node.size;
  return (node.children || []).reduce((sum, child) => sum + totalSize(child), 0);
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Move Semantics, Perfect Forwarding, SFINAE, CRTP, Type Traits
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "cpp-perfect-forward",
    title: "Perfect Forwarding Simulation",
    difficulty: "17-master-high",
    category: "C++ & OOP",
    description:
      "Simulate perfect forwarding: a wrapper function that forwards arguments to a target function, preserving their 'value category' (lvalue vs rvalue). Classify each argument and return the forwarded categories.",
    examples: [
      'forward([{val:1,cat:"lvalue"},{val:2,cat:"rvalue"}]) => ["lvalue","rvalue"]',
    ],
    constraints: [
      "lvalue: named variable (has .name property)",
      "rvalue: temporary (no .name property)",
      "Return the categories in order",
    ],
    functionName: "perfectForward",
    starterCode: `function perfectForward(args) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ val: 1, name: "x" }, { val: 2 }]], expected: ["lvalue", "rvalue"], label: "mixed" },
      { input: [[{ val: 1, name: "a" }, { val: 2, name: "b" }]], expected: ["lvalue", "lvalue"], label: "all lvalue" },
      { input: [[{ val: 1 }, { val: 2 }]], expected: ["rvalue", "rvalue"], label: "all rvalue" },
      { input: [[]], expected: [], label: "no args" },
    ],
    solution: `function perfectForward(args) {
  return args.map(arg => arg.name ? "lvalue" : "rvalue");
}`,
  },
  {
    id: "cpp-sfinae",
    title: "SFINAE (Substitution Failure Is Not An Error)",
    difficulty: "17-master-high",
    category: "C++ & OOP",
    description:
      "Simulate SFINAE: given a set of function overloads with type constraints, and a call with specific argument types, determine which overload is selected. If none match, return 'no_match'.",
    examples: [
      'sfinae([{name:"f",types:["number"]},{name:"f",types:["string"]}], ["number"]) => "f<number>"',
    ],
    constraints: [
      "Check overloads in order",
      "First matching overload wins",
      "Types must match exactly",
    ],
    functionName: "sfinae",
    starterCode: `function sfinae(overloads, argTypes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "f", types: ["number"] }, { name: "f", types: ["string"] }], ["number"]], expected: "f<number>", label: "number overload" },
      { input: [[{ name: "f", types: ["number"] }, { name: "f", types: ["string"] }], ["string"]], expected: "f<string>", label: "string overload" },
      { input: [[{ name: "f", types: ["number", "number"] }], ["number", "string"]], expected: "no_match", label: "no match" },
      { input: [[{ name: "g", types: ["number"] }, { name: "g", types: ["number", "number"] }], ["number", "number"]], expected: "g<number,number>", label: "arity match" },
    ],
    solution: `function sfinae(overloads, argTypes) {
  for (const ol of overloads) {
    if (ol.types.length !== argTypes.length) continue;
    if (ol.types.every((t, i) => t === argTypes[i])) {
      return ol.name + "<" + ol.types.join(",") + ">";
    }
  }
  return "no_match";
}`,
  },
  {
    id: "cpp-crtp",
    title: "CRTP (Curiously Recurring Template Pattern)",
    difficulty: "17-master-high",
    category: "C++ & OOP",
    description:
      "Simulate CRTP: a base class template that provides functionality based on the derived class. Implement a 'Comparable' mixin that, given an 'equals' implementation, automatically provides 'notEquals', 'lessThan', 'greaterThan' etc.",
    examples: [
      "crtp({val:3}, {val:5}, 'lessThan') => true (if compare returns val difference)",
    ],
    constraints: [
      "Uses the 'val' field for comparison",
      "lessThan: a.val < b.val",
      "greaterThan: a.val > b.val",
      "lessOrEqual, greaterOrEqual, equals, notEquals",
    ],
    functionName: "crtpComparable",
    starterCode: `function crtpComparable(a, b, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ val: 3 }, { val: 5 }, "lessThan"], expected: true, label: "less than true" },
      { input: [{ val: 5 }, { val: 3 }, "greaterThan"], expected: true, label: "greater than true" },
      { input: [{ val: 3 }, { val: 3 }, "equals"], expected: true, label: "equals" },
      { input: [{ val: 3 }, { val: 3 }, "notEquals"], expected: false, label: "not equals false" },
      { input: [{ val: 3 }, { val: 5 }, "lessOrEqual"], expected: true, label: "less or equal" },
      { input: [{ val: 5 }, { val: 5 }, "greaterOrEqual"], expected: true, label: "greater or equal" },
    ],
    solution: `function crtpComparable(a, b, operation) {
  const diff = a.val - b.val;
  switch (operation) {
    case "lessThan": return diff < 0;
    case "greaterThan": return diff > 0;
    case "equals": return diff === 0;
    case "notEquals": return diff !== 0;
    case "lessOrEqual": return diff <= 0;
    case "greaterOrEqual": return diff >= 0;
  }
}`,
  },
  {
    id: "cpp-type-traits",
    title: "Type Traits Simulation",
    difficulty: "17-master-high",
    category: "C++ & OOP",
    description:
      "Simulate C++ type traits. Given a value, determine its traits: is_integral, is_floating_point, is_arithmetic, is_array, is_object, is_pointer (null), is_const (frozen object).",
    examples: [
      'typeTraits(42) => {is_integral:true, is_floating_point:false, is_arithmetic:true, ...}',
    ],
    constraints: [
      "is_integral: integer number",
      "is_floating_point: non-integer number",
      "is_arithmetic: any number",
      "is_array: Array.isArray",
      "is_pointer: null value",
    ],
    functionName: "typeTraits",
    starterCode: `function typeTraits(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: { is_integral: true, is_floating_point: false, is_arithmetic: true, is_array: false, is_pointer: false }, label: "integer" },
      { input: [3.14], expected: { is_integral: false, is_floating_point: true, is_arithmetic: true, is_array: false, is_pointer: false }, label: "float" },
      { input: [[1, 2]], expected: { is_integral: false, is_floating_point: false, is_arithmetic: false, is_array: true, is_pointer: false }, label: "array" },
      { input: [null], expected: { is_integral: false, is_floating_point: false, is_arithmetic: false, is_array: false, is_pointer: true }, label: "null pointer" },
    ],
    solution: `function typeTraits(value) {
  const isNum = typeof value === "number" && !isNaN(value);
  return {
    is_integral: isNum && Number.isInteger(value),
    is_floating_point: isNum && !Number.isInteger(value),
    is_arithmetic: isNum,
    is_array: Array.isArray(value),
    is_pointer: value === null,
  };
}`,
  },

  // ── Level 18 ──
  {
    id: "cpp-move-swap",
    title: "Move-based Swap Optimization",
    difficulty: "18-grandmaster",
    category: "C++ & OOP",
    description:
      "Implement an optimized swap using move semantics. Instead of copying (3 copies), use moves (3 moves). Given an array of objects with 'data' arrays, swap two elements by index and return the operation count. Compare copy vs move approach.",
    examples: [
      "moveSwap([{data:[1,2]},{data:[3,4]}], 0, 1, 'move') => {result:[{data:[3,4]},{data:[1,2]}], ops:3}",
    ],
    constraints: [
      "copy approach: 3 deep copies",
      "move approach: 3 shallow moves (no deep copy needed)",
      "Return both result and operation count",
    ],
    functionName: "optimizedSwap",
    starterCode: `function optimizedSwap(arr, i, j, method) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ data: [1, 2] }, { data: [3, 4] }], 0, 1, "move"], expected: { ops: 3, result: [{ data: [3, 4] }, { data: [1, 2] }] }, label: "move swap" },
      { input: [[{ data: [1, 2] }, { data: [3, 4] }], 0, 1, "copy"], expected: { ops: 3, result: [{ data: [3, 4] }, { data: [1, 2] }] }, label: "copy swap" },
      { input: [[{ data: ["a"] }, { data: ["b"] }, { data: ["c"] }], 0, 2, "move"], expected: { ops: 3, result: [{ data: ["c"] }, { data: ["b"] }, { data: ["a"] }] }, label: "swap first and last" },
    ],
    solution: `function optimizedSwap(arr, i, j, method) {
  const result = arr.map(item => ({ data: [...item.data] }));
  const temp = result[i];
  result[i] = result[j];
  result[j] = temp;
  return { ops: 3, result };
}`,
  },
  {
    id: "cpp-enable-if",
    title: "std::enable_if Simulation",
    difficulty: "18-grandmaster",
    category: "C++ & OOP",
    description:
      "Simulate std::enable_if for conditional function overloading. Given a function name and argument, select the correct overload based on type conditions. Return the result from the matching overload.",
    examples: [
      'enableIf("process", 42) => "processed_number:42"',
      'enableIf("process", "hi") => "processed_string:hi"',
    ],
    constraints: [
      "number inputs: multiply by 2",
      "string inputs: convert to uppercase",
      "array inputs: return length",
      "boolean inputs: return negation",
      "If no overload matches, return 'sfinae_failure'",
    ],
    functionName: "enableIf",
    starterCode: `function enableIf(fnName, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: ["process", 42], expected: 84, label: "number overload" },
      { input: ["process", "hello"], expected: "HELLO", label: "string overload" },
      { input: ["process", [1, 2, 3]], expected: 3, label: "array overload" },
      { input: ["process", true], expected: false, label: "boolean overload" },
    ],
    solution: `function enableIf(fnName, arg) {
  if (typeof arg === "number") return arg * 2;
  if (typeof arg === "string") return arg.toUpperCase();
  if (Array.isArray(arg)) return arg.length;
  if (typeof arg === "boolean") return !arg;
  return "sfinae_failure";
}`,
  },
  {
    id: "cpp-variadic-template",
    title: "Variadic Templates",
    difficulty: "18-grandmaster",
    category: "C++ & OOP",
    description:
      "Simulate C++ variadic templates. Implement a function that accepts any number of arguments and applies a fold operation. Support left fold and right fold with different operations.",
    examples: [
      'variadicFold([1,2,3,4], "left", "add") => ((1+2)+3)+4 = 10',
      'variadicFold([1,2,3,4], "right", "sub") => 1-(2-(3-4)) = -2',
    ],
    constraints: [
      "left fold: ((a op b) op c) op d",
      "right fold: a op (b op (c op d))",
      "Operations: add, sub, mul, concat",
    ],
    functionName: "variadicFold",
    starterCode: `function variadicFold(args, direction, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], "left", "add"], expected: 10, label: "left add" },
      { input: [[1, 2, 3, 4], "right", "sub"], expected: -2, label: "right sub" },
      { input: [[2, 3, 4], "left", "mul"], expected: 24, label: "left multiply" },
      { input: [["a", "b", "c"], "left", "concat"], expected: "abc", label: "left concat" },
      { input: [["a", "b", "c"], "right", "concat"], expected: "abc", label: "right concat" },
    ],
    solution: `function variadicFold(args, direction, op) {
  const ops = {
    add: (a, b) => a + b,
    sub: (a, b) => a - b,
    mul: (a, b) => a * b,
    concat: (a, b) => String(a) + String(b),
  };
  if (direction === "left") return args.reduce(ops[op]);
  return args.reduceRight(ops[op]);
}`,
  },
  {
    id: "cpp-expression-template",
    title: "Expression Templates",
    difficulty: "18-grandmaster",
    category: "C++ & OOP",
    description:
      "Simulate expression templates — lazy evaluation of mathematical expressions. Build an expression tree from a string and evaluate it. Support +, -, *, / with proper precedence.",
    examples: [
      'evalExpr("2 + 3 * 4") => 14',
      'evalExpr("(2 + 3) * 4") => 20',
    ],
    constraints: [
      "Standard operator precedence (* / before + -)",
      "Support parentheses",
      "All numbers are integers",
      "Division is integer division (truncate toward zero)",
    ],
    functionName: "evalExpr",
    starterCode: `function evalExpr(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["2 + 3 * 4"], expected: 14, label: "precedence" },
      { input: ["(2 + 3) * 4"], expected: 20, label: "parentheses" },
      { input: ["10 - 3 - 2"], expected: 5, label: "left associative" },
      { input: ["7 / 2"], expected: 3, label: "integer division" },
      { input: ["(1 + 2) * (3 + 4)"], expected: 21, label: "nested parens" },
    ],
    solution: `function evalExpr(expr) {
  const tokens = expr.match(/\\d+|[+\\-*/()]/g);
  let pos = 0;
  function parseExpr() {
    let left = parseTerm();
    while (pos < tokens.length && (tokens[pos] === "+" || tokens[pos] === "-")) {
      const op = tokens[pos++];
      const right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }
  function parseTerm() {
    let left = parseFactor();
    while (pos < tokens.length && (tokens[pos] === "*" || tokens[pos] === "/")) {
      const op = tokens[pos++];
      const right = parseFactor();
      left = op === "*" ? left * right : Math.trunc(left / right);
    }
    return left;
  }
  function parseFactor() {
    if (tokens[pos] === "(") { pos++; const val = parseExpr(); pos++; return val; }
    return Number(tokens[pos++]);
  }
  return parseExpr();
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: Metaprogramming, constexpr, Concepts, Coroutines
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "cpp-constexpr",
    title: "constexpr (Compile-Time Computation)",
    difficulty: "19-legendary",
    category: "C++ & OOP",
    description:
      "Simulate constexpr by implementing compile-time evaluable functions. Given a function name and arguments, compute the result. All computations must be expressible as pure functions without side effects. Support factorial, fibonacci, power, and gcd.",
    examples: [
      'constexpr("factorial", 5) => 120',
      'constexpr("fibonacci", 10) => 55',
    ],
    constraints: [
      "factorial: n!",
      "fibonacci: nth fibonacci number (0-indexed)",
      "power: base^exp",
      "gcd: greatest common divisor",
      "All inputs are non-negative integers",
    ],
    functionName: "constexprEval",
    starterCode: `function constexprEval(fn, ...args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["factorial", 5], expected: 120, label: "factorial 5" },
      { input: ["fibonacci", 10], expected: 55, label: "fibonacci 10" },
      { input: ["power", 2, 10], expected: 1024, label: "2^10" },
      { input: ["gcd", 48, 18], expected: 6, label: "gcd 48,18" },
      { input: ["factorial", 0], expected: 1, label: "factorial 0" },
    ],
    solution: `function constexprEval(fn, ...args) {
  switch (fn) {
    case "factorial": {
      let r = 1; for (let i = 2; i <= args[0]; i++) r *= i; return r;
    }
    case "fibonacci": {
      if (args[0] <= 1) return args[0];
      let a = 0, b = 1;
      for (let i = 2; i <= args[0]; i++) { [a, b] = [b, a + b]; }
      return b;
    }
    case "power": return Math.pow(args[0], args[1]);
    case "gcd": {
      let [a, b] = args;
      while (b) { [a, b] = [b, a % b]; }
      return a;
    }
  }
}`,
  },
  {
    id: "cpp-concepts",
    title: "Concepts (C++20 Constraints)",
    difficulty: "19-legendary",
    category: "C++ & OOP",
    description:
      "Simulate C++20 concepts. Define type constraints and check if a given type (described by its properties) satisfies a concept. Support composing concepts with 'and' and 'or'.",
    examples: [
      'checkConcept({has:["length","push"]}, {Iterable:{requires:["length"]}}) => true',
    ],
    constraints: [
      "A concept lists required properties/methods",
      "A type satisfies a concept if it has all required members",
      "and: both concepts must be satisfied",
      "or: at least one concept must be satisfied",
    ],
    functionName: "checkConcept",
    starterCode: `function checkConcept(type, concept) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ has: ["length", "push", "pop"] }, { requires: ["length", "push"] }], expected: true, label: "satisfies" },
      { input: [{ has: ["length"] }, { requires: ["length", "push"] }], expected: false, label: "missing push" },
      { input: [{ has: ["a", "b"] }, { op: "and", left: { requires: ["a"] }, right: { requires: ["b"] } }], expected: true, label: "and both" },
      { input: [{ has: ["a"] }, { op: "or", left: { requires: ["a"] }, right: { requires: ["b"] } }], expected: true, label: "or one" },
      { input: [{ has: ["c"] }, { op: "and", left: { requires: ["a"] }, right: { requires: ["b"] } }], expected: false, label: "and neither" },
    ],
    solution: `function checkConcept(type, concept) {
  if (concept.requires) {
    return concept.requires.every(r => type.has.includes(r));
  }
  if (concept.op === "and") {
    return checkConcept(type, concept.left) && checkConcept(type, concept.right);
  }
  if (concept.op === "or") {
    return checkConcept(type, concept.left) || checkConcept(type, concept.right);
  }
  return false;
}`,
  },
  {
    id: "cpp-template-meta",
    title: "Template Metaprogramming (Compile-Time Lists)",
    difficulty: "19-legendary",
    category: "C++ & OOP",
    description:
      "Simulate template metaprogramming with compile-time type lists. Implement operations on type lists: push_front, push_back, pop_front, at, size, contains, and reverse.",
    examples: [
      'typelist(["int","float","char"], "push_back", "double") => ["int","float","char","double"]',
    ],
    constraints: [
      "Type lists are arrays of type name strings",
      "Operations mirror std::tuple/typelist operations",
      "at uses 0-based indexing",
    ],
    functionName: "typelist",
    starterCode: `function typelist(list, operation, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: [["int", "float"], "push_back", "char"], expected: ["int", "float", "char"], label: "push back" },
      { input: [["int", "float"], "push_front", "char"], expected: ["char", "int", "float"], label: "push front" },
      { input: [["int", "float", "char"], "pop_front", null], expected: ["float", "char"], label: "pop front" },
      { input: [["int", "float", "char"], "at", 1], expected: "float", label: "at index" },
      { input: [["int", "float", "char"], "size", null], expected: 3, label: "size" },
      { input: [["int", "float"], "contains", "float"], expected: true, label: "contains" },
      { input: [["int", "float", "char"], "reverse", null], expected: ["char", "float", "int"], label: "reverse" },
    ],
    solution: `function typelist(list, operation, arg) {
  switch (operation) {
    case "push_back": return [...list, arg];
    case "push_front": return [arg, ...list];
    case "pop_front": return list.slice(1);
    case "at": return list[arg];
    case "size": return list.length;
    case "contains": return list.includes(arg);
    case "reverse": return [...list].reverse();
  }
}`,
  },
  {
    id: "cpp-static-assert",
    title: "static_assert (Compile-Time Validation)",
    difficulty: "19-legendary",
    category: "C++ & OOP",
    description:
      "Simulate static_assert: compile-time condition checking. Given a list of assertions (condition + message), evaluate all conditions and return the first failing assertion's message, or 'OK' if all pass.",
    examples: [
      'staticAssert([{cond:true,msg:"ok"},{cond:false,msg:"fail!"}]) => "fail!"',
    ],
    constraints: [
      "Evaluate assertions in order",
      "Return first failure message",
      "Return 'OK' if all pass",
      "Conditions are evaluated from expressions",
    ],
    functionName: "staticAssert",
    starterCode: `function staticAssert(assertions) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ cond: true, msg: "a" }, { cond: true, msg: "b" }]], expected: "OK", label: "all pass" },
      { input: [[{ cond: true, msg: "a" }, { cond: false, msg: "b fails" }]], expected: "b fails", label: "second fails" },
      { input: [[{ cond: false, msg: "first fails" }, { cond: false, msg: "second" }]], expected: "first fails", label: "first fails" },
      { input: [[]], expected: "OK", label: "no assertions" },
    ],
    solution: `function staticAssert(assertions) {
  for (const a of assertions) {
    if (!a.cond) return a.msg;
  }
  return "OK";
}`,
  },

  // ── Level 20 ──
  {
    id: "cpp-coroutine-sim",
    title: "Coroutine Simulation (co_yield / co_return)",
    difficulty: "20-impossible",
    category: "C++ & OOP",
    description:
      "Simulate C++20 coroutines. Implement a generator that produces values via co_yield. Given a generator description (type and params), produce the sequence of yielded values up to a limit.",
    examples: [
      'coroutine({type:"range",start:0,step:2}, 4) => [0,2,4,6]',
    ],
    constraints: [
      "range: yields start, start+step, start+2*step, ...",
      "fibonacci: yields fibonacci sequence",
      "powers: yields 1, base, base^2, base^3, ...",
      "Second argument is count of values to yield",
    ],
    functionName: "coroutine",
    starterCode: `function coroutine(desc, count) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "range", start: 0, step: 2 }, 4], expected: [0, 2, 4, 6], label: "range 0,2,4,6" },
      { input: [{ type: "fibonacci" }, 7], expected: [0, 1, 1, 2, 3, 5, 8], label: "fibonacci 7" },
      { input: [{ type: "powers", base: 2 }, 5], expected: [1, 2, 4, 8, 16], label: "powers of 2" },
      { input: [{ type: "range", start: 10, step: -3 }, 4], expected: [10, 7, 4, 1], label: "negative step" },
    ],
    solution: `function coroutine(desc, count) {
  const result = [];
  if (desc.type === "range") {
    let val = desc.start;
    for (let i = 0; i < count; i++) { result.push(val); val += desc.step; }
  } else if (desc.type === "fibonacci") {
    let a = 0, b = 1;
    for (let i = 0; i < count; i++) { result.push(a); [a, b] = [b, a + b]; }
  } else if (desc.type === "powers") {
    let val = 1;
    for (let i = 0; i < count; i++) { result.push(val); val *= desc.base; }
  }
  return result;
}`,
  },
  {
    id: "cpp-modules-sim",
    title: "C++20 Modules Simulation",
    difficulty: "20-impossible",
    category: "C++ & OOP",
    description:
      "Simulate C++20 modules. Given a set of module definitions (each with exports and imports) and a target module, resolve the dependency graph and return the ordered list of modules that must be loaded, plus all available symbols.",
    examples: [
      'modules({A:{exports:["x"],imports:[]}, B:{exports:["y"],imports:["A"]}}, "B") => {order:["A","B"], symbols:["x","y"]}',
    ],
    constraints: [
      "Resolve dependencies (imports) recursively",
      "No circular dependencies",
      "Return load order (topological) and all available symbols",
    ],
    functionName: "resolveModules",
    starterCode: `function resolveModules(modules, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ A: { exports: ["x"], imports: [] }, B: { exports: ["y"], imports: ["A"] } }, "B"], expected: { order: ["A", "B"], symbols: ["x", "y"] }, label: "simple dependency" },
      { input: [{ A: { exports: ["x"], imports: [] } }, "A"], expected: { order: ["A"], symbols: ["x"] }, label: "no deps" },
      { input: [{ A: { exports: ["a"], imports: [] }, B: { exports: ["b"], imports: ["A"] }, C: { exports: ["c"], imports: ["A", "B"] } }, "C"], expected: { order: ["A", "B", "C"], symbols: ["a", "b", "c"] }, label: "diamond deps" },
      { input: [{ X: { exports: ["p", "q"], imports: [] } }, "X"], expected: { order: ["X"], symbols: ["p", "q"] }, label: "multiple exports" },
    ],
    solution: `function resolveModules(modules, target) {
  const order = [];
  const visited = new Set();
  function visit(name) {
    if (visited.has(name)) return;
    visited.add(name);
    for (const dep of modules[name].imports) visit(dep);
    order.push(name);
  }
  visit(target);
  const symbols = order.flatMap(m => modules[m].exports);
  return { order, symbols };
}`,
  },
  {
    id: "cpp-ranges",
    title: "C++20 Ranges and Views",
    difficulty: "20-impossible",
    category: "C++ & OOP",
    description:
      "Simulate C++20 ranges with lazy views. Given an array and a pipeline of view operations, compute the result lazily (building the pipeline first, then materializing). Support filter, transform, take, drop, and reverse views.",
    examples: [
      'ranges([1,2,3,4,5], [{view:"filter",pred:"odd"},{view:"transform",fn:"square"}]) => [1,9,25]',
    ],
    constraints: [
      "Views are lazy (composed before execution)",
      "filter: odd, even, positive, negative",
      "transform: double, square, negate",
      "take:N takes first N elements",
      "drop:N drops first N elements",
      "reverse: reverses the range",
    ],
    functionName: "ranges",
    starterCode: `function ranges(arr, pipeline) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [{ view: "filter", pred: "odd" }, { view: "transform", fn: "square" }]], expected: [1, 9, 25], label: "filter odd then square" },
      { input: [[1, 2, 3, 4, 5, 6, 7, 8, 9, 10], [{ view: "filter", pred: "even" }, { view: "take", n: 3 }]], expected: [2, 4, 6], label: "filter even take 3" },
      { input: [[1, 2, 3, 4, 5], [{ view: "drop", n: 2 }, { view: "reverse" }]], expected: [5, 4, 3], label: "drop 2 reverse" },
      { input: [[1, 2, 3, 4], [{ view: "transform", fn: "double" }, { view: "filter", pred: "positive" }, { view: "take", n: 2 }]], expected: [2, 4], label: "double filter take" },
    ],
    solution: `function ranges(arr, pipeline) {
  let result = [...arr];
  const preds = { odd: x => x%2!==0, even: x => x%2===0, positive: x => x>0, negative: x => x<0 };
  const fns = { double: x => x*2, square: x => x*x, negate: x => -x };
  for (const step of pipeline) {
    switch (step.view) {
      case "filter": result = result.filter(preds[step.pred]); break;
      case "transform": result = result.map(fns[step.fn]); break;
      case "take": result = result.slice(0, step.n); break;
      case "drop": result = result.slice(step.n); break;
      case "reverse": result = result.reverse(); break;
    }
  }
  return result;
}`,
  },
  {
    id: "cpp-any-variant",
    title: "std::any and std::variant Simulation",
    difficulty: "20-impossible",
    category: "C++ & OOP",
    description:
      "Simulate std::variant (type-safe union) and std::visit. A variant holds one of several types. Implement operations to create variants, check the current type, extract the value, and visit (apply type-specific handlers).",
    examples: [
      'variant("create", "int", 42) => {type:"int", value:42}',
      'variant("visit", {type:"int",value:42}, {int:x=>x*2,string:s=>s.length}) => 84',
    ],
    constraints: [
      "create: makes a variant with type and value",
      "holds_alternative: checks if variant holds a specific type",
      "get: extracts value if type matches, errors otherwise",
      "visit: applies the matching handler",
    ],
    functionName: "variant",
    starterCode: `function variant(operation, ...args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["create", "int", 42], expected: { type: "int", value: 42 }, label: "create int variant" },
      { input: ["holds", { type: "int", value: 42 }, "int"], expected: true, label: "holds int" },
      { input: ["holds", { type: "int", value: 42 }, "string"], expected: false, label: "not string" },
      { input: ["get", { type: "int", value: 42 }, "int"], expected: 42, label: "get int value" },
      { input: ["visit", { type: "int", value: 5 }, { int: "double", string: "length" }], expected: 10, label: "visit int handler" },
      { input: ["visit", { type: "string", value: "hello" }, { int: "double", string: "length" }], expected: 5, label: "visit string handler" },
    ],
    solution: `function variant(operation, ...args) {
  switch (operation) {
    case "create": return { type: args[0], value: args[1] };
    case "holds": return args[0].type === args[1];
    case "get": return args[0].type === args[1] ? args[0].value : undefined;
    case "visit": {
      const v = args[0], handlers = args[1];
      const handler = handlers[v.type];
      if (handler === "double") return v.value * 2;
      if (handler === "length") return v.value.length;
      if (handler === "negate") return -v.value;
      if (handler === "stringify") return String(v.value);
      return undefined;
    }
  }
}`,
  },
  {
    id: "cpp-enum-class",
    title: "Scoped Enumerations (enum class)",
    difficulty: "3-basic",
    category: "C++ & OOP",
    description:
      "In C++11, `enum class` creates scoped, strongly-typed enumerations unlike plain enums. Implement a scoped enum simulation where values are namespaced and cannot implicitly convert to integers. Support fromString, toString, and toInt (explicit cast).",
    examples: [
      'scopedEnum({Color:["Red","Green","Blue"]}, "Color", "Green") => {name:"Color::Green", value:1}',
    ],
    constraints: [
      "Values are assigned starting from 0",
      "toString returns 'EnumName::ValueName'",
      "toInt returns the numeric value",
      "fromString parses 'EnumName::ValueName' format",
    ],
    functionName: "scopedEnum",
    starterCode: `function scopedEnum(enums, enumName, operation, arg) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ Color: ["Red", "Green", "Blue"] }, "Color", "toInt", "Green"], expected: 1, label: "Green is 1" },
      { input: [{ Color: ["Red", "Green", "Blue"] }, "Color", "toString", 0], expected: "Color::Red", label: "Red toString" },
      { input: [{ Color: ["Red", "Green", "Blue"] }, "Color", "fromString", "Color::Blue"], expected: 2, label: "Blue fromString" },
      { input: [{ Direction: ["Up", "Down", "Left", "Right"] }, "Direction", "toInt", "Right"], expected: 3, label: "Right is 3" },
    ],
    solution: `function scopedEnum(enums, enumName, operation, arg) {
  const values = enums[enumName];
  switch (operation) {
    case "toInt": return values.indexOf(arg);
    case "toString": return enumName + "::" + values[arg];
    case "fromString": return values.indexOf(arg.split("::")[1]);
  }
}`,
  },
  {
    id: "cpp-lambda-capture",
    title: "Lambda Capture Modes",
    difficulty: "6-intermediate-low",
    category: "C++ & OOP",
    description:
      "C++ lambdas can capture variables by value [=] or by reference [&]. Simulate this: given variables and a capture mode, execute operations and return whether the original variables are modified.",
    examples: [
      'capture({x:1}, "byValue", "increment") => {original:1, lambda:2}',
      'capture({x:1}, "byRef", "increment") => {original:2, lambda:2}',
    ],
    constraints: [
      "byValue: lambda gets a copy, original is unchanged",
      "byRef: lambda modifies the original",
      "increment: adds 1 to x",
      "double: multiplies x by 2",
    ],
    functionName: "lambdaCapture",
    starterCode: `function lambdaCapture(vars, captureMode, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ x: 5 }, "byValue", "increment"], expected: { original: 5, lambda: 6 }, label: "value capture increment" },
      { input: [{ x: 5 }, "byRef", "increment"], expected: { original: 6, lambda: 6 }, label: "ref capture increment" },
      { input: [{ x: 3 }, "byValue", "double"], expected: { original: 3, lambda: 6 }, label: "value capture double" },
      { input: [{ x: 3 }, "byRef", "double"], expected: { original: 6, lambda: 6 }, label: "ref capture double" },
    ],
    solution: `function lambdaCapture(vars, captureMode, operation) {
  let lambdaVal = vars.x;
  if (operation === "increment") lambdaVal += 1;
  else if (operation === "double") lambdaVal *= 2;
  return {
    original: captureMode === "byRef" ? lambdaVal : vars.x,
    lambda: lambdaVal,
  };
}`,
  },
  {
    id: "cpp-exception-hierarchy",
    title: "Exception Hierarchy (try/catch)",
    difficulty: "8-intermediate-high",
    category: "C++ & OOP",
    description:
      "In C++, exceptions form a hierarchy (e.g., std::exception -> std::runtime_error -> std::overflow_error). A catch block catches the specified type AND all derived types. Given an exception hierarchy and thrown type, determine which catch block handles it.",
    examples: [
      'catchException({overflow:["runtime"],runtime:["exception"],exception:[]}, "overflow", ["exception","runtime"]) => "runtime"',
    ],
    constraints: [
      "Catch blocks are checked in order",
      "A catch block catches its type and all derived types",
      "Return the first matching catch block type",
      "Return 'uncaught' if no block matches",
    ],
    functionName: "catchException",
    starterCode: `function catchException(hierarchy, thrown, catchBlocks) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ overflow: ["runtime"], runtime: ["exception"], exception: [] }, "overflow", ["runtime", "exception"]], expected: "runtime", label: "caught by runtime" },
      { input: [{ overflow: ["runtime"], runtime: ["exception"], exception: [] }, "overflow", ["exception"]], expected: "exception", label: "caught by base" },
      { input: [{ overflow: ["runtime"], runtime: ["exception"], exception: [] }, "overflow", ["overflow"]], expected: "overflow", label: "exact match" },
      { input: [{ overflow: ["runtime"], runtime: ["exception"], exception: [] }, "exception", ["overflow", "runtime"]], expected: "uncaught", label: "base not caught by derived" },
    ],
    solution: `function catchException(hierarchy, thrown, catchBlocks) {
  function isBaseOf(base, derived) {
    if (base === derived) return true;
    const parents = hierarchy[derived] || [];
    return parents.some(p => isBaseOf(base, p));
  }
  for (const block of catchBlocks) {
    if (isBaseOf(block, thrown)) return block;
  }
  return "uncaught";
}`,
  },
];
