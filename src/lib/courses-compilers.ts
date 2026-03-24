import type { Challenge } from "./challenges";

export const compilerChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════
  // LEVEL 1-2: Tokenizer Basics
  // ══════════════════════════════════════════════════════

  // ── Level 1 ──
  {
    id: "comp-split-tokens",
    title: "Split Input Into Tokens",
    difficulty: "1-beginner",
    category: "Compilers",
    description:
      "Given a string of space-separated words, split it into an array of token strings. This is the simplest form of tokenization: breaking input into meaningful chunks by whitespace.",
    examples: [
      'splitTokens("let x = 5") => ["let", "x", "=", "5"]',
      'splitTokens("hello world") => ["hello", "world"]',
    ],
    constraints: [
      "Split on one or more whitespace characters",
      "Do not include empty strings in the result",
    ],
    functionName: "splitTokens",
    starterCode: `function splitTokens(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["let x = 5"], expected: ["let", "x", "=", "5"], label: "simple assignment" },
      { input: ["hello world"], expected: ["hello", "world"], label: "two words" },
      { input: ["  extra   spaces  "], expected: ["extra", "spaces"], label: "extra whitespace" },
      { input: [""], expected: [], label: "empty string" },
      { input: ["single"], expected: ["single"], label: "single token" },
    ],
    solution: `function splitTokens(input) {
  return input.trim().split(/\\s+/).filter(t => t.length > 0);
}`,
  },
  {
    id: "comp-count-tokens",
    title: "Count Tokens in Expression",
    difficulty: "1-beginner",
    category: "Compilers",
    description:
      "Given a simple arithmetic expression string like '3 + 4 * 2', count how many tokens it contains. Tokens are separated by whitespace.",
    examples: [
      'countTokens("3 + 4") => 3',
      'countTokens("10 * 2 + 1") => 5',
    ],
    constraints: [
      "Tokens are separated by whitespace",
      "Return 0 for empty string",
    ],
    functionName: "countTokens",
    starterCode: `function countTokens(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["3 + 4"], expected: 3, label: "simple addition" },
      { input: ["10 * 2 + 1"], expected: 5, label: "longer expression" },
      { input: ["42"], expected: 1, label: "single number" },
      { input: [""], expected: 0, label: "empty string" },
      { input: ["a + b - c * d"], expected: 7, label: "variable expression" },
    ],
    solution: `function countTokens(expr) {
  if (expr.trim() === '') return 0;
  return expr.trim().split(/\\s+/).length;
}`,
  },
  {
    id: "comp-identify-numbers",
    title: "Identify Number Tokens",
    difficulty: "1-beginner",
    category: "Compilers",
    description:
      "Given an array of token strings, return an array of booleans indicating whether each token is a valid integer number (sequence of digits, optionally preceded by a minus sign for negative numbers).",
    examples: [
      'isNumber(["3", "+", "42", "x"]) => [true, false, true, false]',
      'isNumber(["-5", "10", "abc"]) => [true, true, false]',
    ],
    constraints: [
      "A number is one or more digits, optionally preceded by -",
      "'+' alone is not a number",
    ],
    functionName: "isNumber",
    starterCode: `function isNumber(tokens) {\n  // Your code here\n}`,
    testCases: [
      { input: [["3", "+", "42", "x"]], expected: [true, false, true, false], label: "mixed tokens" },
      { input: [["-5", "10", "abc"]], expected: [true, true, false], label: "negative number" },
      { input: [["0"]], expected: [true], label: "zero" },
      { input: [["", "123a"]], expected: [false, false], label: "invalid numbers" },
      { input: [["999", "-1", "+"]], expected: [true, true, false], label: "multiple numbers" },
    ],
    solution: `function isNumber(tokens) {
  return tokens.map(t => /^-?\\d+$/.test(t));
}`,
  },
  {
    id: "comp-classify-char",
    title: "Classify Characters",
    difficulty: "1-beginner",
    category: "Compilers",
    description:
      "Given a single character, classify it as one of: 'digit', 'letter', 'operator', 'whitespace', or 'unknown'. Operators are: + - * / = < > ! & |. Letters are a-z and A-Z.",
    examples: [
      "classifyChar('5') => 'digit'",
      "classifyChar('+') => 'operator'",
      "classifyChar('a') => 'letter'",
    ],
    constraints: [
      "Input is always a single character string",
      "Return exactly one of the five categories",
    ],
    functionName: "classifyChar",
    starterCode: `function classifyChar(ch) {\n  // Your code here\n}`,
    testCases: [
      { input: ["5"], expected: "digit", label: "digit" },
      { input: ["+"], expected: "operator", label: "plus operator" },
      { input: ["a"], expected: "letter", label: "lowercase letter" },
      { input: [" "], expected: "whitespace", label: "space" },
      { input: ["@"], expected: "unknown", label: "unknown char" },
      { input: ["Z"], expected: "letter", label: "uppercase letter" },
      { input: ["*"], expected: "operator", label: "multiply operator" },
      { input: ["\t"], expected: "whitespace", label: "tab" },
    ],
    solution: `function classifyChar(ch) {
  if (/\\d/.test(ch)) return 'digit';
  if (/[a-zA-Z]/.test(ch)) return 'letter';
  if ('+-*/=<>!&|'.includes(ch)) return 'operator';
  if (/\\s/.test(ch)) return 'whitespace';
  return 'unknown';
}`,
  },

  // ── Level 2 ──
  {
    id: "comp-token-types",
    title: "Identify Token Types",
    difficulty: "2-novice",
    category: "Compilers",
    description:
      "Given a token string, return its type: 'number' (digits), 'string' (enclosed in quotes), 'keyword' (if, else, while, for, return, let, const, function), 'operator' (+,-,*,/,=,==,!=,<,>,<=,>=), 'identifier' (starts with letter/underscore), or 'unknown'. Return an object {type, value}.",
    examples: [
      'tokenType("42") => {type:"number", value:"42"}',
      'tokenType("if") => {type:"keyword", value:"if"}',
      'tokenType("myVar") => {type:"identifier", value:"myVar"}',
    ],
    constraints: [
      "Keywords take priority over identifiers",
      "Strings are delimited by double quotes",
    ],
    functionName: "tokenType",
    starterCode: `function tokenType(token) {\n  // Your code here\n}`,
    testCases: [
      { input: ["42"], expected: { type: "number", value: "42" }, label: "number" },
      { input: ["if"], expected: { type: "keyword", value: "if" }, label: "keyword if" },
      { input: ["myVar"], expected: { type: "identifier", value: "myVar" }, label: "identifier" },
      { input: ["+"], expected: { type: "operator", value: "+" }, label: "operator" },
      { input: ['"hello"'], expected: { type: "string", value: '"hello"' }, label: "string literal" },
      { input: ["=="], expected: { type: "operator", value: "==" }, label: "equality operator" },
      { input: ["return"], expected: { type: "keyword", value: "return" }, label: "keyword return" },
      { input: ["_private"], expected: { type: "identifier", value: "_private" }, label: "underscore identifier" },
    ],
    solution: `function tokenType(token) {
  const keywords = ['if','else','while','for','return','let','const','function'];
  const operators = ['+','-','*','/','=','==','!=','<','>','<=','>='];
  if (/^\\d+$/.test(token)) return {type:'number', value:token};
  if (token.startsWith('"') && token.endsWith('"')) return {type:'string', value:token};
  if (keywords.includes(token)) return {type:'keyword', value:token};
  if (operators.includes(token)) return {type:'operator', value:token};
  if (/^[a-zA-Z_]\\w*$/.test(token)) return {type:'identifier', value:token};
  return {type:'unknown', value:token};
}`,
  },
  {
    id: "comp-tokenize-simple",
    title: "Simple Tokenizer",
    difficulty: "2-novice",
    category: "Compilers",
    description:
      "Build a simple tokenizer that scans a string character by character and produces an array of token objects. Handle: multi-digit numbers, single-character operators (+,-,*,/,(,)), and identifiers (letter sequences). Skip whitespace. Each token is {type, value}.",
    examples: [
      'tokenize("3 + 42") => [{type:"number",value:"3"},{type:"operator",value:"+"},{type:"number",value:"42"}]',
    ],
    constraints: [
      "Scan character by character",
      "Numbers can be multi-digit",
      "Identifiers are sequences of letters",
    ],
    functionName: "tokenize",
    starterCode: `function tokenize(input) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["3 + 42"],
        expected: [
          { type: "number", value: "3" },
          { type: "operator", value: "+" },
          { type: "number", value: "42" },
        ],
        label: "simple addition",
      },
      {
        input: ["x * 10"],
        expected: [
          { type: "identifier", value: "x" },
          { type: "operator", value: "*" },
          { type: "number", value: "10" },
        ],
        label: "variable times number",
      },
      {
        input: ["(1 + 2)"],
        expected: [
          { type: "operator", value: "(" },
          { type: "number", value: "1" },
          { type: "operator", value: "+" },
          { type: "number", value: "2" },
          { type: "operator", value: ")" },
        ],
        label: "parenthesized expression",
      },
      { input: [""], expected: [], label: "empty input" },
    ],
    solution: `function tokenize(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    if (/\\s/.test(input[i])) { i++; continue; }
    if (/\\d/.test(input[i])) {
      let num = '';
      while (i < input.length && /\\d/.test(input[i])) num += input[i++];
      tokens.push({type:'number', value:num});
    } else if (/[a-zA-Z]/.test(input[i])) {
      let id = '';
      while (i < input.length && /[a-zA-Z]/.test(input[i])) id += input[i++];
      tokens.push({type:'identifier', value:id});
    } else if ('+-*/()'.includes(input[i])) {
      tokens.push({type:'operator', value:input[i++]});
    } else { i++; }
  }
  return tokens;
}`,
  },
  {
    id: "comp-extract-strings",
    title: "Extract String Literals",
    difficulty: "2-novice",
    category: "Compilers",
    description:
      "Given source code as a string, extract all string literals (text between double quotes). Return an array of the string contents (without the quotes). Ignore escaped quotes \\\" inside strings.",
    examples: [
      'extractStrings(\'let x = "hello"\') => ["hello"]',
      'extractStrings(\'say("hi", "bye")\') => ["hi", "bye"]',
    ],
    constraints: [
      "Handle escaped quotes inside strings",
      "Return contents without surrounding quotes",
    ],
    functionName: "extractStrings",
    starterCode: `function extractStrings(source) {\n  // Your code here\n}`,
    testCases: [
      { input: ['let x = "hello"'], expected: ["hello"], label: "single string" },
      { input: ['say("hi", "bye")'], expected: ["hi", "bye"], label: "two strings" },
      { input: ["no strings here"], expected: [], label: "no strings" },
      { input: ['x = "say \\"hi\\""'], expected: ['say \\"hi\\"'], label: "escaped quotes" },
      { input: ['""'], expected: [""], label: "empty string literal" },
    ],
    solution: `function extractStrings(source) {
  const result = [];
  let i = 0;
  while (i < source.length) {
    if (source[i] === '"') {
      let s = '';
      i++;
      while (i < source.length && source[i] !== '"') {
        if (source[i] === '\\\\' && i + 1 < source.length) {
          s += source[i] + source[i+1];
          i += 2;
        } else {
          s += source[i++];
        }
      }
      result.push(s);
      i++;
    } else { i++; }
  }
  return result;
}`,
  },
  {
    id: "comp-keyword-highlight",
    title: "Keyword Highlighter",
    difficulty: "2-novice",
    category: "Compilers",
    description:
      "Given source code and an array of keywords, return an array of objects marking each word in the source as either {word, isKeyword: true} or {word, isKeyword: false}. Split source by whitespace and punctuation-adjacent boundaries.",
    examples: [
      'highlightKeywords("if x return y", ["if","return"]) => [{word:"if",isKeyword:true},{word:"x",isKeyword:false},{word:"return",isKeyword:true},{word:"y",isKeyword:false}]',
    ],
    constraints: [
      "Split by whitespace",
      "Exact match only (case-sensitive)",
    ],
    functionName: "highlightKeywords",
    starterCode: `function highlightKeywords(source, keywords) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["if x return y", ["if", "return"]],
        expected: [
          { word: "if", isKeyword: true },
          { word: "x", isKeyword: false },
          { word: "return", isKeyword: true },
          { word: "y", isKeyword: false },
        ],
        label: "basic keywords",
      },
      {
        input: ["let a = 5", ["let", "const"]],
        expected: [
          { word: "let", isKeyword: true },
          { word: "a", isKeyword: false },
          { word: "=", isKeyword: false },
          { word: "5", isKeyword: false },
        ],
        label: "let keyword",
      },
      { input: ["", ["if"]], expected: [], label: "empty source" },
    ],
    solution: `function highlightKeywords(source, keywords) {
  if (!source.trim()) return [];
  return source.trim().split(/\\s+/).map(word => ({
    word,
    isKeyword: keywords.includes(word)
  }));
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 3-4: Lexer for Arithmetic / Whitespace / Comments
  // ══════════════════════════════════════════════════════

  // ── Level 3 ──
  {
    id: "comp-lex-arithmetic",
    title: "Arithmetic Lexer",
    difficulty: "3-basic",
    category: "Compilers",
    description:
      "Build a lexer for arithmetic expressions that handles: integers, floats (e.g., 3.14), operators (+,-,*,/,%), parentheses, and identifiers. Return an array of {type, value} tokens. Types: 'number', 'operator', 'paren', 'identifier'.",
    examples: [
      'lex("3.14 * r") => [{type:"number",value:"3.14"},{type:"operator",value:"*"},{type:"identifier",value:"r"}]',
    ],
    constraints: [
      "Floats have exactly one decimal point",
      "Parentheses get type 'paren'",
    ],
    functionName: "lex",
    starterCode: `function lex(input) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["3.14 * r"],
        expected: [
          { type: "number", value: "3.14" },
          { type: "operator", value: "*" },
          { type: "identifier", value: "r" },
        ],
        label: "float times identifier",
      },
      {
        input: ["(10 + 20) % 3"],
        expected: [
          { type: "paren", value: "(" },
          { type: "number", value: "10" },
          { type: "operator", value: "+" },
          { type: "number", value: "20" },
          { type: "paren", value: ")" },
          { type: "operator", value: "%" },
          { type: "number", value: "3" },
        ],
        label: "parens and modulo",
      },
      {
        input: ["42"],
        expected: [{ type: "number", value: "42" }],
        label: "single integer",
      },
    ],
    solution: `function lex(input) {
  const tokens = [];
  let i = 0;
  while (i < input.length) {
    if (/\\s/.test(input[i])) { i++; continue; }
    if (/\\d/.test(input[i])) {
      let num = '';
      while (i < input.length && /[\\d.]/.test(input[i])) num += input[i++];
      tokens.push({type:'number', value:num});
    } else if (/[a-zA-Z_]/.test(input[i])) {
      let id = '';
      while (i < input.length && /[a-zA-Z_\\d]/.test(input[i])) id += input[i++];
      tokens.push({type:'identifier', value:id});
    } else if ('()'.includes(input[i])) {
      tokens.push({type:'paren', value:input[i++]});
    } else if ('+-*/%'.includes(input[i])) {
      tokens.push({type:'operator', value:input[i++]});
    } else { i++; }
  }
  return tokens;
}`,
  },
  {
    id: "comp-strip-comments",
    title: "Strip Comments",
    difficulty: "3-basic",
    category: "Compilers",
    description:
      "Given source code, remove all single-line comments (starting with //) and multi-line comments (/* ... */). Return the cleaned source code. Be careful not to strip comments inside string literals.",
    examples: [
      'stripComments("x = 5 // set x") => "x = 5 "',
      'stripComments("a /* b */ c") => "a  c"',
    ],
    constraints: [
      "Handle both // and /* */ comments",
      "Do not remove // or /* inside string literals",
    ],
    functionName: "stripComments",
    starterCode: `function stripComments(source) {\n  // Your code here\n}`,
    testCases: [
      { input: ["x = 5 // set x"], expected: "x = 5 ", label: "single-line comment" },
      { input: ["a /* b */ c"], expected: "a  c", label: "multi-line comment" },
      { input: ["no comments"], expected: "no comments", label: "no comments" },
      { input: ["/* all gone */"], expected: "", label: "entire line is comment" },
      { input: ['x = "// not a comment"'], expected: 'x = "// not a comment"', label: "comment-like in string" },
    ],
    solution: `function stripComments(source) {
  let result = '';
  let i = 0;
  while (i < source.length) {
    if (source[i] === '"') {
      let s = source[i++];
      while (i < source.length && source[i] !== '"') {
        if (source[i] === '\\\\') { s += source[i++]; }
        s += source[i++];
      }
      if (i < source.length) s += source[i++];
      result += s;
    } else if (source[i] === '/' && source[i+1] === '/') {
      while (i < source.length && source[i] !== '\\n') i++;
    } else if (source[i] === '/' && source[i+1] === '*') {
      i += 2;
      while (i < source.length - 1 && !(source[i] === '*' && source[i+1] === '/')) i++;
      i += 2;
    } else {
      result += source[i++];
    }
  }
  return result;
}`,
  },
  {
    id: "comp-lex-with-position",
    title: "Lexer with Position Tracking",
    difficulty: "3-basic",
    category: "Compilers",
    description:
      "Extend a basic lexer to track the line and column number of each token. Given source code, return tokens as {type, value, line, col}. Lines and columns are 1-based. Handle newlines.",
    examples: [
      'lexWithPos("x\\ny") => [{type:"identifier",value:"x",line:1,col:1},{type:"identifier",value:"y",line:2,col:1}]',
    ],
    constraints: [
      "Lines and columns are 1-based",
      "Track position across newlines",
    ],
    functionName: "lexWithPos",
    starterCode: `function lexWithPos(source) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["x + 1"],
        expected: [
          { type: "identifier", value: "x", line: 1, col: 1 },
          { type: "operator", value: "+", line: 1, col: 3 },
          { type: "number", value: "1", line: 1, col: 5 },
        ],
        label: "single line",
      },
      {
        input: ["a\nb"],
        expected: [
          { type: "identifier", value: "a", line: 1, col: 1 },
          { type: "identifier", value: "b", line: 2, col: 1 },
        ],
        label: "two lines",
      },
      {
        input: ["  x"],
        expected: [{ type: "identifier", value: "x", line: 1, col: 3 }],
        label: "leading spaces",
      },
    ],
    solution: `function lexWithPos(source) {
  const tokens = [];
  let i = 0, line = 1, col = 1;
  while (i < source.length) {
    if (source[i] === '\\n') { line++; col = 1; i++; continue; }
    if (/\\s/.test(source[i])) { col++; i++; continue; }
    const startCol = col;
    if (/\\d/.test(source[i])) {
      let num = '';
      while (i < source.length && /\\d/.test(source[i])) { num += source[i++]; col++; }
      tokens.push({type:'number', value:num, line, col:startCol});
    } else if (/[a-zA-Z_]/.test(source[i])) {
      let id = '';
      while (i < source.length && /[a-zA-Z_\\d]/.test(source[i])) { id += source[i++]; col++; }
      tokens.push({type:'identifier', value:id, line, col:startCol});
    } else if ('+-*/'.includes(source[i])) {
      tokens.push({type:'operator', value:source[i], line, col:startCol});
      i++; col++;
    } else { i++; col++; }
  }
  return tokens;
}`,
  },

  // ── Level 4 ──
  {
    id: "comp-string-escape",
    title: "String Escape Processor",
    difficulty: "4-easy",
    category: "Compilers",
    description:
      "Given a raw string literal (with surrounding quotes removed), process escape sequences: \\n -> newline, \\t -> tab, \\\\\\\\ -> backslash, \\\" -> double quote, \\0 -> null char. Return the processed string.",
    examples: [
      'processEscapes("hello\\\\nworld") => "hello\\nworld"',
      'processEscapes("tab\\\\there") => "tab\\there"',
    ],
    constraints: [
      "Handle \\n, \\t, \\\\, \\\", \\0",
      "Unknown escapes like \\x should keep the backslash",
    ],
    functionName: "processEscapes",
    starterCode: `function processEscapes(raw) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello\\nworld"], expected: "hello\nworld", label: "newline escape" },
      { input: ["tab\\there"], expected: "tab\there", label: "tab escape" },
      { input: ["back\\\\slash"], expected: "back\\slash", label: "backslash escape" },
      { input: ["say \\\"hi\\\""], expected: 'say "hi"', label: "quote escape" },
      { input: ["no escapes"], expected: "no escapes", label: "no escapes" },
    ],
    solution: `function processEscapes(raw) {
  let result = '';
  for (let i = 0; i < raw.length; i++) {
    if (raw[i] === '\\\\' && i + 1 < raw.length) {
      const next = raw[i + 1];
      if (next === 'n') { result += '\\n'; i++; }
      else if (next === 't') { result += '\\t'; i++; }
      else if (next === '\\\\') { result += '\\\\'; i++; }
      else if (next === '"') { result += '"'; i++; }
      else if (next === '0') { result += '\\0'; i++; }
      else { result += raw[i]; }
    } else {
      result += raw[i];
    }
  }
  return result;
}`,
  },
  {
    id: "comp-lex-multichar-ops",
    title: "Lex Multi-Character Operators",
    difficulty: "4-easy",
    category: "Compilers",
    description:
      "Build a lexer that handles multi-character operators: ==, !=, <=, >=, &&, ||, as well as single-character operators +, -, *, /, <, >, =, !. When two characters form a valid multi-char operator, prefer the longer match. Return array of {type, value}.",
    examples: [
      'lexOps("x == 5") => [{type:"identifier",value:"x"},{type:"operator",value:"=="},{type:"number",value:"5"}]',
    ],
    constraints: [
      "Always prefer the longest matching operator",
      "Handle identifiers and numbers too",
    ],
    functionName: "lexOps",
    starterCode: `function lexOps(input) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["x == 5"],
        expected: [
          { type: "identifier", value: "x" },
          { type: "operator", value: "==" },
          { type: "number", value: "5" },
        ],
        label: "equality",
      },
      {
        input: ["a != b"],
        expected: [
          { type: "identifier", value: "a" },
          { type: "operator", value: "!=" },
          { type: "identifier", value: "b" },
        ],
        label: "not equal",
      },
      {
        input: ["x <= 10 && y >= 5"],
        expected: [
          { type: "identifier", value: "x" },
          { type: "operator", value: "<=" },
          { type: "number", value: "10" },
          { type: "operator", value: "&&" },
          { type: "identifier", value: "y" },
          { type: "operator", value: ">=" },
          { type: "number", value: "5" },
        ],
        label: "compound operators",
      },
    ],
    solution: `function lexOps(input) {
  const tokens = [];
  const multiOps = ['==','!=','<=','>=','&&','||'];
  const singleOps = '+-*/=<>!';
  let i = 0;
  while (i < input.length) {
    if (/\\s/.test(input[i])) { i++; continue; }
    if (/\\d/.test(input[i])) {
      let n = '';
      while (i < input.length && /\\d/.test(input[i])) n += input[i++];
      tokens.push({type:'number', value:n});
    } else if (/[a-zA-Z_]/.test(input[i])) {
      let id = '';
      while (i < input.length && /[a-zA-Z_\\d]/.test(input[i])) id += input[i++];
      tokens.push({type:'identifier', value:id});
    } else if (i + 1 < input.length && multiOps.includes(input[i] + input[i+1])) {
      tokens.push({type:'operator', value:input[i] + input[i+1]});
      i += 2;
    } else if (singleOps.includes(input[i])) {
      tokens.push({type:'operator', value:input[i++]});
    } else { i++; }
  }
  return tokens;
}`,
  },
  {
    id: "comp-lex-full",
    title: "Full-Featured Lexer",
    difficulty: "4-easy",
    category: "Compilers",
    description:
      "Build a complete lexer that handles: numbers (int/float), string literals, identifiers, keywords (let, if, else, while, return, function), operators, punctuation ({, }, ;, ,), and parentheses. Skip whitespace and comments (// and /* */). Return array of {type, value}.",
    examples: [
      'lexFull("let x = 5;") => [{type:"keyword",value:"let"},{type:"identifier",value:"x"},{type:"operator",value:"="},{type:"number",value:"5"},{type:"punctuation",value:";"}]',
    ],
    constraints: [
      "Keywords take priority over identifiers",
      "Handle both comment styles",
    ],
    functionName: "lexFull",
    starterCode: `function lexFull(input) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["let x = 5;"],
        expected: [
          { type: "keyword", value: "let" },
          { type: "identifier", value: "x" },
          { type: "operator", value: "=" },
          { type: "number", value: "5" },
          { type: "punctuation", value: ";" },
        ],
        label: "variable declaration",
      },
      {
        input: ["if (x) { return 1; }"],
        expected: [
          { type: "keyword", value: "if" },
          { type: "paren", value: "(" },
          { type: "identifier", value: "x" },
          { type: "paren", value: ")" },
          { type: "punctuation", value: "{" },
          { type: "keyword", value: "return" },
          { type: "number", value: "1" },
          { type: "punctuation", value: ";" },
          { type: "punctuation", value: "}" },
        ],
        label: "if statement",
      },
      {
        input: ['x = "hi" // comment'],
        expected: [
          { type: "identifier", value: "x" },
          { type: "operator", value: "=" },
          { type: "string", value: "hi" },
        ],
        label: "string and comment",
      },
    ],
    solution: `function lexFull(input) {
  const tokens = [];
  const keywords = ['let','if','else','while','return','function'];
  let i = 0;
  while (i < input.length) {
    if (/\\s/.test(input[i])) { i++; continue; }
    if (input[i] === '/' && input[i+1] === '/') { while (i < input.length && input[i] !== '\\n') i++; continue; }
    if (input[i] === '/' && input[i+1] === '*') { i += 2; while (i < input.length - 1 && !(input[i]==='*'&&input[i+1]==='/')) i++; i += 2; continue; }
    if (/\\d/.test(input[i])) {
      let n = '';
      while (i < input.length && /[\\d.]/.test(input[i])) n += input[i++];
      tokens.push({type:'number', value:n});
    } else if (input[i] === '"') {
      i++; let s = '';
      while (i < input.length && input[i] !== '"') {
        if (input[i] === '\\\\') { s += input[i++]; }
        s += input[i++];
      }
      i++;
      tokens.push({type:'string', value:s});
    } else if (/[a-zA-Z_]/.test(input[i])) {
      let id = '';
      while (i < input.length && /[a-zA-Z_\\d]/.test(input[i])) id += input[i++];
      tokens.push({type: keywords.includes(id)?'keyword':'identifier', value:id});
    } else if ('()'.includes(input[i])) {
      tokens.push({type:'paren', value:input[i++]});
    } else if ('{};,'.includes(input[i])) {
      tokens.push({type:'punctuation', value:input[i++]});
    } else if ('+-*/=<>!&|'.includes(input[i])) {
      let op = input[i++];
      if (i < input.length && (op+input[i]) === '==' || (op+input[i]) === '!=' || (op+input[i]) === '<=' || (op+input[i]) === '>=' || (op+input[i]) === '&&' || (op+input[i]) === '||') {
        op += input[i++];
      }
      tokens.push({type:'operator', value:op});
    } else { i++; }
  }
  return tokens;
}`,
  },
  {
    id: "comp-validate-brackets",
    title: "Validate Bracket Matching",
    difficulty: "4-easy",
    category: "Compilers",
    description:
      "Given source code, check that all brackets are properly matched: (), [], {}. Return true if all brackets match and are properly nested, false otherwise. Ignore brackets inside string literals.",
    examples: [
      'validateBrackets("(a + [b])") => true',
      'validateBrackets("(a + [b)") => false',
    ],
    constraints: [
      "Handle three bracket types: (), [], {}",
      "Ignore brackets inside string literals",
    ],
    functionName: "validateBrackets",
    starterCode: `function validateBrackets(source) {\n  // Your code here\n}`,
    testCases: [
      { input: ["(a + [b])"], expected: true, label: "nested brackets" },
      { input: ["(a + [b)"], expected: false, label: "mismatched" },
      { input: ["{ () [] }"], expected: true, label: "mixed brackets" },
      { input: [""], expected: true, label: "empty" },
      { input: ['(")")'], expected: true, label: "bracket in string" },
      { input: ["((())"], expected: false, label: "unclosed" },
    ],
    solution: `function validateBrackets(source) {
  const stack = [];
  const match = {')':'(',']':'[','}':'{'};
  let inString = false;
  for (let i = 0; i < source.length; i++) {
    if (source[i] === '"' && (i === 0 || source[i-1] !== '\\\\')) { inString = !inString; continue; }
    if (inString) continue;
    if ('([{'.includes(source[i])) stack.push(source[i]);
    else if (')]}'.includes(source[i])) {
      if (!stack.length || stack.pop() !== match[source[i]]) return false;
    }
  }
  return stack.length === 0;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 5-6: Recursive Descent Parser / AST
  // ══════════════════════════════════════════════════════

  // ── Level 5 ──
  {
    id: "comp-parse-number",
    title: "Parse Number Expression",
    difficulty: "5-elementary",
    category: "Compilers",
    description:
      "Given a string containing a single number, parse it into an AST node: {type: 'NumberLiteral', value: <number>}. Handle integers and floats.",
    examples: [
      'parseNumber("42") => {type:"NumberLiteral", value:42}',
      'parseNumber("3.14") => {type:"NumberLiteral", value:3.14}',
    ],
    constraints: [
      "Return an AST node object",
      "Value should be a JS number, not a string",
    ],
    functionName: "parseNumber",
    starterCode: `function parseNumber(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["42"], expected: { type: "NumberLiteral", value: 42 }, label: "integer" },
      { input: ["3.14"], expected: { type: "NumberLiteral", value: 3.14 }, label: "float" },
      { input: ["0"], expected: { type: "NumberLiteral", value: 0 }, label: "zero" },
      { input: ["100"], expected: { type: "NumberLiteral", value: 100 }, label: "hundred" },
    ],
    solution: `function parseNumber(input) {
  return { type: 'NumberLiteral', value: Number(input.trim()) };
}`,
  },
  {
    id: "comp-parse-add-sub",
    title: "Parse Addition & Subtraction",
    difficulty: "5-elementary",
    category: "Compilers",
    description:
      "Parse a simple addition/subtraction expression (no precedence, left-to-right) into an AST. Given tokens like [{type:'number',value:'1'},{type:'op',value:'+'},{type:'number',value:'2'}], build an AST with {type:'BinaryExpr', op, left, right} nodes and {type:'NumberLiteral', value} leaves.",
    examples: [
      "parseAddSub([{type:'number',value:'1'},{type:'op',value:'+'},{type:'number',value:'2'}]) => {type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:2}}",
    ],
    constraints: [
      "Left-to-right associativity",
      "Only + and - operators",
    ],
    functionName: "parseAddSub",
    starterCode: `function parseAddSub(tokens) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "number", value: "1" }, { type: "op", value: "+" }, { type: "number", value: "2" }]],
        expected: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
        label: "simple addition",
      },
      {
        input: [[{ type: "number", value: "5" }]],
        expected: { type: "NumberLiteral", value: 5 },
        label: "single number",
      },
      {
        input: [[
          { type: "number", value: "1" },
          { type: "op", value: "+" },
          { type: "number", value: "2" },
          { type: "op", value: "-" },
          { type: "number", value: "3" },
        ]],
        expected: {
          type: "BinaryExpr", op: "-",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        },
        label: "chain: 1+2-3",
      },
    ],
    solution: `function parseAddSub(tokens) {
  let pos = 0;
  function parseNum() {
    return { type: 'NumberLiteral', value: Number(tokens[pos++].value) };
  }
  let left = parseNum();
  while (pos < tokens.length && (tokens[pos].value === '+' || tokens[pos].value === '-')) {
    const op = tokens[pos++].value;
    const right = parseNum();
    left = { type: 'BinaryExpr', op, left, right };
  }
  return left;
}`,
  },
  {
    id: "comp-operator-precedence",
    title: "Operator Precedence Parser",
    difficulty: "5-elementary",
    category: "Compilers",
    description:
      "Parse arithmetic expressions with correct operator precedence: * and / bind tighter than + and -. Given a token array, return an AST. Use recursive descent with separate functions for each precedence level.",
    examples: [
      "parse('1 + 2 * 3') should produce AST where 2*3 is computed first",
    ],
    constraints: [
      "* and / have higher precedence than + and -",
      "Left-to-right associativity within same precedence",
      "Input is array of {type, value} tokens",
    ],
    functionName: "parsePrecedence",
    starterCode: `function parsePrecedence(tokens) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "number", value: "1" },
          { type: "op", value: "+" },
          { type: "number", value: "2" },
          { type: "op", value: "*" },
          { type: "number", value: "3" },
        ]],
        expected: {
          type: "BinaryExpr", op: "+",
          left: { type: "NumberLiteral", value: 1 },
          right: { type: "BinaryExpr", op: "*", left: { type: "NumberLiteral", value: 2 }, right: { type: "NumberLiteral", value: 3 } },
        },
        label: "1 + 2 * 3",
      },
      {
        input: [[
          { type: "number", value: "4" },
          { type: "op", value: "*" },
          { type: "number", value: "2" },
          { type: "op", value: "+" },
          { type: "number", value: "1" },
        ]],
        expected: {
          type: "BinaryExpr", op: "+",
          left: { type: "BinaryExpr", op: "*", left: { type: "NumberLiteral", value: 4 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 1 },
        },
        label: "4 * 2 + 1",
      },
    ],
    solution: `function parsePrecedence(tokens) {
  let pos = 0;
  function parseAtom() {
    return { type: 'NumberLiteral', value: Number(tokens[pos++].value) };
  }
  function parseMul() {
    let left = parseAtom();
    while (pos < tokens.length && (tokens[pos].value === '*' || tokens[pos].value === '/')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseAtom() };
    }
    return left;
  }
  function parseAdd() {
    let left = parseMul();
    while (pos < tokens.length && (tokens[pos].value === '+' || tokens[pos].value === '-')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseMul() };
    }
    return left;
  }
  return parseAdd();
}`,
  },

  // ── Level 6 ──
  {
    id: "comp-parse-parens",
    title: "Parse Parenthesized Expressions",
    difficulty: "6-intermediate-low",
    category: "Compilers",
    description:
      "Extend the precedence parser to handle parenthesized sub-expressions. Parentheses should override normal precedence. Given tokens, parse into an AST.",
    examples: [
      "parseExpr('(1 + 2) * 3') => BinaryExpr(*) with left = BinaryExpr(+) of 1,2",
    ],
    constraints: [
      "Parentheses have highest precedence",
      "Nested parentheses must work",
      "Input is array of {type, value} tokens",
    ],
    functionName: "parseExpr",
    starterCode: `function parseExpr(tokens) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "paren", value: "(" },
          { type: "number", value: "1" },
          { type: "op", value: "+" },
          { type: "number", value: "2" },
          { type: "paren", value: ")" },
          { type: "op", value: "*" },
          { type: "number", value: "3" },
        ]],
        expected: {
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        },
        label: "(1+2)*3",
      },
      {
        input: [[
          { type: "number", value: "2" },
          { type: "op", value: "*" },
          { type: "paren", value: "(" },
          { type: "number", value: "3" },
          { type: "op", value: "+" },
          { type: "number", value: "4" },
          { type: "paren", value: ")" },
        ]],
        expected: {
          type: "BinaryExpr", op: "*",
          left: { type: "NumberLiteral", value: 2 },
          right: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 3 }, right: { type: "NumberLiteral", value: 4 } },
        },
        label: "2*(3+4)",
      },
    ],
    solution: `function parseExpr(tokens) {
  let pos = 0;
  function parseAtom() {
    if (tokens[pos].value === '(') {
      pos++;
      const node = parseAdd();
      pos++; // skip ')'
      return node;
    }
    return { type: 'NumberLiteral', value: Number(tokens[pos++].value) };
  }
  function parseMul() {
    let left = parseAtom();
    while (pos < tokens.length && (tokens[pos].value === '*' || tokens[pos].value === '/')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseAtom() };
    }
    return left;
  }
  function parseAdd() {
    let left = parseMul();
    while (pos < tokens.length && tokens[pos] && (tokens[pos].value === '+' || tokens[pos].value === '-')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseMul() };
    }
    return left;
  }
  return parseAdd();
}`,
  },
  {
    id: "comp-ast-to-string",
    title: "AST to String (Pretty Print)",
    difficulty: "6-intermediate-low",
    category: "Compilers",
    description:
      "Given an AST (with BinaryExpr and NumberLiteral nodes), convert it back to a fully-parenthesized string representation. Each binary expression should be wrapped in parentheses.",
    examples: [
      'astToString({type:"BinaryExpr",op:"+",left:{type:"NumberLiteral",value:1},right:{type:"NumberLiteral",value:2}}) => "(1 + 2)"',
    ],
    constraints: [
      "All binary expressions must be wrapped in parentheses",
      "Number literals are just the number",
    ],
    functionName: "astToString",
    starterCode: `function astToString(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "NumberLiteral", value: 42 }],
        expected: "42",
        label: "single number",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: "(1 + 2)",
        label: "simple addition",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        }],
        expected: "((1 + 2) * 3)",
        label: "nested expression",
      },
    ],
    solution: `function astToString(node) {
  if (node.type === 'NumberLiteral') return String(node.value);
  const left = astToString(node.left);
  const right = astToString(node.right);
  return '(' + left + ' ' + node.op + ' ' + right + ')';
}`,
  },
  {
    id: "comp-ast-depth",
    title: "AST Tree Depth",
    difficulty: "6-intermediate-low",
    category: "Compilers",
    description:
      "Given an AST, compute its maximum depth. A single NumberLiteral has depth 1. A BinaryExpr has depth 1 + max(depth(left), depth(right)).",
    examples: [
      "astDepth({type:'NumberLiteral', value:1}) => 1",
      "astDepth({type:'BinaryExpr', op:'+', left:{type:'NumberLiteral',value:1}, right:{type:'NumberLiteral',value:2}}) => 2",
    ],
    constraints: [
      "NumberLiteral has depth 1",
      "BinaryExpr depth = 1 + max of children",
    ],
    functionName: "astDepth",
    starterCode: `function astDepth(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "NumberLiteral", value: 1 }], expected: 1, label: "leaf node" },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: 2,
        label: "depth 2",
      },
      {
        input: [{
          type: "BinaryExpr", op: "+",
          left: { type: "BinaryExpr", op: "*", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        }],
        expected: 3,
        label: "depth 3",
      },
    ],
    solution: `function astDepth(node) {
  if (node.type === 'NumberLiteral') return 1;
  return 1 + Math.max(astDepth(node.left), astDepth(node.right));
}`,
  },
  {
    id: "comp-parse-unary",
    title: "Parse Unary Operators",
    difficulty: "6-intermediate-low",
    category: "Compilers",
    description:
      "Extend the expression parser to handle unary minus. Given tokens, parse expressions where '-' before a number or parenthesized expression means negation. Return AST with {type:'UnaryExpr', op:'-', operand} nodes.",
    examples: [
      "parseUnary('-5') => {type:'UnaryExpr', op:'-', operand:{type:'NumberLiteral', value:5}}",
    ],
    constraints: [
      "Unary minus has higher precedence than binary operators",
      "Can negate parenthesized expressions: -(1+2)",
    ],
    functionName: "parseUnary",
    starterCode: `function parseUnary(tokens) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "op", value: "-" }, { type: "number", value: "5" }]],
        expected: { type: "UnaryExpr", op: "-", operand: { type: "NumberLiteral", value: 5 } },
        label: "negate number",
      },
      {
        input: [[{ type: "number", value: "3" }]],
        expected: { type: "NumberLiteral", value: 3 },
        label: "plain number",
      },
      {
        input: [[
          { type: "op", value: "-" },
          { type: "number", value: "2" },
          { type: "op", value: "+" },
          { type: "number", value: "3" },
        ]],
        expected: {
          type: "BinaryExpr", op: "+",
          left: { type: "UnaryExpr", op: "-", operand: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        },
        label: "-2 + 3",
      },
    ],
    solution: `function parseUnary(tokens) {
  let pos = 0;
  function parseAtom() {
    if (tokens[pos].value === '-') {
      pos++;
      return { type: 'UnaryExpr', op: '-', operand: parseAtom() };
    }
    if (tokens[pos].value === '(') {
      pos++;
      const node = parseAdd();
      pos++;
      return node;
    }
    return { type: 'NumberLiteral', value: Number(tokens[pos++].value) };
  }
  function parseMul() {
    let left = parseAtom();
    while (pos < tokens.length && (tokens[pos].value === '*' || tokens[pos].value === '/')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseAtom() };
    }
    return left;
  }
  function parseAdd() {
    let left = parseMul();
    while (pos < tokens.length && tokens[pos] && (tokens[pos].value === '+' || tokens[pos].value === '-')) {
      const op = tokens[pos++].value;
      left = { type: 'BinaryExpr', op, left, right: parseMul() };
    }
    return left;
  }
  return parseAdd();
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 7-8: Tree-Walk Interpreter / Variables / Scope
  // ══════════════════════════════════════════════════════

  // ── Level 7 ──
  {
    id: "comp-eval-ast",
    title: "Evaluate Arithmetic AST",
    difficulty: "7-intermediate",
    category: "Compilers",
    description:
      "Given an AST with BinaryExpr (+,-,*,/) and NumberLiteral nodes, evaluate it and return the numeric result. This is a tree-walk interpreter for arithmetic.",
    examples: [
      "evalAST({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:2}}) => 3",
    ],
    constraints: [
      "Handle +, -, *, / operators",
      "Division should use normal JS division (not integer)",
    ],
    functionName: "evalAST",
    starterCode: `function evalAST(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "NumberLiteral", value: 42 }], expected: 42, label: "single number" },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: 3,
        label: "1 + 2",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 2 }, right: { type: "NumberLiteral", value: 3 } },
          right: { type: "NumberLiteral", value: 4 },
        }],
        expected: 20,
        label: "(2+3)*4",
      },
      {
        input: [{ type: "BinaryExpr", op: "/", left: { type: "NumberLiteral", value: 10 }, right: { type: "NumberLiteral", value: 3 } }],
        expected: 10 / 3,
        label: "10 / 3",
      },
    ],
    solution: `function evalAST(node) {
  if (node.type === 'NumberLiteral') return node.value;
  const left = evalAST(node.left);
  const right = evalAST(node.right);
  switch (node.op) {
    case '+': return left + right;
    case '-': return left - right;
    case '*': return left * right;
    case '/': return left / right;
  }
}`,
  },
  {
    id: "comp-eval-variables",
    title: "Evaluate with Variables",
    difficulty: "7-intermediate",
    category: "Compilers",
    description:
      "Extend the AST evaluator to support variables. Given an AST and an environment object (variable name -> value), evaluate expressions that can reference variables via {type:'Identifier', name} nodes.",
    examples: [
      "evalWithVars({type:'Identifier',name:'x'}, {x:10}) => 10",
      "evalWithVars({type:'BinaryExpr',op:'+',left:{type:'Identifier',name:'x'},right:{type:'NumberLiteral',value:1}}, {x:5}) => 6",
    ],
    constraints: [
      "Throw an error if variable is not found in env",
      "Environment is a plain object",
    ],
    functionName: "evalWithVars",
    starterCode: `function evalWithVars(node, env) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "Identifier", name: "x" }, { x: 10 }], expected: 10, label: "lookup variable" },
      {
        input: [
          { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } },
          { x: 5 },
        ],
        expected: 6,
        label: "x + 1",
      },
      {
        input: [
          { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
          { a: 3, b: 7 },
        ],
        expected: 21,
        label: "a * b",
      },
      { input: [{ type: "NumberLiteral", value: 99 }, {}], expected: 99, label: "no variables needed" },
    ],
    solution: `function evalWithVars(node, env) {
  if (node.type === 'NumberLiteral') return node.value;
  if (node.type === 'Identifier') {
    if (!(node.name in env)) throw new Error('Undefined variable: ' + node.name);
    return env[node.name];
  }
  const left = evalWithVars(node.left, env);
  const right = evalWithVars(node.right, env);
  switch (node.op) {
    case '+': return left + right;
    case '-': return left - right;
    case '*': return left * right;
    case '/': return left / right;
  }
}`,
  },
  {
    id: "comp-eval-assignment",
    title: "Evaluate Assignment Statements",
    difficulty: "7-intermediate",
    category: "Compilers",
    description:
      "Implement an evaluator for a sequence of statements. Each statement is either an assignment {type:'Assignment', name, expr} or an expression. Execute statements in order, maintaining an environment. Return the value of the last expression evaluated.",
    examples: [
      "evalStatements([{type:'Assignment',name:'x',expr:{type:'NumberLiteral',value:5}},{type:'Identifier',name:'x'}]) => 5",
    ],
    constraints: [
      "Assignments update the environment",
      "Return value of the last statement",
    ],
    functionName: "evalStatements",
    starterCode: `function evalStatements(statements) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Identifier", name: "x" },
        ]],
        expected: 5,
        label: "assign and read",
      },
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 3 } },
          { type: "Assignment", name: "b", expr: { type: "NumberLiteral", value: 4 } },
          { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
        ]],
        expected: 7,
        label: "a=3, b=4, a+b",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 10 } },
          { type: "Assignment", name: "x", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } } },
          { type: "Identifier", name: "x" },
        ]],
        expected: 11,
        label: "reassignment x = x + 1",
      },
    ],
    solution: `function evalStatements(statements) {
  const env = {};
  function evalNode(node) {
    if (node.type === 'NumberLiteral') return node.value;
    if (node.type === 'Identifier') return env[node.name];
    if (node.type === 'Assignment') {
      env[node.name] = evalNode(node.expr);
      return env[node.name];
    }
    if (node.type === 'BinaryExpr') {
      const l = evalNode(node.left), r = evalNode(node.right);
      if (node.op === '+') return l + r;
      if (node.op === '-') return l - r;
      if (node.op === '*') return l * r;
      if (node.op === '/') return l / r;
    }
  }
  let result;
  for (const stmt of statements) result = evalNode(stmt);
  return result;
}`,
  },

  // ── Level 8 ──
  {
    id: "comp-scope-chain",
    title: "Implement Scope Chain",
    difficulty: "8-intermediate-high",
    category: "Compilers",
    description:
      "Implement a scope chain for variable lookup. Create a Scope class/function that supports: define(name, value), lookup(name), and child() (creates child scope). A lookup should walk up the parent chain. Return an object with these methods.",
    examples: [
      "let s = createScope(); s.define('x',1); s.lookup('x') => 1",
      "let child = s.child(); child.lookup('x') => 1 (from parent)",
    ],
    constraints: [
      "Child scope can shadow parent variables",
      "Lookup walks up the chain",
      "Throw error if variable not found in any scope",
    ],
    functionName: "createScope",
    starterCode: `function createScope(parent) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["define-lookup"],
        expected: 42,
        label: "define and lookup",
      },
      {
        input: ["parent-lookup"],
        expected: 10,
        label: "child looks up parent var",
      },
      {
        input: ["shadow"],
        expected: 99,
        label: "child shadows parent",
      },
      {
        input: ["parent-unchanged"],
        expected: 10,
        label: "parent var unchanged after shadow",
      },
    ],
    solution: `function createScope(parent) {
  const vars = {};
  return {
    define(name, value) { vars[name] = value; },
    lookup(name) {
      if (name in vars) return vars[name];
      if (parent) return parent.lookup(name);
      throw new Error('Undefined: ' + name);
    },
    child() { return createScope({ lookup(n) { return vars[n] !== undefined ? vars[n] : (parent ? parent.lookup(n) : undefined); }, define(n,v) { vars[n]=v; } }); }
  };
}`,
  },
  {
    id: "comp-eval-blocks",
    title: "Evaluate Block Scoping",
    difficulty: "8-intermediate-high",
    category: "Compilers",
    description:
      "Evaluate a program AST that includes block statements with their own scope. A Block node has {type:'Block', body:[...statements]}. Variables declared inside a block should not leak to the outer scope. Return the last evaluated value.",
    examples: [
      "evalBlock([assign('x',5), {type:'Block',body:[assign('x',10)]}, ident('x')]) => 5 (block x doesn't leak)",
    ],
    constraints: [
      "Each block creates a new child scope",
      "Block scope can read parent scope variables",
      "Block assignments don't affect parent scope (let semantics)",
    ],
    functionName: "evalBlock",
    starterCode: `function evalBlock(statements) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Block", body: [{ type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 10 } }] },
          { type: "Identifier", name: "x" },
        ]],
        expected: 5,
        label: "block doesn't leak",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Block", body: [
            { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 10 } },
          ] },
        ]],
        expected: 15,
        label: "block reads parent",
      },
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 1 } },
          { type: "Block", body: [
            { type: "Assignment", name: "b", expr: { type: "NumberLiteral", value: 2 } },
            { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
          ] },
        ]],
        expected: 3,
        label: "block uses both scopes",
      },
    ],
    solution: `function evalBlock(statements) {
  function evalInScope(stmts, scope) {
    let result;
    for (const s of stmts) result = evalNode(s, scope);
    return result;
  }
  function evalNode(node, scope) {
    if (node.type === 'NumberLiteral') return node.value;
    if (node.type === 'Identifier') return scope[node.name];
    if (node.type === 'Assignment') { scope[node.name] = evalNode(node.expr, scope); return scope[node.name]; }
    if (node.type === 'Block') {
      const childScope = Object.create(scope);
      return evalInScope(node.body, childScope);
    }
    if (node.type === 'BinaryExpr') {
      const l = evalNode(node.left, scope), r = evalNode(node.right, scope);
      if (node.op === '+') return l + r;
      if (node.op === '-') return l - r;
      if (node.op === '*') return l * r;
      if (node.op === '/') return l / r;
    }
  }
  return evalInScope(statements, {});
}`,
  },
  {
    id: "comp-eval-string-ops",
    title: "Evaluate String Operations",
    difficulty: "8-intermediate-high",
    category: "Compilers",
    description:
      "Extend the interpreter to handle string literals and the + operator for string concatenation. Node types: {type:'StringLiteral', value}, and BinaryExpr with + should concatenate if either side is a string. Also support a {type:'CallExpr', name:'length', args:[expr]} for string length.",
    examples: [
      "evalStr({type:'StringLiteral',value:'hi'}) => 'hi'",
      "evalStr({type:'BinaryExpr',op:'+',left:{type:'StringLiteral',value:'a'},right:{type:'StringLiteral',value:'b'}}) => 'ab'",
    ],
    constraints: [
      "String + String => concatenation",
      "String + Number => concatenation (number is coerced to string)",
      "length(str) returns number",
    ],
    functionName: "evalStr",
    starterCode: `function evalStr(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "StringLiteral", value: "hello" }], expected: "hello", label: "string literal" },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "StringLiteral", value: "hello " }, right: { type: "StringLiteral", value: "world" } }],
        expected: "hello world",
        label: "string concat",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "StringLiteral", value: "num:" }, right: { type: "NumberLiteral", value: 42 } }],
        expected: "num:42",
        label: "string + number",
      },
      {
        input: [{ type: "CallExpr", name: "length", args: [{ type: "StringLiteral", value: "hello" }] }],
        expected: 5,
        label: "string length",
      },
    ],
    solution: `function evalStr(node) {
  if (node.type === 'NumberLiteral') return node.value;
  if (node.type === 'StringLiteral') return node.value;
  if (node.type === 'CallExpr' && node.name === 'length') {
    return String(evalStr(node.args[0])).length;
  }
  if (node.type === 'BinaryExpr') {
    const l = evalStr(node.left), r = evalStr(node.right);
    if (node.op === '+') {
      if (typeof l === 'string' || typeof r === 'string') return String(l) + String(r);
      return l + r;
    }
    if (node.op === '-') return l - r;
    if (node.op === '*') return l * r;
    if (node.op === '/') return l / r;
  }
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 9-10: Control Flow
  // ══════════════════════════════════════════════════════

  // ── Level 9 ──
  {
    id: "comp-eval-comparison",
    title: "Evaluate Comparison Operators",
    difficulty: "9-advanced-low",
    category: "Compilers",
    description:
      "Extend the evaluator to handle comparison operators: ==, !=, <, >, <=, >=. These should return boolean values. Also handle boolean literals {type:'BooleanLiteral', value: true/false}.",
    examples: [
      "evalCmp({type:'BinaryExpr',op:'==',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:1}}) => true",
    ],
    constraints: [
      "Comparison operators return booleans",
      "Support all six comparison operators",
    ],
    functionName: "evalCmp",
    starterCode: `function evalCmp(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "==", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 1 } }],
        expected: true,
        label: "1 == 1",
      },
      {
        input: [{ type: "BinaryExpr", op: "!=", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: true,
        label: "1 != 2",
      },
      {
        input: [{ type: "BinaryExpr", op: "<", left: { type: "NumberLiteral", value: 3 }, right: { type: "NumberLiteral", value: 5 } }],
        expected: true,
        label: "3 < 5",
      },
      {
        input: [{ type: "BinaryExpr", op: ">=", left: { type: "NumberLiteral", value: 5 }, right: { type: "NumberLiteral", value: 5 } }],
        expected: true,
        label: "5 >= 5",
      },
      { input: [{ type: "BooleanLiteral", value: false }], expected: false, label: "boolean false" },
    ],
    solution: `function evalCmp(node) {
  if (node.type === 'NumberLiteral') return node.value;
  if (node.type === 'BooleanLiteral') return node.value;
  const l = evalCmp(node.left), r = evalCmp(node.right);
  switch (node.op) {
    case '+': return l + r; case '-': return l - r;
    case '*': return l * r; case '/': return l / r;
    case '==': return l === r; case '!=': return l !== r;
    case '<': return l < r; case '>': return l > r;
    case '<=': return l <= r; case '>=': return l >= r;
  }
}`,
  },
  {
    id: "comp-eval-if-else",
    title: "Evaluate If/Else Statements",
    difficulty: "9-advanced-low",
    category: "Compilers",
    description:
      "Implement evaluation of if/else statements. An IfStatement node has: {type:'IfStatement', condition, consequent, alternate}. If condition evaluates to truthy, evaluate consequent; otherwise evaluate alternate (if present). Return the result of the evaluated branch.",
    examples: [
      "evalIf({type:'IfStatement', condition:{type:'BooleanLiteral',value:true}, consequent:{type:'NumberLiteral',value:1}, alternate:{type:'NumberLiteral',value:2}}) => 1",
    ],
    constraints: [
      "Truthy/falsy: 0, false, null, undefined are falsy",
      "alternate is optional (may be null/undefined)",
    ],
    functionName: "evalIf",
    starterCode: `function evalIf(node, env) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: true }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } },
          {},
        ],
        expected: 1,
        label: "true branch",
      },
      {
        input: [
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: false }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } },
          {},
        ],
        expected: 2,
        label: "false branch",
      },
      {
        input: [
          { type: "IfStatement", condition: { type: "NumberLiteral", value: 0 }, consequent: { type: "NumberLiteral", value: 10 }, alternate: { type: "NumberLiteral", value: 20 } },
          {},
        ],
        expected: 20,
        label: "0 is falsy",
      },
      {
        input: [
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: false }, consequent: { type: "NumberLiteral", value: 1 }, alternate: null },
          {},
        ],
        expected: undefined,
        label: "no alternate",
      },
    ],
    solution: `function evalIf(node, env) {
  function evalNode(n) {
    if (!n) return undefined;
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'StringLiteral') return n.value;
    if (n.type === 'Identifier') return env[n.name];
    if (n.type === 'IfStatement') {
      const cond = evalNode(n.condition);
      if (cond) return evalNode(n.consequent);
      return n.alternate ? evalNode(n.alternate) : undefined;
    }
    if (n.type === 'BinaryExpr') {
      const l = evalNode(n.left), r = evalNode(n.right);
      if (n.op === '+') return l + r;
      if (n.op === '==') return l === r;
      if (n.op === '<') return l < r;
    }
  }
  return evalNode(node);
}`,
  },
  {
    id: "comp-eval-logical",
    title: "Evaluate Logical Operators",
    difficulty: "9-advanced-low",
    category: "Compilers",
    description:
      "Implement short-circuit evaluation for logical operators && and ||. The && operator returns the first falsy value or the last value. The || operator returns the first truthy value or the last value. Also support the unary ! (not) operator.",
    examples: [
      "evalLogic({type:'BinaryExpr',op:'&&',left:{type:'BooleanLiteral',value:true},right:{type:'NumberLiteral',value:5}}) => 5",
      "evalLogic({type:'UnaryExpr',op:'!',operand:{type:'BooleanLiteral',value:true}}) => false",
    ],
    constraints: [
      "&& and || must short-circuit",
      "! returns boolean",
    ],
    functionName: "evalLogic",
    starterCode: `function evalLogic(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "&&", left: { type: "BooleanLiteral", value: true }, right: { type: "NumberLiteral", value: 5 } }],
        expected: 5,
        label: "true && 5",
      },
      {
        input: [{ type: "BinaryExpr", op: "&&", left: { type: "BooleanLiteral", value: false }, right: { type: "NumberLiteral", value: 5 } }],
        expected: false,
        label: "false && 5 (short-circuit)",
      },
      {
        input: [{ type: "BinaryExpr", op: "||", left: { type: "BooleanLiteral", value: false }, right: { type: "NumberLiteral", value: 42 } }],
        expected: 42,
        label: "false || 42",
      },
      {
        input: [{ type: "UnaryExpr", op: "!", operand: { type: "BooleanLiteral", value: true } }],
        expected: false,
        label: "!true",
      },
      {
        input: [{ type: "UnaryExpr", op: "!", operand: { type: "NumberLiteral", value: 0 } }],
        expected: true,
        label: "!0",
      },
    ],
    solution: `function evalLogic(node) {
  if (node.type === 'NumberLiteral') return node.value;
  if (node.type === 'BooleanLiteral') return node.value;
  if (node.type === 'UnaryExpr' && node.op === '!') return !evalLogic(node.operand);
  if (node.type === 'BinaryExpr') {
    if (node.op === '&&') { const l = evalLogic(node.left); return l ? evalLogic(node.right) : l; }
    if (node.op === '||') { const l = evalLogic(node.left); return l ? l : evalLogic(node.right); }
  }
}`,
  },

  // ── Level 10 ──
  {
    id: "comp-eval-while",
    title: "Evaluate While Loop",
    difficulty: "10-advanced",
    category: "Compilers",
    description:
      "Implement a while loop evaluator. Given a WhileStatement node {type:'WhileStatement', condition, body}, evaluate the body repeatedly while the condition is truthy. The body is an array of statements. Return the last value computed in the final iteration.",
    examples: [
      "evalWhile: i=0; while(i<3) { i=i+1 }; returns 3",
    ],
    constraints: [
      "Must terminate (add a safety limit of 10000 iterations)",
      "Return last computed value from the last iteration of the body",
    ],
    functionName: "evalWhile",
    starterCode: `function evalWhile(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "i", expr: { type: "NumberLiteral", value: 0 } },
          { type: "WhileStatement", condition: { type: "BinaryExpr", op: "<", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 3 } },
            body: [{ type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } }] },
          { type: "Identifier", name: "i" },
        ]],
        expected: 3,
        label: "count to 3",
      },
      {
        input: [[
          { type: "Assignment", name: "sum", expr: { type: "NumberLiteral", value: 0 } },
          { type: "Assignment", name: "i", expr: { type: "NumberLiteral", value: 1 } },
          { type: "WhileStatement", condition: { type: "BinaryExpr", op: "<=", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 5 } },
            body: [
              { type: "Assignment", name: "sum", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "sum" }, right: { type: "Identifier", name: "i" } } },
              { type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } },
            ] },
          { type: "Identifier", name: "sum" },
        ]],
        expected: 15,
        label: "sum 1..5",
      },
    ],
    solution: `function evalWhile(program) {
  const env = {};
  function ev(n) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr); return env[n.name]; }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left), r = ev(n.right);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
    if (n.type === 'WhileStatement') {
      let result, safety = 0;
      while (ev(n.condition)) {
        if (++safety > 10000) break;
        for (const s of n.body) result = ev(s);
      }
      return result;
    }
  }
  let result;
  for (const s of program) result = ev(s);
  return result;
}`,
  },
  {
    id: "comp-eval-for",
    title: "Evaluate For Loop",
    difficulty: "10-advanced",
    category: "Compilers",
    description:
      "Implement a for loop evaluator. A ForStatement node has: {type:'ForStatement', init, condition, update, body}. The init is executed once, then while condition is truthy, execute body then update. Return the value of the last expression in the program.",
    examples: [
      "for(i=0; i<5; i=i+1) { sum = sum + i }",
    ],
    constraints: [
      "init runs once before the loop",
      "update runs after each body execution",
      "Safety limit of 10000 iterations",
    ],
    functionName: "evalFor",
    starterCode: `function evalFor(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "sum", expr: { type: "NumberLiteral", value: 0 } },
          {
            type: "ForStatement",
            init: { type: "Assignment", name: "i", expr: { type: "NumberLiteral", value: 0 } },
            condition: { type: "BinaryExpr", op: "<", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 5 } },
            update: { type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } },
            body: [{ type: "Assignment", name: "sum", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "sum" }, right: { type: "Identifier", name: "i" } } }],
          },
          { type: "Identifier", name: "sum" },
        ]],
        expected: 10,
        label: "sum 0..4",
      },
      {
        input: [[
          { type: "Assignment", name: "product", expr: { type: "NumberLiteral", value: 1 } },
          {
            type: "ForStatement",
            init: { type: "Assignment", name: "i", expr: { type: "NumberLiteral", value: 1 } },
            condition: { type: "BinaryExpr", op: "<=", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 5 } },
            update: { type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } },
            body: [{ type: "Assignment", name: "product", expr: { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "product" }, right: { type: "Identifier", name: "i" } } }],
          },
          { type: "Identifier", name: "product" },
        ]],
        expected: 120,
        label: "factorial 5",
      },
    ],
    solution: `function evalFor(program) {
  const env = {};
  function ev(n) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr); return env[n.name]; }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left), r = ev(n.right);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
    if (n.type === 'ForStatement') {
      ev(n.init);
      let result, safety = 0;
      while (ev(n.condition)) {
        if (++safety > 10000) break;
        for (const s of n.body) result = ev(s);
        ev(n.update);
      }
      return result;
    }
  }
  let result;
  for (const s of program) result = ev(s);
  return result;
}`,
  },
  {
    id: "comp-eval-ternary",
    title: "Evaluate Ternary Expressions",
    difficulty: "10-advanced",
    category: "Compilers",
    description:
      "Implement evaluation of ternary (conditional) expressions. A TernaryExpr node: {type:'TernaryExpr', condition, consequent, alternate}. Only evaluate the branch that is selected (short-circuit).",
    examples: [
      "evalTernary({type:'TernaryExpr',condition:{type:'BooleanLiteral',value:true},consequent:{type:'NumberLiteral',value:1},alternate:{type:'NumberLiteral',value:2}}) => 1",
    ],
    constraints: [
      "Only evaluate the selected branch",
      "Support nested ternary expressions",
    ],
    functionName: "evalTernary",
    starterCode: `function evalTernary(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "TernaryExpr", condition: { type: "BooleanLiteral", value: true }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } }],
        expected: 1,
        label: "true ? 1 : 2",
      },
      {
        input: [{ type: "TernaryExpr", condition: { type: "BooleanLiteral", value: false }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } }],
        expected: 2,
        label: "false ? 1 : 2",
      },
      {
        input: [{
          type: "TernaryExpr",
          condition: { type: "BinaryExpr", op: ">", left: { type: "NumberLiteral", value: 5 }, right: { type: "NumberLiteral", value: 3 } },
          consequent: { type: "StringLiteral", value: "yes" },
          alternate: { type: "StringLiteral", value: "no" },
        }],
        expected: "yes",
        label: "5>3 ? yes : no",
      },
    ],
    solution: `function evalTernary(node) {
  function ev(n) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'StringLiteral') return n.value;
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left), r = ev(n.right);
      switch(n.op) {
        case '>': return l > r; case '<': return l < r;
        case '>=': return l >= r; case '<=': return l <= r;
        case '==': return l === r; case '!=': return l !== r;
        case '+': return l + r; case '-': return l - r;
        case '*': return l * r; case '/': return l / r;
      }
    }
    if (n.type === 'TernaryExpr') return ev(n.condition) ? ev(n.consequent) : ev(n.alternate);
  }
  return ev(node);
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 11-12: Functions / Closures / Recursion
  // ══════════════════════════════════════════════════════

  // ── Level 11 ──
  {
    id: "comp-eval-functions",
    title: "Evaluate Function Declarations & Calls",
    difficulty: "11-advanced-high",
    category: "Compilers",
    description:
      "Implement evaluation of function declarations and calls. A FunctionDecl node: {type:'FunctionDecl', name, params:[], body:[]}. A CallExpr node: {type:'CallExpr', name, args:[]}. Functions should create a new scope with parameters bound to arguments. Return the last value in the function body.",
    examples: [
      "function add(a, b) { return a + b; } add(1, 2) => 3",
    ],
    constraints: [
      "Parameters are bound in a new scope",
      "Function body returns last evaluated value",
      "Functions can access outer scope",
    ],
    functionName: "evalFunctions",
    starterCode: `function evalFunctions(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "add", params: ["a", "b"], body: [
            { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
          ] },
          { type: "CallExpr", name: "add", args: [{ type: "NumberLiteral", value: 3 }, { type: "NumberLiteral", value: 4 }] },
        ]],
        expected: 7,
        label: "add(3,4)",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "double", params: ["x"], body: [
            { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 2 } },
          ] },
          { type: "CallExpr", name: "double", args: [{ type: "NumberLiteral", value: 5 }] },
        ]],
        expected: 10,
        label: "double(5)",
      },
      {
        input: [[
          { type: "Assignment", name: "base", expr: { type: "NumberLiteral", value: 100 } },
          { type: "FunctionDecl", name: "addBase", params: ["x"], body: [
            { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "base" }, right: { type: "Identifier", name: "x" } },
          ] },
          { type: "CallExpr", name: "addBase", args: [{ type: "NumberLiteral", value: 5 }] },
        ]],
        expected: 105,
        label: "closure over outer var",
      },
    ],
    solution: `function evalFunctions(program) {
  const env = {};
  const fns = {};
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : env[n.name];
    if (n.type === 'Assignment') { const v = ev(n.expr, scope); env[n.name] = v; return v; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return undefined; }
    if (n.type === 'CallExpr') {
      const fn = fns[n.name];
      const childScope = {};
      fn.params.forEach((p, i) => childScope[p] = ev(n.args[i], scope));
      let result;
      for (const s of fn.body) result = ev(s, childScope);
      return result;
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },
  {
    id: "comp-eval-return",
    title: "Evaluate Return Statements",
    difficulty: "11-advanced-high",
    category: "Compilers",
    description:
      "Implement return statements that immediately exit a function and provide a value. A ReturnStatement node: {type:'ReturnStatement', value}. When encountered, the function should stop executing remaining statements and return the specified value.",
    examples: [
      "function f(x) { if (x > 0) return x; return -x; } => abs value",
    ],
    constraints: [
      "Return immediately exits the function",
      "Statements after return should not execute",
      "Use exception-based control flow for early return",
    ],
    functionName: "evalReturn",
    starterCode: `function evalReturn(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "abs", params: ["x"], body: [
            { type: "IfStatement", condition: { type: "BinaryExpr", op: "<", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 0 } },
              consequent: { type: "ReturnStatement", value: { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: -1 } } },
              alternate: null },
            { type: "ReturnStatement", value: { type: "Identifier", name: "x" } },
          ] },
          { type: "CallExpr", name: "abs", args: [{ type: "NumberLiteral", value: -5 }] },
        ]],
        expected: 5,
        label: "abs(-5)",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "first", params: [], body: [
            { type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 } },
            { type: "ReturnStatement", value: { type: "NumberLiteral", value: 2 } },
          ] },
          { type: "CallExpr", name: "first", args: [] },
        ]],
        expected: 1,
        label: "early return",
      },
    ],
    solution: `function evalReturn(program) {
  const env = {};
  const fns = {};
  class ReturnSignal { constructor(v) { this.value = v; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : env[n.name];
    if (n.type === 'Assignment') { const v = ev(n.expr, scope); if (n.name in scope) scope[n.name] = v; else env[n.name] = v; return v; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'IfStatement') {
      if (ev(n.condition, scope)) return ev(n.consequent, scope);
      return n.alternate ? ev(n.alternate, scope) : undefined;
    }
    if (n.type === 'CallExpr') {
      const fn = fns[n.name];
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
      catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '==': return l===r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },

  // ── Level 12 ──
  {
    id: "comp-eval-recursion",
    title: "Evaluate Recursive Functions",
    difficulty: "12-expert-low",
    category: "Compilers",
    description:
      "Extend the function evaluator to support recursive calls. Functions should be able to call themselves by name. Implement factorial and fibonacci as test cases.",
    examples: [
      "function fact(n) { if (n <= 1) return 1; return n * fact(n-1); } fact(5) => 120",
    ],
    constraints: [
      "Functions can call themselves",
      "Must handle deep recursion (up to ~100 levels)",
    ],
    functionName: "evalRecursion",
    starterCode: `function evalRecursion(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "fact", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "<=", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } },
              consequent: { type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 } }, alternate: null },
            { type: "ReturnStatement", value: { type: "BinaryExpr", op: "*",
              left: { type: "Identifier", name: "n" },
              right: { type: "CallExpr", name: "fact", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } } },
          ] },
          { type: "CallExpr", name: "fact", args: [{ type: "NumberLiteral", value: 5 }] },
        ]],
        expected: 120,
        label: "factorial(5)",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "fib", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "<=", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } },
              consequent: { type: "ReturnStatement", value: { type: "Identifier", name: "n" } }, alternate: null },
            { type: "ReturnStatement", value: { type: "BinaryExpr", op: "+",
              left: { type: "CallExpr", name: "fib", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] },
              right: { type: "CallExpr", name: "fib", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 2 } }] } } },
          ] },
          { type: "CallExpr", name: "fib", args: [{ type: "NumberLiteral", value: 10 }] },
        ]],
        expected: 55,
        label: "fibonacci(10)",
      },
    ],
    solution: `function evalRecursion(program) {
  const env = {};
  const fns = {};
  class ReturnSignal { constructor(v) { this.value = v; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr, scope); return env[n.name]; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'IfStatement') {
      if (ev(n.condition, scope)) return ev(n.consequent, scope);
      return n.alternate ? ev(n.alternate, scope) : undefined;
    }
    if (n.type === 'CallExpr') {
      const fn = fns[n.name];
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
      catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },
  {
    id: "comp-eval-closures",
    title: "Evaluate Closures",
    difficulty: "12-expert-low",
    category: "Compilers",
    description:
      "Implement closures: functions that capture their defining environment. A function should remember variables from the scope where it was defined. Implement makeCounter() that returns a function which increments and returns a count each time it's called.",
    examples: [
      "let counter = makeCounter(); counter() => 1; counter() => 2",
    ],
    constraints: [
      "Closures capture their defining scope",
      "Each closure instance has its own captured variables",
    ],
    functionName: "evalClosures",
    starterCode: `function evalClosures(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "makeAdder", params: ["x"], body: [
            { type: "ReturnStatement", value: { type: "FunctionExpr", params: ["y"], body: [
              { type: "ReturnStatement", value: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "y" } } },
            ] } },
          ] },
          { type: "Assignment", name: "add5", expr: { type: "CallExpr", name: "makeAdder", args: [{ type: "NumberLiteral", value: 5 }] } },
          { type: "CallExpr", callee: { type: "Identifier", name: "add5" }, args: [{ type: "NumberLiteral", value: 3 }] },
        ]],
        expected: 8,
        label: "makeAdder(5)(3)",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "makeAdder", params: ["x"], body: [
            { type: "ReturnStatement", value: { type: "FunctionExpr", params: ["y"], body: [
              { type: "ReturnStatement", value: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "y" } } },
            ] } },
          ] },
          { type: "Assignment", name: "add10", expr: { type: "CallExpr", name: "makeAdder", args: [{ type: "NumberLiteral", value: 10 }] } },
          { type: "CallExpr", callee: { type: "Identifier", name: "add10" }, args: [{ type: "NumberLiteral", value: 7 }] },
        ]],
        expected: 17,
        label: "makeAdder(10)(7)",
      },
    ],
    solution: `function evalClosures(program) {
  const globalEnv = {};
  const fns = {};
  class ReturnSignal { constructor(v) { this.value = v; } }
  class Closure { constructor(params, body, env) { this.params = params; this.body = body; this.env = {...env}; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : globalEnv[n.name];
    if (n.type === 'Assignment') { const v = ev(n.expr, scope); globalEnv[n.name] = v; return v; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'FunctionExpr') return new Closure(n.params, n.body, scope);
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'CallExpr') {
      let fn;
      if (n.name) fn = fns[n.name];
      else if (n.callee) fn = ev(n.callee, scope);
      if (fn instanceof Closure) {
        const cs = {...fn.env};
        fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
        try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
        catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
      }
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
      catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },
  {
    id: "comp-call-stack",
    title: "Implement a Call Stack",
    difficulty: "12-expert-low",
    category: "Compilers",
    description:
      "Implement a call stack tracker for your interpreter. Given a program that calls functions, track the call stack and return the maximum call stack depth reached during execution. Return an object {result, maxDepth}.",
    examples: [
      "fact(3) calls: main->fact(3)->fact(2)->fact(1), maxDepth = 3",
    ],
    constraints: [
      "Track function entry and exit",
      "Return both the result and the max depth",
    ],
    functionName: "evalWithStack",
    starterCode: `function evalWithStack(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "fact", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "<=", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } },
              consequent: { type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 } }, alternate: null },
            { type: "ReturnStatement", value: { type: "BinaryExpr", op: "*",
              left: { type: "Identifier", name: "n" },
              right: { type: "CallExpr", name: "fact", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } } },
          ] },
          { type: "CallExpr", name: "fact", args: [{ type: "NumberLiteral", value: 4 }] },
        ]],
        expected: { result: 24, maxDepth: 4 },
        label: "factorial(4) depth",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "id", params: ["x"], body: [
            { type: "ReturnStatement", value: { type: "Identifier", name: "x" } },
          ] },
          { type: "CallExpr", name: "id", args: [{ type: "NumberLiteral", value: 42 }] },
        ]],
        expected: { result: 42, maxDepth: 1 },
        label: "single call depth 1",
      },
    ],
    solution: `function evalWithStack(program) {
  const env = {};
  const fns = {};
  let depth = 0, maxDepth = 0;
  class ReturnSignal { constructor(v) { this.value = v; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr, scope); return env[n.name]; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'IfStatement') {
      if (ev(n.condition, scope)) return ev(n.consequent, scope);
      return n.alternate ? ev(n.alternate, scope) : undefined;
    }
    if (n.type === 'CallExpr') {
      const fn = fns[n.name];
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      depth++; maxDepth = Math.max(maxDepth, depth);
      try { let r; for (const s of fn.body) r = ev(s, cs); depth--; return r; }
      catch(e) { if (e instanceof ReturnSignal) { depth--; return e.value; } throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return { result, maxDepth };
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 13-14: Type Checking / Static Analysis
  // ══════════════════════════════════════════════════════

  // ── Level 13 ──
  {
    id: "comp-type-check-basic",
    title: "Basic Type Checker",
    difficulty: "13-expert",
    category: "Compilers",
    description:
      "Implement a basic type checker for arithmetic expressions. Given an AST with type annotations, verify that operations are valid: number + number = number, string + string = string, number + string = error. Return {valid: boolean, type: string} or {valid: false, error: string}.",
    examples: [
      "typeCheck({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:2}}) => {valid:true, type:'number'}",
    ],
    constraints: [
      "number op number => number (for +,-,*,/)",
      "string + string => string",
      "Mismatched types produce an error",
    ],
    functionName: "typeCheck",
    starterCode: `function typeCheck(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: { valid: true, type: "number" },
        label: "number + number",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "StringLiteral", value: "a" }, right: { type: "StringLiteral", value: "b" } }],
        expected: { valid: true, type: "string" },
        label: "string + string",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "StringLiteral", value: "a" } }],
        expected: { valid: false, error: "Type mismatch: number + string" },
        label: "number + string error",
      },
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "StringLiteral", value: "a" }, right: { type: "StringLiteral", value: "b" } }],
        expected: { valid: false, error: "Cannot apply * to string" },
        label: "string * string error",
      },
      {
        input: [{ type: "NumberLiteral", value: 42 }],
        expected: { valid: true, type: "number" },
        label: "number literal",
      },
    ],
    solution: `function typeCheck(node) {
  if (node.type === 'NumberLiteral') return { valid: true, type: 'number' };
  if (node.type === 'StringLiteral') return { valid: true, type: 'string' };
  if (node.type === 'BooleanLiteral') return { valid: true, type: 'boolean' };
  if (node.type === 'BinaryExpr') {
    const left = typeCheck(node.left);
    const right = typeCheck(node.right);
    if (!left.valid) return left;
    if (!right.valid) return right;
    if (node.op === '+') {
      if (left.type === right.type && (left.type === 'number' || left.type === 'string'))
        return { valid: true, type: left.type };
      return { valid: false, error: 'Type mismatch: ' + left.type + ' + ' + right.type };
    }
    if ('*-/'.includes(node.op)) {
      if (left.type !== 'number') return { valid: false, error: 'Cannot apply ' + node.op + ' to ' + left.type };
      if (right.type !== 'number') return { valid: false, error: 'Cannot apply ' + node.op + ' to ' + right.type };
      return { valid: true, type: 'number' };
    }
  }
  return { valid: false, error: 'Unknown node type' };
}`,
  },
  {
    id: "comp-type-inference",
    title: "Simple Type Inference",
    difficulty: "13-expert",
    category: "Compilers",
    description:
      "Implement basic type inference. Given a program with variable assignments (no explicit types), infer the type of each variable from its assigned expression. Return a map of variable name -> inferred type. Types: 'number', 'string', 'boolean'.",
    examples: [
      "inferTypes([assign('x', 5), assign('y', 'hello')]) => {x:'number', y:'string'}",
    ],
    constraints: [
      "Infer types from right-hand side of assignments",
      "Binary expressions between same types produce that type",
      "Comparison expressions produce 'boolean'",
    ],
    functionName: "inferTypes",
    starterCode: `function inferTypes(statements) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Assignment", name: "y", expr: { type: "StringLiteral", value: "hello" } },
        ]],
        expected: { x: "number", y: "string" },
        label: "basic inference",
      },
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 1 } },
          { type: "Assignment", name: "b", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "NumberLiteral", value: 2 } } },
        ]],
        expected: { a: "number", b: "number" },
        label: "inference through expression",
      },
      {
        input: [[
          { type: "Assignment", name: "flag", expr: { type: "BinaryExpr", op: ">", left: { type: "NumberLiteral", value: 5 }, right: { type: "NumberLiteral", value: 3 } } },
        ]],
        expected: { flag: "boolean" },
        label: "comparison produces boolean",
      },
    ],
    solution: `function inferTypes(statements) {
  const types = {};
  function infer(node) {
    if (node.type === 'NumberLiteral') return 'number';
    if (node.type === 'StringLiteral') return 'string';
    if (node.type === 'BooleanLiteral') return 'boolean';
    if (node.type === 'Identifier') return types[node.name] || 'unknown';
    if (node.type === 'BinaryExpr') {
      if (['==','!=','<','>','<=','>='].includes(node.op)) return 'boolean';
      const lt = infer(node.left);
      return lt;
    }
    return 'unknown';
  }
  for (const s of statements) {
    if (s.type === 'Assignment') types[s.name] = infer(s.expr);
  }
  return types;
}`,
  },

  // ── Level 14 ──
  {
    id: "comp-error-reporter",
    title: "Compile Error Reporter",
    difficulty: "14-expert-high",
    category: "Compilers",
    description:
      "Implement a compiler error reporter. Given an AST and source code, collect all errors (type mismatches, undefined variables, etc.) with their locations. Return an array of {message, line, col} error objects. Check for: undefined variables, type mismatches in operations, and division by zero.",
    examples: [
      "report(program) => [{message:'Undefined variable: y', line:2, col:5}]",
    ],
    constraints: [
      "Collect ALL errors, don't stop at the first one",
      "Include line and column in each error",
    ],
    functionName: "reportErrors",
    starterCode: `function reportErrors(ast) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 }, line: 1, col: 1 },
          { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "y", line: 2, col: 5 }, right: { type: "NumberLiteral", value: 1 }, line: 2, col: 1 },
        ]],
        expected: [{ message: "Undefined variable: y", line: 2, col: 5 }],
        label: "undefined variable",
      },
      {
        input: [[
          { type: "BinaryExpr", op: "/",
            left: { type: "NumberLiteral", value: 10, line: 1, col: 1 },
            right: { type: "NumberLiteral", value: 0, line: 1, col: 5 },
            line: 1, col: 3 },
        ]],
        expected: [{ message: "Division by zero", line: 1, col: 3 }],
        label: "division by zero",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 }, line: 1, col: 1 },
          { type: "Identifier", name: "x", line: 2, col: 1 },
        ]],
        expected: [],
        label: "no errors",
      },
    ],
    solution: `function reportErrors(ast) {
  const errors = [];
  const defined = new Set();
  function check(node) {
    if (!node) return;
    if (node.type === 'NumberLiteral') return 'number';
    if (node.type === 'StringLiteral') return 'string';
    if (node.type === 'BooleanLiteral') return 'boolean';
    if (node.type === 'Identifier') {
      if (!defined.has(node.name)) errors.push({message:'Undefined variable: '+node.name, line:node.line, col:node.col});
      return 'unknown';
    }
    if (node.type === 'Assignment') {
      check(node.expr);
      defined.add(node.name);
      return;
    }
    if (node.type === 'BinaryExpr') {
      if (node.op === '/' && node.right.type === 'NumberLiteral' && node.right.value === 0)
        errors.push({message:'Division by zero', line:node.line, col:node.col});
      check(node.left);
      check(node.right);
      return 'unknown';
    }
  }
  for (const s of ast) check(s);
  return errors;
}`,
  },
  {
    id: "comp-unused-vars",
    title: "Detect Unused Variables",
    difficulty: "14-expert-high",
    category: "Compilers",
    description:
      "Implement a static analysis pass that detects unused variables. Given a program AST, find all variables that are assigned but never read. Return an array of unused variable names sorted alphabetically.",
    examples: [
      "unusedVars([assign('x',5), assign('y',10), read('x')]) => ['y']",
    ],
    constraints: [
      "A variable is 'used' if it appears in any Identifier node (not in Assignment left-hand side)",
      "Return sorted array of unused variable names",
    ],
    functionName: "unusedVars",
    starterCode: `function unusedVars(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Assignment", name: "y", expr: { type: "NumberLiteral", value: 10 } },
          { type: "Identifier", name: "x" },
        ]],
        expected: ["y"],
        label: "y is unused",
      },
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 1 } },
          { type: "Assignment", name: "b", expr: { type: "Identifier", name: "a" } },
          { type: "Identifier", name: "b" },
        ]],
        expected: [],
        label: "all used",
      },
      {
        input: [[
          { type: "Assignment", name: "c", expr: { type: "NumberLiteral", value: 3 } },
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 1 } },
          { type: "Assignment", name: "b", expr: { type: "NumberLiteral", value: 2 } },
        ]],
        expected: ["a", "b", "c"],
        label: "all unused, sorted",
      },
    ],
    solution: `function unusedVars(program) {
  const declared = new Set();
  const used = new Set();
  function walk(node) {
    if (!node) return;
    if (node.type === 'Assignment') { declared.add(node.name); walk(node.expr); return; }
    if (node.type === 'Identifier') { used.add(node.name); return; }
    if (node.type === 'BinaryExpr') { walk(node.left); walk(node.right); return; }
    if (node.type === 'NumberLiteral' || node.type === 'StringLiteral') return;
  }
  for (const s of program) walk(s);
  return [...declared].filter(v => !used.has(v)).sort();
}`,
  },
  {
    id: "comp-lint-rules",
    title: "Implement Lint Rules",
    difficulty: "14-expert-high",
    category: "Compilers",
    description:
      "Implement a simple linter with three rules: (1) no-constant-condition: warn if if/while condition is a literal, (2) no-self-assign: warn if variable is assigned to itself, (3) no-unreachable: warn if statements follow a return. Return array of {rule, message, line}.",
    examples: [
      "lint([{type:'IfStatement',condition:{type:'BooleanLiteral',value:true},...}]) => [{rule:'no-constant-condition',...}]",
    ],
    constraints: [
      "Check all three rules",
      "Return all violations found",
    ],
    functionName: "lint",
    starterCode: `function lint(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: true }, consequent: { type: "NumberLiteral", value: 1 }, alternate: null, line: 1 },
        ]],
        expected: [{ rule: "no-constant-condition", message: "Condition is always truthy", line: 1 }],
        label: "constant condition",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "Identifier", name: "x" }, line: 1 },
        ]],
        expected: [{ rule: "no-self-assign", message: "Variable 'x' is assigned to itself", line: 1 }],
        label: "self assignment",
      },
      {
        input: [[
          { type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 }, line: 1 },
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 2 }, line: 2 },
        ]],
        expected: [{ rule: "no-unreachable", message: "Unreachable code after return", line: 2 }],
        label: "unreachable code",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 5 }, line: 1 },
        ]],
        expected: [],
        label: "no violations",
      },
    ],
    solution: `function lint(program) {
  const warnings = [];
  let afterReturn = false;
  for (const stmt of program) {
    if (afterReturn) {
      warnings.push({ rule: 'no-unreachable', message: 'Unreachable code after return', line: stmt.line });
      continue;
    }
    if (stmt.type === 'IfStatement' || stmt.type === 'WhileStatement') {
      const c = stmt.condition;
      if (c.type === 'BooleanLiteral' || c.type === 'NumberLiteral' || c.type === 'StringLiteral') {
        warnings.push({ rule: 'no-constant-condition', message: 'Condition is always truthy', line: stmt.line });
      }
    }
    if (stmt.type === 'Assignment' && stmt.expr.type === 'Identifier' && stmt.expr.name === stmt.name) {
      warnings.push({ rule: 'no-self-assign', message: "Variable '" + stmt.name + "' is assigned to itself", line: stmt.line });
    }
    if (stmt.type === 'ReturnStatement') afterReturn = true;
  }
  return warnings;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 15-16: Bytecode Compilation / Stack VM
  // ══════════════════════════════════════════════════════

  // ── Level 15 ──
  {
    id: "comp-stack-vm",
    title: "Stack-Based Virtual Machine",
    difficulty: "15-master-low",
    category: "Compilers",
    description:
      "Implement a stack-based virtual machine that executes bytecode instructions. Instructions: PUSH <n>, ADD, SUB, MUL, DIV, POP, DUP. The VM has a stack. PUSH puts a value on the stack. Binary ops pop two values, compute, and push the result. Return the top of the stack after execution.",
    examples: [
      "runVM(['PUSH 3', 'PUSH 4', 'ADD']) => 7",
      "runVM(['PUSH 5', 'DUP', 'MUL']) => 25",
    ],
    constraints: [
      "PUSH takes one numeric argument",
      "Binary ops pop right first, then left",
      "POP discards top of stack",
      "DUP duplicates top of stack",
    ],
    functionName: "runVM",
    starterCode: `function runVM(instructions) {\n  // Your code here\n}`,
    testCases: [
      { input: [["PUSH 3", "PUSH 4", "ADD"]], expected: 7, label: "3 + 4" },
      { input: [["PUSH 10", "PUSH 3", "SUB"]], expected: 7, label: "10 - 3" },
      { input: [["PUSH 5", "DUP", "MUL"]], expected: 25, label: "5 * 5" },
      { input: [["PUSH 1", "PUSH 2", "PUSH 3", "ADD", "ADD"]], expected: 6, label: "1 + 2 + 3" },
      { input: [["PUSH 20", "PUSH 4", "DIV"]], expected: 5, label: "20 / 4" },
    ],
    solution: `function runVM(instructions) {
  const stack = [];
  for (const instr of instructions) {
    const parts = instr.split(' ');
    switch (parts[0]) {
      case 'PUSH': stack.push(Number(parts[1])); break;
      case 'ADD': { const r = stack.pop(), l = stack.pop(); stack.push(l + r); break; }
      case 'SUB': { const r = stack.pop(), l = stack.pop(); stack.push(l - r); break; }
      case 'MUL': { const r = stack.pop(), l = stack.pop(); stack.push(l * r); break; }
      case 'DIV': { const r = stack.pop(), l = stack.pop(); stack.push(l / r); break; }
      case 'POP': stack.pop(); break;
      case 'DUP': stack.push(stack[stack.length - 1]); break;
    }
  }
  return stack[stack.length - 1];
}`,
  },
  {
    id: "comp-compile-to-stack",
    title: "Compile AST to Stack Bytecode",
    difficulty: "15-master-low",
    category: "Compilers",
    description:
      "Compile an arithmetic AST into stack-based bytecode instructions. NumberLiteral => PUSH <value>. BinaryExpr => compile left, compile right, then the operation (ADD/SUB/MUL/DIV). Return array of instruction strings.",
    examples: [
      "compile({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:3},right:{type:'NumberLiteral',value:4}}) => ['PUSH 3','PUSH 4','ADD']",
    ],
    constraints: [
      "Post-order traversal of the AST",
      "Use instruction names: PUSH, ADD, SUB, MUL, DIV",
    ],
    functionName: "compileToStack",
    starterCode: `function compileToStack(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "NumberLiteral", value: 42 }],
        expected: ["PUSH 42"],
        label: "single number",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 3 }, right: { type: "NumberLiteral", value: 4 } }],
        expected: ["PUSH 3", "PUSH 4", "ADD"],
        label: "3 + 4",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        }],
        expected: ["PUSH 1", "PUSH 2", "ADD", "PUSH 3", "MUL"],
        label: "(1+2)*3",
      },
    ],
    solution: `function compileToStack(node) {
  const ops = {'+':'ADD','-':'SUB','*':'MUL','/':'DIV'};
  const instructions = [];
  function emit(node) {
    if (node.type === 'NumberLiteral') { instructions.push('PUSH ' + node.value); return; }
    if (node.type === 'BinaryExpr') {
      emit(node.left);
      emit(node.right);
      instructions.push(ops[node.op]);
    }
  }
  emit(node);
  return instructions;
}`,
  },

  // ── Level 16 ──
  {
    id: "comp-vm-variables",
    title: "VM with Variables (STORE/LOAD)",
    difficulty: "16-master",
    category: "Compilers",
    description:
      "Extend the stack VM with variable support. Add instructions: STORE <name> (pop top and store in variable), LOAD <name> (push variable value onto stack). Execute a program and return the top of stack.",
    examples: [
      "runVMVars(['PUSH 5', 'STORE x', 'LOAD x', 'PUSH 1', 'ADD']) => 6",
    ],
    constraints: [
      "STORE pops the top value",
      "LOAD pushes the variable's value",
      "Undefined variables should push 0",
    ],
    functionName: "runVMVars",
    starterCode: `function runVMVars(instructions) {\n  // Your code here\n}`,
    testCases: [
      { input: [["PUSH 5", "STORE x", "LOAD x", "PUSH 1", "ADD"]], expected: 6, label: "store and load" },
      { input: [["PUSH 10", "STORE a", "PUSH 20", "STORE b", "LOAD a", "LOAD b", "ADD"]], expected: 30, label: "two variables" },
      { input: [["PUSH 3", "STORE x", "PUSH 7", "STORE x", "LOAD x"]], expected: 7, label: "overwrite variable" },
      { input: [["LOAD y"]], expected: 0, label: "undefined variable" },
    ],
    solution: `function runVMVars(instructions) {
  const stack = [];
  const vars = {};
  for (const instr of instructions) {
    const parts = instr.split(' ');
    switch (parts[0]) {
      case 'PUSH': stack.push(Number(parts[1])); break;
      case 'ADD': { const r = stack.pop(), l = stack.pop(); stack.push(l + r); break; }
      case 'SUB': { const r = stack.pop(), l = stack.pop(); stack.push(l - r); break; }
      case 'MUL': { const r = stack.pop(), l = stack.pop(); stack.push(l * r); break; }
      case 'DIV': { const r = stack.pop(), l = stack.pop(); stack.push(l / r); break; }
      case 'STORE': vars[parts[1]] = stack.pop(); break;
      case 'LOAD': stack.push(vars[parts[1]] ?? 0); break;
      case 'POP': stack.pop(); break;
      case 'DUP': stack.push(stack[stack.length - 1]); break;
    }
  }
  return stack[stack.length - 1];
}`,
  },
  {
    id: "comp-vm-jumps",
    title: "VM with Jumps and Labels",
    difficulty: "16-master",
    category: "Compilers",
    description:
      "Extend the VM with control flow: LABEL <name> (marks a position), JMP <label> (unconditional jump), JZ <label> (jump if top of stack is 0, pops it), JNZ <label> (jump if not zero, pops it). Implement conditional loops.",
    examples: [
      "VM: PUSH 5, STORE i, LABEL loop, LOAD i, JZ end, LOAD i, PUSH 1, SUB, STORE i, JMP loop, LABEL end => counts down from 5",
    ],
    constraints: [
      "LABEL does not affect the stack",
      "JZ and JNZ pop the top value",
      "JMP is unconditional",
    ],
    functionName: "runVMJumps",
    starterCode: `function runVMJumps(instructions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          "PUSH 3", "STORE i", "PUSH 0", "STORE sum",
          "LABEL loop", "LOAD i", "JZ end",
          "LOAD sum", "LOAD i", "ADD", "STORE sum",
          "LOAD i", "PUSH 1", "SUB", "STORE i",
          "JMP loop", "LABEL end", "LOAD sum",
        ]],
        expected: 6,
        label: "sum 1+2+3",
      },
      {
        input: [["PUSH 0", "JZ skip", "PUSH 99", "LABEL skip", "PUSH 42"]],
        expected: 42,
        label: "conditional skip",
      },
      {
        input: [["PUSH 1", "JZ skip", "PUSH 10", "LABEL skip"]],
        expected: 10,
        label: "JZ not taken",
      },
    ],
    solution: `function runVMJumps(instructions) {
  const stack = [];
  const vars = {};
  const labels = {};
  for (let i = 0; i < instructions.length; i++) {
    const parts = instructions[i].split(' ');
    if (parts[0] === 'LABEL') labels[parts[1]] = i;
  }
  let ip = 0;
  let safety = 0;
  while (ip < instructions.length && safety++ < 100000) {
    const parts = instructions[ip].split(' ');
    switch (parts[0]) {
      case 'PUSH': stack.push(Number(parts[1])); ip++; break;
      case 'ADD': { const r = stack.pop(), l = stack.pop(); stack.push(l + r); ip++; break; }
      case 'SUB': { const r = stack.pop(), l = stack.pop(); stack.push(l - r); ip++; break; }
      case 'MUL': { const r = stack.pop(), l = stack.pop(); stack.push(l * r); ip++; break; }
      case 'DIV': { const r = stack.pop(), l = stack.pop(); stack.push(l / r); ip++; break; }
      case 'STORE': vars[parts[1]] = stack.pop(); ip++; break;
      case 'LOAD': stack.push(vars[parts[1]] ?? 0); ip++; break;
      case 'LABEL': ip++; break;
      case 'JMP': ip = labels[parts[1]]; break;
      case 'JZ': { const v = stack.pop(); ip = v === 0 ? labels[parts[1]] : ip + 1; break; }
      case 'JNZ': { const v = stack.pop(); ip = v !== 0 ? labels[parts[1]] : ip + 1; break; }
      case 'POP': stack.pop(); ip++; break;
      case 'DUP': stack.push(stack[stack.length - 1]); ip++; break;
      default: ip++; break;
    }
  }
  return stack.length > 0 ? stack[stack.length - 1] : 0;
}`,
  },
  {
    id: "comp-compile-if-to-bytecode",
    title: "Compile If/Else to Bytecode",
    difficulty: "16-master",
    category: "Compilers",
    description:
      "Compile an if/else AST node into bytecode with jumps. An IfStatement should compile the condition, then JZ to the else branch (or end), then the consequent body, then JMP past the alternate, then the alternate. Return array of instruction strings.",
    examples: [
      "compileIf: if (x > 0) { 1 } else { 2 } => LOAD x, PUSH 0, GT, JZ else_0, PUSH 1, JMP end_0, LABEL else_0, PUSH 2, LABEL end_0",
    ],
    constraints: [
      "Generate unique labels for each if/else",
      "Handle if without else (alternate is null)",
    ],
    functionName: "compileIf",
    starterCode: `function compileIf(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{
          type: "IfStatement",
          condition: { type: "BooleanLiteral", value: true },
          consequent: { type: "NumberLiteral", value: 1 },
          alternate: { type: "NumberLiteral", value: 2 },
        }],
        expected: ["PUSH 1", "JZ else_0", "PUSH 1", "JMP end_0", "LABEL else_0", "PUSH 2", "LABEL end_0"],
        label: "if true then 1 else 2",
      },
      {
        input: [{
          type: "IfStatement",
          condition: { type: "BooleanLiteral", value: false },
          consequent: { type: "NumberLiteral", value: 10 },
          alternate: null,
        }],
        expected: ["PUSH 0", "JZ end_0", "PUSH 10", "LABEL end_0"],
        label: "if false then 10 (no else)",
      },
    ],
    solution: `function compileIf(node) {
  let labelCount = 0;
  const instructions = [];
  function emit(n) {
    if (n.type === 'NumberLiteral') { instructions.push('PUSH ' + n.value); return; }
    if (n.type === 'BooleanLiteral') { instructions.push('PUSH ' + (n.value ? 1 : 0)); return; }
    if (n.type === 'Identifier') { instructions.push('LOAD ' + n.name); return; }
    if (n.type === 'IfStatement') {
      const id = labelCount++;
      emit(n.condition);
      if (n.alternate) {
        instructions.push('JZ else_' + id);
        emit(n.consequent);
        instructions.push('JMP end_' + id);
        instructions.push('LABEL else_' + id);
        emit(n.alternate);
        instructions.push('LABEL end_' + id);
      } else {
        instructions.push('JZ end_' + id);
        emit(n.consequent);
        instructions.push('LABEL end_' + id);
      }
    }
  }
  emit(node);
  return instructions;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 17-18: Optimization Passes
  // ══════════════════════════════════════════════════════

  // ── Level 17 ──
  {
    id: "comp-constant-folding",
    title: "Constant Folding Optimization",
    difficulty: "17-master-high",
    category: "Compilers",
    description:
      "Implement constant folding: if both operands of a BinaryExpr are NumberLiteral nodes, replace the entire expression with a single NumberLiteral of the computed result. Apply recursively. Return the optimized AST.",
    examples: [
      "fold({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:3},right:{type:'NumberLiteral',value:4}}) => {type:'NumberLiteral',value:7}",
    ],
    constraints: [
      "Only fold when both sides are literals",
      "Apply recursively (bottom-up)",
      "Don't fold if either side contains identifiers",
    ],
    functionName: "constantFold",
    starterCode: `function constantFold(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 3 }, right: { type: "NumberLiteral", value: 4 } }],
        expected: { type: "NumberLiteral", value: 7 },
        label: "fold 3+4 to 7",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } }],
        expected: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } },
        label: "don't fold with variable",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 2 }, right: { type: "NumberLiteral", value: 3 } },
          right: { type: "NumberLiteral", value: 4 },
        }],
        expected: { type: "NumberLiteral", value: 20 },
        label: "recursive fold (2+3)*4",
      },
      {
        input: [{ type: "NumberLiteral", value: 42 }],
        expected: { type: "NumberLiteral", value: 42 },
        label: "already a literal",
      },
    ],
    solution: `function constantFold(node) {
  if (node.type === 'NumberLiteral' || node.type === 'Identifier') return node;
  if (node.type === 'BinaryExpr') {
    const left = constantFold(node.left);
    const right = constantFold(node.right);
    if (left.type === 'NumberLiteral' && right.type === 'NumberLiteral') {
      let value;
      switch (node.op) {
        case '+': value = left.value + right.value; break;
        case '-': value = left.value - right.value; break;
        case '*': value = left.value * right.value; break;
        case '/': value = left.value / right.value; break;
      }
      return { type: 'NumberLiteral', value };
    }
    return { ...node, left, right };
  }
  return node;
}`,
  },
  {
    id: "comp-dead-code-elimination",
    title: "Dead Code Elimination",
    difficulty: "17-master-high",
    category: "Compilers",
    description:
      "Implement dead code elimination. Remove: (1) code after return statements in a function body, (2) if-branches with constant false conditions (keep the else), (3) assignments to variables never read. Given program AST, return optimized AST.",
    examples: [
      "eliminate([return(1), assign('x',2)]) => [return(1)]",
      "eliminate([if(false, a, b)]) => [b]",
    ],
    constraints: [
      "Remove unreachable code after return",
      "Simplify constant-condition if statements",
      "Remove assignments to unused variables",
    ],
    functionName: "eliminateDeadCode",
    starterCode: `function eliminateDeadCode(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 } },
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 2 } },
        ]],
        expected: [{ type: "ReturnStatement", value: { type: "NumberLiteral", value: 1 } }],
        label: "remove after return",
      },
      {
        input: [[
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: false }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } },
        ]],
        expected: [{ type: "NumberLiteral", value: 2 }],
        label: "eliminate false branch",
      },
      {
        input: [[
          { type: "IfStatement", condition: { type: "BooleanLiteral", value: true }, consequent: { type: "NumberLiteral", value: 1 }, alternate: { type: "NumberLiteral", value: 2 } },
        ]],
        expected: [{ type: "NumberLiteral", value: 1 }],
        label: "eliminate true branch keeps consequent",
      },
    ],
    solution: `function eliminateDeadCode(program) {
  const result = [];
  for (const stmt of program) {
    if (stmt.type === 'IfStatement') {
      if (stmt.condition.type === 'BooleanLiteral') {
        if (stmt.condition.value) result.push(stmt.consequent);
        else if (stmt.alternate) result.push(stmt.alternate);
        continue;
      }
    }
    result.push(stmt);
    if (stmt.type === 'ReturnStatement') break;
  }
  return result;
}`,
  },

  // ── Level 18 ──
  {
    id: "comp-common-subexpr",
    title: "Common Subexpression Elimination",
    difficulty: "18-grandmaster",
    category: "Compilers",
    description:
      "Implement common subexpression elimination (CSE). Given a list of assignment statements, detect when the same expression appears multiple times and replace subsequent occurrences with a reference to the first computation. Return the optimized program with a count of eliminated subexpressions.",
    examples: [
      "CSE: a = x+y; b = x+y; => a = x+y; b = a; (1 eliminated)",
    ],
    constraints: [
      "Two expressions are 'same' if they have the same structure and values",
      "Only eliminate within the same scope level",
      "Return {program, eliminated} with the count",
    ],
    functionName: "eliminateCSE",
    starterCode: `function eliminateCSE(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "y" } } },
          { type: "Assignment", name: "b", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "y" } } },
        ]],
        expected: {
          program: [
            { type: "Assignment", name: "a", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "y" } } },
            { type: "Assignment", name: "b", expr: { type: "Identifier", name: "a" } },
          ],
          eliminated: 1,
        },
        label: "x+y appears twice",
      },
      {
        input: [[
          { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 5 } },
          { type: "Assignment", name: "b", expr: { type: "NumberLiteral", value: 10 } },
        ]],
        expected: {
          program: [
            { type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 5 } },
            { type: "Assignment", name: "b", expr: { type: "NumberLiteral", value: 10 } },
          ],
          eliminated: 0,
        },
        label: "no common subexpressions",
      },
    ],
    solution: `function eliminateCSE(program) {
  function exprKey(node) {
    if (node.type === 'NumberLiteral') return 'num:' + node.value;
    if (node.type === 'Identifier') return 'id:' + node.name;
    if (node.type === 'BinaryExpr') return 'bin:' + node.op + '(' + exprKey(node.left) + ',' + exprKey(node.right) + ')';
    return JSON.stringify(node);
  }
  const seen = {};
  let eliminated = 0;
  const result = program.map(stmt => {
    if (stmt.type === 'Assignment') {
      const key = exprKey(stmt.expr);
      if (key.startsWith('bin:') && seen[key]) {
        eliminated++;
        return { ...stmt, expr: { type: 'Identifier', name: seen[key] } };
      }
      if (key.startsWith('bin:')) seen[key] = stmt.name;
    }
    return stmt;
  });
  return { program: result, eliminated };
}`,
  },
  {
    id: "comp-strength-reduction",
    title: "Strength Reduction",
    difficulty: "18-grandmaster",
    category: "Compilers",
    description:
      "Implement strength reduction optimization. Replace expensive operations with cheaper equivalents: x * 2 => x + x (or x << 1), x * 1 => x, x + 0 => x, x * 0 => 0, x / 1 => x, x - 0 => x. Return the optimized AST.",
    examples: [
      "reduce(x * 2) => x + x",
      "reduce(x * 1) => x",
      "reduce(x + 0) => x",
    ],
    constraints: [
      "Only reduce when one operand is a known constant (0, 1, 2)",
      "Apply recursively",
    ],
    functionName: "strengthReduce",
    starterCode: `function strengthReduce(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 2 } }],
        expected: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "Identifier", name: "x" } },
        label: "x*2 => x+x",
      },
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } }],
        expected: { type: "Identifier", name: "x" },
        label: "x*1 => x",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 0 } }],
        expected: { type: "Identifier", name: "x" },
        label: "x+0 => x",
      },
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 0 } }],
        expected: { type: "NumberLiteral", value: 0 },
        label: "x*0 => 0",
      },
      {
        input: [{ type: "BinaryExpr", op: "/", left: { type: "Identifier", name: "y" }, right: { type: "NumberLiteral", value: 1 } }],
        expected: { type: "Identifier", name: "y" },
        label: "y/1 => y",
      },
    ],
    solution: `function strengthReduce(node) {
  if (node.type !== 'BinaryExpr') return node;
  const left = strengthReduce(node.left);
  const right = strengthReduce(node.right);
  const isNum = (n, v) => n.type === 'NumberLiteral' && n.value === v;
  if (node.op === '*') {
    if (isNum(right, 0) || isNum(left, 0)) return { type: 'NumberLiteral', value: 0 };
    if (isNum(right, 1)) return left;
    if (isNum(left, 1)) return right;
    if (isNum(right, 2)) return { type: 'BinaryExpr', op: '+', left, right: left };
    if (isNum(left, 2)) return { type: 'BinaryExpr', op: '+', left: right, right };
  }
  if (node.op === '+') {
    if (isNum(right, 0)) return left;
    if (isNum(left, 0)) return right;
  }
  if (node.op === '-' && isNum(right, 0)) return left;
  if (node.op === '/' && isNum(right, 1)) return left;
  return { ...node, left, right };
}`,
  },
  {
    id: "comp-peephole",
    title: "Peephole Optimizer",
    difficulty: "18-grandmaster",
    category: "Compilers",
    description:
      "Implement a peephole optimizer for bytecode. Scan the instruction list and apply local optimizations: (1) PUSH x, POP => remove both, (2) PUSH x, PUSH y, ADD where x,y are constants => PUSH (x+y), (3) LOAD x, STORE x => remove both, (4) DUP, POP => remove both. Return optimized instructions.",
    examples: [
      "peephole(['PUSH 3', 'POP', 'PUSH 5']) => ['PUSH 5']",
      "peephole(['PUSH 3', 'PUSH 4', 'ADD']) => ['PUSH 7']",
    ],
    constraints: [
      "Apply rules until no more optimizations are possible",
      "Process from left to right, then repeat if changes were made",
    ],
    functionName: "peepholeOptimize",
    starterCode: `function peepholeOptimize(instructions) {\n  // Your code here\n}`,
    testCases: [
      { input: [["PUSH 3", "POP", "PUSH 5"]], expected: ["PUSH 5"], label: "remove PUSH/POP" },
      { input: [["PUSH 3", "PUSH 4", "ADD"]], expected: ["PUSH 7"], label: "fold constants" },
      { input: [["LOAD x", "STORE x"]], expected: [], label: "remove LOAD/STORE same" },
      { input: [["DUP", "POP"]], expected: [], label: "remove DUP/POP" },
      { input: [["PUSH 1", "PUSH 2", "ADD", "PUSH 3", "MUL"]], expected: ["PUSH 3", "PUSH 3", "MUL"], label: "partial fold" },
    ],
    solution: `function peepholeOptimize(instructions) {
  let changed = true;
  let instrs = [...instructions];
  while (changed) {
    changed = false;
    const next = [];
    let i = 0;
    while (i < instrs.length) {
      if (i + 1 < instrs.length) {
        const a = instrs[i], b = instrs[i+1];
        if (a.startsWith('PUSH') && b === 'POP') { i += 2; changed = true; continue; }
        if (a === 'DUP' && b === 'POP') { i += 2; changed = true; continue; }
        if (a.startsWith('LOAD ') && b.startsWith('STORE ') && a.split(' ')[1] === b.split(' ')[1]) { i += 2; changed = true; continue; }
      }
      if (i + 2 < instrs.length) {
        const a = instrs[i], b = instrs[i+1], c = instrs[i+2];
        if (a.startsWith('PUSH') && b.startsWith('PUSH') && ['ADD','SUB','MUL','DIV'].includes(c)) {
          const x = Number(a.split(' ')[1]), y = Number(b.split(' ')[1]);
          let val;
          if (c === 'ADD') val = x + y;
          else if (c === 'SUB') val = x - y;
          else if (c === 'MUL') val = x * y;
          else val = x / y;
          next.push('PUSH ' + val);
          i += 3; changed = true; continue;
        }
      }
      next.push(instrs[i++]);
    }
    instrs = next;
  }
  return instrs;
}`,
  },

  // ══════════════════════════════════════════════════════
  // LEVEL 19-20: GC / Register Allocation / JIT Concepts
  // ══════════════════════════════════════════════════════

  // ── Level 19 ──
  {
    id: "comp-ref-counting",
    title: "Reference Counting Garbage Collector",
    difficulty: "19-legendary",
    category: "Compilers",
    description:
      "Implement a reference counting garbage collector. Create a memory manager with: alloc(value) -> id, addRef(id), release(id), getAlive() -> count. When an object's reference count reaches 0, it is freed. Return the memory manager object.",
    examples: [
      "let mm = createRefCountGC(); let id = mm.alloc('data'); mm.release(id); mm.getAlive() => 0",
    ],
    constraints: [
      "alloc starts with refcount 1",
      "release decrements refcount, frees at 0",
      "addRef increments refcount",
      "getAlive returns count of objects with refcount > 0",
    ],
    functionName: "createRefCountGC",
    starterCode: `function createRefCountGC() {\n  // Your code here\n}`,
    testCases: [
      { input: ["alloc-release"], expected: 0, label: "alloc then release => 0 alive" },
      { input: ["alloc-two"], expected: 2, label: "alloc two => 2 alive" },
      { input: ["addref-release-twice"], expected: 0, label: "addRef then release twice => 0" },
      { input: ["mixed"], expected: 1, label: "mixed operations => 1 alive" },
    ],
    solution: `function createRefCountGC() {
  let nextId = 0;
  const objects = {};
  return {
    alloc(value) {
      const id = nextId++;
      objects[id] = { value, refCount: 1 };
      return id;
    },
    addRef(id) {
      if (objects[id]) objects[id].refCount++;
    },
    release(id) {
      if (objects[id]) {
        objects[id].refCount--;
        if (objects[id].refCount <= 0) delete objects[id];
      }
    },
    getAlive() {
      return Object.keys(objects).length;
    },
    get(id) {
      return objects[id]?.value;
    }
  };
}`,
  },
  {
    id: "comp-mark-sweep",
    title: "Mark-Sweep Garbage Collector",
    difficulty: "19-legendary",
    category: "Compilers",
    description:
      "Implement a mark-and-sweep garbage collector. Objects can reference other objects. Given a set of root references and a heap of objects (each with an array of references to other objects), perform mark-sweep and return the IDs of objects that would be collected (freed).",
    examples: [
      "markSweep(roots:[0], heap:{0:{refs:[1]}, 1:{refs:[]}, 2:{refs:[]}}) => [2] (object 2 is unreachable)",
    ],
    constraints: [
      "Mark phase: traverse from roots, marking reachable objects",
      "Sweep phase: collect all unmarked objects",
      "Handle cycles (objects referencing each other)",
    ],
    functionName: "markSweep",
    starterCode: `function markSweep(roots, heap) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[0], { 0: { refs: [1] }, 1: { refs: [] }, 2: { refs: [] } }],
        expected: [2],
        label: "object 2 unreachable",
      },
      {
        input: [[0], { 0: { refs: [] }, 1: { refs: [2] }, 2: { refs: [1] } }],
        expected: [1, 2],
        label: "cycle unreachable from root",
      },
      {
        input: [[0], { 0: { refs: [1, 2] }, 1: { refs: [] }, 2: { refs: [] } }],
        expected: [],
        label: "all reachable",
      },
      {
        input: [[], { 0: { refs: [] }, 1: { refs: [] } }],
        expected: [0, 1],
        label: "no roots, all collected",
      },
    ],
    solution: `function markSweep(roots, heap) {
  const marked = new Set();
  function mark(id) {
    if (marked.has(id) || !heap[id]) return;
    marked.add(id);
    for (const ref of heap[id].refs) mark(ref);
  }
  for (const root of roots) mark(root);
  const collected = [];
  for (const id of Object.keys(heap).map(Number).sort((a,b) => a-b)) {
    if (!marked.has(id)) collected.push(id);
  }
  return collected;
}`,
  },
  {
    id: "comp-register-alloc",
    title: "Simple Register Allocation",
    difficulty: "19-legendary",
    category: "Compilers",
    description:
      "Implement a simple register allocator using a linear scan algorithm. Given a list of variable live ranges [{name, start, end}] and a number of available registers, assign each variable to a register. If not enough registers, mark variables for spilling. Return {assignments: {name: register_number}, spilled: [names]}.",
    examples: [
      "allocRegs([{name:'a',start:0,end:5},{name:'b',start:3,end:8}], 2) => {assignments:{a:0,b:1}, spilled:[]}",
    ],
    constraints: [
      "Process ranges sorted by start position",
      "When out of registers, spill the range ending latest",
      "Register numbers start at 0",
    ],
    functionName: "allocRegisters",
    starterCode: `function allocRegisters(ranges, numRegs) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ name: "a", start: 0, end: 5 }, { name: "b", start: 3, end: 8 }],
          2,
        ],
        expected: { assignments: { a: 0, b: 1 }, spilled: [] },
        label: "two vars, two regs",
      },
      {
        input: [
          [{ name: "a", start: 0, end: 10 }, { name: "b", start: 1, end: 5 }, { name: "c", start: 2, end: 8 }],
          2,
        ],
        expected: { assignments: { b: 1, c: 1 }, spilled: ["a"] },
        label: "spill longest range",
      },
      {
        input: [
          [{ name: "x", start: 0, end: 2 }, { name: "y", start: 3, end: 5 }],
          1,
        ],
        expected: { assignments: { x: 0, y: 0 }, spilled: [] },
        label: "non-overlapping, reuse register",
      },
    ],
    solution: `function allocRegisters(ranges, numRegs) {
  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  const assignments = {};
  const spilled = [];
  const active = [];
  function expireOld(point) {
    for (let i = active.length - 1; i >= 0; i--) {
      if (active[i].end < point) active.splice(i, 1);
    }
  }
  function getFreeReg() {
    const used = new Set(active.map(a => assignments[a.name]));
    for (let r = 0; r < numRegs; r++) if (!used.has(r)) return r;
    return -1;
  }
  for (const range of sorted) {
    expireOld(range.start);
    if (active.length >= numRegs) {
      const longest = active.reduce((max, a) => a.end > max.end ? a : max, active[0]);
      if (longest.end > range.end) {
        spilled.push(longest.name);
        const reg = assignments[longest.name];
        delete assignments[longest.name];
        active.splice(active.indexOf(longest), 1);
        assignments[range.name] = reg;
        active.push(range);
      } else {
        spilled.push(range.name);
      }
    } else {
      const reg = getFreeReg();
      assignments[range.name] = reg;
      active.push(range);
    }
  }
  return { assignments, spilled: spilled.sort() };
}`,
  },

  // ── Level 20 ──
  {
    id: "comp-jit-trace",
    title: "JIT Trace Recorder",
    difficulty: "20-impossible",
    category: "Compilers",
    description:
      "Implement a simple JIT trace recorder. Given a program (array of instructions) and input, execute it while recording hot paths. If a loop body executes more than a threshold number of times, record the trace (the sequence of instructions executed in one iteration). Return {result, traces} where traces is an array of recorded hot loops.",
    examples: [
      "trace a loop that runs 10+ times to identify the hot path",
    ],
    constraints: [
      "Hot threshold: 3 iterations",
      "Record one trace per unique loop entry point",
      "Return the execution result and all recorded traces",
    ],
    functionName: "traceJIT",
    starterCode: `function traceJIT(instructions, threshold) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          "PUSH 5", "STORE i", "PUSH 0", "STORE sum",
          "LABEL loop", "LOAD i", "JZ end",
          "LOAD sum", "LOAD i", "ADD", "STORE sum",
          "LOAD i", "PUSH 1", "SUB", "STORE i",
          "JMP loop", "LABEL end", "LOAD sum",
        ], 3],
        expected: {
          result: 15,
          traces: [{ entry: "loop", instructions: ["LOAD i", "JZ end", "LOAD sum", "LOAD i", "ADD", "STORE sum", "LOAD i", "PUSH 1", "SUB", "STORE i", "JMP loop"] }],
        },
        label: "record hot loop",
      },
      {
        input: [["PUSH 42"], 3],
        expected: { result: 42, traces: [] },
        label: "no loops",
      },
    ],
    solution: `function traceJIT(instructions, threshold) {
  const stack = [];
  const vars = {};
  const labels = {};
  for (let i = 0; i < instructions.length; i++) {
    const p = instructions[i].split(' ');
    if (p[0] === 'LABEL') labels[p[1]] = i;
  }
  const loopCount = {};
  const traces = [];
  const recordedLoops = new Set();
  let ip = 0, safety = 0;
  while (ip < instructions.length && safety++ < 100000) {
    const parts = instructions[ip].split(' ');
    switch (parts[0]) {
      case 'PUSH': stack.push(Number(parts[1])); ip++; break;
      case 'ADD': { const r = stack.pop(), l = stack.pop(); stack.push(l + r); ip++; break; }
      case 'SUB': { const r = stack.pop(), l = stack.pop(); stack.push(l - r); ip++; break; }
      case 'MUL': { const r = stack.pop(), l = stack.pop(); stack.push(l * r); ip++; break; }
      case 'DIV': { const r = stack.pop(), l = stack.pop(); stack.push(l / r); ip++; break; }
      case 'STORE': vars[parts[1]] = stack.pop(); ip++; break;
      case 'LOAD': stack.push(vars[parts[1]] ?? 0); ip++; break;
      case 'LABEL': ip++; break;
      case 'JMP': {
        const target = labels[parts[1]];
        if (target <= ip) {
          loopCount[parts[1]] = (loopCount[parts[1]] || 0) + 1;
          if (loopCount[parts[1]] >= threshold && !recordedLoops.has(parts[1])) {
            recordedLoops.add(parts[1]);
            const trace = [];
            for (let t = target + 1; t <= ip; t++) trace.push(instructions[t]);
            traces.push({ entry: parts[1], instructions: trace });
          }
        }
        ip = target; break;
      }
      case 'JZ': { const v = stack.pop(); ip = v === 0 ? labels[parts[1]] : ip + 1; break; }
      case 'JNZ': { const v = stack.pop(); ip = v !== 0 ? labels[parts[1]] : ip + 1; break; }
      case 'POP': stack.pop(); ip++; break;
      default: ip++; break;
    }
  }
  return { result: stack.length > 0 ? stack[stack.length - 1] : 0, traces };
}`,
  },
  {
    id: "comp-mini-language",
    title: "Complete Mini Language",
    difficulty: "20-impossible",
    category: "Compilers",
    description:
      "Build a complete mini-language pipeline: lex, parse, and evaluate a small program language supporting: variable assignment (let x = expr), arithmetic (+,-,*,/), comparison (<,>,==), if/else, while loops, and function definitions. Given source code as a string, return the result of the last expression.",
    examples: [
      'run("let x = 5; let y = 3; x + y") => 8',
      'run("let x = 10; if (x > 5) { x * 2 } else { x }") => 20',
    ],
    constraints: [
      "Must lex, parse, and evaluate",
      "Semicolons separate statements",
      "Last expression is the return value",
    ],
    functionName: "runMiniLang",
    starterCode: `function runMiniLang(source) {\n  // Your code here\n}`,
    testCases: [
      { input: ["5 + 3"], expected: 8, label: "simple arithmetic" },
      { input: ["let x = 10; x * 2"], expected: 20, label: "variable usage" },
      { input: ["let a = 3; let b = 4; a + b"], expected: 7, label: "two variables" },
      { input: ["let x = 10; let y = 20; if (x < y) { x } else { y }"], expected: 10, label: "if/else" },
    ],
    solution: `function runMiniLang(source) {
  // Lexer
  function lex(src) {
    const tokens = [];
    const kw = ['let','if','else','while','function','return'];
    let i = 0;
    while (i < src.length) {
      if (/\\s/.test(src[i])) { i++; continue; }
      if (/\\d/.test(src[i])) {
        let n = '';
        while (i < src.length && /[\\d.]/.test(src[i])) n += src[i++];
        tokens.push({type:'number',value:n}); continue;
      }
      if (/[a-zA-Z_]/.test(src[i])) {
        let id = '';
        while (i < src.length && /[a-zA-Z_\\d]/.test(src[i])) id += src[i++];
        tokens.push({type: kw.includes(id)?'keyword':'identifier', value:id}); continue;
      }
      if (i+1<src.length && ['==','!=','<=','>='].includes(src[i]+src[i+1])) {
        tokens.push({type:'op',value:src[i]+src[i+1]}); i+=2; continue;
      }
      tokens.push({type: '()'.includes(src[i])?'paren':'{};,'.includes(src[i])?'punct':'op', value:src[i++]});
    }
    return tokens;
  }
  // Parser
  const tokens = lex(source);
  let pos = 0;
  function peek() { return tokens[pos]; }
  function eat(v) { if(peek()?.value===v) return tokens[pos++]; return null; }
  function parseAtom() {
    if(peek()?.type==='number') return {type:'Num',value:Number(tokens[pos++].value)};
    if(peek()?.value==='(') { pos++; const e=parseExpr(); pos++; return e; }
    if(peek()?.type==='identifier') return {type:'Id',name:tokens[pos++].value};
    return {type:'Num',value:0};
  }
  function parseMul() {
    let l=parseAtom();
    while(peek()&&(peek().value==='*'||peek().value==='/')) { const op=tokens[pos++].value; l={type:'Bin',op,left:l,right:parseAtom()}; }
    return l;
  }
  function parseAdd() {
    let l=parseMul();
    while(peek()&&(peek().value==='+'||peek().value==='-')) { const op=tokens[pos++].value; l={type:'Bin',op,left:l,right:parseMul()}; }
    return l;
  }
  function parseCmp() {
    let l=parseAdd();
    while(peek()&&['<','>','==','!=','<=','>='].includes(peek().value)) { const op=tokens[pos++].value; l={type:'Bin',op,left:l,right:parseAdd()}; }
    return l;
  }
  function parseExpr() { return parseCmp(); }
  function parseBlock() {
    eat('{'); const stmts=[];
    while(peek()&&peek().value!=='}') { stmts.push(parseStmt()); eat(';'); }
    eat('}');
    return {type:'Block',body:stmts};
  }
  function parseStmt() {
    if(peek()?.value==='let') {
      pos++; const name=tokens[pos++].value; eat('='); return {type:'Let',name,expr:parseExpr()};
    }
    if(peek()?.value==='if') {
      pos++; eat('('); const cond=parseExpr(); eat(')');
      const cons=parseBlock();
      let alt=null; if(peek()?.value==='else') { pos++; alt=parseBlock(); }
      return {type:'If',cond,cons,alt};
    }
    return parseExpr();
  }
  const program=[];
  while(pos<tokens.length) { program.push(parseStmt()); eat(';'); }
  // Evaluator
  const env={};
  function ev(n) {
    if(n.type==='Num') return n.value;
    if(n.type==='Id') return env[n.name];
    if(n.type==='Let') { env[n.name]=ev(n.expr); return env[n.name]; }
    if(n.type==='Block') { let r; for(const s of n.body) r=ev(s); return r; }
    if(n.type==='If') { return ev(n.cond)?ev(n.cons):(n.alt?ev(n.alt):undefined); }
    if(n.type==='Bin') {
      const l=ev(n.left),r=ev(n.right);
      switch(n.op) {
        case'+':return l+r;case'-':return l-r;case'*':return l*r;case'/':return l/r;
        case'<':return l<r;case'>':return l>r;case'==':return l===r;case'!=':return l!==r;
        case'<=':return l<=r;case'>=':return l>=r;
      }
    }
  }
  let result;
  for(const s of program) result=ev(s);
  return result;
}`,
  },
  {
    id: "comp-instruction-set",
    title: "Design Instruction Set Architecture",
    difficulty: "20-impossible",
    category: "Compilers",
    description:
      "Design and implement a complete instruction set for a register-based VM. The VM has 8 registers (R0-R7) and a program counter. Instructions: MOV Rd, val | ADD Rd, Rs1, Rs2 | SUB Rd, Rs1, Rs2 | MUL Rd, Rs1, Rs2 | CMP Rs1, Rs2 (sets flags) | JEQ label | JNE label | JLT label | JMP label | HALT | PRINT Rd. Execute and return array of printed values.",
    examples: [
      "MOV R0, 5; MOV R1, 3; ADD R2, R0, R1; PRINT R2 => [8]",
    ],
    constraints: [
      "8 registers R0-R7",
      "CMP sets internal flags (equal, less-than)",
      "HALT stops execution",
    ],
    functionName: "runRegVM",
    starterCode: `function runRegVM(instructions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["MOV R0 5", "MOV R1 3", "ADD R2 R0 R1", "PRINT R2", "HALT"]],
        expected: [8],
        label: "add two numbers",
      },
      {
        input: [[
          "MOV R0 10", "MOV R1 3", "SUB R2 R0 R1", "PRINT R2", "HALT",
        ]],
        expected: [7],
        label: "subtract",
      },
      {
        input: [[
          "MOV R0 1", "MOV R1 0", "MOV R2 10",
          "LABEL loop", "CMP R1 R2", "JEQ done",
          "ADD R0 R0 R0", "ADD R1 R1 R3",
          "MOV R3 1", "ADD R1 R1 R3",
          "JMP loop", "LABEL done",
          "PRINT R0", "HALT",
        ]],
        expected: [1024],
        label: "double 10 times",
      },
    ],
    solution: `function runRegVM(instructions) {
  const regs = {R0:0,R1:0,R2:0,R3:0,R4:0,R5:0,R6:0,R7:0};
  const labels = {};
  let flagEq = false, flagLt = false;
  const output = [];
  for (let i = 0; i < instructions.length; i++) {
    const p = instructions[i].split(' ');
    if (p[0] === 'LABEL') labels[p[1]] = i;
  }
  function val(s) { return s in regs ? regs[s] : Number(s); }
  let ip = 0, safety = 0;
  while (ip < instructions.length && safety++ < 100000) {
    const p = instructions[ip].split(' ');
    switch (p[0]) {
      case 'MOV': regs[p[1]] = val(p[2]); ip++; break;
      case 'ADD': regs[p[1]] = val(p[2]) + val(p[3]); ip++; break;
      case 'SUB': regs[p[1]] = val(p[2]) - val(p[3]); ip++; break;
      case 'MUL': regs[p[1]] = val(p[2]) * val(p[3]); ip++; break;
      case 'CMP': flagEq = val(p[1])===val(p[2]); flagLt = val(p[1])<val(p[2]); ip++; break;
      case 'JEQ': ip = flagEq ? labels[p[1]] : ip+1; break;
      case 'JNE': ip = !flagEq ? labels[p[1]] : ip+1; break;
      case 'JLT': ip = flagLt ? labels[p[1]] : ip+1; break;
      case 'JMP': ip = labels[p[1]]; break;
      case 'PRINT': output.push(val(p[1])); ip++; break;
      case 'HALT': return output;
      case 'LABEL': ip++; break;
      default: ip++; break;
    }
  }
  return output;
}`,
  },
  {
    id: "comp-ssa-transform",
    title: "Transform to SSA Form",
    difficulty: "20-impossible",
    category: "Compilers",
    description:
      "Transform a program into Static Single Assignment (SSA) form. In SSA, each variable is assigned exactly once. When a variable is reassigned, create a new version (x_1, x_2, etc.). Replace all subsequent uses with the latest version. Return the transformed program as an array of assignment strings.",
    examples: [
      "toSSA(['x = 1', 'x = x + 1', 'y = x']) => ['x_1 = 1', 'x_2 = x_1 + 1', 'y_1 = x_2']",
    ],
    constraints: [
      "Each variable gets a subscript starting at 1",
      "Uses reference the most recent version",
      "Handle multiple variables independently",
    ],
    functionName: "toSSA",
    starterCode: `function toSSA(statements) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["x = 1", "x = x + 1", "y = x"]],
        expected: ["x_1 = 1", "x_2 = x_1 + 1", "y_1 = x_2"],
        label: "basic SSA",
      },
      {
        input: [["a = 5", "b = a", "a = 10", "c = a + b"]],
        expected: ["a_1 = 5", "b_1 = a_1", "a_2 = 10", "c_1 = a_2 + b_1"],
        label: "multiple versions",
      },
      {
        input: [["x = 1"]],
        expected: ["x_1 = 1"],
        label: "single assignment",
      },
    ],
    solution: `function toSSA(statements) {
  const versions = {};
  const currentVersion = {};
  function getVersion(name) { return currentVersion[name] || name; }
  function newVersion(name) {
    versions[name] = (versions[name] || 0) + 1;
    currentVersion[name] = name + '_' + versions[name];
    return currentVersion[name];
  }
  return statements.map(stmt => {
    const match = stmt.match(/^(\\w+)\\s*=\\s*(.+)$/);
    if (!match) return stmt;
    const [, lhs, rhs] = match;
    const newRhs = rhs.replace(/[a-zA-Z_]\\w*/g, v => {
      return currentVersion[v] || v;
    });
    const newLhs = newVersion(lhs);
    return newLhs + ' = ' + newRhs;
  });
}`,
  },

  // ══════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (filling to 80+)
  // ══════════════════════════════════════════════════════

  // ── Level 2 ──
  {
    id: "comp-detect-keywords",
    title: "Detect Language Keywords",
    difficulty: "2-novice",
    category: "Compilers",
    description:
      "Given an array of token strings and a list of keywords, return an array of objects {token, isKeyword} indicating which tokens are keywords.",
    examples: [
      'detectKeywords(["let","x","=","5"], ["let","const","if"]) => [{token:"let",isKeyword:true},{token:"x",isKeyword:false},{token:"=",isKeyword:false},{token:"5",isKeyword:false}]',
    ],
    constraints: [
      "Exact match, case-sensitive",
      "Return in same order as input tokens",
    ],
    functionName: "detectKeywords",
    starterCode: `function detectKeywords(tokens, keywords) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["let", "x", "=", "5"], ["let", "const", "if"]],
        expected: [
          { token: "let", isKeyword: true },
          { token: "x", isKeyword: false },
          { token: "=", isKeyword: false },
          { token: "5", isKeyword: false },
        ],
        label: "let is keyword",
      },
      {
        input: [["if", "else", "then"], ["if", "else"]],
        expected: [
          { token: "if", isKeyword: true },
          { token: "else", isKeyword: true },
          { token: "then", isKeyword: false },
        ],
        label: "two keywords",
      },
      { input: [[], ["if"]], expected: [], label: "empty tokens" },
    ],
    solution: `function detectKeywords(tokens, keywords) {
  const kwSet = new Set(keywords);
  return tokens.map(token => ({ token, isKeyword: kwSet.has(token) }));
}`,
  },

  // ── Level 3 ──
  {
    id: "comp-tokenize-regex",
    title: "Regex-Based Tokenizer",
    difficulty: "3-basic",
    category: "Compilers",
    description:
      "Build a tokenizer using regular expressions. Define patterns for: numbers (/\\d+/), identifiers (/[a-zA-Z_]\\w*/), operators (/[+\\-*/=<>!]+/), strings (/\"[^\"]*\"/), and whitespace. Return tokens as {type, value} array, skipping whitespace.",
    examples: [
      'regexTokenize("x = 42") => [{type:"identifier",value:"x"},{type:"operator",value:"="},{type:"number",value:"42"}]',
    ],
    constraints: [
      "Match longest possible token (greedy)",
      "Skip whitespace tokens",
      "Report error for unrecognized characters",
    ],
    functionName: "regexTokenize",
    starterCode: `function regexTokenize(input) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["x = 42"],
        expected: [
          { type: "identifier", value: "x" },
          { type: "operator", value: "=" },
          { type: "number", value: "42" },
        ],
        label: "assignment",
      },
      {
        input: ['"hello" + "world"'],
        expected: [
          { type: "string", value: '"hello"' },
          { type: "operator", value: "+" },
          { type: "string", value: '"world"' },
        ],
        label: "string concat",
      },
      {
        input: ["abc123 != 0"],
        expected: [
          { type: "identifier", value: "abc123" },
          { type: "operator", value: "!=" },
          { type: "number", value: "0" },
        ],
        label: "identifier with digits",
      },
    ],
    solution: `function regexTokenize(input) {
  const patterns = [
    { type: 'whitespace', regex: /^\\s+/ },
    { type: 'string', regex: /^"[^"]*"/ },
    { type: 'number', regex: /^\\d+/ },
    { type: 'identifier', regex: /^[a-zA-Z_]\\w*/ },
    { type: 'operator', regex: /^[+\\-*/=<>!]+/ },
  ];
  const tokens = [];
  let pos = 0;
  while (pos < input.length) {
    let matched = false;
    for (const {type, regex} of patterns) {
      const m = input.slice(pos).match(regex);
      if (m) {
        if (type !== 'whitespace') tokens.push({type, value: m[0]});
        pos += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) pos++;
  }
  return tokens;
}`,
  },

  // ── Level 5 ──
  {
    id: "comp-ast-node-count",
    title: "Count AST Nodes",
    difficulty: "5-elementary",
    category: "Compilers",
    description:
      "Given an AST, count the total number of nodes. Every node (NumberLiteral, Identifier, BinaryExpr, etc.) counts as one node.",
    examples: [
      "countNodes({type:'NumberLiteral',value:1}) => 1",
      "countNodes({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:2}}) => 3",
    ],
    constraints: [
      "Count all node types",
      "BinaryExpr has left and right children",
    ],
    functionName: "countNodes",
    starterCode: `function countNodes(node) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ type: "NumberLiteral", value: 1 }], expected: 1, label: "single node" },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: 3,
        label: "three nodes",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "BinaryExpr", op: "-", left: { type: "NumberLiteral", value: 3 }, right: { type: "NumberLiteral", value: 4 } },
        }],
        expected: 7,
        label: "seven nodes",
      },
    ],
    solution: `function countNodes(node) {
  if (!node) return 0;
  if (node.type === 'NumberLiteral' || node.type === 'Identifier') return 1;
  if (node.type === 'BinaryExpr') return 1 + countNodes(node.left) + countNodes(node.right);
  if (node.type === 'UnaryExpr') return 1 + countNodes(node.operand);
  return 1;
}`,
  },
  {
    id: "comp-flatten-ast",
    title: "Flatten AST to Postfix",
    difficulty: "5-elementary",
    category: "Compilers",
    description:
      "Convert an arithmetic AST into postfix (Reverse Polish Notation) token array. NumberLiteral produces the number, BinaryExpr produces left tokens, right tokens, then operator.",
    examples: [
      "toPostfix({type:'BinaryExpr',op:'+',left:{type:'NumberLiteral',value:1},right:{type:'NumberLiteral',value:2}}) => ['1','2','+']",
    ],
    constraints: [
      "Numbers are converted to strings",
      "Operators are the op character",
    ],
    functionName: "toPostfix",
    starterCode: `function toPostfix(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "NumberLiteral", value: 42 }],
        expected: ["42"],
        label: "single number",
      },
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } }],
        expected: ["1", "2", "+"],
        label: "1+2",
      },
      {
        input: [{
          type: "BinaryExpr", op: "*",
          left: { type: "BinaryExpr", op: "+", left: { type: "NumberLiteral", value: 1 }, right: { type: "NumberLiteral", value: 2 } },
          right: { type: "NumberLiteral", value: 3 },
        }],
        expected: ["1", "2", "+", "3", "*"],
        label: "(1+2)*3",
      },
    ],
    solution: `function toPostfix(node) {
  if (node.type === 'NumberLiteral') return [String(node.value)];
  if (node.type === 'BinaryExpr') return [...toPostfix(node.left), ...toPostfix(node.right), node.op];
  return [];
}`,
  },

  // ── Level 7 ──
  {
    id: "comp-eval-postfix",
    title: "Evaluate Postfix Expression",
    difficulty: "7-intermediate",
    category: "Compilers",
    description:
      "Evaluate a postfix (Reverse Polish Notation) expression. Given an array of tokens where numbers are number strings and operators are '+','-','*','/', use a stack to evaluate. Return the numeric result.",
    examples: [
      "evalPostfix(['3','4','+']) => 7",
      "evalPostfix(['2','3','*','4','+']) => 10",
    ],
    constraints: [
      "Operators pop two values, push result",
      "Left operand is pushed first (deeper in stack)",
    ],
    functionName: "evalPostfix",
    starterCode: `function evalPostfix(tokens) {\n  // Your code here\n}`,
    testCases: [
      { input: [["3", "4", "+"]], expected: 7, label: "3+4" },
      { input: [["2", "3", "*", "4", "+"]], expected: 10, label: "2*3+4" },
      { input: [["10", "2", "/", "3", "-"]], expected: 2, label: "10/2-3" },
      { input: [["42"]], expected: 42, label: "single number" },
      { input: [["5", "1", "2", "+", "4", "*", "+", "3", "-"]], expected: 14, label: "complex" },
    ],
    solution: `function evalPostfix(tokens) {
  const stack = [];
  for (const t of tokens) {
    if ('+-*/'.includes(t) && t.length === 1) {
      const r = stack.pop(), l = stack.pop();
      if (t === '+') stack.push(l + r);
      else if (t === '-') stack.push(l - r);
      else if (t === '*') stack.push(l * r);
      else stack.push(l / r);
    } else {
      stack.push(Number(t));
    }
  }
  return stack[0];
}`,
  },

  // ── Level 8 ──
  {
    id: "comp-env-operations",
    title: "Environment Operations",
    difficulty: "8-intermediate-high",
    category: "Compilers",
    description:
      "Implement an environment (symbol table) with nested scopes. Create functions: createEnv(parent?), envSet(env, name, value), envGet(env, name), envHas(env, name). Get/Has should walk parent chain. Return the environment utility object.",
    examples: [
      "let env = createEnv(); envSet(env,'x',5); envGet(env,'x') => 5",
    ],
    constraints: [
      "envGet walks parent chain",
      "envSet only sets in current scope",
      "envGet throws if not found in any scope",
    ],
    functionName: "createEnvSystem",
    starterCode: `function createEnvSystem() {\n  // Your code here\n}`,
    testCases: [
      { input: ["basic-set-get"], expected: 42, label: "set and get" },
      { input: ["parent-chain"], expected: 10, label: "get from parent" },
      { input: ["shadow"], expected: 20, label: "child shadows parent" },
      { input: ["has-check"], expected: true, label: "envHas returns true" },
    ],
    solution: `function createEnvSystem() {
  return {
    createEnv(parent) { return { vars: {}, parent }; },
    envSet(env, name, value) { env.vars[name] = value; },
    envGet(env, name) {
      if (name in env.vars) return env.vars[name];
      if (env.parent) return this.envGet(env.parent, name);
      throw new Error('Undefined: ' + name);
    },
    envHas(env, name) {
      if (name in env.vars) return true;
      if (env.parent) return this.envHas(env.parent, name);
      return false;
    },
  };
}`,
  },

  // ── Level 9 ──
  {
    id: "comp-eval-switch",
    title: "Evaluate Switch Statement",
    difficulty: "9-advanced-low",
    category: "Compilers",
    description:
      "Implement evaluation of a switch statement. A SwitchStatement has: {type:'SwitchStatement', discriminant, cases:[{value, body}], defaultCase:{body}}. Match discriminant against case values using ===. If no case matches, execute default. Return evaluated result.",
    examples: [
      "switch(x) { case 1: 'one'; case 2: 'two'; default: 'other' }",
    ],
    constraints: [
      "Use strict equality for case matching",
      "Execute only the matching case (no fallthrough)",
      "Default is optional",
    ],
    functionName: "evalSwitch",
    starterCode: `function evalSwitch(node, env) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{
          type: "SwitchStatement",
          discriminant: { type: "NumberLiteral", value: 2 },
          cases: [
            { value: { type: "NumberLiteral", value: 1 }, body: { type: "StringLiteral", value: "one" } },
            { value: { type: "NumberLiteral", value: 2 }, body: { type: "StringLiteral", value: "two" } },
          ],
          defaultCase: { body: { type: "StringLiteral", value: "other" } },
        }, {}],
        expected: "two",
        label: "match case 2",
      },
      {
        input: [{
          type: "SwitchStatement",
          discriminant: { type: "NumberLiteral", value: 5 },
          cases: [
            { value: { type: "NumberLiteral", value: 1 }, body: { type: "StringLiteral", value: "one" } },
          ],
          defaultCase: { body: { type: "StringLiteral", value: "default" } },
        }, {}],
        expected: "default",
        label: "default case",
      },
      {
        input: [{
          type: "SwitchStatement",
          discriminant: { type: "NumberLiteral", value: 1 },
          cases: [
            { value: { type: "NumberLiteral", value: 1 }, body: { type: "NumberLiteral", value: 100 } },
          ],
          defaultCase: null,
        }, {}],
        expected: 100,
        label: "match first case",
      },
    ],
    solution: `function evalSwitch(node, env) {
  function ev(n) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'StringLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return env[n.name];
    return undefined;
  }
  const disc = ev(node.discriminant);
  for (const c of node.cases) {
    if (ev(c.value) === disc) return ev(c.body);
  }
  if (node.defaultCase) return ev(node.defaultCase.body);
  return undefined;
}`,
  },

  // ── Level 10 ──
  {
    id: "comp-eval-do-while",
    title: "Evaluate Do-While Loop",
    difficulty: "10-advanced",
    category: "Compilers",
    description:
      "Implement a do-while loop evaluator. A DoWhileStatement: {type:'DoWhileStatement', body:[], condition}. The body executes at least once, then repeats while condition is truthy. Return the last evaluated value.",
    examples: [
      "do { i = i + 1 } while (i < 5) with i starting at 0 => i becomes 5",
    ],
    constraints: [
      "Body executes at least once",
      "Safety limit of 10000 iterations",
    ],
    functionName: "evalDoWhile",
    starterCode: `function evalDoWhile(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "Assignment", name: "i", expr: { type: "NumberLiteral", value: 0 } },
          { type: "DoWhileStatement",
            body: [{ type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } }],
            condition: { type: "BinaryExpr", op: "<", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 5 } },
          },
          { type: "Identifier", name: "i" },
        ]],
        expected: 5,
        label: "count to 5",
      },
      {
        input: [[
          { type: "Assignment", name: "x", expr: { type: "NumberLiteral", value: 100 } },
          { type: "DoWhileStatement",
            body: [{ type: "Assignment", name: "x", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } } }],
            condition: { type: "BooleanLiteral", value: false },
          },
          { type: "Identifier", name: "x" },
        ]],
        expected: 101,
        label: "execute body once",
      },
    ],
    solution: `function evalDoWhile(program) {
  const env = {};
  function ev(n) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr); return env[n.name]; }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left), r = ev(n.right);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
    if (n.type === 'DoWhileStatement') {
      let result, safety = 0;
      do {
        if (++safety > 10000) break;
        for (const s of n.body) result = ev(s);
      } while (ev(n.condition));
      return result;
    }
  }
  let result;
  for (const s of program) result = ev(s);
  return result;
}`,
  },

  // ── Level 11 ──
  {
    id: "comp-higher-order-fns",
    title: "Evaluate Higher-Order Functions",
    difficulty: "11-advanced-high",
    category: "Compilers",
    description:
      "Extend the interpreter to support passing functions as arguments. A function can receive another function as a parameter and call it. Implement map-like behavior: apply(fn, value) calls fn with value.",
    examples: [
      "function double(x) { return x * 2; } function apply(f, x) { return f(x); } apply(double, 5) => 10",
    ],
    constraints: [
      "Functions can be passed by name as identifiers",
      "The callee can invoke the function parameter",
    ],
    functionName: "evalHigherOrder",
    starterCode: `function evalHigherOrder(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "double", params: ["x"], body: [
            { type: "ReturnStatement", value: { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 2 } } },
          ] },
          { type: "FunctionDecl", name: "apply", params: ["f", "x"], body: [
            { type: "ReturnStatement", value: { type: "CallExpr", callee: { type: "Identifier", name: "f" }, args: [{ type: "Identifier", name: "x" }] } },
          ] },
          { type: "CallExpr", name: "apply", args: [{ type: "Identifier", name: "double" }, { type: "NumberLiteral", value: 5 }] },
        ]],
        expected: 10,
        label: "apply(double, 5)",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "inc", params: ["x"], body: [
            { type: "ReturnStatement", value: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 1 } } },
          ] },
          { type: "FunctionDecl", name: "apply", params: ["f", "x"], body: [
            { type: "ReturnStatement", value: { type: "CallExpr", callee: { type: "Identifier", name: "f" }, args: [{ type: "Identifier", name: "x" }] } },
          ] },
          { type: "CallExpr", name: "apply", args: [{ type: "Identifier", name: "inc" }, { type: "NumberLiteral", value: 99 }] },
        ]],
        expected: 100,
        label: "apply(inc, 99)",
      },
    ],
    solution: `function evalHigherOrder(program) {
  const env = {};
  const fns = {};
  class ReturnSignal { constructor(v) { this.value = v; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'Identifier') {
      if (n.name in scope) return scope[n.name];
      if (n.name in fns) return n.name;
      if (n.name in env) return env[n.name];
      return undefined;
    }
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr, scope); return env[n.name]; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'CallExpr') {
      let fnName = n.name;
      if (!fnName && n.callee) {
        fnName = ev(n.callee, scope);
      }
      const fn = fns[fnName];
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
      catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },

  // ── Level 13 ──
  {
    id: "comp-type-check-functions",
    title: "Type Check Function Calls",
    difficulty: "13-expert",
    category: "Compilers",
    description:
      "Type check function declarations and calls. Given function signatures with typed parameters and return types, verify that (1) arguments match parameter types, (2) return expression matches declared return type. Return array of error strings or empty array if valid.",
    examples: [
      "checkFn({name:'add', params:[{name:'a',type:'number'},{name:'b',type:'number'}], returnType:'number', body:...}) => []",
    ],
    constraints: [
      "Check argument count matches parameter count",
      "Check each argument type matches parameter type",
      "Check return type",
    ],
    functionName: "typeCheckFunctions",
    starterCode: `function typeCheckFunctions(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "add", params: [{ name: "a", paramType: "number" }, { name: "b", paramType: "number" }], returnType: "number",
            body: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } } },
          { type: "CallExpr", name: "add", args: [{ type: "NumberLiteral", value: 1 }, { type: "NumberLiteral", value: 2 }] },
        ]],
        expected: [],
        label: "valid call",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "greet", params: [{ name: "s", paramType: "string" }], returnType: "string",
            body: { type: "Identifier", name: "s" } },
          { type: "CallExpr", name: "greet", args: [{ type: "NumberLiteral", value: 42 }] },
        ]],
        expected: ["Argument type mismatch: expected string, got number"],
        label: "wrong arg type",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "f", params: [{ name: "x", paramType: "number" }], returnType: "number",
            body: { type: "Identifier", name: "x" } },
          { type: "CallExpr", name: "f", args: [{ type: "NumberLiteral", value: 1 }, { type: "NumberLiteral", value: 2 }] },
        ]],
        expected: ["Wrong number of arguments: expected 1, got 2"],
        label: "wrong arg count",
      },
    ],
    solution: `function typeCheckFunctions(program) {
  const errors = [];
  const fnSigs = {};
  function typeOf(node) {
    if (node.type === 'NumberLiteral') return 'number';
    if (node.type === 'StringLiteral') return 'string';
    if (node.type === 'BooleanLiteral') return 'boolean';
    return 'unknown';
  }
  for (const s of program) {
    if (s.type === 'FunctionDecl') fnSigs[s.name] = s;
  }
  for (const s of program) {
    if (s.type === 'CallExpr' && fnSigs[s.name]) {
      const fn = fnSigs[s.name];
      if (s.args.length !== fn.params.length) {
        errors.push('Wrong number of arguments: expected ' + fn.params.length + ', got ' + s.args.length);
      } else {
        for (let i = 0; i < s.args.length; i++) {
          const argType = typeOf(s.args[i]);
          if (argType !== 'unknown' && argType !== fn.params[i].paramType) {
            errors.push('Argument type mismatch: expected ' + fn.params[i].paramType + ', got ' + argType);
          }
        }
      }
    }
  }
  return errors;
}`,
  },

  // ── Level 14 ──
  {
    id: "comp-control-flow-graph",
    title: "Build Control Flow Graph",
    difficulty: "14-expert-high",
    category: "Compilers",
    description:
      "Build a control flow graph (CFG) from a list of bytecode instructions. Each basic block is a sequence of instructions with no jumps except at the end, and no labels except at the beginning. Return array of blocks: {id, instructions:[], successors:[blockId]}.",
    examples: [
      "buildCFG(['PUSH 1', 'JZ block1', 'PUSH 2', 'LABEL block1', 'PUSH 3'])",
    ],
    constraints: [
      "Split on labels and after jumps",
      "Track successor relationships",
      "Block IDs start at 0",
    ],
    functionName: "buildCFG",
    starterCode: `function buildCFG(instructions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["PUSH 1", "PUSH 2", "ADD"]],
        expected: [{ id: 0, instructions: ["PUSH 1", "PUSH 2", "ADD"], successors: [] }],
        label: "single block",
      },
      {
        input: [["PUSH 1", "JZ end", "PUSH 2", "LABEL end", "PUSH 3"]],
        expected: [
          { id: 0, instructions: ["PUSH 1", "JZ end"], successors: [1, 2] },
          { id: 1, instructions: ["PUSH 2"], successors: [2] },
          { id: 2, instructions: ["LABEL end", "PUSH 3"], successors: [] },
        ],
        label: "conditional jump",
      },
    ],
    solution: `function buildCFG(instructions) {
  const labelPositions = {};
  const blockStarts = new Set([0]);
  for (let i = 0; i < instructions.length; i++) {
    const p = instructions[i].split(' ');
    if (p[0] === 'LABEL') { labelPositions[p[1]] = i; blockStarts.add(i); }
    if (['JMP','JZ','JNZ','JEQ','JNE','JLT'].includes(p[0])) {
      blockStarts.add(i + 1);
    }
  }
  const starts = [...blockStarts].filter(s => s < instructions.length).sort((a,b) => a-b);
  const posToBlock = {};
  starts.forEach((s, i) => posToBlock[s] = i);
  const blocks = starts.map((start, idx) => {
    const end = idx + 1 < starts.length ? starts[idx + 1] : instructions.length;
    const instrs = instructions.slice(start, end);
    const last = instrs[instrs.length - 1]?.split(' ');
    const successors = [];
    if (last && last[0] === 'JMP') {
      const target = labelPositions[last[1]];
      if (target !== undefined && posToBlock[target] !== undefined) successors.push(posToBlock[target]);
    } else if (last && ['JZ','JNZ','JEQ','JNE','JLT'].includes(last[0])) {
      if (idx + 1 < starts.length) successors.push(idx + 1);
      const target = labelPositions[last[1]];
      if (target !== undefined && posToBlock[target] !== undefined) successors.push(posToBlock[target]);
    } else if (idx + 1 < starts.length) {
      successors.push(idx + 1);
    }
    return { id: idx, instructions: instrs, successors };
  });
  return blocks;
}`,
  },

  // ── Level 15 ──
  {
    id: "comp-vm-call-ret",
    title: "VM with CALL and RET",
    difficulty: "15-master-low",
    category: "Compilers",
    description:
      "Extend the stack VM with function call support: CALL <label> (push return address, jump to label) and RET (pop return address, jump back). Also add PUSH_ARG <n> to push the n-th argument from the stack frame.",
    examples: [
      "CALL myFunc... RET returns to the instruction after CALL",
    ],
    constraints: [
      "CALL pushes the return address (next instruction index)",
      "RET pops the return address and jumps there",
      "Maintain a separate call stack for return addresses",
    ],
    functionName: "runVMCalls",
    starterCode: `function runVMCalls(instructions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          "PUSH 5", "CALL double", "HALT",
          "LABEL double", "DUP", "ADD", "RET",
        ]],
        expected: 10,
        label: "call double function",
      },
      {
        input: [[
          "PUSH 3", "PUSH 4", "CALL add", "HALT",
          "LABEL add", "ADD", "RET",
        ]],
        expected: 7,
        label: "call add function",
      },
    ],
    solution: `function runVMCalls(instructions) {
  const stack = [];
  const callStack = [];
  const labels = {};
  for (let i = 0; i < instructions.length; i++) {
    const p = instructions[i].split(' ');
    if (p[0] === 'LABEL') labels[p[1]] = i;
  }
  let ip = 0, safety = 0;
  while (ip < instructions.length && safety++ < 100000) {
    const parts = instructions[ip].split(' ');
    switch (parts[0]) {
      case 'PUSH': stack.push(Number(parts[1])); ip++; break;
      case 'ADD': { const r = stack.pop(), l = stack.pop(); stack.push(l + r); ip++; break; }
      case 'SUB': { const r = stack.pop(), l = stack.pop(); stack.push(l - r); ip++; break; }
      case 'MUL': { const r = stack.pop(), l = stack.pop(); stack.push(l * r); ip++; break; }
      case 'DIV': { const r = stack.pop(), l = stack.pop(); stack.push(l / r); ip++; break; }
      case 'DUP': stack.push(stack[stack.length - 1]); ip++; break;
      case 'POP': stack.pop(); ip++; break;
      case 'CALL': callStack.push(ip + 1); ip = labels[parts[1]]; break;
      case 'RET': ip = callStack.pop(); break;
      case 'HALT': return stack[stack.length - 1];
      case 'LABEL': ip++; break;
      default: ip++; break;
    }
  }
  return stack.length > 0 ? stack[stack.length - 1] : 0;
}`,
  },

  // ── Level 16 ──
  {
    id: "comp-compile-while-bytecode",
    title: "Compile While Loop to Bytecode",
    difficulty: "16-master",
    category: "Compilers",
    description:
      "Compile a while loop AST into bytecode. A WhileStatement should generate: LABEL loop_N, <condition code>, JZ end_N, <body code>, JMP loop_N, LABEL end_N. Return array of instruction strings.",
    examples: [
      "compileWhile: while (i < 5) { i = i + 1 } => LABEL loop_0, LOAD i, PUSH 5, LT, JZ end_0, LOAD i, PUSH 1, ADD, STORE i, JMP loop_0, LABEL end_0",
    ],
    constraints: [
      "Generate unique labels per loop",
      "Condition evaluates to a value on the stack",
      "JZ jumps to end when condition is 0/false",
    ],
    functionName: "compileWhile",
    starterCode: `function compileWhile(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{
          type: "WhileStatement",
          condition: { type: "BinaryExpr", op: "<", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 5 } },
          body: [{ type: "Assignment", name: "i", expr: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "i" }, right: { type: "NumberLiteral", value: 1 } } }],
        }],
        expected: [
          "LABEL loop_0", "LOAD i", "PUSH 5", "LT", "JZ end_0",
          "LOAD i", "PUSH 1", "ADD", "STORE i",
          "JMP loop_0", "LABEL end_0",
        ],
        label: "while i < 5",
      },
    ],
    solution: `function compileWhile(node) {
  let labelCount = 0;
  const instrs = [];
  const opMap = {'+':'ADD','-':'SUB','*':'MUL','/':'DIV','<':'LT','>':'GT','==':'EQ','!=':'NEQ','<=':'LTE','>=':'GTE'};
  function emit(n) {
    if (n.type === 'NumberLiteral') { instrs.push('PUSH ' + n.value); return; }
    if (n.type === 'Identifier') { instrs.push('LOAD ' + n.name); return; }
    if (n.type === 'BinaryExpr') { emit(n.left); emit(n.right); instrs.push(opMap[n.op] || n.op); return; }
    if (n.type === 'Assignment') { emit(n.expr); instrs.push('STORE ' + n.name); return; }
    if (n.type === 'WhileStatement') {
      const id = labelCount++;
      instrs.push('LABEL loop_' + id);
      emit(n.condition);
      instrs.push('JZ end_' + id);
      for (const s of n.body) emit(s);
      instrs.push('JMP loop_' + id);
      instrs.push('LABEL end_' + id);
    }
  }
  emit(node);
  return instrs;
}`,
  },

  // ── Level 17 ──
  {
    id: "comp-algebraic-simplify",
    title: "Algebraic Simplification",
    difficulty: "17-master-high",
    category: "Compilers",
    description:
      "Implement algebraic simplification of expressions: x + 0 => x, 0 + x => x, x * 1 => x, 1 * x => x, x * 0 => 0, x - x => 0, x / x => 1 (when x is an identifier). Apply recursively and return the simplified AST.",
    examples: [
      "simplify(x + 0) => x",
      "simplify(x - x) => 0",
    ],
    constraints: [
      "Apply all rules recursively",
      "x - x and x / x only apply when both sides are the same identifier",
    ],
    functionName: "algebraicSimplify",
    starterCode: `function algebraicSimplify(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 0 } }],
        expected: { type: "Identifier", name: "x" },
        label: "x + 0 => x",
      },
      {
        input: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "y" }, right: { type: "Identifier", name: "y" } }],
        expected: { type: "NumberLiteral", value: 0 },
        label: "y - y => 0",
      },
      {
        input: [{ type: "BinaryExpr", op: "/", left: { type: "Identifier", name: "z" }, right: { type: "Identifier", name: "z" } }],
        expected: { type: "NumberLiteral", value: 1 },
        label: "z / z => 1",
      },
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "NumberLiteral", value: 1 }, right: { type: "Identifier", name: "x" } }],
        expected: { type: "Identifier", name: "x" },
        label: "1 * x => x",
      },
      {
        input: [{ type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 0 } }],
        expected: { type: "NumberLiteral", value: 0 },
        label: "x * 0 => 0",
      },
    ],
    solution: `function algebraicSimplify(node) {
  if (node.type !== 'BinaryExpr') return node;
  const left = algebraicSimplify(node.left);
  const right = algebraicSimplify(node.right);
  const isZero = n => n.type === 'NumberLiteral' && n.value === 0;
  const isOne = n => n.type === 'NumberLiteral' && n.value === 1;
  const sameId = (a, b) => a.type === 'Identifier' && b.type === 'Identifier' && a.name === b.name;
  if (node.op === '+') { if (isZero(right)) return left; if (isZero(left)) return right; }
  if (node.op === '-') { if (isZero(right)) return left; if (sameId(left, right)) return { type: 'NumberLiteral', value: 0 }; }
  if (node.op === '*') { if (isZero(left) || isZero(right)) return { type: 'NumberLiteral', value: 0 }; if (isOne(right)) return left; if (isOne(left)) return right; }
  if (node.op === '/') { if (isOne(right)) return left; if (sameId(left, right)) return { type: 'NumberLiteral', value: 1 }; }
  return { ...node, left, right };
}`,
  },

  // ── Level 18 ──
  {
    id: "comp-inline-expansion",
    title: "Function Inline Expansion",
    difficulty: "18-grandmaster",
    category: "Compilers",
    description:
      "Implement function inlining optimization. Given a program with small function declarations (single expression body), replace call sites with the function body (substituting parameters with arguments). Return the optimized AST with a count of inlined calls.",
    examples: [
      "function double(x) { return x*2; } y = double(5) => y = 5*2 (1 inlined)",
    ],
    constraints: [
      "Only inline functions with single-expression bodies",
      "Substitute all parameter references with arguments",
      "Return {program, inlinedCount}",
    ],
    functionName: "inlineFunctions",
    starterCode: `function inlineFunctions(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "double", params: ["x"], body: [
            { type: "BinaryExpr", op: "*", left: { type: "Identifier", name: "x" }, right: { type: "NumberLiteral", value: 2 } },
          ] },
          { type: "Assignment", name: "y", expr: { type: "CallExpr", name: "double", args: [{ type: "NumberLiteral", value: 5 }] } },
        ]],
        expected: {
          program: [
            { type: "Assignment", name: "y", expr: { type: "BinaryExpr", op: "*", left: { type: "NumberLiteral", value: 5 }, right: { type: "NumberLiteral", value: 2 } } },
          ],
          inlinedCount: 1,
        },
        label: "inline double",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "id", params: ["x"], body: [{ type: "Identifier", name: "x" }] },
          { type: "Assignment", name: "a", expr: { type: "CallExpr", name: "id", args: [{ type: "NumberLiteral", value: 42 }] } },
        ]],
        expected: {
          program: [{ type: "Assignment", name: "a", expr: { type: "NumberLiteral", value: 42 } }],
          inlinedCount: 1,
        },
        label: "inline identity",
      },
    ],
    solution: `function inlineFunctions(program) {
  const fns = {};
  let inlinedCount = 0;
  for (const s of program) {
    if (s.type === 'FunctionDecl' && s.body.length === 1) fns[s.name] = s;
  }
  function substitute(node, paramMap) {
    if (node.type === 'Identifier' && paramMap[node.name] !== undefined) return paramMap[node.name];
    if (node.type === 'BinaryExpr') return { ...node, left: substitute(node.left, paramMap), right: substitute(node.right, paramMap) };
    return node;
  }
  function transform(node) {
    if (node.type === 'CallExpr' && fns[node.name]) {
      const fn = fns[node.name];
      const paramMap = {};
      fn.params.forEach((p, i) => paramMap[p] = transform(node.args[i]));
      inlinedCount++;
      return substitute(fn.body[0], paramMap);
    }
    if (node.type === 'BinaryExpr') return { ...node, left: transform(node.left), right: transform(node.right) };
    if (node.type === 'Assignment') return { ...node, expr: transform(node.expr) };
    return node;
  }
  const result = program.filter(s => !fns[s.name] || s.type !== 'FunctionDecl').map(transform);
  return { program: result, inlinedCount };
}`,
  },

  // ── Level 19 ──
  {
    id: "comp-generational-gc",
    title: "Generational GC Simulator",
    difficulty: "19-legendary",
    category: "Compilers",
    description:
      "Simulate a generational garbage collector with young and old generations. New objects go to young gen. Objects surviving a threshold number of young gen collections get promoted to old gen. Return stats: {youngCollections, oldCollections, promoted, collected}.",
    examples: [
      "Allocate objects, run GC, track promotions and collections",
    ],
    constraints: [
      "Young gen collected frequently (every N allocations)",
      "Old gen collected less frequently",
      "Promotion threshold: survive 2 young collections",
    ],
    functionName: "simulateGenGC",
    starterCode: `function simulateGenGC(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "alloc", id: 1, root: true },
          { op: "alloc", id: 2, root: false },
          { op: "gc" },
          { op: "alloc", id: 3, root: true },
          { op: "gc" },
        ]],
        expected: { youngCollections: 2, promoted: 1, collected: 1, alive: 2 },
        label: "basic gen GC",
      },
      {
        input: [[
          { op: "alloc", id: 1, root: true },
          { op: "gc" },
          { op: "gc" },
          { op: "gc" },
        ]],
        expected: { youngCollections: 3, promoted: 1, collected: 0, alive: 1 },
        label: "promote after surviving",
      },
    ],
    solution: `function simulateGenGC(operations) {
  const young = new Map();
  const old = new Set();
  const roots = new Set();
  const survivalCount = new Map();
  let youngCollections = 0, promoted = 0, collected = 0;
  const PROMOTE_THRESHOLD = 2;
  for (const op of operations) {
    if (op.op === 'alloc') {
      young.set(op.id, true);
      survivalCount.set(op.id, 0);
      if (op.root) roots.add(op.id);
    } else if (op.op === 'gc') {
      youngCollections++;
      const toRemove = [];
      for (const [id] of young) {
        if (roots.has(id)) {
          survivalCount.set(id, (survivalCount.get(id) || 0) + 1);
          if (survivalCount.get(id) >= PROMOTE_THRESHOLD) {
            old.add(id);
            toRemove.push(id);
            promoted++;
          }
        } else {
          toRemove.push(id);
          collected++;
        }
      }
      for (const id of toRemove) young.delete(id);
    } else if (op.op === 'deroot') {
      roots.delete(op.id);
    }
  }
  return { youngCollections, promoted, collected, alive: young.size + old.size };
}`,
  },

  // ── Level 20 ──
  {
    id: "comp-bytecode-disassembler",
    title: "Bytecode Disassembler",
    difficulty: "20-impossible",
    category: "Compilers",
    description:
      "Build a bytecode disassembler that converts raw bytecode (array of numbers) back into human-readable instructions. Each instruction starts with an opcode byte: 0x01=PUSH(+2 byte arg), 0x02=ADD, 0x03=SUB, 0x04=MUL, 0x05=DIV, 0x06=LOAD(+1 byte var index), 0x07=STORE(+1 byte var index), 0x08=JMP(+2 byte addr), 0x09=JZ(+2 byte addr), 0x0A=HALT. Return array of disassembled instruction strings.",
    examples: [
      "disassemble([0x01, 0x00, 0x05, 0x01, 0x00, 0x03, 0x02]) => ['PUSH 5', 'PUSH 3', 'ADD']",
    ],
    constraints: [
      "2-byte arguments are big-endian (high byte first)",
      "Variable indices map to names: 0='a', 1='b', etc.",
      "Include address prefix in output: '0000: PUSH 5'",
    ],
    functionName: "disassemble",
    starterCode: `function disassemble(bytecode) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[0x01, 0x00, 0x05, 0x01, 0x00, 0x03, 0x02]],
        expected: ["0000: PUSH 5", "0003: PUSH 3", "0006: ADD"],
        label: "5 + 3",
      },
      {
        input: [[0x01, 0x00, 0x0A, 0x07, 0x00, 0x06, 0x00, 0x0A]],
        expected: ["0000: PUSH 10", "0003: STORE a", "0005: LOAD a", "0007: HALT"],
        label: "store and load",
      },
      {
        input: [[0x0A]],
        expected: ["0000: HALT"],
        label: "just halt",
      },
    ],
    solution: `function disassemble(bytecode) {
  const result = [];
  const varNames = 'abcdefghijklmnopqrstuvwxyz';
  let ip = 0;
  function pad(n) { return String(n).padStart(4, '0'); }
  while (ip < bytecode.length) {
    const addr = pad(ip);
    const op = bytecode[ip];
    switch (op) {
      case 0x01: {
        const val = (bytecode[ip+1] << 8) | bytecode[ip+2];
        result.push(addr + ': PUSH ' + val);
        ip += 3; break;
      }
      case 0x02: result.push(addr + ': ADD'); ip++; break;
      case 0x03: result.push(addr + ': SUB'); ip++; break;
      case 0x04: result.push(addr + ': MUL'); ip++; break;
      case 0x05: result.push(addr + ': DIV'); ip++; break;
      case 0x06: result.push(addr + ': LOAD ' + varNames[bytecode[ip+1]]); ip += 2; break;
      case 0x07: result.push(addr + ': STORE ' + varNames[bytecode[ip+1]]); ip += 2; break;
      case 0x08: {
        const a = (bytecode[ip+1] << 8) | bytecode[ip+2];
        result.push(addr + ': JMP ' + a);
        ip += 3; break;
      }
      case 0x09: {
        const a = (bytecode[ip+1] << 8) | bytecode[ip+2];
        result.push(addr + ': JZ ' + a);
        ip += 3; break;
      }
      case 0x0A: result.push(addr + ': HALT'); ip++; break;
      default: ip++; break;
    }
  }
  return result;
}`,
  },

  // ── Level 1 ──
  {
    id: "comp-is-operator",
    title: "Is It an Operator?",
    difficulty: "1-beginner",
    category: "Compilers",
    description:
      "Given a single character string, return true if it is a common operator (+, -, *, /, =, <, >, !, &, |, %, ^), false otherwise.",
    examples: [
      "isOperator('+') => true",
      "isOperator('a') => false",
    ],
    constraints: [
      "Input is always a single character",
      "Only the listed characters count as operators",
    ],
    functionName: "isOperator",
    starterCode: `function isOperator(ch) {\n  // Your code here\n}`,
    testCases: [
      { input: ["+"], expected: true, label: "plus" },
      { input: ["a"], expected: false, label: "letter" },
      { input: ["*"], expected: true, label: "star" },
      { input: [" "], expected: false, label: "space" },
      { input: ["%"], expected: true, label: "modulo" },
      { input: ["^"], expected: true, label: "caret" },
      { input: ["5"], expected: false, label: "digit" },
    ],
    solution: `function isOperator(ch) {
  return '+-*/=<>!&|%^'.includes(ch);
}`,
  },

  // ── Level 6 ──
  {
    id: "comp-ast-transform-negate",
    title: "AST Transform: Distribute Negation",
    difficulty: "6-intermediate-low",
    category: "Compilers",
    description:
      "Implement an AST transformation that distributes negation through addition/subtraction. Given -(a + b), transform to (-a) + (-b). Given -(a - b), transform to (-a) + b. Only distribute one level. Return the transformed AST.",
    examples: [
      "distribute(-(a + b)) => (-a) + (-b)",
      "distribute(-(a - b)) => (-a) + b",
    ],
    constraints: [
      "Only transform UnaryExpr(-) applied to BinaryExpr(+/-)",
      "Leave other nodes unchanged",
    ],
    functionName: "distributeNeg",
    starterCode: `function distributeNeg(node) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{
          type: "UnaryExpr", op: "-",
          operand: { type: "BinaryExpr", op: "+", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
        }],
        expected: {
          type: "BinaryExpr", op: "+",
          left: { type: "UnaryExpr", op: "-", operand: { type: "Identifier", name: "a" } },
          right: { type: "UnaryExpr", op: "-", operand: { type: "Identifier", name: "b" } },
        },
        label: "-(a+b) => (-a)+(-b)",
      },
      {
        input: [{
          type: "UnaryExpr", op: "-",
          operand: { type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "a" }, right: { type: "Identifier", name: "b" } },
        }],
        expected: {
          type: "BinaryExpr", op: "+",
          left: { type: "UnaryExpr", op: "-", operand: { type: "Identifier", name: "a" } },
          right: { type: "Identifier", name: "b" },
        },
        label: "-(a-b) => (-a)+b",
      },
      {
        input: [{ type: "UnaryExpr", op: "-", operand: { type: "NumberLiteral", value: 5 } }],
        expected: { type: "UnaryExpr", op: "-", operand: { type: "NumberLiteral", value: 5 } },
        label: "leave simple negation alone",
      },
    ],
    solution: `function distributeNeg(node) {
  if (node.type === 'UnaryExpr' && node.op === '-' && node.operand.type === 'BinaryExpr') {
    const inner = node.operand;
    if (inner.op === '+') {
      return {
        type: 'BinaryExpr', op: '+',
        left: { type: 'UnaryExpr', op: '-', operand: inner.left },
        right: { type: 'UnaryExpr', op: '-', operand: inner.right },
      };
    }
    if (inner.op === '-') {
      return {
        type: 'BinaryExpr', op: '+',
        left: { type: 'UnaryExpr', op: '-', operand: inner.left },
        right: inner.right,
      };
    }
  }
  return node;
}`,
  },

  // ── Level 12 ──
  {
    id: "comp-mutual-recursion",
    title: "Evaluate Mutual Recursion",
    difficulty: "12-expert-low",
    category: "Compilers",
    description:
      "Extend the interpreter to handle mutually recursive functions: function A calls function B, and function B calls function A. Implement isEven/isOdd as mutually recursive functions.",
    examples: [
      "isEven(4) => true (calls isOdd(3) which calls isEven(2)...)",
    ],
    constraints: [
      "Both functions must be defined before either is called",
      "Handle reasonable recursion depth",
    ],
    functionName: "evalMutualRecursion",
    starterCode: `function evalMutualRecursion(program) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { type: "FunctionDecl", name: "isEven", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "==", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 0 } },
              consequent: { type: "ReturnStatement", value: { type: "BooleanLiteral", value: true } }, alternate: null },
            { type: "ReturnStatement", value: { type: "CallExpr", name: "isOdd", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } },
          ] },
          { type: "FunctionDecl", name: "isOdd", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "==", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 0 } },
              consequent: { type: "ReturnStatement", value: { type: "BooleanLiteral", value: false } }, alternate: null },
            { type: "ReturnStatement", value: { type: "CallExpr", name: "isEven", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } },
          ] },
          { type: "CallExpr", name: "isEven", args: [{ type: "NumberLiteral", value: 4 }] },
        ]],
        expected: true,
        label: "isEven(4) => true",
      },
      {
        input: [[
          { type: "FunctionDecl", name: "isEven", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "==", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 0 } },
              consequent: { type: "ReturnStatement", value: { type: "BooleanLiteral", value: true } }, alternate: null },
            { type: "ReturnStatement", value: { type: "CallExpr", name: "isOdd", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } },
          ] },
          { type: "FunctionDecl", name: "isOdd", params: ["n"], body: [
            { type: "IfStatement",
              condition: { type: "BinaryExpr", op: "==", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 0 } },
              consequent: { type: "ReturnStatement", value: { type: "BooleanLiteral", value: false } }, alternate: null },
            { type: "ReturnStatement", value: { type: "CallExpr", name: "isEven", args: [{ type: "BinaryExpr", op: "-", left: { type: "Identifier", name: "n" }, right: { type: "NumberLiteral", value: 1 } }] } },
          ] },
          { type: "CallExpr", name: "isEven", args: [{ type: "NumberLiteral", value: 3 }] },
        ]],
        expected: false,
        label: "isEven(3) => false",
      },
    ],
    solution: `function evalMutualRecursion(program) {
  const env = {};
  const fns = {};
  class ReturnSignal { constructor(v) { this.value = v; } }
  function ev(n, scope) {
    if (n.type === 'NumberLiteral') return n.value;
    if (n.type === 'BooleanLiteral') return n.value;
    if (n.type === 'Identifier') return n.name in scope ? scope[n.name] : env[n.name];
    if (n.type === 'Assignment') { env[n.name] = ev(n.expr, scope); return env[n.name]; }
    if (n.type === 'FunctionDecl') { fns[n.name] = n; return; }
    if (n.type === 'ReturnStatement') throw new ReturnSignal(ev(n.value, scope));
    if (n.type === 'IfStatement') {
      if (ev(n.condition, scope)) return ev(n.consequent, scope);
      return n.alternate ? ev(n.alternate, scope) : undefined;
    }
    if (n.type === 'CallExpr') {
      const fn = fns[n.name];
      const cs = {};
      fn.params.forEach((p, i) => cs[p] = ev(n.args[i], scope));
      try { let r; for (const s of fn.body) r = ev(s, cs); return r; }
      catch(e) { if (e instanceof ReturnSignal) return e.value; throw e; }
    }
    if (n.type === 'BinaryExpr') {
      const l = ev(n.left, scope), r = ev(n.right, scope);
      switch(n.op) {
        case '+': return l+r; case '-': return l-r; case '*': return l*r; case '/': return l/r;
        case '<': return l<r; case '>': return l>r; case '<=': return l<=r; case '>=': return l>=r;
        case '==': return l===r; case '!=': return l!==r;
      }
    }
  }
  let result;
  for (const s of program) result = ev(s, {});
  return result;
}`,
  },
];
