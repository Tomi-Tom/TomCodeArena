import type { Challenge } from "./challenges";

export const rustChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Variables, Mutability, Shadowing, Data Types
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "rust-let-bindings",
    title: "Rust Let Bindings",
    difficulty: "1-beginner",
    category: "Rust",
    description:
      "In Rust, variables are declared with `let` and are **immutable by default**.\n\n```rust\nlet x = 5;      // immutable\nlet mut y = 10;  // mutable\ny = 20;          // OK\n// x = 6;       // ERROR: cannot assign twice to immutable variable\n```\n\nIn Rust, you would write:\n```rust\nfn describe_binding(value: i32, is_mutable: bool) -> String {\n    if is_mutable { format!(\"mutable:{}\", value) }\n    else { format!(\"immutable:{}\", value) }\n}\n```\n\nImplement a JS function that takes a value and a boolean `isMutable`, returning `\"mutable:<value>\"` or `\"immutable:<value>\"`.",
    examples: [
      'describeBinding(5, false) => "immutable:5"',
      'describeBinding(10, true) => "mutable:10"',
    ],
    constraints: [
      "Return a string in the format shown",
    ],
    functionName: "describeBinding",
    starterCode: `function describeBinding(value, isMutable) {\n  // Your code here\n}`,
    testCases: [
      { input: [5, false], expected: "immutable:5", label: "immutable binding" },
      { input: [10, true], expected: "mutable:10", label: "mutable binding" },
      { input: [0, false], expected: "immutable:0", label: "zero immutable" },
      { input: [-3, true], expected: "mutable:-3", label: "negative mutable" },
      { input: [42, true], expected: "mutable:42", label: "answer mutable" },
    ],
    solution: `function describeBinding(value, isMutable) {
  return isMutable ? "mutable:" + value : "immutable:" + value;
}`,
  },
  {
    id: "rust-shadowing",
    title: "Rust Variable Shadowing",
    difficulty: "1-beginner",
    category: "Rust",
    description:
      "In Rust, you can **shadow** a variable by using `let` again with the same name. The new binding can even change the type!\n\n```rust\nlet x = 5;\nlet x = x + 1;       // x is now 6\nlet x = x * 2;       // x is now 12\nlet x = \"hello\";     // x is now a &str — type changed!\n```\n\nIn Rust, you would write:\n```rust\nfn shadow_chain(x: i32) -> i32 {\n    let x = x + 1;\n    let x = x * 2;\n    let x = x - 3;\n    x\n}\n```\n\nImplement the same chain of transformations: add 1, multiply by 2, subtract 3.",
    examples: [
      "shadowChain(5) => 9",
      "shadowChain(0) => -1",
    ],
    constraints: [
      "Apply transformations in order: +1, *2, -3",
    ],
    functionName: "shadowChain",
    starterCode: `function shadowChain(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [5], expected: 9, label: "shadowChain(5)" },
      { input: [0], expected: -1, label: "shadowChain(0)" },
      { input: [10], expected: 19, label: "shadowChain(10)" },
      { input: [-1], expected: -3, label: "shadowChain(-1)" },
      { input: [100], expected: 199, label: "shadowChain(100)" },
    ],
    solution: `function shadowChain(x) {
  x = x + 1;
  x = x * 2;
  x = x - 3;
  return x;
}`,
  },
  {
    id: "rust-data-types",
    title: "Rust Data Types",
    difficulty: "1-beginner",
    category: "Rust",
    description:
      "Rust is statically typed. Common scalar types:\n\n```rust\nlet a: i32 = 42;        // 32-bit integer\nlet b: f64 = 3.14;      // 64-bit float\nlet c: bool = true;     // boolean\nlet d: char = 'R';      // single Unicode character\nlet e: &str = \"hello\";  // string slice\n```\n\nIn Rust, you would write:\n```rust\nfn type_name(val: &str) -> &str {\n    // Rust would use pattern matching on type\n}\n```\n\nImplement a function that takes a value and returns its Rust type name: `\"i32\"` for integers, `\"f64\"` for floats, `\"bool\"` for booleans, `\"char\"` for single characters, `\"&str\"` for strings.",
    examples: [
      'rustTypeName(42) => "i32"',
      'rustTypeName(3.14) => "f64"',
      'rustTypeName(true) => "bool"',
    ],
    constraints: [
      "Single-char strings should return \"char\"",
      "Multi-char strings return \"&str\"",
      "Use Number.isInteger to distinguish i32 from f64",
    ],
    functionName: "rustTypeName",
    starterCode: `function rustTypeName(value) {\n  // Your code here\n}`,
    testCases: [
      { input: [42], expected: "i32", label: "integer" },
      { input: [3.14], expected: "f64", label: "float" },
      { input: [true], expected: "bool", label: "boolean" },
      { input: ["R"], expected: "char", label: "single char" },
      { input: ["hello"], expected: "&str", label: "string" },
    ],
    solution: `function rustTypeName(value) {
  if (typeof value === "boolean") return "bool";
  if (typeof value === "number") return Number.isInteger(value) ? "i32" : "f64";
  if (typeof value === "string") return value.length === 1 ? "char" : "&str";
  return "unknown";
}`,
  },
  {
    id: "rust-integer-overflow",
    title: "Rust Integer Overflow Check",
    difficulty: "1-beginner",
    category: "Rust",
    description:
      "In Rust, integers have fixed sizes. An `i8` holds -128 to 127, `u8` holds 0 to 255, `i32` holds -2^31 to 2^31-1, etc. Overflow in debug mode causes a panic!\n\n```rust\nlet x: i8 = 127;\n// let y: i8 = x + 1; // PANIC in debug mode!\nlet z: i8 = x.wrapping_add(1); // -128 (wraps around)\n```\n\nIn Rust, you would write:\n```rust\nfn fits_in_i8(value: i32) -> bool {\n    value >= -128 && value <= 127\n}\n```\n\nImplement a function that checks if a number fits in a given Rust integer type: `\"i8\"`, `\"u8\"`, `\"i16\"`, `\"u16\"`, `\"i32\"`, `\"u32\"`.",
    examples: [
      'fitsInType(127, "i8") => true',
      'fitsInType(128, "i8") => false',
      'fitsInType(255, "u8") => true',
    ],
    constraints: [
      "Handle signed and unsigned types",
    ],
    functionName: "fitsInType",
    starterCode: `function fitsInType(value, rustType) {\n  // Your code here\n}`,
    testCases: [
      { input: [127, "i8"], expected: true, label: "i8 max" },
      { input: [128, "i8"], expected: false, label: "i8 overflow" },
      { input: [255, "u8"], expected: true, label: "u8 max" },
      { input: [-1, "u8"], expected: false, label: "u8 negative" },
      { input: [32767, "i16"], expected: true, label: "i16 max" },
      { input: [65536, "u16"], expected: false, label: "u16 overflow" },
    ],
    solution: `function fitsInType(value, rustType) {
  const ranges = {
    "i8": [-128, 127],
    "u8": [0, 255],
    "i16": [-32768, 32767],
    "u16": [0, 65535],
    "i32": [-2147483648, 2147483647],
    "u32": [0, 4294967295],
  };
  const [min, max] = ranges[rustType];
  return value >= min && value <= max;
}`,
  },

  // ── Level 2 ──
  {
    id: "rust-tuples",
    title: "Rust Tuples",
    difficulty: "2-novice",
    category: "Rust",
    description:
      "Rust tuples group values of different types. They have a fixed length and can be destructured.\n\n```rust\nlet tup: (i32, f64, bool) = (500, 6.4, true);\nlet (x, y, z) = tup;         // destructuring\nlet first = tup.0;           // access by index\n```\n\nIn Rust, you would write:\n```rust\nfn swap_tuple(a: i32, b: i32) -> (i32, i32) {\n    (b, a)\n}\n```\n\nImplement a function that takes two values and returns them as an array (JS equivalent of a tuple) in reversed order.",
    examples: [
      "swapTuple(1, 2) => [2, 1]",
      'swapTuple("a", "b") => ["b", "a"]',
    ],
    constraints: [
      "Return an array of two elements",
    ],
    functionName: "swapTuple",
    starterCode: `function swapTuple(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 2], expected: [2, 1], label: "integers" },
      { input: ["a", "b"], expected: ["b", "a"], label: "strings" },
      { input: [true, false], expected: [false, true], label: "booleans" },
      { input: [0, 0], expected: [0, 0], label: "same values" },
      { input: [42, -1], expected: [-1, 42], label: "mixed sign" },
    ],
    solution: `function swapTuple(a, b) {
  return [b, a];
}`,
  },
  {
    id: "rust-const-static",
    title: "Rust Constants and Static Values",
    difficulty: "2-novice",
    category: "Rust",
    description:
      "Rust has `const` and `static` for values that never change:\n\n```rust\nconst MAX_POINTS: u32 = 100_000;  // always inlined, must have type annotation\nstatic GREETING: &str = \"Hello\";  // fixed memory address, lives for entire program\n```\n\nConstants must be computable at compile time. The `_` separator in numbers improves readability: `1_000_000`.\n\nIn Rust, you would write:\n```rust\nfn format_rust_number(n: i64) -> String {\n    // Insert underscores every 3 digits from the right\n}\n```\n\nImplement a function that formats a number like Rust's underscore separator (every 3 digits from right).",
    examples: [
      'formatRustNumber(1000) => "1_000"',
      'formatRustNumber(1000000) => "1_000_000"',
    ],
    constraints: [
      "Handle negative numbers",
      "Numbers < 1000 need no separator",
    ],
    functionName: "formatRustNumber",
    starterCode: `function formatRustNumber(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [1000], expected: "1_000", label: "one thousand" },
      { input: [1000000], expected: "1_000_000", label: "one million" },
      { input: [42], expected: "42", label: "small number" },
      { input: [-5000], expected: "-5_000", label: "negative" },
      { input: [100], expected: "100", label: "three digits" },
    ],
    solution: `function formatRustNumber(n) {
  const neg = n < 0;
  let s = Math.abs(n).toString();
  let result = "";
  for (let i = s.length - 1, count = 0; i >= 0; i--, count++) {
    if (count > 0 && count % 3 === 0) result = "_" + result;
    result = s[i] + result;
  }
  return neg ? "-" + result : result;
}`,
  },
  {
    id: "rust-array-vs-vec",
    title: "Rust Arrays vs Vectors",
    difficulty: "2-novice",
    category: "Rust",
    description:
      "Rust has fixed-size **arrays** and growable **vectors**:\n\n```rust\nlet arr: [i32; 5] = [1, 2, 3, 4, 5];  // fixed size\nlet mut vec: Vec<i32> = vec![1, 2, 3];  // growable\nvec.push(4);                             // OK\n// arr.push(4);                          // ERROR: arrays are fixed!\nlet filled = [0; 10];                   // [0,0,0,0,0,0,0,0,0,0]\n```\n\nIn Rust, you would write:\n```rust\nfn create_filled_array(value: i32, size: usize) -> Vec<i32> {\n    vec![value; size]\n}\n```\n\nImplement a function that creates an array filled with a value repeated `size` times (like Rust's `[value; size]` syntax).",
    examples: [
      "filledArray(0, 5) => [0, 0, 0, 0, 0]",
      "filledArray(7, 3) => [7, 7, 7]",
    ],
    constraints: [
      "size >= 0",
    ],
    functionName: "filledArray",
    starterCode: `function filledArray(value, size) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 5], expected: [0, 0, 0, 0, 0], label: "zeros" },
      { input: [7, 3], expected: [7, 7, 7], label: "sevens" },
      { input: [1, 1], expected: [1], label: "single" },
      { input: [42, 0], expected: [], label: "empty" },
      { input: [-1, 4], expected: [-1, -1, -1, -1], label: "negative fill" },
    ],
    solution: `function filledArray(value, size) {
  return new Array(size).fill(value);
}`,
  },
  {
    id: "rust-type-casting",
    title: "Rust Type Casting with as",
    difficulty: "2-novice",
    category: "Rust",
    description:
      "Rust uses the `as` keyword for type casting. Casting can truncate or lose precision:\n\n```rust\nlet x: f64 = 4.9;\nlet y: i32 = x as i32;  // 4 — truncates toward zero\nlet a: i32 = -5;\nlet b: u32 = a as u32;  // wraps to 4294967291\nlet c: u8 = 256u16 as u8; // 0 — wraps around\n```\n\nIn Rust, you would write:\n```rust\nfn cast_f64_to_i32(x: f64) -> i32 { x as i32 }\n```\n\nImplement a function that simulates Rust's `as` cast: truncate float to integer (toward zero).",
    examples: [
      "rustCastToInt(4.9) => 4",
      "rustCastToInt(-3.7) => -3",
    ],
    constraints: [
      "Truncate toward zero, not round",
    ],
    functionName: "rustCastToInt",
    starterCode: `function rustCastToInt(x) {\n  // Your code here\n}`,
    testCases: [
      { input: [4.9], expected: 4, label: "positive truncation" },
      { input: [-3.7], expected: -3, label: "negative truncation" },
      { input: [0.99], expected: 0, label: "less than 1" },
      { input: [-0.5], expected: 0, label: "negative less than 1" },
      { input: [100.0], expected: 100, label: "exact integer" },
    ],
    solution: `function rustCastToInt(x) {
  return Math.trunc(x);
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Functions, Control Flow, Pattern Matching Basics
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "rust-functions",
    title: "Rust Functions and Expressions",
    difficulty: "3-basic",
    category: "Rust",
    description:
      "In Rust, the last expression in a function (without `;`) is the return value. Blocks are expressions too!\n\n```rust\nfn add(a: i32, b: i32) -> i32 {\n    a + b   // no semicolon = this is the return value\n}\n\nlet result = {\n    let x = 5;\n    x + 1   // block evaluates to 6\n};\n```\n\nIn Rust, you would write:\n```rust\nfn apply_operation(a: i32, b: i32, op: &str) -> i32 {\n    match op {\n        \"add\" => a + b,\n        \"sub\" => a - b,\n        \"mul\" => a * b,\n        _ => 0,\n    }\n}\n```\n\nImplement a function that takes two numbers and an operation string, returning the result.",
    examples: [
      'applyOp(3, 4, "add") => 7',
      'applyOp(10, 3, "sub") => 7',
    ],
    constraints: [
      'Support "add", "sub", "mul", "div"',
      "Return 0 for unknown operations",
    ],
    functionName: "applyOp",
    starterCode: `function applyOp(a, b, op) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 4, "add"], expected: 7, label: "addition" },
      { input: [10, 3, "sub"], expected: 7, label: "subtraction" },
      { input: [5, 6, "mul"], expected: 30, label: "multiplication" },
      { input: [10, 2, "div"], expected: 5, label: "division" },
      { input: [5, 3, "mod"], expected: 0, label: "unknown op" },
    ],
    solution: `function applyOp(a, b, op) {
  if (op === "add") return a + b;
  if (op === "sub") return a - b;
  if (op === "mul") return a * b;
  if (op === "div") return a / b;
  return 0;
}`,
  },
  {
    id: "rust-if-expression",
    title: "Rust If as Expression",
    difficulty: "3-basic",
    category: "Rust",
    description:
      "In Rust, `if` is an **expression** that returns a value, not just a statement:\n\n```rust\nlet number = 5;\nlet description = if number > 0 {\n    \"positive\"\n} else if number < 0 {\n    \"negative\"\n} else {\n    \"zero\"\n};\n```\n\nAll branches must return the same type!\n\nIn Rust, you would write:\n```rust\nfn classify_number(n: i32) -> &str {\n    if n > 0 { \"positive\" }\n    else if n < 0 { \"negative\" }\n    else { \"zero\" }\n}\n```\n\nImplement a function that classifies a number as `\"positive\"`, `\"negative\"`, `\"zero\"`, `\"even\"`, or `\"odd\"`. Return a string of all applicable labels joined by commas.",
    examples: [
      'classifyNumber(4) => "positive,even"',
      'classifyNumber(-3) => "negative,odd"',
    ],
    constraints: [
      "Zero is even",
      "Labels in order: positive/negative/zero, then even/odd",
    ],
    functionName: "classifyNumber",
    starterCode: `function classifyNumber(n) {\n  // Your code here\n}`,
    testCases: [
      { input: [4], expected: "positive,even", label: "positive even" },
      { input: [-3], expected: "negative,odd", label: "negative odd" },
      { input: [0], expected: "zero,even", label: "zero" },
      { input: [1], expected: "positive,odd", label: "positive odd" },
      { input: [-8], expected: "negative,even", label: "negative even" },
    ],
    solution: `function classifyNumber(n) {
  const sign = n > 0 ? "positive" : n < 0 ? "negative" : "zero";
  const parity = n % 2 === 0 ? "even" : "odd";
  return sign + "," + parity;
}`,
  },
  {
    id: "rust-loop-expression",
    title: "Rust Loop with Break Value",
    difficulty: "3-basic",
    category: "Rust",
    description:
      "Rust's `loop` is an infinite loop. You can `break` with a value, making the loop an expression:\n\n```rust\nlet result = loop {\n    counter += 1;\n    if counter == 10 {\n        break counter * 2;  // loop evaluates to 20\n    }\n};\n```\n\nIn Rust, you would write:\n```rust\nfn find_first_divisible(start: i32, divisor: i32) -> i32 {\n    let mut n = start;\n    loop {\n        if n % divisor == 0 { break n; }\n        n += 1;\n    }\n}\n```\n\nImplement a function that starting from `start`, finds the first number >= start that is divisible by `divisor`.",
    examples: [
      "findFirstDivisible(10, 3) => 12",
      "findFirstDivisible(15, 5) => 15",
    ],
    constraints: [
      "start >= 0, divisor > 0",
    ],
    functionName: "findFirstDivisible",
    starterCode: `function findFirstDivisible(start, divisor) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 3], expected: 12, label: "10 -> 12" },
      { input: [15, 5], expected: 15, label: "already divisible" },
      { input: [1, 7], expected: 7, label: "1 -> 7" },
      { input: [0, 4], expected: 0, label: "zero" },
      { input: [26, 10], expected: 30, label: "26 -> 30" },
    ],
    solution: `function findFirstDivisible(start, divisor) {
  let n = start;
  while (true) {
    if (n % divisor === 0) return n;
    n++;
  }
}`,
  },
  {
    id: "rust-for-range",
    title: "Rust For Loops and Ranges",
    difficulty: "3-basic",
    category: "Rust",
    description:
      "Rust uses ranges in for loops:\n\n```rust\nfor i in 0..5 { }      // 0, 1, 2, 3, 4 (exclusive end)\nfor i in 0..=5 { }     // 0, 1, 2, 3, 4, 5 (inclusive end)\nfor i in (0..5).rev() { } // 4, 3, 2, 1, 0 (reversed)\n```\n\nIn Rust, you would write:\n```rust\nfn sum_range(start: i32, end: i32) -> i32 {\n    (start..end).sum()\n}\n```\n\nImplement a function that sums all integers in the range [start, end) — exclusive end, like Rust's `start..end`.",
    examples: [
      "sumRange(1, 5) => 10",
      "sumRange(0, 3) => 3",
    ],
    constraints: [
      "End is exclusive",
      "If start >= end, return 0",
    ],
    functionName: "sumRange",
    starterCode: `function sumRange(start, end) {\n  // Your code here\n}`,
    testCases: [
      { input: [1, 5], expected: 10, label: "1..5" },
      { input: [0, 3], expected: 3, label: "0..3" },
      { input: [5, 5], expected: 0, label: "empty range" },
      { input: [-2, 3], expected: 0, label: "-2..3" },
      { input: [10, 13], expected: 33, label: "10..13" },
    ],
    solution: `function sumRange(start, end) {
  let sum = 0;
  for (let i = start; i < end; i++) sum += i;
  return sum;
}`,
  },

  // ── Level 4 ──
  {
    id: "rust-match-basic",
    title: "Rust Match Expression",
    difficulty: "4-easy",
    category: "Rust",
    description:
      "Rust's `match` is like a super-powered switch. It must be **exhaustive** (cover all cases):\n\n```rust\nlet coin = \"quarter\";\nlet value = match coin {\n    \"penny\" => 1,\n    \"nickel\" => 5,\n    \"dime\" => 10,\n    \"quarter\" => 25,\n    _ => 0,  // _ is the catch-all pattern\n};\n```\n\nIn Rust, you would write:\n```rust\nfn http_status(code: u16) -> &str {\n    match code {\n        200 => \"OK\",\n        404 => \"Not Found\",\n        500 => \"Internal Server Error\",\n        _ => \"Unknown\",\n    }\n}\n```\n\nImplement a function that maps HTTP status codes to their text descriptions.",
    examples: [
      'httpStatus(200) => "OK"',
      'httpStatus(404) => "Not Found"',
    ],
    constraints: [
      "Handle: 200, 201, 301, 400, 401, 403, 404, 500",
      'Return "Unknown" for unrecognized codes',
    ],
    functionName: "httpStatus",
    starterCode: `function httpStatus(code) {\n  // Your code here\n}`,
    testCases: [
      { input: [200], expected: "OK", label: "200" },
      { input: [404], expected: "Not Found", label: "404" },
      { input: [500], expected: "Internal Server Error", label: "500" },
      { input: [201], expected: "Created", label: "201" },
      { input: [999], expected: "Unknown", label: "unknown code" },
    ],
    solution: `function httpStatus(code) {
  const map = {
    200: "OK", 201: "Created", 301: "Moved Permanently",
    400: "Bad Request", 401: "Unauthorized", 403: "Forbidden",
    404: "Not Found", 500: "Internal Server Error",
  };
  return map[code] || "Unknown";
}`,
  },
  {
    id: "rust-match-ranges",
    title: "Rust Match with Ranges and Guards",
    difficulty: "4-easy",
    category: "Rust",
    description:
      "Rust's `match` supports range patterns and guards:\n\n```rust\nlet grade = match score {\n    90..=100 => 'A',\n    80..=89  => 'B',\n    70..=79  => 'C',\n    60..=69  => 'D',\n    0..=59   => 'F',\n    _ => '?',\n};\n\n// Guards add extra conditions:\nmatch number {\n    n if n < 0 => \"negative\",\n    0 => \"zero\",\n    n if n % 2 == 0 => \"positive even\",\n    _ => \"positive odd\",\n}\n```\n\nImplement a grade calculator using match-style ranges: 90-100=A, 80-89=B, 70-79=C, 60-69=D, 0-59=F.",
    examples: [
      'letterGrade(95) => "A"',
      'letterGrade(73) => "C"',
    ],
    constraints: [
      "Score is 0-100",
    ],
    functionName: "letterGrade",
    starterCode: `function letterGrade(score) {\n  // Your code here\n}`,
    testCases: [
      { input: [95], expected: "A", label: "A range" },
      { input: [85], expected: "B", label: "B range" },
      { input: [73], expected: "C", label: "C range" },
      { input: [62], expected: "D", label: "D range" },
      { input: [45], expected: "F", label: "F range" },
      { input: [100], expected: "A", label: "perfect score" },
    ],
    solution: `function letterGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}`,
  },
  {
    id: "rust-while-let",
    title: "Rust while let Pattern",
    difficulty: "4-easy",
    category: "Rust",
    description:
      "Rust has `while let` for looping while a pattern matches:\n\n```rust\nlet mut stack = vec![1, 2, 3];\nwhile let Some(top) = stack.pop() {\n    println!(\"{}\", top);  // prints 3, 2, 1\n}\n```\n\nThis is like repeatedly calling `.pop()` until it returns `None`.\n\nIn Rust, you would write:\n```rust\nfn drain_stack(stack: &mut Vec<i32>) -> Vec<i32> {\n    let mut result = vec![];\n    while let Some(val) = stack.pop() {\n        result.push(val);\n    }\n    result\n}\n```\n\nImplement a function that pops all elements from an array (simulating a stack) and returns them in the popped order.",
    examples: [
      "drainStack([1, 2, 3]) => [3, 2, 1]",
    ],
    constraints: [
      "Do not mutate the input (make a copy first)",
      "Use pop() to simulate Rust's while let Some(val) = stack.pop()",
    ],
    functionName: "drainStack",
    starterCode: `function drainStack(stack) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: [3, 2, 1], label: "basic stack" },
      { input: [[]], expected: [], label: "empty stack" },
      { input: [[42]], expected: [42], label: "single element" },
      { input: [[5, 10, 15, 20]], expected: [20, 15, 10, 5], label: "four elements" },
    ],
    solution: `function drainStack(stack) {
  const copy = [...stack];
  const result = [];
  let val;
  while ((val = copy.pop()) !== undefined) {
    result.push(val);
  }
  return result;
}`,
  },
  {
    id: "rust-pattern-destructure",
    title: "Rust Destructuring Patterns",
    difficulty: "4-easy",
    category: "Rust",
    description:
      "Rust can destructure tuples, structs, and enums in patterns:\n\n```rust\nlet point = (3, 5);\nlet (x, y) = point;\n\nmatch point {\n    (0, 0) => \"origin\",\n    (x, 0) => \"on x-axis\",\n    (0, y) => \"on y-axis\",\n    (x, y) if x == y => \"on diagonal\",\n    _ => \"other\",\n}\n```\n\nImplement a function that takes a point [x, y] and classifies it using pattern-matching logic.",
    examples: [
      'classifyPoint([0, 0]) => "origin"',
      'classifyPoint([5, 0]) => "x-axis"',
    ],
    constraints: [
      "Check in order: origin, x-axis, y-axis, diagonal, other",
    ],
    functionName: "classifyPoint",
    starterCode: `function classifyPoint(point) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0]], expected: "origin", label: "origin" },
      { input: [[5, 0]], expected: "x-axis", label: "x-axis" },
      { input: [[0, -3]], expected: "y-axis", label: "y-axis" },
      { input: [[4, 4]], expected: "diagonal", label: "diagonal" },
      { input: [[3, 7]], expected: "other", label: "other" },
      { input: [[-2, -2]], expected: "diagonal", label: "negative diagonal" },
    ],
    solution: `function classifyPoint(point) {
  const [x, y] = point;
  if (x === 0 && y === 0) return "origin";
  if (y === 0) return "x-axis";
  if (x === 0) return "y-axis";
  if (x === y) return "diagonal";
  return "other";
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Ownership, Borrowing, References, Slices
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "rust-ownership-move",
    title: "Rust Ownership and Move Semantics",
    difficulty: "5-elementary",
    category: "Rust",
    description:
      "Rust's core feature is **ownership**. Each value has exactly one owner. When you assign or pass a value, ownership **moves**:\n\n```rust\nlet s1 = String::from(\"hello\");\nlet s2 = s1;       // s1 is MOVED to s2\n// println!(\"{}\", s1);  // ERROR: s1 no longer valid!\n\nlet x: i32 = 5;\nlet y = x;         // i32 implements Copy, so x is still valid\nprintln!(\"{}\", x); // OK!\n```\n\nTypes that implement the `Copy` trait (integers, booleans, floats, chars) are copied, not moved.\n\nImplement a function that simulates ownership tracking: given a list of operations like `[\"create x\", \"move x y\", \"read y\"]`, return which reads succeed (owner exists) or fail (value was moved).",
    examples: [
      'trackOwnership(["create x", "read x"]) => [true]',
      'trackOwnership(["create x", "move x y", "read x"]) => [false]',
    ],
    constraints: [
      "Operations: create <name>, move <from> <to>, read <name>",
      "Return an array of booleans for each read operation",
    ],
    functionName: "trackOwnership",
    starterCode: `function trackOwnership(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["create x", "read x"]], expected: [true], label: "simple read" },
      { input: [["create x", "move x y", "read x"]], expected: [false], label: "read after move" },
      { input: [["create x", "move x y", "read y"]], expected: [true], label: "read new owner" },
      { input: [["create a", "create b", "move a b", "read a", "read b"]], expected: [false, true], label: "overwrite owner" },
      { input: [["read z"]], expected: [false], label: "read nonexistent" },
    ],
    solution: `function trackOwnership(ops) {
  const owners = new Set();
  const results = [];
  for (const op of ops) {
    const parts = op.split(" ");
    if (parts[0] === "create") {
      owners.add(parts[1]);
    } else if (parts[0] === "move") {
      owners.delete(parts[1]);
      owners.add(parts[2]);
    } else if (parts[0] === "read") {
      results.push(owners.has(parts[1]));
    }
  }
  return results;
}`,
  },
  {
    id: "rust-clone-copy",
    title: "Rust Clone and Copy",
    difficulty: "5-elementary",
    category: "Rust",
    description:
      "To duplicate heap data in Rust, use `.clone()`. Stack data with `Copy` trait is automatically copied:\n\n```rust\nlet s1 = String::from(\"hello\");\nlet s2 = s1.clone();  // deep copy — both valid\nprintln!(\"{} {}\", s1, s2);  // OK!\n\n// Copy types don't need .clone():\nlet x: i32 = 5;\nlet y = x;  // automatic copy\n```\n\nIn Rust, you would write:\n```rust\nfn deep_clone_matrix(matrix: &Vec<Vec<i32>>) -> Vec<Vec<i32>> {\n    matrix.clone()  // deep copy\n}\n```\n\nImplement a function that deep clones a 2D array (matrix). Modifying the clone must not affect the original.",
    examples: [
      "deepClone([[1,2],[3,4]]) => [[1,2],[3,4]]",
    ],
    constraints: [
      "Must be a deep copy — not a reference",
    ],
    functionName: "deepClone",
    starterCode: `function deepClone(matrix) {\n  // Your code here\n}`,
    testCases: [
      { input: [[[1, 2], [3, 4]]], expected: [[1, 2], [3, 4]], label: "2x2 matrix" },
      { input: [[[]]], expected: [[]], label: "empty row" },
      { input: [[[1]]], expected: [[1]], label: "1x1 matrix" },
      { input: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], expected: [[1, 2, 3], [4, 5, 6], [7, 8, 9]], label: "3x3 matrix" },
    ],
    solution: `function deepClone(matrix) {
  return matrix.map(row => [...row]);
}`,
  },
  {
    id: "rust-borrow-rules",
    title: "Rust Borrowing Rules Checker",
    difficulty: "5-elementary",
    category: "Rust",
    description:
      "Rust enforces strict borrowing rules:\n1. You can have **either** one mutable reference **OR** any number of immutable references (but not both)\n2. References must always be valid (no dangling references)\n\n```rust\nlet mut s = String::from(\"hello\");\nlet r1 = &s;      // immutable borrow — OK\nlet r2 = &s;      // another immutable borrow — OK\n// let r3 = &mut s;  // ERROR: can't borrow mutably while immutably borrowed!\n```\n\nImplement a function that validates a sequence of borrow operations. Return true if the sequence is valid under Rust's rules.",
    examples: [
      'checkBorrows(["imm", "imm"]) => true',
      'checkBorrows(["mut"]) => true',
      'checkBorrows(["imm", "mut"]) => false',
    ],
    constraints: [
      'Each element is "imm" or "mut"',
      "Multiple imm borrows OK, one mut borrow alone OK, mixing is not",
    ],
    functionName: "checkBorrows",
    starterCode: `function checkBorrows(borrows) {\n  // Your code here\n}`,
    testCases: [
      { input: [["imm", "imm"]], expected: true, label: "multiple immutable" },
      { input: [["mut"]], expected: true, label: "single mutable" },
      { input: [["imm", "mut"]], expected: false, label: "imm + mut conflict" },
      { input: [["mut", "mut"]], expected: false, label: "double mutable" },
      { input: [[]], expected: true, label: "no borrows" },
      { input: [["imm", "imm", "imm"]], expected: true, label: "many immutable" },
    ],
    solution: `function checkBorrows(borrows) {
  if (borrows.length === 0) return true;
  const hasMut = borrows.includes("mut");
  const hasImm = borrows.includes("imm");
  if (hasMut && hasImm) return false;
  if (hasMut && borrows.length > 1) return false;
  return true;
}`,
  },
  {
    id: "rust-slices",
    title: "Rust Slices",
    difficulty: "5-elementary",
    category: "Rust",
    description:
      "A **slice** is a reference to a contiguous sequence within a collection. It doesn't own the data:\n\n```rust\nlet s = String::from(\"hello world\");\nlet hello: &str = &s[0..5];   // \"hello\"\nlet world: &str = &s[6..11];  // \"world\"\n\nlet a = [1, 2, 3, 4, 5];\nlet slice: &[i32] = &a[1..3];  // [2, 3]\n```\n\nIn Rust, you would write:\n```rust\nfn first_word(s: &str) -> &str {\n    let bytes = s.as_bytes();\n    for (i, &b) in bytes.iter().enumerate() {\n        if b == b' ' { return &s[..i]; }\n    }\n    &s[..]\n}\n```\n\nImplement a function that returns the first word of a string (up to the first space). If no space, return the whole string.",
    examples: [
      'firstWord("hello world") => "hello"',
      'firstWord("rust") => "rust"',
    ],
    constraints: [
      "Split on first space only",
    ],
    functionName: "firstWord",
    starterCode: `function firstWord(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello world"], expected: "hello", label: "two words" },
      { input: ["rust"], expected: "rust", label: "one word" },
      { input: ["a b c"], expected: "a", label: "three words" },
      { input: [""], expected: "", label: "empty string" },
      { input: [" leading"], expected: "", label: "leading space" },
    ],
    solution: `function firstWord(s) {
  const idx = s.indexOf(" ");
  return idx === -1 ? s : s.slice(0, idx);
}`,
  },

  // ── Level 6 ──
  {
    id: "rust-string-vs-str",
    title: "Rust String vs &str",
    difficulty: "6-intermediate-low",
    category: "Rust",
    description:
      "Rust has two string types:\n- `String`: owned, heap-allocated, growable\n- `&str`: borrowed string slice, immutable reference\n\n```rust\nlet s: String = String::from(\"hello\");  // owned\nlet slice: &str = &s;                    // borrowed\nlet literal: &str = \"world\";             // string literal (lives in binary)\n\n// String methods:\ns.push_str(\" world\");  // append\ns.push('!');           // append char\nlet combined = format!(\"{} {}\", s, slice);\n```\n\nIn Rust, you would write:\n```rust\nfn string_operations(s: &str) -> (String, usize, String) {\n    let owned = s.to_string();\n    let len = s.len();\n    let upper = s.to_uppercase();\n    (owned, len, upper)\n}\n```\n\nImplement a function that returns an object with: the original string, its length, its uppercase version, and whether it contains only ASCII.",
    examples: [
      'stringInfo("hello") => {original: "hello", len: 5, upper: "HELLO", ascii: true}',
    ],
    constraints: [
      "Return a plain object with the four fields",
    ],
    functionName: "stringInfo",
    starterCode: `function stringInfo(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: { original: "hello", len: 5, upper: "HELLO", ascii: true }, label: "basic" },
      { input: [""], expected: { original: "", len: 0, upper: "", ascii: true }, label: "empty" },
      { input: ["Rust"], expected: { original: "Rust", len: 4, upper: "RUST", ascii: true }, label: "mixed case" },
      { input: ["hi!"], expected: { original: "hi!", len: 3, upper: "HI!", ascii: true }, label: "with punctuation" },
    ],
    solution: `function stringInfo(s) {
  return {
    original: s,
    len: s.length,
    upper: s.toUpperCase(),
    ascii: /^[\\x00-\\x7F]*$/.test(s),
  };
}`,
  },
  {
    id: "rust-lifetime-scope",
    title: "Rust Scope and Drop",
    difficulty: "6-intermediate-low",
    category: "Rust",
    description:
      "In Rust, values are automatically dropped (freed) when they go out of scope:\n\n```rust\n{\n    let s = String::from(\"hello\"); // s comes into scope\n    // use s\n}   // s goes out of scope and is dropped (memory freed)\n\nfn demo() {\n    let outer = 1;\n    {\n        let inner = 2;\n        // both outer and inner are accessible\n    }\n    // only outer is accessible; inner was dropped\n}\n```\n\nImplement a function that simulates Rust's scoping: given nested scope descriptions, determine which variables are accessible at a given depth.",
    examples: [
      'accessibleVars([{depth:0,name:\"a\"},{depth:1,name:\"b\"}], 0) => [\"a\"]',
    ],
    constraints: [
      "Variables at depth <= queryDepth are accessible",
      "Return variable names sorted alphabetically",
    ],
    functionName: "accessibleVars",
    starterCode: `function accessibleVars(vars, queryDepth) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ depth: 0, name: "a" }, { depth: 1, name: "b" }], 0], expected: ["a"], label: "outer only" },
      { input: [[{ depth: 0, name: "a" }, { depth: 1, name: "b" }], 1], expected: ["a", "b"], label: "both depths" },
      { input: [[{ depth: 0, name: "x" }, { depth: 0, name: "y" }, { depth: 2, name: "z" }], 1], expected: ["x", "y"], label: "skip deep" },
      { input: [[], 0], expected: [], label: "no vars" },
    ],
    solution: `function accessibleVars(vars, queryDepth) {
  return vars
    .filter(v => v.depth <= queryDepth)
    .map(v => v.name)
    .sort();
}`,
  },
  {
    id: "rust-mutable-ref",
    title: "Rust Mutable References",
    difficulty: "6-intermediate-low",
    category: "Rust",
    description:
      "In Rust, you can have one mutable reference at a time to modify borrowed data:\n\n```rust\nfn change(s: &mut String) {\n    s.push_str(\", world\");\n}\n\nlet mut s = String::from(\"hello\");\nchange(&mut s);\n// s is now \"hello, world\"\n```\n\nThe key insight: functions that take `&mut T` can modify the value, while `&T` is read-only.\n\nIn Rust, you would write:\n```rust\nfn modify_vec(v: &mut Vec<i32>, operation: &str, value: i32) {\n    match operation {\n        \"push\" => v.push(value),\n        \"double_all\" => { for x in v.iter_mut() { *x *= 2; } },\n        _ => {},\n    }\n}\n```\n\nImplement a function that applies operations to an array: \"push\" adds value, \"pop\" removes last, \"double\" doubles all elements. Return the final array.",
    examples: [
      'mutateArray([1,2,3], [["push",4],["double",0]]) => [2,4,6,8]',
    ],
    constraints: [
      "Apply operations in order",
      "For double, the second value is ignored",
    ],
    functionName: "mutateArray",
    starterCode: `function mutateArray(arr, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [["push", 4]]], expected: [1, 2, 3, 4], label: "push" },
      { input: [[1, 2, 3], [["pop", 0]]], expected: [1, 2], label: "pop" },
      { input: [[1, 2, 3], [["double", 0]]], expected: [2, 4, 6], label: "double" },
      { input: [[1, 2], [["push", 3], ["double", 0]]], expected: [2, 4, 6], label: "push then double" },
      { input: [[], [["push", 5], ["push", 10]]], expected: [5, 10], label: "push to empty" },
    ],
    solution: `function mutateArray(arr, operations) {
  const result = [...arr];
  for (const [op, val] of operations) {
    if (op === "push") result.push(val);
    else if (op === "pop") result.pop();
    else if (op === "double") {
      for (let i = 0; i < result.length; i++) result[i] *= 2;
    }
  }
  return result;
}`,
  },
  {
    id: "rust-slice-patterns",
    title: "Rust Slice Patterns",
    difficulty: "6-intermediate-low",
    category: "Rust",
    description:
      "Rust can pattern match on slices:\n\n```rust\nlet v = vec![1, 2, 3, 4, 5];\nmatch v.as_slice() {\n    [] => \"empty\",\n    [x] => \"one element\",\n    [first, .., last] => \"has first and last\",\n    _ => \"other\",\n}\n\n// You can also bind middle elements:\nmatch v.as_slice() {\n    [first, rest @ ..] => { /* first=1, rest=[2,3,4,5] */ },\n    _ => {},\n}\n```\n\nImplement a function that takes an array and returns a description based on its shape: \"empty\", \"single:X\", \"pair:X,Y\", \"bookend:first..last\" (for 3+).",
    examples: [
      'describeSlice([]) => "empty"',
      'describeSlice([5]) => "single:5"',
      'describeSlice([1,2,3]) => "bookend:1..3"',
    ],
    constraints: [
      "Match on array length",
    ],
    functionName: "describeSlice",
    starterCode: `function describeSlice(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[]], expected: "empty", label: "empty" },
      { input: [[5]], expected: "single:5", label: "single" },
      { input: [[1, 2]], expected: "pair:1,2", label: "pair" },
      { input: [[1, 2, 3]], expected: "bookend:1..3", label: "three elements" },
      { input: [[10, 20, 30, 40, 50]], expected: "bookend:10..50", label: "five elements" },
    ],
    solution: `function describeSlice(arr) {
  if (arr.length === 0) return "empty";
  if (arr.length === 1) return "single:" + arr[0];
  if (arr.length === 2) return "pair:" + arr[0] + "," + arr[1];
  return "bookend:" + arr[0] + ".." + arr[arr.length - 1];
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Structs, Enums, Impl Blocks, Methods
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "rust-structs",
    title: "Rust Structs",
    difficulty: "7-intermediate",
    category: "Rust",
    description:
      "Rust structs are custom data types:\n\n```rust\nstruct User {\n    username: String,\n    email: String,\n    active: bool,\n    sign_in_count: u64,\n}\n\nlet user = User {\n    username: String::from(\"alice\"),\n    email: String::from(\"alice@example.com\"),\n    active: true,\n    sign_in_count: 1,\n};\n\n// Struct update syntax:\nlet user2 = User { email: String::from(\"bob@example.com\"), ..user };\n```\n\nIn Rust, you would write:\n```rust\nfn create_user(name: &str, email: &str) -> User {\n    User { username: name.to_string(), email: email.to_string(), active: true, sign_in_count: 1 }\n}\n```\n\nImplement a function that creates user objects. Then implement a second function that uses 'struct update syntax' — copying all fields from an existing user but overriding specified ones.",
    examples: [
      'createUser(\"alice\", \"a@b.com\") => {username:\"alice\",email:\"a@b.com\",active:true,signInCount:1}',
    ],
    constraints: [
      "Return plain objects",
    ],
    functionName: "createUser",
    starterCode: `function createUser(username, email) {\n  // Your code here\n}`,
    testCases: [
      { input: ["alice", "a@b.com"], expected: { username: "alice", email: "a@b.com", active: true, signInCount: 1 }, label: "create alice" },
      { input: ["bob", "bob@x.com"], expected: { username: "bob", email: "bob@x.com", active: true, signInCount: 1 }, label: "create bob" },
      { input: ["", "no@name.com"], expected: { username: "", email: "no@name.com", active: true, signInCount: 1 }, label: "empty username" },
      { input: ["eve", "eve@test.io"], expected: { username: "eve", email: "eve@test.io", active: true, signInCount: 1 }, label: "create eve" },
    ],
    solution: `function createUser(username, email) {
  return { username, email, active: true, signInCount: 1 };
}`,
  },
  {
    id: "rust-tuple-struct",
    title: "Rust Tuple Structs and Newtype Pattern",
    difficulty: "7-intermediate",
    category: "Rust",
    description:
      "Rust has **tuple structs** — named tuples that create distinct types:\n\n```rust\nstruct Color(i32, i32, i32);\nstruct Point(i32, i32, i32);\n\nlet red = Color(255, 0, 0);\nlet origin = Point(0, 0, 0);\n// red and origin are different types even though both hold 3 i32s!\n\n// Newtype pattern: wrap a single value to create a new type\nstruct Meters(f64);\nstruct Kilometers(f64);\n```\n\nIn Rust, you would write:\n```rust\nstruct Celsius(f64);\nstruct Fahrenheit(f64);\nimpl Celsius {\n    fn to_fahrenheit(&self) -> Fahrenheit {\n        Fahrenheit(self.0 * 9.0/5.0 + 32.0)\n    }\n}\n```\n\nImplement temperature conversion: given a value and unit (\"C\" or \"F\"), convert to the other unit. Return an object `{value, unit}`.",
    examples: [
      'convertTemp(100, "C") => {value: 212, unit: "F"}',
      'convertTemp(32, "F") => {value: 0, unit: "C"}',
    ],
    constraints: [
      "Round to 2 decimal places",
    ],
    functionName: "convertTemp",
    starterCode: `function convertTemp(value, unit) {\n  // Your code here\n}`,
    testCases: [
      { input: [100, "C"], expected: { value: 212, unit: "F" }, label: "boiling C to F" },
      { input: [32, "F"], expected: { value: 0, unit: "C" }, label: "freezing F to C" },
      { input: [0, "C"], expected: { value: 32, unit: "F" }, label: "zero C" },
      { input: [98.6, "F"], expected: { value: 37, unit: "C" }, label: "body temp" },
    ],
    solution: `function convertTemp(value, unit) {
  if (unit === "C") {
    return { value: Math.round((value * 9 / 5 + 32) * 100) / 100, unit: "F" };
  }
  return { value: Math.round(((value - 32) * 5 / 9) * 100) / 100, unit: "C" };
}`,
  },
  {
    id: "rust-enums",
    title: "Rust Enums with Data",
    difficulty: "7-intermediate",
    category: "Rust",
    description:
      "Rust enums can hold data — each variant can have different types:\n\n```rust\nenum Shape {\n    Circle(f64),               // radius\n    Rectangle(f64, f64),       // width, height\n    Triangle(f64, f64, f64),   // three sides\n}\n\nfn area(shape: &Shape) -> f64 {\n    match shape {\n        Shape::Circle(r) => std::f64::consts::PI * r * r,\n        Shape::Rectangle(w, h) => w * h,\n        Shape::Triangle(a, b, c) => {\n            let s = (a + b + c) / 2.0;\n            (s * (s-a) * (s-b) * (s-c)).sqrt()\n        }\n    }\n}\n```\n\nImplement a function that takes a shape descriptor `{type, ...params}` and computes its area.",
    examples: [
      'shapeArea({type:\"circle\", radius:5}) => 78.54',
    ],
    constraints: [
      "Round to 2 decimal places",
      "Support circle, rectangle, triangle (Heron's formula)",
    ],
    functionName: "shapeArea",
    starterCode: `function shapeArea(shape) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "circle", radius: 5 }], expected: 78.54, label: "circle" },
      { input: [{ type: "rectangle", width: 4, height: 6 }], expected: 24, label: "rectangle" },
      { input: [{ type: "triangle", a: 3, b: 4, c: 5 }], expected: 6, label: "right triangle" },
      { input: [{ type: "circle", radius: 1 }], expected: 3.14, label: "unit circle" },
      { input: [{ type: "rectangle", width: 10, height: 10 }], expected: 100, label: "square" },
    ],
    solution: `function shapeArea(shape) {
  let area;
  if (shape.type === "circle") {
    area = Math.PI * shape.radius * shape.radius;
  } else if (shape.type === "rectangle") {
    area = shape.width * shape.height;
  } else if (shape.type === "triangle") {
    const s = (shape.a + shape.b + shape.c) / 2;
    area = Math.sqrt(s * (s - shape.a) * (s - shape.b) * (s - shape.c));
  }
  return Math.round(area * 100) / 100;
}`,
  },
  {
    id: "rust-impl-methods",
    title: "Rust Impl Blocks and Methods",
    difficulty: "7-intermediate",
    category: "Rust",
    description:
      "In Rust, you define methods on structs using `impl` blocks:\n\n```rust\nstruct Rectangle {\n    width: f64,\n    height: f64,\n}\n\nimpl Rectangle {\n    // Associated function (like a static method) — no &self\n    fn new(width: f64, height: f64) -> Rectangle {\n        Rectangle { width, height }\n    }\n\n    // Method — takes &self\n    fn area(&self) -> f64 {\n        self.width * self.height\n    }\n\n    fn can_hold(&self, other: &Rectangle) -> bool {\n        self.width > other.width && self.height > other.height\n    }\n}\n\nlet rect = Rectangle::new(30.0, 50.0);  // associated function call\nlet area = rect.area();                  // method call\n```\n\nImplement a \"BankAccount\" with methods: `create(owner, balance)`, `deposit(account, amount)`, `withdraw(account, amount)`, `getBalance(account)`. Return new account objects (immutable style).",
    examples: [
      'let acc = createAccount(\"Alice\", 100); deposit(acc, 50) => {owner:\"Alice\",balance:150}',
    ],
    constraints: [
      "withdraw should not go below 0 — return unchanged if insufficient funds",
      "Return new objects, don't mutate",
    ],
    functionName: "bankOps",
    starterCode: `function bankOps(operations) {\n  // operations: [[\"create\",\"Alice\",100],[\"deposit\",50],[\"withdraw\",30],[\"balance\"]]\n  // Return the results of each \"balance\" query\n}`,
    testCases: [
      { input: [[["create", "Alice", 100], ["balance"]]], expected: [100], label: "create and check" },
      { input: [[["create", "Bob", 50], ["deposit", 30], ["balance"]]], expected: [80], label: "deposit" },
      { input: [[["create", "Eve", 100], ["withdraw", 40], ["balance"]]], expected: [60], label: "withdraw" },
      { input: [[["create", "Dan", 20], ["withdraw", 50], ["balance"]]], expected: [20], label: "insufficient funds" },
      { input: [[["create", "Amy", 0], ["deposit", 100], ["withdraw", 30], ["balance"]]], expected: [70], label: "chain ops" },
    ],
    solution: `function bankOps(operations) {
  let balance = 0;
  const results = [];
  for (const op of operations) {
    if (op[0] === "create") balance = op[2];
    else if (op[0] === "deposit") balance += op[1];
    else if (op[0] === "withdraw") { if (op[1] <= balance) balance -= op[1]; }
    else if (op[0] === "balance") results.push(balance);
  }
  return results;
}`,
  },

  // ── Level 8 ──
  {
    id: "rust-enum-methods",
    title: "Rust Enum Methods",
    difficulty: "8-intermediate-high",
    category: "Rust",
    description:
      "Enums can also have impl blocks with methods:\n\n```rust\nenum TrafficLight {\n    Red,\n    Yellow,\n    Green,\n}\n\nimpl TrafficLight {\n    fn duration(&self) -> u32 {\n        match self {\n            TrafficLight::Red => 60,\n            TrafficLight::Yellow => 5,\n            TrafficLight::Green => 45,\n        }\n    }\n\n    fn next(&self) -> TrafficLight {\n        match self {\n            TrafficLight::Red => TrafficLight::Green,\n            TrafficLight::Yellow => TrafficLight::Red,\n            TrafficLight::Green => TrafficLight::Yellow,\n        }\n    }\n}\n```\n\nImplement a state machine for a traffic light: given a starting color and number of transitions, return the final color.",
    examples: [
      'trafficLight(\"Red\", 1) => \"Green\"',
      'trafficLight(\"Red\", 3) => \"Red\"',
    ],
    constraints: [
      "Cycle: Red -> Green -> Yellow -> Red",
    ],
    functionName: "trafficLight",
    starterCode: `function trafficLight(start, transitions) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Red", 0], expected: "Red", label: "no transitions" },
      { input: ["Red", 1], expected: "Green", label: "one transition" },
      { input: ["Red", 3], expected: "Red", label: "full cycle" },
      { input: ["Green", 2], expected: "Red", label: "green forward 2" },
      { input: ["Yellow", 1], expected: "Red", label: "yellow to red" },
    ],
    solution: `function trafficLight(start, transitions) {
  const cycle = ["Red", "Green", "Yellow"];
  let idx = cycle.indexOf(start);
  idx = (idx + transitions) % 3;
  return cycle[idx];
}`,
  },
  {
    id: "rust-builder-pattern",
    title: "Rust Builder Pattern",
    difficulty: "8-intermediate-high",
    category: "Rust",
    description:
      "The builder pattern is common in Rust since it works well with ownership:\n\n```rust\nstruct QueryBuilder {\n    table: String,\n    conditions: Vec<String>,\n    limit: Option<usize>,\n}\n\nimpl QueryBuilder {\n    fn new(table: &str) -> Self {\n        QueryBuilder { table: table.to_string(), conditions: vec![], limit: None }\n    }\n    fn where_clause(mut self, cond: &str) -> Self {\n        self.conditions.push(cond.to_string());\n        self  // return self for chaining\n    }\n    fn limit(mut self, n: usize) -> Self {\n        self.limit = Some(n);\n        self\n    }\n    fn build(&self) -> String {\n        // build SQL query\n    }\n}\n\nlet query = QueryBuilder::new(\"users\")\n    .where_clause(\"age > 18\")\n    .limit(10)\n    .build();\n```\n\nImplement a query builder: build a SQL SELECT string from table name, optional WHERE clauses, and optional LIMIT.",
    examples: [
      'buildQuery(\"users\", [\"age > 18\"], 10) => \"SELECT * FROM users WHERE age > 18 LIMIT 10\"',
    ],
    constraints: [
      "Multiple WHERE clauses joined with AND",
      "If no conditions, omit WHERE",
      "If limit is 0 or null, omit LIMIT",
    ],
    functionName: "buildQuery",
    starterCode: `function buildQuery(table, conditions, limit) {\n  // Your code here\n}`,
    testCases: [
      { input: ["users", ["age > 18"], 10], expected: "SELECT * FROM users WHERE age > 18 LIMIT 10", label: "full query" },
      { input: ["posts", [], 0], expected: "SELECT * FROM posts", label: "no conditions no limit" },
      { input: ["items", ["price < 100", "in_stock = true"], 5], expected: "SELECT * FROM items WHERE price < 100 AND in_stock = true LIMIT 5", label: "multiple conditions" },
      { input: ["logs", ["level = 'error'"], 0], expected: "SELECT * FROM logs WHERE level = 'error'", label: "condition no limit" },
    ],
    solution: `function buildQuery(table, conditions, limit) {
  let q = "SELECT * FROM " + table;
  if (conditions.length > 0) q += " WHERE " + conditions.join(" AND ");
  if (limit) q += " LIMIT " + limit;
  return q;
}`,
  },
  {
    id: "rust-derive-debug",
    title: "Rust #[derive] and Display",
    difficulty: "8-intermediate-high",
    category: "Rust",
    description:
      "Rust uses `#[derive]` to auto-implement common traits:\n\n```rust\n#[derive(Debug, Clone, PartialEq)]\nstruct Point {\n    x: f64,\n    y: f64,\n}\n\n// Debug lets you print with {:?}\nprintln!(\"{:?}\", point);  // Point { x: 1.0, y: 2.0 }\n\n// You can also implement Display manually:\nuse std::fmt;\nimpl fmt::Display for Point {\n    fn fmt(&self, f: &mut fmt::Formatter) -> fmt::Result {\n        write!(f, \"({}, {})\", self.x, self.y)\n    }\n}\nprintln!(\"{}\", point);  // (1.0, 2.0)\n```\n\nImplement both debug and display formatting for a key-value pair: debug format is `KeyValue { key: \"name\", value: 42 }` and display format is `name=42`.",
    examples: [
      'formatKV("name", 42, "debug") => \"KeyValue { key: \\\"name\\\", value: 42 }\"',
      'formatKV("name", 42, "display") => "name=42"',
    ],
    constraints: [
      'String values in debug format should be wrapped in quotes',
      "Numbers should not be quoted",
    ],
    functionName: "formatKV",
    starterCode: `function formatKV(key, value, mode) {\n  // Your code here\n}`,
    testCases: [
      { input: ["name", 42, "display"], expected: "name=42", label: "display number" },
      { input: ["name", 42, "debug"], expected: "KeyValue { key: \"name\", value: 42 }", label: "debug number" },
      { input: ["color", "red", "display"], expected: "color=red", label: "display string" },
      { input: ["color", "red", "debug"], expected: "KeyValue { key: \"color\", value: \"red\" }", label: "debug string" },
    ],
    solution: `function formatKV(key, value, mode) {
  if (mode === "display") return key + "=" + value;
  const valStr = typeof value === "string" ? '"' + value + '"' : String(value);
  return 'KeyValue { key: "' + key + '", value: ' + valStr + " }";
}`,
  },
  {
    id: "rust-option-enum",
    title: "Rust Option Enum Preview",
    difficulty: "8-intermediate-high",
    category: "Rust",
    description:
      "Rust has no null/undefined. Instead it uses the `Option<T>` enum:\n\n```rust\nenum Option<T> {\n    Some(T),\n    None,\n}\n\nfn find_index(arr: &[i32], target: i32) -> Option<usize> {\n    for (i, &val) in arr.iter().enumerate() {\n        if val == target {\n            return Some(i);\n        }\n    }\n    None\n}\n\nmatch find_index(&[1,2,3], 2) {\n    Some(i) => println!(\"Found at {}\", i),\n    None => println!(\"Not found\"),\n}\n```\n\nImplement a safe division function that returns `{some: result}` when valid or `{none: true}` when dividing by zero. Then implement a function that chains two such operations.",
    examples: [
      'safeDivide(10, 2) => {some: 5}',
      'safeDivide(10, 0) => {none: true}',
    ],
    constraints: [
      "Return {some: value} or {none: true}",
    ],
    functionName: "safeDivide",
    starterCode: `function safeDivide(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [10, 2], expected: { some: 5 }, label: "valid division" },
      { input: [10, 0], expected: { none: true }, label: "divide by zero" },
      { input: [0, 5], expected: { some: 0 }, label: "zero numerator" },
      { input: [7, 2], expected: { some: 3.5 }, label: "float result" },
      { input: [-10, 2], expected: { some: -5 }, label: "negative" },
    ],
    solution: `function safeDivide(a, b) {
  if (b === 0) return { none: true };
  return { some: a / b };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Error Handling (Result, Option, ?)
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "rust-result-type",
    title: "Rust Result Type",
    difficulty: "9-advanced-low",
    category: "Rust",
    description:
      "Rust uses `Result<T, E>` for operations that can fail:\n\n```rust\nenum Result<T, E> {\n    Ok(T),\n    Err(E),\n}\n\nfn parse_number(s: &str) -> Result<i32, String> {\n    s.parse::<i32>().map_err(|e| e.to_string())\n}\n\nmatch parse_number(\"42\") {\n    Ok(n) => println!(\"Got: {}\", n),\n    Err(e) => println!(\"Error: {}\", e),\n}\n```\n\nImplement a function that parses a string as a number, returning `{ok: number}` or `{err: \"message\"}`. Chain it with a validation step.",
    examples: [
      'parseAndValidate(\"42\", 0, 100) => {ok: 42}',
      'parseAndValidate(\"abc\", 0, 100) => {err: \"not a number\"}',
      'parseAndValidate(\"150\", 0, 100) => {err: \"out of range\"}',
    ],
    constraints: [
      "First check if it's a valid number",
      "Then check if it's in [min, max] range",
    ],
    functionName: "parseAndValidate",
    starterCode: `function parseAndValidate(s, min, max) {\n  // Your code here\n}`,
    testCases: [
      { input: ["42", 0, 100], expected: { ok: 42 }, label: "valid" },
      { input: ["abc", 0, 100], expected: { err: "not a number" }, label: "NaN" },
      { input: ["150", 0, 100], expected: { err: "out of range" }, label: "too high" },
      { input: ["-5", 0, 100], expected: { err: "out of range" }, label: "too low" },
      { input: ["0", 0, 100], expected: { ok: 0 }, label: "boundary min" },
    ],
    solution: `function parseAndValidate(s, min, max) {
  const n = Number(s);
  if (isNaN(n)) return { err: "not a number" };
  if (n < min || n > max) return { err: "out of range" };
  return { ok: n };
}`,
  },
  {
    id: "rust-question-mark",
    title: "Rust ? Operator for Error Propagation",
    difficulty: "9-advanced-low",
    category: "Rust",
    description:
      "The `?` operator propagates errors up the call stack:\n\n```rust\nfn read_config() -> Result<Config, Box<dyn Error>> {\n    let content = std::fs::read_to_string(\"config.toml\")?;  // returns Err if fails\n    let config: Config = toml::from_str(&content)?;           // returns Err if fails\n    Ok(config)\n}\n```\n\n`?` is syntactic sugar for:\n```rust\nmatch result {\n    Ok(val) => val,        // unwrap and continue\n    Err(e) => return Err(e), // propagate error\n}\n```\n\nImplement a pipeline of operations where each can fail. If any step fails, return the error immediately (simulating `?`).",
    examples: [
      'pipeline(\"10\") => {ok: 25}  // parse(\"10\")=10, +5=15, *... ',
    ],
    constraints: [
      "Steps: parse string to number, add 5, if result > 100 error \"overflow\", multiply by 2",
      "Return {ok: value} or {err: message}",
    ],
    functionName: "pipeline",
    starterCode: `function pipeline(input) {\n  // Simulate Rust's ? operator\n  // Step 1: parse input as number\n  // Step 2: add 5\n  // Step 3: if > 100, return err \"overflow\"\n  // Step 4: multiply by 2\n}`,
    testCases: [
      { input: ["10"], expected: { ok: 30 }, label: "valid pipeline" },
      { input: ["abc"], expected: { err: "parse error" }, label: "parse fails" },
      { input: ["96"], expected: { err: "overflow" }, label: "overflow" },
      { input: ["0"], expected: { ok: 10 }, label: "zero input" },
      { input: ["-5"], expected: { ok: 0 }, label: "negative input" },
    ],
    solution: `function pipeline(input) {
  const n = Number(input);
  if (isNaN(n)) return { err: "parse error" };
  const added = n + 5;
  if (added > 100) return { err: "overflow" };
  return { ok: added * 2 };
}`,
  },
  {
    id: "rust-unwrap-expect",
    title: "Rust unwrap, expect, and unwrap_or",
    difficulty: "9-advanced-low",
    category: "Rust",
    description:
      "Rust provides convenience methods on Option and Result:\n\n```rust\nlet x: Option<i32> = Some(5);\nx.unwrap();        // 5 — panics if None!\nx.expect(\"msg\");   // 5 — panics with custom message if None\nx.unwrap_or(0);    // 5 — returns default if None\nx.unwrap_or_else(|| compute_default()); // lazy default\n\nlet y: Option<i32> = None;\ny.unwrap_or(42);   // 42\n```\n\nImplement a function that simulates these methods on an Option-like value `{some: val}` or `{none: true}`.",
    examples: [
      'optionMethod({some: 5}, \"unwrap\") => 5',
      'optionMethod({none: true}, \"unwrap_or\", 42) => 42',
    ],
    constraints: [
      "unwrap on None throws an error",
      "unwrap_or returns the default value on None",
    ],
    functionName: "optionMethod",
    starterCode: `function optionMethod(opt, method, defaultVal) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ some: 5 }, "unwrap"], expected: 5, label: "unwrap Some" },
      { input: [{ some: 10 }, "unwrap_or", 0], expected: 10, label: "unwrap_or with Some" },
      { input: [{ none: true }, "unwrap_or", 42], expected: 42, label: "unwrap_or with None" },
      { input: [{ some: "hello" }, "unwrap_or", "default"], expected: "hello", label: "string Some" },
      { input: [{ none: true }, "unwrap_or", 0], expected: 0, label: "None with zero default" },
    ],
    solution: `function optionMethod(opt, method, defaultVal) {
  if (method === "unwrap") {
    if (opt.none) throw new Error("called unwrap on None");
    return opt.some;
  }
  if (method === "unwrap_or") {
    return opt.none ? defaultVal : opt.some;
  }
  return undefined;
}`,
  },

  // ── Level 10 ──
  {
    id: "rust-match-advanced",
    title: "Rust Advanced Pattern Matching",
    difficulty: "10-advanced",
    category: "Rust",
    description:
      "Rust pattern matching is very powerful. You can match nested enums, use `@` bindings, and match multiple patterns:\n\n```rust\nenum Command {\n    Quit,\n    Echo(String),\n    Move { x: i32, y: i32 },\n    ChangeColor(i32, i32, i32),\n}\n\nmatch command {\n    Command::Quit => println!(\"Quit\"),\n    Command::Echo(msg) => println!(\"{}\", msg),\n    Command::Move { x, y } => println!(\"Move to {},{}\", x, y),\n    Command::ChangeColor(r, g, b) => println!(\"Color: {},{},{}\", r, g, b),\n}\n\n// @ bindings:\nmatch age {\n    n @ 0..=12 => format!(\"child aged {}\", n),\n    n @ 13..=17 => format!(\"teen aged {}\", n),\n    n => format!(\"adult aged {}\", n),\n}\n```\n\nImplement a command processor: given command objects, execute them and return results.",
    examples: [
      'processCmd({type:\"echo\",msg:\"hi\"}) => \"echo: hi\"',
    ],
    constraints: [
      "Commands: quit, echo, move, color",
    ],
    functionName: "processCmd",
    starterCode: `function processCmd(cmd) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "echo", msg: "hello" }], expected: "echo: hello", label: "echo" },
      { input: [{ type: "quit" }], expected: "quit", label: "quit" },
      { input: [{ type: "move", x: 5, y: 10 }], expected: "move to 5,10", label: "move" },
      { input: [{ type: "color", r: 255, g: 0, b: 128 }], expected: "color: 255,0,128", label: "color" },
      { input: [{ type: "unknown" }], expected: "unknown command", label: "unknown" },
    ],
    solution: `function processCmd(cmd) {
  if (cmd.type === "echo") return "echo: " + cmd.msg;
  if (cmd.type === "quit") return "quit";
  if (cmd.type === "move") return "move to " + cmd.x + "," + cmd.y;
  if (cmd.type === "color") return "color: " + cmd.r + "," + cmd.g + "," + cmd.b;
  return "unknown command";
}`,
  },
  {
    id: "rust-if-let-chains",
    title: "Rust if let and let-else",
    difficulty: "10-advanced",
    category: "Rust",
    description:
      "Rust has `if let` for concise pattern matching on a single pattern:\n\n```rust\nlet config = Some(\"dark_mode\");\n\n// Instead of match with _ => {}:\nif let Some(theme) = config {\n    println!(\"Theme: {}\", theme);\n}\n\n// let-else (Rust 1.65+):\nlet Some(value) = opt else {\n    return Err(\"missing value\");\n};\n// value is now unwrapped and usable\n\n// Chaining with &&:\nif let Some(x) = get_x() && x > 0 {\n    process(x);\n}\n```\n\nImplement a config extractor: given a nested config object and a dot-separated path, safely extract the value. Return `{some: value}` or `{none: true}`.",
    examples: [
      'extractConfig({a: {b: 42}}, \"a.b\") => {some: 42}',
      'extractConfig({a: 1}, \"a.b\") => {none: true}',
    ],
    constraints: [
      "Navigate nested objects using dot notation",
      "Return {none: true} if any segment is missing",
    ],
    functionName: "extractConfig",
    starterCode: `function extractConfig(config, path) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: { b: 42 } }, "a.b"], expected: { some: 42 }, label: "nested access" },
      { input: [{ a: 1 }, "a.b"], expected: { none: true }, label: "missing nested" },
      { input: [{ x: "hello" }, "x"], expected: { some: "hello" }, label: "top-level" },
      { input: [{}, "a"], expected: { none: true }, label: "empty config" },
      { input: [{ a: { b: { c: true } } }, "a.b.c"], expected: { some: true }, label: "deep nesting" },
    ],
    solution: `function extractConfig(config, path) {
  const keys = path.split(".");
  let current = config;
  for (const key of keys) {
    if (current == null || typeof current !== "object" || !(key in current)) {
      return { none: true };
    }
    current = current[key];
  }
  return { some: current };
}`,
  },
  {
    id: "rust-result-combinators",
    title: "Rust Result Combinators",
    difficulty: "10-advanced",
    category: "Rust",
    description:
      "Rust has powerful combinators on Result and Option:\n\n```rust\nlet result: Result<i32, String> = Ok(5);\nresult.map(|x| x * 2);           // Ok(10)\nresult.and_then(|x| if x > 0 { Ok(x) } else { Err(\"negative\") });\nresult.or_else(|e| Ok(0));        // fallback on error\nresult.map_err(|e| format!(\"Error: {}\", e));  // transform error\n\n// Chaining:\n\"42\".parse::<i32>()\n    .map(|n| n * 2)\n    .and_then(|n| if n < 100 { Ok(n) } else { Err(\"too large\") })\n    .unwrap_or(0);\n```\n\nImplement `map`, `andThen`, `orElse`, and `mapErr` for Result-like objects `{ok: val}` or `{err: msg}`.",
    examples: [
      'resultMap({ok: 5}, x => x * 2) => {ok: 10}',
      'resultMap({err: \"fail\"}, x => x * 2) => {err: \"fail\"}',
    ],
    constraints: [
      "Callbacks are passed as string expressions for test compatibility",
    ],
    functionName: "resultChain",
    starterCode: `function resultChain(result, operations) {\n  // operations: [[\"map\", \"x => x * 2\"], [\"andThen\", \"x => x > 10 ? {ok:x} : {err:'too small'}\"]]\n  // Apply each operation in sequence to the result\n}`,
    testCases: [
      { input: [{ ok: 5 }, [["map", 2]]], expected: { ok: 10 }, label: "map multiply" },
      { input: [{ err: "fail" }, [["map", 2]]], expected: { err: "fail" }, label: "map on err" },
      { input: [{ ok: 3 }, [["map", 2], ["map", 3]]], expected: { ok: 18 }, label: "chain maps" },
      { input: [{ ok: 50 }, [["map", 3]]], expected: { ok: 150 }, label: "large multiply" },
    ],
    solution: `function resultChain(result, operations) {
  let current = result;
  for (const [op, multiplier] of operations) {
    if (op === "map") {
      if (current.ok !== undefined) {
        current = { ok: current.ok * multiplier };
      }
    }
  }
  return current;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Collections, Iterators, Closures
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "rust-vec-operations",
    title: "Rust Vec Operations",
    difficulty: "11-advanced-high",
    category: "Rust",
    description:
      "Rust's `Vec<T>` is the most used collection:\n\n```rust\nlet mut v: Vec<i32> = Vec::new();\nv.push(1);\nv.push(2);\nv.push(3);\n\nv.pop();              // Some(3)\nv.len();              // 2\nv.contains(&1);       // true\nv.insert(0, 10);      // insert at index\nv.remove(1);          // remove at index\nv.retain(|&x| x > 5); // keep only matching\nv.sort();\nv.dedup();            // remove consecutive duplicates\n```\n\nImplement a function that processes a list of Vec operations and returns the final Vec.",
    examples: [
      'vecOps([], [[\"push\",5],[\"push\",3],[\"sort\"]]) => [3,5]',
    ],
    constraints: [
      "Operations: push, pop, sort, reverse, dedup, retain_even",
    ],
    functionName: "vecOps",
    starterCode: `function vecOps(initial, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[], [["push", 5], ["push", 3], ["sort", 0]]], expected: [3, 5], label: "push and sort" },
      { input: [[1, 2, 3], [["pop", 0], ["pop", 0]]], expected: [1], label: "double pop" },
      { input: [[3, 1, 2], [["sort", 0], ["reverse", 0]]], expected: [3, 2, 1], label: "sort and reverse" },
      { input: [[1, 1, 2, 2, 3], [["dedup", 0]]], expected: [1, 2, 3], label: "dedup" },
      { input: [[1, 2, 3, 4, 5], [["retain_even", 0]]], expected: [2, 4], label: "retain even" },
    ],
    solution: `function vecOps(initial, operations) {
  const v = [...initial];
  for (const [op, val] of operations) {
    if (op === "push") v.push(val);
    else if (op === "pop") v.pop();
    else if (op === "sort") v.sort((a, b) => a - b);
    else if (op === "reverse") v.reverse();
    else if (op === "dedup") {
      for (let i = v.length - 1; i > 0; i--) {
        if (v[i] === v[i - 1]) v.splice(i, 1);
      }
    }
    else if (op === "retain_even") {
      for (let i = v.length - 1; i >= 0; i--) {
        if (v[i] % 2 !== 0) v.splice(i, 1);
      }
    }
  }
  return v;
}`,
  },
  {
    id: "rust-hashmap",
    title: "Rust HashMap",
    difficulty: "11-advanced-high",
    category: "Rust",
    description:
      "Rust's `HashMap<K, V>` from the standard library:\n\n```rust\nuse std::collections::HashMap;\n\nlet mut scores: HashMap<String, i32> = HashMap::new();\nscores.insert(String::from(\"Alice\"), 100);\nscores.insert(String::from(\"Bob\"), 85);\n\n// entry API — insert if not present:\nscores.entry(String::from(\"Alice\")).or_insert(0);\n\n// Count word frequencies:\nlet mut map = HashMap::new();\nfor word in text.split_whitespace() {\n    let count = map.entry(word).or_insert(0);\n    *count += 1;\n}\n```\n\nImplement word frequency counting (like Rust's entry API pattern).",
    examples: [
      'wordFreq(\"the cat sat on the mat\") => {\"the\":2,\"cat\":1,\"sat\":1,\"on\":1,\"mat\":1}',
    ],
    constraints: [
      "Split on whitespace",
      "Return a plain object with counts",
    ],
    functionName: "wordFreq",
    starterCode: `function wordFreq(text) {\n  // Your code here\n}`,
    testCases: [
      { input: ["the cat sat on the mat"], expected: { the: 2, cat: 1, sat: 1, on: 1, mat: 1 }, label: "basic counting" },
      { input: ["a a a"], expected: { a: 3 }, label: "repeated word" },
      { input: ["hello"], expected: { hello: 1 }, label: "single word" },
      { input: [""], expected: {}, label: "empty string" },
    ],
    solution: `function wordFreq(text) {
  if (!text) return {};
  const map = {};
  for (const word of text.split(/\\s+/)) {
    map[word] = (map[word] || 0) + 1;
  }
  return map;
}`,
  },
  {
    id: "rust-hashset",
    title: "Rust HashSet Operations",
    difficulty: "11-advanced-high",
    category: "Rust",
    description:
      "Rust's `HashSet<T>` provides set operations:\n\n```rust\nuse std::collections::HashSet;\n\nlet a: HashSet<i32> = [1, 2, 3].iter().cloned().collect();\nlet b: HashSet<i32> = [2, 3, 4].iter().cloned().collect();\n\na.union(&b);        // {1, 2, 3, 4}\na.intersection(&b); // {2, 3}\na.difference(&b);   // {1}\na.symmetric_difference(&b); // {1, 4}\na.is_subset(&b);    // false\n```\n\nImplement set operations: union, intersection, difference, symmetric_difference.",
    examples: [
      'setOp([1,2,3], [2,3,4], \"union\") => [1,2,3,4]',
    ],
    constraints: [
      "Return sorted arrays",
    ],
    functionName: "setOp",
    starterCode: `function setOp(a, b, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], [2, 3, 4], "union"], expected: [1, 2, 3, 4], label: "union" },
      { input: [[1, 2, 3], [2, 3, 4], "intersection"], expected: [2, 3], label: "intersection" },
      { input: [[1, 2, 3], [2, 3, 4], "difference"], expected: [1], label: "difference" },
      { input: [[1, 2, 3], [2, 3, 4], "symmetric_difference"], expected: [1, 4], label: "symmetric diff" },
      { input: [[1, 2], [1, 2], "difference"], expected: [], label: "no difference" },
    ],
    solution: `function setOp(a, b, operation) {
  const setA = new Set(a);
  const setB = new Set(b);
  let result;
  if (operation === "union") result = new Set([...setA, ...setB]);
  else if (operation === "intersection") result = new Set([...setA].filter(x => setB.has(x)));
  else if (operation === "difference") result = new Set([...setA].filter(x => !setB.has(x)));
  else if (operation === "symmetric_difference") {
    result = new Set([...[...setA].filter(x => !setB.has(x)), ...[...setB].filter(x => !setA.has(x))]);
  }
  return [...result].sort((a, b) => a - b);
}`,
  },

  // ── Level 12 ──
  {
    id: "rust-iterators",
    title: "Rust Iterators",
    difficulty: "12-expert-low",
    category: "Rust",
    description:
      "Rust iterators are lazy and chainable:\n\n```rust\nlet v = vec![1, 2, 3, 4, 5];\n\nv.iter()\n    .map(|x| x * 2)\n    .filter(|x| x > &4)\n    .collect::<Vec<i32>>();  // [6, 8, 10]\n\n// Common iterator methods:\n.map(|x| ...)       // transform\n.filter(|x| ...)    // keep matching\n.fold(init, |acc, x| ...) // reduce\n.enumerate()        // (index, value)\n.zip(other)          // pair with another iterator\n.take(n)             // first n elements\n.skip(n)             // skip first n\n.any(|x| ...)        // true if any match\n.all(|x| ...)        // true if all match\n.sum::<i32>()        // sum values\n```\n\nImplement a function that applies a chain of iterator operations to an array.",
    examples: [
      'iterChain([1,2,3,4,5], [[\"map\",\"double\"],[\"filter\",\"gt3\"]]) => [4,6,8,10]',
    ],
    constraints: [
      "Operations: map_double, map_square, filter_even, filter_positive, take, skip",
    ],
    functionName: "iterChain",
    starterCode: `function iterChain(arr, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [["map_double", 0], ["filter_even", 0]]], expected: [2, 4, 6, 8, 10], label: "double all (all even)" },
      { input: [[1, 2, 3, 4, 5], [["filter_even", 0]]], expected: [2, 4], label: "filter even" },
      { input: [[1, 2, 3, 4, 5], [["take", 3]]], expected: [1, 2, 3], label: "take 3" },
      { input: [[1, 2, 3, 4, 5], [["skip", 2], ["map_square", 0]]], expected: [9, 16, 25], label: "skip and square" },
      { input: [[-2, -1, 0, 1, 2], [["filter_positive", 0]]], expected: [1, 2], label: "filter positive" },
    ],
    solution: `function iterChain(arr, operations) {
  let result = [...arr];
  for (const [op, val] of operations) {
    if (op === "map_double") result = result.map(x => x * 2);
    else if (op === "map_square") result = result.map(x => x * x);
    else if (op === "filter_even") result = result.filter(x => x % 2 === 0);
    else if (op === "filter_positive") result = result.filter(x => x > 0);
    else if (op === "take") result = result.slice(0, val);
    else if (op === "skip") result = result.slice(val);
  }
  return result;
}`,
  },
  {
    id: "rust-closures",
    title: "Rust Closures",
    difficulty: "12-expert-low",
    category: "Rust",
    description:
      "Rust closures capture variables from their environment:\n\n```rust\nlet x = 4;\nlet add_x = |n| n + x;  // captures x by reference\nadd_x(5); // 9\n\n// Closure traits:\n// Fn:     borrows captured variables (&self)\n// FnMut:  mutably borrows (&mut self)\n// FnOnce: takes ownership (self) — can only be called once\n\n// Closures as parameters:\nfn apply<F: Fn(i32) -> i32>(f: F, val: i32) -> i32 {\n    f(val)\n}\n\n// move keyword forces ownership transfer:\nlet s = String::from(\"hello\");\nlet closure = move || println!(\"{}\", s);  // s is moved into closure\n```\n\nImplement a function that creates a counter closure: each call increments and returns the count.",
    examples: [
      'makeCounter starts at 0, each call returns next value',
    ],
    constraints: [
      "Simulate with an array of operations and initial value",
    ],
    functionName: "runCounter",
    starterCode: `function runCounter(start, numCalls) {\n  // Simulate a Rust closure that captures a mutable counter\n  // Return array of values from each \"call\"\n}`,
    testCases: [
      { input: [0, 3], expected: [1, 2, 3], label: "start at 0, 3 calls" },
      { input: [5, 4], expected: [6, 7, 8, 9], label: "start at 5, 4 calls" },
      { input: [0, 1], expected: [1], label: "single call" },
      { input: [10, 0], expected: [], label: "no calls" },
      { input: [-1, 3], expected: [0, 1, 2], label: "start negative" },
    ],
    solution: `function runCounter(start, numCalls) {
  let count = start;
  const results = [];
  for (let i = 0; i < numCalls; i++) {
    count++;
    results.push(count);
  }
  return results;
}`,
  },
  {
    id: "rust-fold-scan",
    title: "Rust fold and scan",
    difficulty: "12-expert-low",
    category: "Rust",
    description:
      "Rust's `fold` reduces an iterator to a single value. `scan` is like fold but yields intermediate states:\n\n```rust\nlet sum = vec![1, 2, 3, 4].iter()\n    .fold(0, |acc, &x| acc + x);  // 10\n\n// scan produces intermediate results:\nlet running: Vec<i32> = vec![1, 2, 3, 4].iter()\n    .scan(0, |state, &x| {\n        *state += x;\n        Some(*state)\n    })\n    .collect();  // [1, 3, 6, 10]\n```\n\nImplement a `scan` function that computes running totals (like a running fold).",
    examples: [
      "runningScan([1,2,3,4], 0, \"add\") => [1,3,6,10]",
    ],
    constraints: [
      'Operations: "add", "mul", "max"',
    ],
    functionName: "runningScan",
    starterCode: `function runningScan(arr, initial, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], 0, "add"], expected: [1, 3, 6, 10], label: "running sum" },
      { input: [[2, 3, 4], 1, "mul"], expected: [2, 6, 24], label: "running product" },
      { input: [[3, 1, 4, 1, 5], 0, "max"], expected: [3, 3, 4, 4, 5], label: "running max" },
      { input: [[], 0, "add"], expected: [], label: "empty" },
      { input: [[10], 5, "add"], expected: [15], label: "single element" },
    ],
    solution: `function runningScan(arr, initial, operation) {
  const result = [];
  let state = initial;
  for (const x of arr) {
    if (operation === "add") state += x;
    else if (operation === "mul") state *= x;
    else if (operation === "max") state = Math.max(state, x);
    result.push(state);
  }
  return result;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Traits, Generics, Trait Bounds
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "rust-traits",
    title: "Rust Traits",
    difficulty: "13-expert",
    category: "Rust",
    description:
      "Traits define shared behavior (like interfaces):\n\n```rust\ntrait Summary {\n    fn summarize(&self) -> String;\n    fn preview(&self) -> String {  // default implementation\n        format!(\"{}...\", &self.summarize()[..20])\n    }\n}\n\nstruct Article { title: String, content: String }\n\nimpl Summary for Article {\n    fn summarize(&self) -> String {\n        format!(\"{}: {}\", self.title, self.content)\n    }\n}\n```\n\nImplement a trait-like system: given objects with a `type` field, implement `describe()` and `validate()` behaviors that vary by type.",
    examples: [
      'applyTrait({type:\"article\",title:\"Hi\",content:\"World\"}, \"describe\") => \"Article: Hi - World\"',
    ],
    constraints: [
      "Types: article (title, content), tweet (user, text), email (from, subject, body)",
      "describe: format varies by type",
      "validate: check required fields are non-empty",
    ],
    functionName: "applyTrait",
    starterCode: `function applyTrait(item, method) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "article", title: "Hi", content: "World" }, "describe"], expected: "Article: Hi - World", label: "describe article" },
      { input: [{ type: "tweet", user: "bob", text: "hello" }, "describe"], expected: "@bob: hello", label: "describe tweet" },
      { input: [{ type: "email", from: "a", subject: "b", body: "c" }, "describe"], expected: "From a: b", label: "describe email" },
      { input: [{ type: "article", title: "", content: "x" }, "validate"], expected: false, label: "invalid article" },
      { input: [{ type: "tweet", user: "bob", text: "hi" }, "validate"], expected: true, label: "valid tweet" },
    ],
    solution: `function applyTrait(item, method) {
  if (method === "describe") {
    if (item.type === "article") return "Article: " + item.title + " - " + item.content;
    if (item.type === "tweet") return "@" + item.user + ": " + item.text;
    if (item.type === "email") return "From " + item.from + ": " + item.subject;
  }
  if (method === "validate") {
    if (item.type === "article") return item.title !== "" && item.content !== "";
    if (item.type === "tweet") return item.user !== "" && item.text !== "";
    if (item.type === "email") return item.from !== "" && item.subject !== "" && item.body !== "";
  }
}`,
  },
  {
    id: "rust-generics",
    title: "Rust Generics",
    difficulty: "13-expert",
    category: "Rust",
    description:
      "Rust generics allow writing code that works with many types:\n\n```rust\nfn largest<T: PartialOrd>(list: &[T]) -> &T {\n    let mut largest = &list[0];\n    for item in &list[1..] {\n        if item > largest {\n            largest = item;\n        }\n    }\n    largest\n}\n\nstruct Point<T> {\n    x: T,\n    y: T,\n}\n\nimpl<T> Point<T> {\n    fn new(x: T, y: T) -> Point<T> {\n        Point { x, y }\n    }\n}\n\n// Multiple generic types:\nstruct Pair<T, U> {\n    first: T,\n    second: U,\n}\n```\n\nImplement a generic `largest` function that works for any comparable array, and a `zip` function that pairs elements from two arrays of potentially different types.",
    examples: [
      "largest([3,1,4,1,5]) => 5",
      'zip([1,2,3], [\"a\",\"b\",\"c\"]) => [[1,\"a\"],[2,\"b\"],[3,\"c\"]]',
    ],
    constraints: [
      "For largest, array is non-empty",
      "For zip, truncate to shorter array",
    ],
    functionName: "rustZip",
    starterCode: `function rustZip(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"], [3, "c"]], label: "same length" },
      { input: [[1, 2], ["a", "b", "c"]], expected: [[1, "a"], [2, "b"]], label: "first shorter" },
      { input: [[1, 2, 3], ["x"]], expected: [[1, "x"]], label: "second shorter" },
      { input: [[], [1, 2]], expected: [], label: "empty first" },
      { input: [[true, false], [1, 0]], expected: [[true, 1], [false, 0]], label: "bool+number" },
    ],
    solution: `function rustZip(a, b) {
  const len = Math.min(a.length, b.length);
  const result = [];
  for (let i = 0; i < len; i++) {
    result.push([a[i], b[i]]);
  }
  return result;
}`,
  },
  {
    id: "rust-trait-bounds",
    title: "Rust Trait Bounds",
    difficulty: "13-expert",
    category: "Rust",
    description:
      "Trait bounds constrain generic types:\n\n```rust\n// Short syntax:\nfn notify(item: &impl Summary) {\n    println!(\"Breaking: {}\", item.summarize());\n}\n\n// Full syntax:\nfn notify<T: Summary>(item: &T) { ... }\n\n// Multiple bounds:\nfn process<T: Summary + Display>(item: &T) { ... }\n\n// where clause for readability:\nfn complex<T, U>(t: &T, u: &U) -> String\nwhere\n    T: Summary + Clone,\n    U: Display + Debug,\n{ ... }\n```\n\nImplement a function that checks if a value satisfies multiple \"trait bounds\" (capabilities), and only processes it if all bounds are met.",
    examples: [
      'checkBounds({sortable: true, printable: true}, [\"sortable\", \"printable\"]) => true',
    ],
    constraints: [
      "Value has boolean fields for each capability",
      "All required bounds must be true",
    ],
    functionName: "checkBounds",
    starterCode: `function checkBounds(capabilities, requiredBounds) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ sortable: true, printable: true }, ["sortable", "printable"]], expected: true, label: "all satisfied" },
      { input: [{ sortable: true, printable: false }, ["sortable", "printable"]], expected: false, label: "one missing" },
      { input: [{ sortable: true }, ["hashable"]], expected: false, label: "unknown capability" },
      { input: [{ a: true, b: true, c: true }, ["a", "b"]], expected: true, label: "subset" },
      { input: [{}, []], expected: true, label: "no bounds" },
    ],
    solution: `function checkBounds(capabilities, requiredBounds) {
  return requiredBounds.every(b => capabilities[b] === true);
}`,
  },

  // ── Level 14 ──
  {
    id: "rust-dyn-dispatch",
    title: "Rust Dynamic Dispatch (dyn Trait)",
    difficulty: "14-expert-high",
    category: "Rust",
    description:
      "Rust supports both static and dynamic dispatch:\n\n```rust\n// Static dispatch (monomorphization) — resolved at compile time:\nfn process(item: &impl Summary) { ... }  // separate code for each type\n\n// Dynamic dispatch — resolved at runtime via vtable:\nfn process(item: &dyn Summary) { ... }   // one function, virtual method calls\n\n// Trait objects:\nlet items: Vec<Box<dyn Summary>> = vec![\n    Box::new(article),\n    Box::new(tweet),  // different types in same Vec!\n];\n\nfor item in &items {\n    println!(\"{}\", item.summarize());\n}\n```\n\nImplement a function that processes a heterogeneous collection of shapes (different types) and computes total area — simulating `Vec<Box<dyn Shape>>`.",
    examples: [
      'totalArea([{type:\"circle\",r:1},{type:\"rect\",w:2,h:3}]) => 9.14',
    ],
    constraints: [
      "Support circle (r), rect (w,h), triangle (base,height)",
      "Round to 2 decimal places",
    ],
    functionName: "totalArea",
    starterCode: `function totalArea(shapes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ type: "circle", r: 1 }, { type: "rect", w: 2, h: 3 }]], expected: 9.14, label: "circle + rect" },
      { input: [[]], expected: 0, label: "empty" },
      { input: [[{ type: "triangle", base: 6, height: 4 }]], expected: 12, label: "triangle" },
      { input: [[{ type: "circle", r: 5 }]], expected: 78.54, label: "large circle" },
      { input: [[{ type: "rect", w: 1, h: 1 }, { type: "rect", w: 2, h: 2 }]], expected: 5, label: "two rects" },
    ],
    solution: `function totalArea(shapes) {
  let total = 0;
  for (const s of shapes) {
    if (s.type === "circle") total += Math.PI * s.r * s.r;
    else if (s.type === "rect") total += s.w * s.h;
    else if (s.type === "triangle") total += 0.5 * s.base * s.height;
  }
  return Math.round(total * 100) / 100;
}`,
  },
  {
    id: "rust-trait-objects",
    title: "Rust Trait Object Patterns",
    difficulty: "14-expert-high",
    category: "Rust",
    description:
      "Trait objects have rules: only **object-safe** traits can be used as `dyn Trait`. A trait is object-safe if:\n- Methods don't return `Self`\n- Methods don't use generic type parameters\n\n```rust\n// Object-safe trait:\ntrait Draw {\n    fn draw(&self) -> String;\n    fn area(&self) -> f64;\n}\n\n// NOT object-safe (returns Self):\ntrait Clone {\n    fn clone(&self) -> Self;  // can't use as dyn Clone\n}\n\n// Strategy pattern using trait objects:\nstruct Processor {\n    strategy: Box<dyn Strategy>,\n}\n\nimpl Processor {\n    fn process(&self, data: &[i32]) -> Vec<i32> {\n        self.strategy.apply(data)\n    }\n}\n```\n\nImplement a strategy pattern: given data and a strategy name, apply the strategy to transform the data.",
    examples: [
      'applyStrategy([5,3,8,1], \"sort_asc\") => [1,3,5,8]',
    ],
    constraints: [
      "Strategies: sort_asc, sort_desc, unique, reverse, double",
    ],
    functionName: "applyStrategy",
    starterCode: `function applyStrategy(data, strategy) {\n  // Your code here\n}`,
    testCases: [
      { input: [[5, 3, 8, 1], "sort_asc"], expected: [1, 3, 5, 8], label: "sort ascending" },
      { input: [[5, 3, 8, 1], "sort_desc"], expected: [8, 5, 3, 1], label: "sort descending" },
      { input: [[1, 2, 2, 3, 3, 3], "unique"], expected: [1, 2, 3], label: "unique" },
      { input: [[1, 2, 3], "reverse"], expected: [3, 2, 1], label: "reverse" },
      { input: [[1, 2, 3], "double"], expected: [2, 4, 6], label: "double" },
    ],
    solution: `function applyStrategy(data, strategy) {
  const d = [...data];
  if (strategy === "sort_asc") return d.sort((a, b) => a - b);
  if (strategy === "sort_desc") return d.sort((a, b) => b - a);
  if (strategy === "unique") return [...new Set(d)];
  if (strategy === "reverse") return d.reverse();
  if (strategy === "double") return d.map(x => x * 2);
  return d;
}`,
  },
  {
    id: "rust-supertraits",
    title: "Rust Supertraits and Trait Inheritance",
    difficulty: "14-expert-high",
    category: "Rust",
    description:
      "Rust traits can require other traits (supertraits):\n\n```rust\ntrait Printable: Display + Debug {\n    fn print(&self) {\n        println!(\"Display: {}\", self);   // uses Display\n        println!(\"Debug: {:?}\", self);   // uses Debug\n    }\n}\n\n// Any type implementing Printable must also implement Display and Debug\n\ntrait Animal {\n    fn name(&self) -> &str;\n}\n\ntrait Pet: Animal {\n    fn cuddle(&self) -> String {\n        format!(\"{} purrs\", self.name()) // can use Animal's method\n    }\n}\n```\n\nImplement a hierarchy: given an entity with capabilities (walk, talk, work), check which \"supertrait\" levels it satisfies. Level 1: can walk. Level 2: can walk+talk. Level 3: can walk+talk+work.",
    examples: [
      'traitLevel({walk:true,talk:true,work:false}) => 2',
    ],
    constraints: [
      "Each level requires all previous capabilities",
    ],
    functionName: "traitLevel",
    starterCode: `function traitLevel(capabilities) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ walk: true, talk: true, work: true }], expected: 3, label: "all three" },
      { input: [{ walk: true, talk: true, work: false }], expected: 2, label: "walk+talk" },
      { input: [{ walk: true, talk: false, work: false }], expected: 1, label: "walk only" },
      { input: [{ walk: false, talk: true, work: true }], expected: 0, label: "can't walk" },
      { input: [{ walk: true, talk: false, work: true }], expected: 1, label: "skip talk" },
    ],
    solution: `function traitLevel(capabilities) {
  if (!capabilities.walk) return 0;
  if (!capabilities.talk) return 1;
  if (!capabilities.work) return 2;
  return 3;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: Lifetimes, Smart Pointers
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "rust-lifetimes",
    title: "Rust Lifetimes",
    difficulty: "15-master-low",
    category: "Rust",
    description:
      "Lifetimes ensure references are valid for as long as they're used:\n\n```rust\n// This won't compile — Rust can't tell which reference lifetime to use:\nfn longest(x: &str, y: &str) -> &str { ... }\n\n// Must annotate lifetimes:\nfn longest<'a>(x: &'a str, y: &'a str) -> &'a str {\n    if x.len() > y.len() { x } else { y }\n}\n\n// The return value lives as long as the SHORTER of the two inputs.\n// 'a is the intersection of both lifetimes.\n\n// Lifetime elision rules (compiler infers when possible):\n// 1. Each reference parameter gets its own lifetime\n// 2. If one input lifetime, output gets that lifetime\n// 3. If &self is a parameter, output gets self's lifetime\n```\n\nImplement `longest`: given two strings, return the longer one. If equal, return the first.",
    examples: [
      'longest(\"hello\", \"hi\") => \"hello\"',
    ],
    constraints: [
      "If same length, return the first string",
    ],
    functionName: "longest",
    starterCode: `function longest(x, y) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "hi"], expected: "hello", label: "first longer" },
      { input: ["hi", "hello"], expected: "hello", label: "second longer" },
      { input: ["ab", "cd"], expected: "ab", label: "same length" },
      { input: ["", "a"], expected: "a", label: "empty vs non-empty" },
      { input: ["", ""], expected: "", label: "both empty" },
    ],
    solution: `function longest(x, y) {
  return x.length >= y.length ? x : y;
}`,
  },
  {
    id: "rust-box-pointer",
    title: "Rust Box Smart Pointer",
    difficulty: "15-master-low",
    category: "Rust",
    description:
      "Rust's `Box<T>` allocates data on the heap:\n\n```rust\n// Box is needed for recursive types:\nenum List {\n    Cons(i32, Box<List>),\n    Nil,\n}\n\nlet list = Cons(1, Box::new(Cons(2, Box::new(Cons(3, Box::new(Nil))))));\n\n// Deref coercion — Box<T> can be used like &T:\nlet b = Box::new(5);\nlet sum = *b + 1; // dereference to get value\n```\n\nImplement a cons-list (singly linked list) using nested objects: `{val: 1, next: {val: 2, next: {val: 3, next: null}}}`.\n\nConvert an array to a cons-list and back.",
    examples: [
      'toConsList([1,2,3]) => {val:1,next:{val:2,next:{val:3,next:null}}}',
    ],
    constraints: [
      "null represents Nil (end of list)",
    ],
    functionName: "toConsList",
    starterCode: `function toConsList(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3]], expected: { val: 1, next: { val: 2, next: { val: 3, next: null } } }, label: "three elements" },
      { input: [[42]], expected: { val: 42, next: null }, label: "single element" },
      { input: [[]], expected: null, label: "empty" },
      { input: [[1, 2]], expected: { val: 1, next: { val: 2, next: null } }, label: "two elements" },
    ],
    solution: `function toConsList(arr) {
  let list = null;
  for (let i = arr.length - 1; i >= 0; i--) {
    list = { val: arr[i], next: list };
  }
  return list;
}`,
  },
  {
    id: "rust-rc-pointer",
    title: "Rust Rc (Reference Counting)",
    difficulty: "15-master-low",
    category: "Rust",
    description:
      "Rust's `Rc<T>` enables multiple ownership via reference counting:\n\n```rust\nuse std::rc::Rc;\n\nlet a = Rc::new(vec![1, 2, 3]);\nlet b = Rc::clone(&a);  // increments count, not deep copy\nlet c = Rc::clone(&a);\n\nprintln!(\"count = {}\", Rc::strong_count(&a)); // 3\ndrop(c);\nprintln!(\"count = {}\", Rc::strong_count(&a)); // 2\n```\n\n`Rc` is dropped when the count reaches 0. It's single-threaded only (use `Arc` for threads).\n\nSimulate reference counting: track how many owners a resource has after a series of clone/drop operations.",
    examples: [
      'refCount([\"clone\",\"clone\",\"drop\"]) => 2',
    ],
    constraints: [
      "Start with count = 1 (original owner)",
      "clone increments, drop decrements",
      "Count never goes below 0",
    ],
    functionName: "refCount",
    starterCode: `function refCount(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [["clone", "clone", "drop"]], expected: 2, label: "basic ops" },
      { input: [[]], expected: 1, label: "no operations" },
      { input: [["clone", "clone", "clone"]], expected: 4, label: "all clones" },
      { input: [["drop"]], expected: 0, label: "drop original" },
      { input: [["clone", "drop", "drop"]], expected: 0, label: "drop all" },
    ],
    solution: `function refCount(operations) {
  let count = 1;
  for (const op of operations) {
    if (op === "clone") count++;
    else if (op === "drop") count = Math.max(0, count - 1);
  }
  return count;
}`,
  },

  // ── Level 16 ──
  {
    id: "rust-refcell",
    title: "Rust RefCell and Interior Mutability",
    difficulty: "16-master",
    category: "Rust",
    description:
      "Rust's `RefCell<T>` allows interior mutability — mutating data even with immutable references, enforcing borrow rules at RUNTIME:\n\n```rust\nuse std::cell::RefCell;\n\nlet data = RefCell::new(vec![1, 2, 3]);\n\n// Immutable borrow:\nlet r = data.borrow();\nprintln!(\"{:?}\", r);  // [1, 2, 3]\ndrop(r);  // must drop before mutable borrow\n\n// Mutable borrow:\ndata.borrow_mut().push(4);\n\n// PANICS at runtime if borrow rules violated:\nlet r1 = data.borrow();\nlet r2 = data.borrow_mut();  // PANIC: already immutably borrowed\n```\n\nSimulate RefCell: track borrows and detect violations at runtime.",
    examples: [
      'refCellSim([\"borrow\",\"borrow\",\"release\",\"borrow_mut\"]) => [\"ok\",\"ok\",\"ok\",\"ok\"]',
    ],
    constraints: [
      "Multiple immutable borrows OK",
      "Mutable borrow only when no other borrows active",
      "release removes one borrow",
      'Return \"ok\" or \"panic\" for each borrow operation',
    ],
    functionName: "refCellSim",
    starterCode: `function refCellSim(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["borrow", "borrow"]], expected: ["ok", "ok"], label: "multiple immutable" },
      { input: [["borrow_mut"]], expected: ["ok"], label: "single mutable" },
      { input: [["borrow", "borrow_mut"]], expected: ["ok", "panic"], label: "imm then mut" },
      { input: [["borrow_mut", "borrow"]], expected: ["ok", "panic"], label: "mut then imm" },
      { input: [["borrow", "release", "borrow_mut"]], expected: ["ok", "ok", "ok"], label: "release then mut" },
    ],
    solution: `function refCellSim(ops) {
  let immBorrows = 0;
  let mutBorrowed = false;
  const results = [];
  for (const op of ops) {
    if (op === "borrow") {
      if (mutBorrowed) results.push("panic");
      else { immBorrows++; results.push("ok"); }
    } else if (op === "borrow_mut") {
      if (immBorrows > 0 || mutBorrowed) results.push("panic");
      else { mutBorrowed = true; results.push("ok"); }
    } else if (op === "release") {
      if (mutBorrowed) mutBorrowed = false;
      else if (immBorrows > 0) immBorrows--;
      results.push("ok");
    }
  }
  return results;
}`,
  },
  {
    id: "rust-cow",
    title: "Rust Cow (Clone on Write)",
    difficulty: "16-master",
    category: "Rust",
    description:
      "Rust's `Cow<'a, T>` (Clone on Write) delays cloning until mutation is needed:\n\n```rust\nuse std::borrow::Cow;\n\nfn maybe_modify(input: &str, should_modify: bool) -> Cow<str> {\n    if should_modify {\n        Cow::Owned(input.to_uppercase())  // allocates new String\n    } else {\n        Cow::Borrowed(input)  // no allocation — just borrows\n    }\n}\n\n// This is efficient: no allocation unless needed!\nlet result = maybe_modify(\"hello\", false);  // Borrowed\nlet result = maybe_modify(\"hello\", true);   // Owned(\"HELLO\")\n```\n\nImplement a function that normalizes a string (trim whitespace, lowercase). If the string is already normalized, return it as-is (\"Borrowed\"). Otherwise return the normalized version (\"Owned\").",
    examples: [
      'cowNormalize(\"hello\") => {kind:\"Borrowed\", value:\"hello\"}',
      'cowNormalize(\" Hello \") => {kind:\"Owned\", value:\"hello\"}',
    ],
    constraints: [
      "Normalized = trimmed + lowercased",
    ],
    functionName: "cowNormalize",
    starterCode: `function cowNormalize(s) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: { kind: "Borrowed", value: "hello" }, label: "already normalized" },
      { input: [" Hello "], expected: { kind: "Owned", value: "hello" }, label: "needs normalization" },
      { input: ["UPPER"], expected: { kind: "Owned", value: "upper" }, label: "uppercase" },
      { input: [""], expected: { kind: "Borrowed", value: "" }, label: "empty string" },
      { input: ["test"], expected: { kind: "Borrowed", value: "test" }, label: "lowercase no spaces" },
    ],
    solution: `function cowNormalize(s) {
  const normalized = s.trim().toLowerCase();
  if (normalized === s) return { kind: "Borrowed", value: s };
  return { kind: "Owned", value: normalized };
}`,
  },
  {
    id: "rust-weak-ref",
    title: "Rust Weak References",
    difficulty: "16-master",
    category: "Rust",
    description:
      "Rust's `Weak<T>` prevents reference cycles with `Rc<T>`:\n\n```rust\nuse std::rc::{Rc, Weak};\n\nstruct Node {\n    value: i32,\n    parent: RefCell<Weak<Node>>,   // weak ref to parent\n    children: RefCell<Vec<Rc<Node>>>, // strong refs to children\n}\n\nlet parent = Rc::new(Node { ... });\nlet child = Rc::new(Node { ... });\n\n// Set child's parent as weak reference\n*child.parent.borrow_mut() = Rc::downgrade(&parent);\n\n// Upgrading weak ref:\nmatch child.parent.borrow().upgrade() {\n    Some(parent) => println!(\"Parent exists\"),\n    None => println!(\"Parent was dropped\"),\n}\n```\n\nSimulate a tree with strong (children) and weak (parent) refs. Build a tree from edges and find ancestors.",
    examples: [
      'findAncestors({A:[\"B\",\"C\"],B:[\"D\"]}, \"D\") => [\"B\",\"A\"]',
    ],
    constraints: [
      "Return ancestors from immediate parent to root",
    ],
    functionName: "findAncestors",
    starterCode: `function findAncestors(tree, node) {\n  // tree: {parent: [children]}\n  // Your code here\n}`,
    testCases: [
      { input: [{ A: ["B", "C"], B: ["D"] }, "D"], expected: ["B", "A"], label: "depth 2" },
      { input: [{ A: ["B", "C"] }, "B"], expected: ["A"], label: "direct child" },
      { input: [{ A: ["B"] }, "A"], expected: [], label: "root node" },
      { input: [{ A: ["B"], B: ["C"], C: ["D"] }, "D"], expected: ["C", "B", "A"], label: "deep chain" },
    ],
    solution: `function findAncestors(tree, node) {
  const parentMap = {};
  for (const [parent, children] of Object.entries(tree)) {
    for (const child of children) {
      parentMap[child] = parent;
    }
  }
  const ancestors = [];
  let current = node;
  while (parentMap[current]) {
    ancestors.push(parentMap[current]);
    current = parentMap[current];
  }
  return ancestors;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Concurrency, Async
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "rust-threads",
    title: "Rust Threads and Message Passing",
    difficulty: "17-master-high",
    category: "Rust",
    description:
      "Rust provides safe concurrency through threads and channels:\n\n```rust\nuse std::thread;\nuse std::sync::mpsc;  // multiple producer, single consumer\n\nlet (tx, rx) = mpsc::channel();\n\nthread::spawn(move || {\n    tx.send(\"hello from thread\").unwrap();\n});\n\nlet msg = rx.recv().unwrap();\nprintln!(\"{}\", msg);\n\n// Multiple producers:\nlet tx2 = tx.clone();\nthread::spawn(move || { tx2.send(\"from tx2\").unwrap(); });\n```\n\nSimulate a channel system: producers send messages, consumer receives them in order.",
    examples: [
      'channelSim([[\"send\",\"hello\"],[\"send\",\"world\"],[\"recv\"],[\"recv\"]]) => [\"hello\",\"world\"]',
    ],
    constraints: [
      "send adds to channel buffer",
      "recv takes from front of buffer",
      "recv on empty returns null",
    ],
    functionName: "channelSim",
    starterCode: `function channelSim(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["send", "hello"], ["send", "world"], ["recv", ""], ["recv", ""]]], expected: ["hello", "world"], label: "basic send/recv" },
      { input: [[["recv", ""]]], expected: [null], label: "recv empty" },
      { input: [[["send", "a"], ["recv", ""], ["send", "b"], ["recv", ""]]], expected: ["a", "b"], label: "interleaved" },
      { input: [[["send", "x"], ["send", "y"], ["send", "z"], ["recv", ""]]], expected: ["x"], label: "partial recv" },
    ],
    solution: `function channelSim(operations) {
  const buffer = [];
  const results = [];
  for (const [op, val] of operations) {
    if (op === "send") buffer.push(val);
    else if (op === "recv") results.push(buffer.length > 0 ? buffer.shift() : null);
  }
  return results;
}`,
  },
  {
    id: "rust-mutex",
    title: "Rust Mutex and Arc",
    difficulty: "17-master-high",
    category: "Rust",
    description:
      "Rust's `Mutex<T>` provides mutual exclusion. `Arc<T>` (Atomic Rc) enables shared ownership across threads:\n\n```rust\nuse std::sync::{Arc, Mutex};\nuse std::thread;\n\nlet counter = Arc::new(Mutex::new(0));\nlet mut handles = vec![];\n\nfor _ in 0..10 {\n    let counter = Arc::clone(&counter);\n    let handle = thread::spawn(move || {\n        let mut num = counter.lock().unwrap();\n        *num += 1;\n    });\n    handles.push(handle);\n}\n\nfor handle in handles {\n    handle.join().unwrap();\n}\n// *counter.lock().unwrap() == 10\n```\n\nSimulate a Mutex: given concurrent operations, process them sequentially (mutex ensures serial access). Detect deadlocks (trying to lock an already-locked mutex from same thread).",
    examples: [
      'mutexSim([{thread:0,op:\"lock\"},{thread:0,op:\"write\",val:5},{thread:0,op:\"unlock\"}]) => {value:5,deadlocks:0}',
    ],
    constraints: [
      "Operations: lock, unlock, write (sets value), read",
      "Deadlock: locking when same thread already holds lock",
    ],
    functionName: "mutexSim",
    starterCode: `function mutexSim(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ thread: 0, op: "lock" }, { thread: 0, op: "write", val: 5 }, { thread: 0, op: "unlock" }]], expected: { value: 5, deadlocks: 0 }, label: "basic lock" },
      { input: [[{ thread: 0, op: "lock" }, { thread: 0, op: "lock" }]], expected: { value: 0, deadlocks: 1 }, label: "deadlock" },
      { input: [[{ thread: 0, op: "lock" }, { thread: 0, op: "write", val: 10 }, { thread: 0, op: "unlock" }, { thread: 1, op: "lock" }, { thread: 1, op: "write", val: 20 }, { thread: 1, op: "unlock" }]], expected: { value: 20, deadlocks: 0 }, label: "two threads" },
      { input: [[]], expected: { value: 0, deadlocks: 0 }, label: "no ops" },
    ],
    solution: `function mutexSim(operations) {
  let value = 0;
  let lockedBy = null;
  let deadlocks = 0;
  for (const { thread, op, val } of operations) {
    if (op === "lock") {
      if (lockedBy === thread) deadlocks++;
      else lockedBy = thread;
    } else if (op === "unlock") {
      if (lockedBy === thread) lockedBy = null;
    } else if (op === "write") {
      if (lockedBy === thread) value = val;
    }
  }
  return { value, deadlocks };
}`,
  },
  {
    id: "rust-rwlock",
    title: "Rust RwLock (Read-Write Lock)",
    difficulty: "17-master-high",
    category: "Rust",
    description:
      "Rust's `RwLock<T>` allows multiple readers OR one writer:\n\n```rust\nuse std::sync::RwLock;\n\nlet lock = RwLock::new(5);\n\n// Multiple readers simultaneously:\n{\n    let r1 = lock.read().unwrap();\n    let r2 = lock.read().unwrap();\n    println!(\"{} {}\", r1, r2);  // both can read\n}\n\n// Single writer:\n{\n    let mut w = lock.write().unwrap();\n    *w += 1;\n}  // lock released here\n```\n\nSimulate an RwLock: track concurrent readers and exclusive writers.",
    examples: [
      'rwLockSim([\"read\",\"read\",\"write\"]) => [\"ok\",\"ok\",\"blocked\"]',
    ],
    constraints: [
      "Multiple reads OK, write blocks if any reader active, read blocks if writer active",
      "release_read and release_write free the lock",
    ],
    functionName: "rwLockSim",
    starterCode: `function rwLockSim(ops) {\n  // Your code here\n}`,
    testCases: [
      { input: [["read", "read"]], expected: ["ok", "ok"], label: "multiple readers" },
      { input: [["write"]], expected: ["ok"], label: "single writer" },
      { input: [["read", "write"]], expected: ["ok", "blocked"], label: "read blocks write" },
      { input: [["write", "read"]], expected: ["ok", "blocked"], label: "write blocks read" },
      { input: [["read", "release_read", "write"]], expected: ["ok", "ok", "ok"], label: "release then write" },
    ],
    solution: `function rwLockSim(ops) {
  let readers = 0;
  let writing = false;
  const results = [];
  for (const op of ops) {
    if (op === "read") {
      if (writing) results.push("blocked");
      else { readers++; results.push("ok"); }
    } else if (op === "write") {
      if (readers > 0 || writing) results.push("blocked");
      else { writing = true; results.push("ok"); }
    } else if (op === "release_read") {
      if (readers > 0) readers--;
      results.push("ok");
    } else if (op === "release_write") {
      writing = false;
      results.push("ok");
    }
  }
  return results;
}`,
  },

  // ── Level 18 ──
  {
    id: "rust-async-basics",
    title: "Rust Async/Await Basics",
    difficulty: "18-grandmaster",
    category: "Rust",
    description:
      "Rust has async/await for asynchronous programming:\n\n```rust\nasync fn fetch_data(url: &str) -> Result<String, Error> {\n    let response = reqwest::get(url).await?;\n    let body = response.text().await?;\n    Ok(body)\n}\n\n// Futures are lazy — they don't run until polled:\nlet future = fetch_data(\"http://example.com\");  // nothing happens yet\nlet result = future.await;  // NOW it runs\n\n// Runtime needed (tokio, async-std):\n#[tokio::main]\nasync fn main() {\n    let result = fetch_data(\"...\").await;\n}\n\n// Join multiple futures:\nlet (r1, r2) = tokio::join!(fetch_data(\"url1\"), fetch_data(\"url2\"));\n```\n\nSimulate an async task scheduler: given tasks with durations, determine which tasks complete by a given time. Tasks run concurrently.",
    examples: [
      'asyncSchedule([{name:\"A\",duration:3},{name:\"B\",duration:5}], 4) => [\"A\"]',
    ],
    constraints: [
      "All tasks start at time 0",
      "Return names of completed tasks sorted alphabetically",
    ],
    functionName: "asyncSchedule",
    starterCode: `function asyncSchedule(tasks, deadline) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ name: "A", duration: 3 }, { name: "B", duration: 5 }], 4], expected: ["A"], label: "one completes" },
      { input: [[{ name: "A", duration: 2 }, { name: "B", duration: 2 }], 2], expected: ["A", "B"], label: "both complete" },
      { input: [[{ name: "A", duration: 10 }], 5], expected: [], label: "none complete" },
      { input: [[], 10], expected: [], label: "no tasks" },
      { input: [[{ name: "C", duration: 1 }, { name: "A", duration: 3 }, { name: "B", duration: 2 }], 3], expected: ["A", "B", "C"], label: "all complete sorted" },
    ],
    solution: `function asyncSchedule(tasks, deadline) {
  return tasks
    .filter(t => t.duration <= deadline)
    .map(t => t.name)
    .sort();
}`,
  },
  {
    id: "rust-futures",
    title: "Rust Future Combinators",
    difficulty: "18-grandmaster",
    category: "Rust",
    description:
      "Rust futures can be combined like Promises:\n\n```rust\nuse futures::future;\n\n// select — first to complete wins:\nlet result = future::select(future1, future2).await;\n\n// join — wait for all:\nlet (r1, r2, r3) = future::join3(f1, f2, f3).await;\n\n// try_join — like join but short-circuits on first error:\nlet result = future::try_join(f1, f2).await;\n\n// Custom combinator:\nasync fn with_timeout<F: Future>(future: F, ms: u64) -> Option<F::Output> {\n    tokio::select! {\n        result = future => Some(result),\n        _ = tokio::time::sleep(Duration::from_millis(ms)) => None,\n    }\n}\n```\n\nSimulate future combinators: given tasks with durations and a combinator type, compute the result.",
    examples: [
      'futureCombinator([{val:\"A\",time:3},{val:\"B\",time:1}], \"select\") => \"B\"',
    ],
    constraints: [
      "select: return value of first to complete (shortest time)",
      "join: return all values sorted by completion time",
      "race: like select",
    ],
    functionName: "futureCombinator",
    starterCode: `function futureCombinator(tasks, combinator) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ val: "A", time: 3 }, { val: "B", time: 1 }], "select"], expected: "B", label: "select fastest" },
      { input: [[{ val: "A", time: 3 }, { val: "B", time: 1 }], "join"], expected: ["B", "A"], label: "join all" },
      { input: [[{ val: "X", time: 5 }], "select"], expected: "X", label: "single task select" },
      { input: [[{ val: "A", time: 1 }, { val: "B", time: 1 }], "join"], expected: ["A", "B"], label: "same time join" },
    ],
    solution: `function futureCombinator(tasks, combinator) {
  const sorted = [...tasks].sort((a, b) => a.time - b.time || tasks.indexOf(a) - tasks.indexOf(b));
  if (combinator === "select" || combinator === "race") return sorted[0].val;
  if (combinator === "join") return sorted.map(t => t.val);
}`,
  },
  {
    id: "rust-stream",
    title: "Rust Streams (Async Iterators)",
    difficulty: "18-grandmaster",
    category: "Rust",
    description:
      "Rust streams are the async equivalent of iterators:\n\n```rust\nuse futures::stream::{self, StreamExt};\n\n// Create a stream:\nlet stream = stream::iter(vec![1, 2, 3, 4, 5]);\n\n// Process with async combinators:\nlet results: Vec<i32> = stream\n    .filter(|&x| async move { x % 2 == 0 })\n    .map(|x| async move { x * 10 })\n    .buffered(2)  // process 2 items concurrently\n    .collect()\n    .await;  // [20, 40]\n\n// Stream from channel:\nlet (tx, rx) = mpsc::channel(32);\nlet stream = ReceiverStream::new(rx);\n```\n\nSimulate a stream processor: given a sequence of values and a buffer size, process them in chunks.",
    examples: [
      'streamProcess([1,2,3,4,5], 2, \"sum\") => [3,7,5]',
    ],
    constraints: [
      "Split into chunks of buffer_size",
      "Apply operation to each chunk",
      "Last chunk may be smaller",
    ],
    functionName: "streamProcess",
    starterCode: `function streamProcess(values, bufferSize, operation) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2, "sum"], expected: [3, 7, 5], label: "sum chunks of 2" },
      { input: [[1, 2, 3, 4], 2, "max"], expected: [2, 4], label: "max chunks of 2" },
      { input: [[5, 1, 3], 1, "sum"], expected: [5, 1, 3], label: "chunks of 1" },
      { input: [[1, 2, 3], 5, "sum"], expected: [6], label: "one big chunk" },
      { input: [[], 3, "sum"], expected: [], label: "empty stream" },
    ],
    solution: `function streamProcess(values, bufferSize, operation) {
  const results = [];
  for (let i = 0; i < values.length; i += bufferSize) {
    const chunk = values.slice(i, i + bufferSize);
    if (operation === "sum") results.push(chunk.reduce((a, b) => a + b, 0));
    else if (operation === "max") results.push(Math.max(...chunk));
  }
  return results;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: Unsafe, FFI, Macros, Advanced Types
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "rust-unsafe",
    title: "Rust Unsafe Superpowers",
    difficulty: "19-legendary",
    category: "Rust",
    description:
      "Rust's `unsafe` keyword unlocks five superpowers:\n\n```rust\nunsafe {\n    // 1. Dereference raw pointers:\n    let r = &mut x as *mut i32;\n    *r = 42;\n\n    // 2. Call unsafe functions:\n    dangerous_function();\n\n    // 3. Access mutable statics:\n    static mut COUNTER: u32 = 0;\n    COUNTER += 1;\n\n    // 4. Implement unsafe traits:\n    unsafe trait Scary { ... }\n    unsafe impl Scary for MyType { ... }\n\n    // 5. Access union fields:\n    union MyUnion { i: i32, f: f32 }\n    let u = MyUnion { i: 42 };\n    let val = u.f;  // reinterpret bits\n}\n```\n\n`unsafe` doesn't turn off the borrow checker — it just allows these extra operations.\n\nSimulate raw pointer arithmetic: given a \"memory\" array and a pointer (index), perform pointer operations (deref, offset, write).",
    examples: [
      'ptrOps([10,20,30], 0, [[\"deref\"]]) => [10]',
      'ptrOps([10,20,30], 0, [[\"offset\",2],[\"deref\"]]) => [30]',
    ],
    constraints: [
      "Operations: deref (read at pointer), offset (move pointer), write (write at pointer)",
      "Return results of all deref operations",
    ],
    functionName: "ptrOps",
    starterCode: `function ptrOps(memory, ptr, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 20, 30], 0, [["deref"]]], expected: [10], label: "deref at 0" },
      { input: [[10, 20, 30], 0, [["offset", 2], ["deref"]]], expected: [30], label: "offset then deref" },
      { input: [[10, 20, 30], 1, [["write", 99], ["deref"]]], expected: [99], label: "write then deref" },
      { input: [[1, 2, 3, 4], 0, [["deref"], ["offset", 1], ["deref"], ["offset", 1], ["deref"]]], expected: [1, 2, 3], label: "walk through" },
    ],
    solution: `function ptrOps(memory, ptr, operations) {
  const mem = [...memory];
  let p = ptr;
  const results = [];
  for (const op of operations) {
    if (op[0] === "deref") results.push(mem[p]);
    else if (op[0] === "offset") p += op[1];
    else if (op[0] === "write") mem[p] = op[1];
  }
  return results;
}`,
  },
  {
    id: "rust-ffi",
    title: "Rust FFI (Foreign Function Interface)",
    difficulty: "19-legendary",
    category: "Rust",
    description:
      "Rust can call C functions and expose Rust functions to C:\n\n```rust\n// Calling C from Rust:\nextern \"C\" {\n    fn abs(input: i32) -> i32;\n    fn strlen(s: *const c_char) -> usize;\n}\n\nlet result = unsafe { abs(-5) };  // must be unsafe\n\n// Exposing Rust to C:\n#[no_mangle]\npub extern \"C\" fn rust_add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\n// C-compatible types:\nuse std::ffi::{CStr, CString};\nlet c_string = CString::new(\"hello\").unwrap();\nlet ptr = c_string.as_ptr();  // *const c_char\n```\n\nSimulate FFI: implement a \"foreign function registry\" where you can register functions and call them by name, handling type conversion between \"C types\" and \"Rust types\".",
    examples: [
      'ffiCall({\"add\":[3,4]}, {\"add\":\"i32,i32->i32\"}) => {ok: 7}',
    ],
    constraints: [
      "Type signatures: 'i32,i32->i32' etc.",
      "Validate argument count matches signature",
    ],
    functionName: "ffiCall",
    starterCode: `function ffiCall(calls, signatures) {\n  // calls: {funcName: [args]}\n  // signatures: {funcName: \"argTypes->retType\"}\n  // Return results for each call\n}`,
    testCases: [
      { input: [{ add: [3, 4] }, { add: "i32,i32->i32" }], expected: { add: { ok: 7 } }, label: "add" },
      { input: [{ abs: [-5] }, { abs: "i32->i32" }], expected: { abs: { ok: 5 } }, label: "abs" },
      { input: [{ mul: [3, 4] }, { mul: "i32,i32->i32" }], expected: { mul: { ok: 12 } }, label: "mul" },
      { input: [{ add: [1, 2, 3] }, { add: "i32,i32->i32" }], expected: { add: { err: "wrong arg count" } }, label: "wrong args" },
    ],
    solution: `function ffiCall(calls, signatures) {
  const builtins = {
    add: (a, b) => a + b,
    abs: (a) => Math.abs(a),
    mul: (a, b) => a * b,
  };
  const result = {};
  for (const [name, args] of Object.entries(calls)) {
    const sig = signatures[name];
    const argTypes = sig.split("->")[0].split(",").filter(Boolean);
    if (args.length !== argTypes.length) {
      result[name] = { err: "wrong arg count" };
    } else if (builtins[name]) {
      result[name] = { ok: builtins[name](...args) };
    } else {
      result[name] = { err: "unknown function" };
    }
  }
  return result;
}`,
  },
  {
    id: "rust-macros",
    title: "Rust Macros",
    difficulty: "19-legendary",
    category: "Rust",
    description:
      "Rust macros generate code at compile time:\n\n```rust\n// Declarative macro (macro_rules!):\nmacro_rules! vec {\n    ( $( $x:expr ),* ) => {\n        {\n            let mut temp_vec = Vec::new();\n            $( temp_vec.push($x); )*\n            temp_vec\n        }\n    };\n}\nlet v = vec![1, 2, 3];\n\n// Common macros:\nprintln!(\"Hello, {}!\", name);   // format + print + newline\nformat!(\"x = {}\", x);           // format to String\nassert_eq!(a, b);               // panic if not equal\ntodo!();                         // placeholder, panics\nunimplemented!();                // like todo!\ndbg!(expression);               // debug print + return value\n```\n\nImplement a simple template macro system: given a template string with `{}` placeholders and arguments, produce the formatted output.",
    examples: [
      'rustFormat(\"Hello, {}! You are {} years old.\", [\"Alice\", 30]) => \"Hello, Alice! You are 30 years old.\"',
    ],
    constraints: [
      "Replace {} placeholders left to right with arguments",
      "Extra args are ignored, missing args leave {} as-is",
    ],
    functionName: "rustFormat",
    starterCode: `function rustFormat(template, args) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello, {}!", ["World"]], expected: "Hello, World!", label: "simple" },
      { input: ["{} + {} = {}", [1, 2, 3]], expected: "1 + 2 = 3", label: "multiple" },
      { input: ["No placeholders", [1]], expected: "No placeholders", label: "no placeholders" },
      { input: ["{} and {}", ["only"]], expected: "only and {}", label: "missing arg" },
      { input: ["{}{}{}", ["a", "b", "c"]], expected: "abc", label: "adjacent" },
    ],
    solution: `function rustFormat(template, args) {
  let i = 0;
  return template.replace(/\\{\\}/g, () => i < args.length ? String(args[i++]) : "{}");
}`,
  },

  // ── Level 20 ──
  {
    id: "rust-phantom-data",
    title: "Rust PhantomData and Zero-Sized Types",
    difficulty: "20-impossible",
    category: "Rust",
    description:
      "Rust has zero-sized types (ZSTs) and `PhantomData<T>` for compile-time type tracking:\n\n```rust\nuse std::marker::PhantomData;\n\n// Type-state pattern using PhantomData:\nstruct Locked;\nstruct Unlocked;\n\nstruct Door<State> {\n    _state: PhantomData<State>,\n}\n\nimpl Door<Locked> {\n    fn unlock(self) -> Door<Unlocked> {\n        Door { _state: PhantomData }\n    }\n}\n\nimpl Door<Unlocked> {\n    fn open(&self) { println!(\"Door opened!\"); }\n    fn lock(self) -> Door<Locked> {\n        Door { _state: PhantomData }\n    }\n}\n\n// Can only open an unlocked door:\nlet door: Door<Locked> = Door { _state: PhantomData };\n// door.open(); // COMPILE ERROR!\nlet door = door.unlock();\ndoor.open(); // OK!\n```\n\nImplement a type-state machine: given an initial state and transitions, validate that each transition is legal. Return whether the final sequence is valid.",
    examples: [
      'typeStateMachine(\"locked\", [\"unlock\",\"open\",\"close\",\"lock\"]) => true',
    ],
    constraints: [
      "States: locked, unlocked, open",
      "Transitions: locked->unlock->unlocked, unlocked->open->open, open->close->unlocked, unlocked->lock->locked",
    ],
    functionName: "typeStateMachine",
    starterCode: `function typeStateMachine(initial, transitions) {\n  // Your code here\n}`,
    testCases: [
      { input: ["locked", ["unlock", "open", "close", "lock"]], expected: true, label: "full cycle" },
      { input: ["locked", ["open"]], expected: false, label: "can't open locked" },
      { input: ["unlocked", ["lock"]], expected: true, label: "lock unlocked" },
      { input: ["locked", []], expected: true, label: "no transitions" },
      { input: ["open", ["close", "lock"]], expected: true, label: "close and lock" },
      { input: ["unlocked", ["open", "open"]], expected: false, label: "can't open twice" },
    ],
    solution: `function typeStateMachine(initial, transitions) {
  const valid = {
    locked: { unlock: "unlocked" },
    unlocked: { open: "open", lock: "locked" },
    open: { close: "unlocked" },
  };
  let state = initial;
  for (const t of transitions) {
    if (!valid[state] || !valid[state][t]) return false;
    state = valid[state][t];
  }
  return true;
}`,
  },
  {
    id: "rust-type-level-nat",
    title: "Rust Type-Level Programming",
    difficulty: "20-impossible",
    category: "Rust",
    description:
      "Rust supports type-level programming — encoding values as types:\n\n```rust\n// Type-level natural numbers (Peano arithmetic):\nstruct Zero;\nstruct Succ<N>(PhantomData<N>);\n\ntype One = Succ<Zero>;\ntype Two = Succ<One>;\ntype Three = Succ<Two>;\n\ntrait Nat {\n    fn to_usize() -> usize;\n}\n\nimpl Nat for Zero {\n    fn to_usize() -> usize { 0 }\n}\n\nimpl<N: Nat> Nat for Succ<N> {\n    fn to_usize() -> usize { 1 + N::to_usize() }\n}\n\n// Fixed-size array at type level:\nstruct Array<T, N: Nat> {\n    data: Vec<T>,\n    _size: PhantomData<N>,\n}\n```\n\nImplement Peano arithmetic: convert between natural numbers and their Peano representation (nested structure), and implement addition.",
    examples: [
      'peanoToNum({succ:{succ:{zero:true}}}) => 2',
      'numToPeano(3) => {succ:{succ:{succ:{zero:true}}}}',
    ],
    constraints: [
      "Peano zero = {zero: true}",
      "Peano successor = {succ: <inner>}",
    ],
    functionName: "peanoAdd",
    starterCode: `function peanoAdd(a, b) {\n  // Add two Peano numbers and return the result as Peano\n}`,
    testCases: [
      { input: [{ zero: true }, { zero: true }], expected: { zero: true }, label: "0 + 0" },
      { input: [{ succ: { zero: true } }, { zero: true }], expected: { succ: { zero: true } }, label: "1 + 0" },
      { input: [{ succ: { zero: true } }, { succ: { zero: true } }], expected: { succ: { succ: { zero: true } } }, label: "1 + 1" },
      { input: [{ succ: { succ: { zero: true } } }, { succ: { zero: true } }], expected: { succ: { succ: { succ: { zero: true } } } }, label: "2 + 1" },
    ],
    solution: `function peanoAdd(a, b) {
  function toNum(p) {
    if (p.zero) return 0;
    return 1 + toNum(p.succ);
  }
  function toPeano(n) {
    if (n === 0) return { zero: true };
    return { succ: toPeano(n - 1) };
  }
  return toPeano(toNum(a) + toNum(b));
}`,
  },
  {
    id: "rust-borrow-checker-sim",
    title: "Rust Borrow Checker Simulator",
    difficulty: "20-impossible",
    category: "Rust",
    description:
      "Build a mini borrow checker! In Rust:\n\n```rust\n// Rule 1: Each value has one owner\n// Rule 2: One &mut OR any number of & (not both)\n// Rule 3: References must not outlive the referent\n// Rule 4: Can't use a value after it's been moved\n\nfn example() {\n    let mut s = String::from(\"hello\");  // s owns the String\n    let r1 = &s;           // immutable borrow\n    let r2 = &s;           // OK — multiple immutable\n    println!(\"{} {}\", r1, r2);\n    // r1, r2 no longer used after this point (NLL)\n    let r3 = &mut s;       // OK — previous borrows ended\n    r3.push_str(\" world\");\n}\n```\n\nImplement a borrow checker: given a sequence of operations on variables, determine if each operation is valid under Rust's ownership rules. Track lifetimes and report the first error.",
    examples: [
      'borrowCheck([\"let mut s\",\"let r1 = &s\",\"let r2 = &s\",\"drop r1\",\"drop r2\",\"let r3 = &mut s\"]) => {valid: true}',
    ],
    constraints: [
      "Operations: let [mut] <name>, let <name> = &<var>, let <name> = &mut <var>, drop <name>, use <name>, move <from> <to>",
      "Return {valid: true} or {valid: false, error: '...', line: n}",
    ],
    functionName: "borrowCheck",
    starterCode: `function borrowCheck(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [["let mut s", "let r1 = &s", "let r2 = &s", "drop r1", "drop r2", "let r3 = &mut s"]], expected: { valid: true }, label: "valid: immutable then mutable" },
      { input: [["let mut s", "let r1 = &s", "let r2 = &mut s"]], expected: { valid: false, error: "cannot borrow mutably while immutably borrowed", line: 2 }, label: "imm + mut conflict" },
      { input: [["let s", "let r = &mut s"]], expected: { valid: false, error: "cannot borrow immutable variable as mutable", line: 1 }, label: "mut borrow of immutable" },
      { input: [["let mut s", "move s t", "use s"]], expected: { valid: false, error: "use of moved value", line: 2 }, label: "use after move" },
    ],
    solution: `function borrowCheck(operations) {
  const vars = {};  // name -> {mutable, alive, moved, immBorrows: Set, mutBorrow: string|null}
  for (let i = 0; i < operations.length; i++) {
    const op = operations[i];
    const parts = op.split(" ");
    if (parts[0] === "let" && !parts.includes("=")) {
      const isMut = parts[1] === "mut";
      const name = isMut ? parts[2] : parts[1];
      vars[name] = { mutable: isMut, alive: true, moved: false, immBorrows: new Set(), mutBorrow: null };
    } else if (parts[0] === "let" && parts.includes("=")) {
      const name = parts[1];
      const eqIdx = parts.indexOf("=");
      const ref = parts[eqIdx + 1];
      if (ref.startsWith("&mut")) {
        const target = ref.slice(4) || parts[eqIdx + 2];
        if (!vars[target] || !vars[target].mutable) return { valid: false, error: "cannot borrow immutable variable as mutable", line: i };
        if (vars[target].immBorrows.size > 0) return { valid: false, error: "cannot borrow mutably while immutably borrowed", line: i };
        if (vars[target].mutBorrow) return { valid: false, error: "cannot borrow mutably twice", line: i };
        vars[target].mutBorrow = name;
        vars[name] = { mutable: true, alive: true, moved: false, immBorrows: new Set(), mutBorrow: null, borrowOf: target, borrowType: "mut" };
      } else if (ref.startsWith("&")) {
        const target = ref.slice(1) || parts[eqIdx + 2];
        if (vars[target] && vars[target].mutBorrow) return { valid: false, error: "cannot borrow immutably while mutably borrowed", line: i };
        if (vars[target]) vars[target].immBorrows.add(name);
        vars[name] = { mutable: false, alive: true, moved: false, immBorrows: new Set(), mutBorrow: null, borrowOf: target, borrowType: "imm" };
      }
    } else if (parts[0] === "drop") {
      const name = parts[1];
      if (vars[name] && vars[name].borrowOf) {
        const target = vars[name].borrowOf;
        if (vars[name].borrowType === "imm" && vars[target]) vars[target].immBorrows.delete(name);
        if (vars[name].borrowType === "mut" && vars[target]) vars[target].mutBorrow = null;
      }
      if (vars[name]) vars[name].alive = false;
    } else if (parts[0] === "use") {
      const name = parts[1];
      if (!vars[name] || vars[name].moved || !vars[name].alive) return { valid: false, error: "use of moved value", line: i };
    } else if (parts[0] === "move") {
      const from = parts[1], to = parts[2];
      if (vars[from]) vars[from].moved = true;
      vars[to] = { ...vars[from], moved: false };
    }
  }
  return { valid: true };
}`,
  },
  {
    id: "rust-proc-macro",
    title: "Rust Procedural Macro Simulation",
    difficulty: "20-impossible",
    category: "Rust",
    description:
      "Rust procedural macros transform token streams at compile time:\n\n```rust\n// Derive macro — auto-implements traits:\n#[derive(Debug, Clone, Serialize)]\nstruct User {\n    name: String,\n    age: u32,\n}\n\n// Attribute macro — modifies items:\n#[route(GET, \"/users\")]\nasync fn get_users() -> Vec<User> { ... }\n\n// Function-like macro:\nsql!(SELECT * FROM users WHERE age > 18)\n\n// How a derive macro works internally:\n#[proc_macro_derive(MyTrait)]\npub fn my_trait_derive(input: TokenStream) -> TokenStream {\n    let ast = syn::parse(input).unwrap();\n    // Generate impl block based on struct fields\n    let name = &ast.ident;\n    let gen = quote! {\n        impl MyTrait for #name {\n            fn describe(&self) -> String {\n                format!(\"I am a {}\", stringify!(#name))\n            }\n        }\n    };\n    gen.into()\n}\n```\n\nSimulate a derive macro: given a struct definition (as an object describing fields), generate the appropriate method implementations.",
    examples: [
      'deriveMacro({name:\"User\",fields:[{name:\"username\",type:\"String\"},{name:\"age\",type:\"u32\"}]}, \"Debug\") => \"User { username: ..., age: ... }\"',
    ],
    constraints: [
      "Support derives: Debug, Display, Default, PartialEq",
      "Debug: StructName { field1: val1, field2: val2 }",
      "Default: returns object with type-appropriate defaults",
    ],
    functionName: "deriveMacro",
    starterCode: `function deriveMacro(structDef, derive) {\n  // structDef: {name, fields: [{name, type}]}\n  // Return the derived implementation result\n}`,
    testCases: [
      { input: [{ name: "User", fields: [{ name: "username", type: "String" }, { name: "age", type: "u32" }] }, "Default"], expected: { username: "", age: 0 }, label: "derive Default" },
      { input: [{ name: "Point", fields: [{ name: "x", type: "f64" }, { name: "y", type: "f64" }] }, "Default"], expected: { x: 0, y: 0 }, label: "derive Default Point" },
      { input: [{ name: "Flags", fields: [{ name: "active", type: "bool" }] }, "Default"], expected: { active: false }, label: "derive Default bool" },
      { input: [{ name: "Empty", fields: [] }, "Default"], expected: {}, label: "derive Default empty" },
    ],
    solution: `function deriveMacro(structDef, derive) {
  if (derive === "Default") {
    const defaults = { String: "", u32: 0, i32: 0, f64: 0, bool: false, char: "" };
    const result = {};
    for (const field of structDef.fields) {
      result[field.name] = defaults[field.type] !== undefined ? defaults[field.type] : null;
    }
    return result;
  }
  return null;
}`,
  },

  // ══════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (filling to 80+)
  // ══════════════════════════════════════════════════════

  // ── Level 1 extra ──
  {
    id: "rust-expressions-vs-statements",
    title: "Rust Expressions vs Statements",
    difficulty: "1-beginner",
    category: "Rust",
    description:
      "In Rust, almost everything is an **expression** that returns a value. Statements (ending with `;`) return `()` (unit type):\n\n```rust\nlet x = 5;           // statement — returns ()\nlet y = { 3 + 4 };   // block expression — y = 7\nlet z = if true { 1 } else { 2 }; // if expression — z = 1\n\n// Semicolons matter!\nlet a = {\n    let x = 5;\n    x + 1     // no semicolon: block returns 6\n};\nlet b = {\n    let x = 5;\n    x + 1;    // semicolon: block returns () — ERROR if expecting i32!\n};\n```\n\nImplement a function that evaluates a series of 'let' bindings and a final expression, returning the result.",
    examples: [
      'evalBlock([["let x", 5], ["let y", 3], ["expr", "x+y"]]) => 8',
    ],
    constraints: [
      "Operations: ['let <name>', value] and ['expr', '<formula>']",
      "Formula is either a name, a number, or 'name+name' or 'name*name'",
    ],
    functionName: "evalBlock",
    starterCode: `function evalBlock(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[["let x", 5], ["let y", 3], ["expr", "x+y"]]], expected: 8, label: "add two vars" },
      { input: [[["let a", 10], ["expr", "a"]]], expected: 10, label: "single var" },
      { input: [[["let x", 4], ["let y", 5], ["expr", "x*y"]]], expected: 20, label: "multiply" },
      { input: [[["expr", "42"]]], expected: 42, label: "literal" },
    ],
    solution: `function evalBlock(operations) {
  const env = {};
  let result;
  for (const [op, val] of operations) {
    if (op.startsWith("let ")) {
      env[op.slice(4)] = val;
    } else if (op === "expr") {
      if (val.includes("+")) {
        const [a, b] = val.split("+");
        result = (env[a] ?? Number(a)) + (env[b] ?? Number(b));
      } else if (val.includes("*")) {
        const [a, b] = val.split("*");
        result = (env[a] ?? Number(a)) * (env[b] ?? Number(b));
      } else {
        result = env[val] ?? Number(val);
      }
    }
  }
  return result;
}`,
  },

  // ── Level 2 extra ──
  {
    id: "rust-string-indexing",
    title: "Rust String Indexing and UTF-8",
    difficulty: "2-novice",
    category: "Rust",
    description:
      "Rust strings are UTF-8 encoded. You **cannot** index directly because characters can be multi-byte:\n\n```rust\nlet s = String::from(\"hello\");\n// s[0];  // ERROR: String cannot be indexed by integer\n\n// Instead, use these methods:\ns.chars().nth(0);     // Some('h') — iterate over characters\ns.bytes().nth(0);     // Some(104) — raw bytes\n&s[0..1];             // \"h\" — byte-level slicing (panics if not char boundary!)\n\nlet emoji = \"Hello 🦀\";\nemoji.len();          // 10 (bytes, not chars!)\nemoji.chars().count(); // 7 (actual characters)\n```\n\nImplement a function that returns info about a string: byte length, char count, and nth character.",
    examples: [
      'stringIndex(\"hello\", 1) => {byteLen: 5, charCount: 5, nthChar: \"e\"}',
    ],
    constraints: [
      "If nth is out of bounds, nthChar should be null",
    ],
    functionName: "stringIndex",
    starterCode: `function stringIndex(s, n) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", 1], expected: { byteLen: 5, charCount: 5, nthChar: "e" }, label: "ascii string" },
      { input: ["", 0], expected: { byteLen: 0, charCount: 0, nthChar: null }, label: "empty string" },
      { input: ["abc", 5], expected: { byteLen: 3, charCount: 3, nthChar: null }, label: "out of bounds" },
      { input: ["rust", 0], expected: { byteLen: 4, charCount: 4, nthChar: "r" }, label: "first char" },
    ],
    solution: `function stringIndex(s, n) {
  const chars = [...s];
  return {
    byteLen: new TextEncoder().encode(s).length,
    charCount: chars.length,
    nthChar: n < chars.length ? chars[n] : null,
  };
}`,
  },

  // ── Level 3 extra ──
  {
    id: "rust-nested-match",
    title: "Rust Nested Match and or-patterns",
    difficulty: "3-basic",
    category: "Rust",
    description:
      "Rust's match can combine patterns with `|` (or):\n\n```rust\nlet x = 1;\nmatch x {\n    1 | 2 => println!(\"one or two\"),\n    3 => println!(\"three\"),\n    _ => println!(\"other\"),\n}\n\n// Nested matching:\nlet pair = (true, 42);\nmatch pair {\n    (true, n) if n > 0 => \"positive flag\",\n    (false, _) => \"flag off\",\n    _ => \"other\",\n}\n```\n\nImplement a function that classifies a (season, temperature) pair into a weather description.",
    examples: [
      'classifyWeather(\"summer\", 35) => \"hot summer\"',
    ],
    constraints: [
      "Seasons: spring, summer, fall, winter",
      "Temps: cold(<10), mild(10-25), hot(>25)",
    ],
    functionName: "classifyWeather",
    starterCode: `function classifyWeather(season, temp) {\n  // Your code here\n}`,
    testCases: [
      { input: ["summer", 35], expected: "hot summer", label: "hot summer" },
      { input: ["winter", -5], expected: "cold winter", label: "cold winter" },
      { input: ["spring", 15], expected: "mild spring", label: "mild spring" },
      { input: ["fall", 8], expected: "cold fall", label: "cold fall" },
      { input: ["summer", 20], expected: "mild summer", label: "mild summer" },
    ],
    solution: `function classifyWeather(season, temp) {
  const tempDesc = temp < 10 ? "cold" : temp <= 25 ? "mild" : "hot";
  return tempDesc + " " + season;
}`,
  },

  // ── Level 5 extra ──
  {
    id: "rust-ownership-quiz",
    title: "Rust Ownership Rules Quiz",
    difficulty: "5-elementary",
    category: "Rust",
    description:
      "Test your understanding of Rust's ownership rules. Given a sequence of Rust-like statements, determine if the code would compile:\n\n```rust\n// Rule 1: Each value has exactly one owner\n// Rule 2: When owner goes out of scope, value is dropped\n// Rule 3: Assignment moves ownership (for non-Copy types)\n\nlet s1 = String::from(\"hello\");\nlet s2 = s1;    // MOVE: s1 is invalid now\nlet s3 = s2;    // MOVE: s2 is invalid now\n// Only s3 is valid here\n\n// Copy types (i32, bool, f64, char) are copied, not moved:\nlet x = 5;\nlet y = x;      // COPY: both x and y are valid\n```\n\nGiven a list of assignments and reads, determine which reads are valid based on move semantics.",
    examples: [
      'ownershipQuiz([{op:\"assign\",from:\"literal\",to:\"s1\",copyType:false},{op:\"assign\",from:\"s1\",to:\"s2\",copyType:false},{op:\"read\",var:\"s1\"}]) => [false]',
    ],
    constraints: [
      "Copy types are not moved",
      "Return array of booleans for each read",
    ],
    functionName: "ownershipQuiz",
    starterCode: `function ownershipQuiz(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ op: "assign", from: "literal", to: "s1", copyType: false }, { op: "assign", from: "s1", to: "s2", copyType: false }, { op: "read", var: "s1" }]], expected: [false], label: "read after move" },
      { input: [[{ op: "assign", from: "literal", to: "x", copyType: true }, { op: "assign", from: "x", to: "y", copyType: true }, { op: "read", var: "x" }]], expected: [true], label: "copy type" },
      { input: [[{ op: "assign", from: "literal", to: "a", copyType: false }, { op: "read", var: "a" }]], expected: [true], label: "simple read" },
      { input: [[{ op: "assign", from: "literal", to: "s", copyType: false }, { op: "assign", from: "s", to: "t", copyType: false }, { op: "read", var: "t" }, { op: "read", var: "s" }]], expected: [true, false], label: "new owner valid" },
    ],
    solution: `function ownershipQuiz(operations) {
  const valid = new Set();
  const results = [];
  for (const op of operations) {
    if (op.op === "assign") {
      if (op.from === "literal") {
        valid.add(op.to);
      } else {
        if (!op.copyType) valid.delete(op.from);
        valid.add(op.to);
      }
    } else if (op.op === "read") {
      results.push(valid.has(op.var));
    }
  }
  return results;
}`,
  },

  // ── Level 6 extra ──
  {
    id: "rust-string-methods",
    title: "Rust String Methods",
    difficulty: "6-intermediate-low",
    category: "Rust",
    description:
      "Rust's String and &str have many useful methods:\n\n```rust\nlet s = String::from(\"  Hello, World!  \");\n\ns.trim();                // \"Hello, World!\"\ns.to_lowercase();        // \"  hello, world!  \"\ns.to_uppercase();        // \"  HELLO, WORLD!  \"\ns.contains(\"World\");     // true\ns.starts_with(\"  He\");   // true\ns.ends_with(\"!  \");      // true\ns.replace(\"World\", \"Rust\"); // \"  Hello, Rust!  \"\ns.split(\", \");           // iterator: [\"  Hello\", \"World!  \"]\ns.chars().count();       // 17\n\n// String building:\nlet mut s = String::new();\ns.push_str(\"Hello\");\ns.push(' ');\ns.push_str(\"World\");\n```\n\nImplement a string processing pipeline that applies operations in sequence.",
    examples: [
      'stringPipeline(\"  Hello World  \", [\"trim\", \"lower\"]) => \"hello world\"',
    ],
    constraints: [
      "Operations: trim, lower, upper, reverse",
    ],
    functionName: "stringPipeline",
    starterCode: `function stringPipeline(s, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: ["  Hello World  ", ["trim", "lower"]], expected: "hello world", label: "trim and lower" },
      { input: ["hello", ["upper"]], expected: "HELLO", label: "uppercase" },
      { input: ["abc", ["reverse"]], expected: "cba", label: "reverse" },
      { input: ["  Test  ", ["trim", "upper", "reverse"]], expected: "TSET", label: "chain three" },
      { input: ["rust", []], expected: "rust", label: "no ops" },
    ],
    solution: `function stringPipeline(s, operations) {
  let result = s;
  for (const op of operations) {
    if (op === "trim") result = result.trim();
    else if (op === "lower") result = result.toLowerCase();
    else if (op === "upper") result = result.toUpperCase();
    else if (op === "reverse") result = [...result].reverse().join("");
  }
  return result;
}`,
  },

  // ── Level 8 extra ──
  {
    id: "rust-associated-types",
    title: "Rust Associated Types in Traits",
    difficulty: "8-intermediate-high",
    category: "Rust",
    description:
      "Rust traits can have **associated types** — placeholder types that implementors define:\n\n```rust\ntrait Iterator {\n    type Item;  // associated type\n    fn next(&mut self) -> Option<Self::Item>;\n}\n\nstruct Counter { count: u32 }\n\nimpl Iterator for Counter {\n    type Item = u32;  // Counter yields u32 values\n    fn next(&mut self) -> Option<u32> {\n        self.count += 1;\n        if self.count <= 5 { Some(self.count) } else { None }\n    }\n}\n\n// vs generics: trait Container<T> — could have many impls for same type\n// Associated type: trait Container { type Item; } — exactly one impl per type\n```\n\nImplement a custom iterator: given a start, end, and step, produce the sequence of values.",
    examples: [
      'customRange(0, 10, 3) => [0, 3, 6, 9]',
    ],
    constraints: [
      "Include start, exclude values >= end",
      "step > 0",
    ],
    functionName: "customRange",
    starterCode: `function customRange(start, end, step) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, 10, 3], expected: [0, 3, 6, 9], label: "step 3" },
      { input: [1, 5, 1], expected: [1, 2, 3, 4], label: "step 1" },
      { input: [0, 0, 1], expected: [], label: "empty range" },
      { input: [5, 20, 5], expected: [5, 10, 15], label: "step 5" },
      { input: [0, 1, 1], expected: [0], label: "single element" },
    ],
    solution: `function customRange(start, end, step) {
  const result = [];
  for (let i = start; i < end; i += step) {
    result.push(i);
  }
  return result;
}`,
  },

  // ── Level 10 extra ──
  {
    id: "rust-error-chain",
    title: "Rust Error Chaining with thiserror",
    difficulty: "10-advanced",
    category: "Rust",
    description:
      "Rust error handling often uses crates like `thiserror` or `anyhow` for ergonomic error types:\n\n```rust\nuse thiserror::Error;\n\n#[derive(Error, Debug)]\nenum AppError {\n    #[error(\"IO error: {0}\")]\n    Io(#[from] std::io::Error),\n    \n    #[error(\"Parse error: {0}\")]\n    Parse(#[from] std::num::ParseIntError),\n    \n    #[error(\"Validation failed: {msg}\")]\n    Validation { msg: String },\n}\n\nfn process(input: &str) -> Result<i32, AppError> {\n    let n: i32 = input.parse()?;  // ParseIntError -> AppError::Parse\n    if n < 0 { return Err(AppError::Validation { msg: \"negative\".into() }); }\n    Ok(n * 2)\n}\n```\n\nImplement an error chain: given a sequence of operations that can each fail with different error types, collect and format the error chain.",
    examples: [
      'errorChain([{op:\"parse\",input:\"abc\"}]) => {err: \"ParseError: invalid input \\\"abc\\\"\"}',
    ],
    constraints: [
      "Operations: parse (string to number), validate (range check), transform (double)",
      "Return {ok: result} or {err: 'ErrorType: message'}",
    ],
    functionName: "errorChain",
    starterCode: `function errorChain(operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ op: "parse", input: "42" }, { op: "validate", min: 0, max: 100 }, { op: "transform" }]], expected: { ok: 84 }, label: "success" },
      { input: [[{ op: "parse", input: "abc" }]], expected: { err: "ParseError: invalid input" }, label: "parse error" },
      { input: [[{ op: "parse", input: "50" }, { op: "validate", min: 0, max: 10 }]], expected: { err: "ValidationError: out of range" }, label: "validation error" },
      { input: [[{ op: "parse", input: "5" }, { op: "transform" }]], expected: { ok: 10 }, label: "parse and transform" },
    ],
    solution: `function errorChain(operations) {
  let value = null;
  for (const op of operations) {
    if (op.op === "parse") {
      const n = Number(op.input);
      if (isNaN(n)) return { err: "ParseError: invalid input" };
      value = n;
    } else if (op.op === "validate") {
      if (value < op.min || value > op.max) return { err: "ValidationError: out of range" };
    } else if (op.op === "transform") {
      value = value * 2;
    }
  }
  return { ok: value };
}`,
  },

  // ── Level 12 extra ──
  {
    id: "rust-enumerate-zip",
    title: "Rust enumerate and zip Iterators",
    difficulty: "12-expert-low",
    category: "Rust",
    description:
      "Rust iterators have powerful combinators for pairing data:\n\n```rust\n// enumerate adds indices:\nlet v = vec![\"a\", \"b\", \"c\"];\nfor (i, val) in v.iter().enumerate() {\n    println!(\"{}: {}\", i, val);  // 0: a, 1: b, 2: c\n}\n\n// zip pairs two iterators:\nlet names = vec![\"Alice\", \"Bob\"];\nlet scores = vec![90, 85];\nlet combined: Vec<_> = names.iter()\n    .zip(scores.iter())\n    .collect();  // [(\"Alice\", 90), (\"Bob\", 85)]\n\n// unzip does the reverse:\nlet (names, scores): (Vec<_>, Vec<_>) = vec![(\"Alice\", 90), (\"Bob\", 85)]\n    .into_iter()\n    .unzip();\n```\n\nImplement `enumerate` (add indices) and `unzip` (split pairs into two arrays).",
    examples: [
      'rustEnumerate([\"a\",\"b\",\"c\"]) => [[0,\"a\"],[1,\"b\"],[2,\"c\"]]',
    ],
    constraints: [
      "enumerate returns array of [index, value] pairs",
    ],
    functionName: "rustEnumerate",
    starterCode: `function rustEnumerate(arr) {\n  // Your code here\n}`,
    testCases: [
      { input: [["a", "b", "c"]], expected: [[0, "a"], [1, "b"], [2, "c"]], label: "strings" },
      { input: [[10, 20, 30]], expected: [[0, 10], [1, 20], [2, 30]], label: "numbers" },
      { input: [[]], expected: [], label: "empty" },
      { input: [["only"]], expected: [[0, "only"]], label: "single element" },
    ],
    solution: `function rustEnumerate(arr) {
  return arr.map((val, i) => [i, val]);
}`,
  },

  // ── Level 14 extra ──
  {
    id: "rust-from-into",
    title: "Rust From and Into Traits",
    difficulty: "14-expert-high",
    category: "Rust",
    description:
      "Rust's `From` and `Into` traits handle type conversions:\n\n```rust\n// From — how to create this type from another:\nimpl From<i32> for Color {\n    fn from(val: i32) -> Color {\n        Color {\n            r: ((val >> 16) & 0xFF) as u8,\n            g: ((val >> 8) & 0xFF) as u8,\n            b: (val & 0xFF) as u8,\n        }\n    }\n}\n\nlet color = Color::from(0xFF8800);  // explicit\nlet color: Color = 0xFF8800.into(); // Into is auto-implemented when From exists\n\n// From<&str> for String is why this works:\nlet s: String = String::from(\"hello\");\nlet s: String = \"hello\".into();\n```\n\nImplement conversions between color representations: hex integer, RGB object, and CSS string.",
    examples: [
      'colorConvert(0xFF0000, \"rgb\") => {r: 255, g: 0, b: 0}',
      'colorConvert({r:255,g:0,b:0}, \"hex\") => 16711680',
    ],
    constraints: [
      "Formats: 'hex' (integer), 'rgb' ({r,g,b}), 'css' ('#RRGGBB')",
    ],
    functionName: "colorConvert",
    starterCode: `function colorConvert(color, toFormat) {\n  // Your code here\n}`,
    testCases: [
      { input: [16711680, "rgb"], expected: { r: 255, g: 0, b: 0 }, label: "hex int to RGB" },
      { input: [{ r: 255, g: 0, b: 0 }, "hex"], expected: 16711680, label: "RGB to hex int" },
      { input: [{ r: 0, g: 255, b: 0 }, "css"], expected: "#00FF00", label: "RGB to CSS" },
      { input: [255, "rgb"], expected: { r: 0, g: 0, b: 255 }, label: "blue hex to RGB" },
    ],
    solution: `function colorConvert(color, toFormat) {
  let r, g, b;
  if (typeof color === "number") {
    r = (color >> 16) & 0xFF;
    g = (color >> 8) & 0xFF;
    b = color & 0xFF;
  } else {
    r = color.r; g = color.g; b = color.b;
  }
  if (toFormat === "rgb") return { r, g, b };
  if (toFormat === "hex") return (r << 16) | (g << 8) | b;
  if (toFormat === "css") return "#" + [r, g, b].map(c => c.toString(16).padStart(2, "0").toUpperCase()).join("");
}`,
  },

  // ── Level 16 extra ──
  {
    id: "rust-cell",
    title: "Rust Cell for Copy Types",
    difficulty: "16-master",
    category: "Rust",
    description:
      "Rust's `Cell<T>` provides interior mutability for Copy types without runtime borrow checking:\n\n```rust\nuse std::cell::Cell;\n\nstruct Counter {\n    count: Cell<i32>,  // can mutate even with &self\n}\n\nimpl Counter {\n    fn increment(&self) {  // note: &self, not &mut self!\n        self.count.set(self.count.get() + 1);\n    }\n    fn get(&self) -> i32 {\n        self.count.get()\n    }\n}\n\nlet c = Counter { count: Cell::new(0) };\nc.increment();  // works even though c is not mut!\nc.increment();\nassert_eq!(c.get(), 2);\n```\n\n`Cell` only works for Copy types (no references). Unlike `RefCell`, it never panics.\n\nSimulate a struct with Cell fields: implement get/set operations that work without mutability.",
    examples: [
      'cellOps(0, [[\"set\", 5], [\"get\"], [\"set\", 10], [\"get\"]]) => [5, 10]',
    ],
    constraints: [
      "get returns current value, set updates it",
      "Return array of values from all get operations",
    ],
    functionName: "cellOps",
    starterCode: `function cellOps(initial, operations) {\n  // Your code here\n}`,
    testCases: [
      { input: [0, [["set", 5], ["get", 0], ["set", 10], ["get", 0]]], expected: [5, 10], label: "set and get" },
      { input: [42, [["get", 0]]], expected: [42], label: "initial value" },
      { input: [0, [["set", 1], ["set", 2], ["set", 3], ["get", 0]]], expected: [3], label: "multiple sets" },
      { input: [0, []], expected: [], label: "no operations" },
    ],
    solution: `function cellOps(initial, operations) {
  let value = initial;
  const results = [];
  for (const [op, val] of operations) {
    if (op === "set") value = val;
    else if (op === "get") results.push(value);
  }
  return results;
}`,
  },

  // ── Level 18 extra ──
  {
    id: "rust-pin",
    title: "Rust Pin and Unpin",
    difficulty: "18-grandmaster",
    category: "Rust",
    description:
      "Rust's `Pin<P>` guarantees a value won't be moved in memory. This is crucial for self-referential types like async futures:\n\n```rust\nuse std::pin::Pin;\nuse std::future::Future;\n\n// Async functions return impl Future, which may be self-referential.\n// Pin ensures the future stays at its memory address.\n\nfn spawn_task(future: Pin<Box<dyn Future<Output = ()>>>) {\n    // future is guaranteed not to move\n}\n\n// Most types implement Unpin (moving is OK).\n// Self-referential types are !Unpin (must be pinned).\n\n// pin! macro (Rust 1.68+):\nlet future = std::pin::pin!(async {\n    some_async_fn().await;\n});\n```\n\nSimulate a task pinning system: tasks can be pinned (fixed position) or unpinned (movable). Implement reorder operations that only move unpinned tasks.",
    examples: [
      'pinSim([\"A\",\"B\",\"C\"], [\"pin A\"], \"reverse\") => [\"C\",\"B\",\"A\"]  // A stays if possible',
    ],
    constraints: [
      "pin <name>: mark task as pinned (cannot be moved)",
      "reverse: reverse order of unpinned tasks only, pinned stay in place",
    ],
    functionName: "pinSim",
    starterCode: `function pinSim(tasks, pinOps, action) {\n  // Your code here\n}`,
    testCases: [
      { input: [["A", "B", "C"], [], "reverse"], expected: ["C", "B", "A"], label: "all unpinned reverse" },
      { input: [["A", "B", "C"], ["pin B"], "reverse"], expected: ["C", "B", "A"], label: "B pinned at 1" },
      { input: [["A", "B", "C", "D"], ["pin A", "pin C"], "reverse"], expected: ["A", "D", "C", "B"], label: "A and C pinned" },
      { input: [["X"], [], "reverse"], expected: ["X"], label: "single element" },
    ],
    solution: `function pinSim(tasks, pinOps, action) {
  const pinned = new Set(pinOps.map(op => op.split(" ")[1]));
  if (action === "reverse") {
    const result = [...tasks];
    const unpinnedIndices = [];
    const unpinnedValues = [];
    for (let i = 0; i < result.length; i++) {
      if (!pinned.has(result[i])) {
        unpinnedIndices.push(i);
        unpinnedValues.push(result[i]);
      }
    }
    unpinnedValues.reverse();
    for (let i = 0; i < unpinnedIndices.length; i++) {
      result[unpinnedIndices[i]] = unpinnedValues[i];
    }
    return result;
  }
  return tasks;
}`,
  },
];
