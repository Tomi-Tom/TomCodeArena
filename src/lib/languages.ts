import { type TestCase } from "./challenges";

// ── Type inference from JS values ──

type ValType =
  | "int" | "float" | "string" | "bool"
  | "int[]" | "float[]" | "string[]" | "bool[]"
  | "int[][]" | "string[][]"
  | "unknown";

function inferType(val: unknown): ValType {
  if (typeof val === "boolean") return "bool";
  if (typeof val === "number") return Number.isInteger(val) ? "int" : "float";
  if (typeof val === "string") return "string";
  if (Array.isArray(val)) {
    if (val.length === 0) return "int[]";
    if (Array.isArray(val[0])) {
      const inner = inferType(val[0][0]);
      if (inner === "string") return "string[][]";
      return "int[][]";
    }
    const inner = inferType(val[0]);
    if (inner === "int" || inner === "float" || inner === "string" || inner === "bool") return `${inner}[]` as ValType;
    return "int[]";
  }
  return "unknown";
}

function paramName(i: number): string {
  const names = ["a", "b", "c", "d", "e", "f", "g", "h"];
  return names[i] || `p${i}`;
}

function escapeForSingleQuote(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}

// ── Language interface ──

export interface Language {
  id: string;
  name: string;
  extension: string;
  compiler: string; // Wandbox compiler identifier
  local?: boolean;
  color: string;
  keywords: Set<string>;
  commentPrefix: string;
  generateStarter(functionName: string, testCases: TestCase[]): string;
  generateHarness(userCode: string, functionName: string, testCases: TestCase[]): string;
}

// ── JavaScript (local execution) ──

const JS_KEYWORDS = new Set([
  "function", "return", "const", "let", "var", "if", "else", "for", "while",
  "do", "switch", "case", "break", "continue", "new", "this", "typeof",
  "instanceof", "in", "of", "try", "catch", "finally", "throw", "class",
  "extends", "import", "export", "default", "yield", "async", "await",
  "true", "false", "null", "undefined",
]);

const javascript: Language = {
  id: "javascript",
  name: "JavaScript",
  extension: "js",
  compiler: "nodejs-20.17.0",
  local: true,
  color: "#f7df1e",
  keywords: JS_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const params = testCases[0]?.input.map((_, i) => paramName(i)).join(", ") ?? "";
    return `function ${fn}(${params}) {\n  // your code here\n}\n`;
  },
  generateHarness() { return ""; }, // not used for local
};

// ── Python ──

const PY_KEYWORDS = new Set([
  "False", "None", "True", "and", "as", "assert", "async", "await", "break",
  "class", "continue", "def", "del", "elif", "else", "except", "finally",
  "for", "from", "global", "if", "import", "in", "is", "lambda", "nonlocal",
  "not", "or", "pass", "raise", "return", "try", "while", "with", "yield",
  "print", "range", "len", "int", "str", "list", "dict", "set", "tuple",
  "self", "map", "filter", "sorted", "enumerate",
]);

const python: Language = {
  id: "python",
  name: "Python",
  extension: "py",
  compiler: "cpython-3.12.7",
  color: "#3572A5",
  keywords: PY_KEYWORDS,
  commentPrefix: "#",
  generateStarter(fn, testCases) {
    const params = testCases[0]?.input.map((_, i) => paramName(i)).join(", ") ?? "";
    return `def ${fn}(${params}):\n    # your code here\n    pass\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const inputs = JSON.stringify(testCases.map((tc) => tc.input));
    const safe = escapeForSingleQuote(inputs);
    return `import json, sys

${userCode}

_inputs = json.loads('${safe}')
for _i, _args in enumerate(_inputs):
    try:
        _result = ${fn}(*_args)
        print("__CA__" + str(_i) + "__" + json.dumps(_result))
    except Exception as _e:
        print("__CA_ERR__" + str(_i) + "__" + str(_e), file=sys.stderr)
`;
  },
};

// ── TypeScript ──

const TS_KEYWORDS = new Set([
  ...JS_KEYWORDS,
  "type", "interface", "enum", "namespace", "abstract", "implements",
  "private", "protected", "public", "readonly", "declare", "module",
  "never", "number", "string", "boolean", "any", "void", "unknown",
  "keyof", "infer", "as", "is",
]);

const typescript: Language = {
  id: "typescript",
  name: "TypeScript",
  extension: "ts",
  compiler: "typescript-5.6.2",
  color: "#3178c6",
  keywords: TS_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const params = testCases[0]?.input.map((_, i) => paramName(i)).join(", ") ?? "";
    return `function ${fn}(${params}) {\n  // your code here\n}\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const inputs = JSON.stringify(testCases.map((tc) => tc.input));
    const safe = escapeForSingleQuote(inputs);
    return `${userCode}

const _inputs: any[][] = JSON.parse('${safe}');
for (let _i = 0; _i < _inputs.length; _i++) {
    try {
        const _result = ${fn}(..._inputs[_i]);
        console.log("__CA__" + _i + "__" + JSON.stringify(_result));
    } catch (_e: any) {
        console.error("__CA_ERR__" + _i + "__" + String(_e));
    }
}
`;
  },
};

// ── Go ──

const GO_TYPES: Record<string, string> = {
  int: "int", float: "float64", string: "string", bool: "bool",
  "int[]": "[]int", "float[]": "[]float64", "string[]": "[]string", "bool[]": "[]bool",
  "int[][]": "[][]int", "string[][]": "[][]string",
  unknown: "interface{}",
};

const GO_ZERO: Record<string, string> = {
  int: "0", float: "0.0", string: `""`, bool: "false",
  "int[]": "nil", "float[]": "nil", "string[]": "nil", "bool[]": "nil",
  "int[][]": "nil", "string[][]": "nil", unknown: "nil",
};

function goLiteral(val: unknown): string {
  if (val === null || val === undefined) return "nil";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) {
    if (val.length === 0) return "[]int{}";
    const prefix = goSliceType(val);
    const elems = val.map((v) => goLiteral(v)).join(", ");
    return `${prefix}{${elems}}`;
  }
  return "nil";
}

function goSliceType(arr: unknown[]): string {
  if (arr.length === 0) return "[]int";
  if (Array.isArray(arr[0])) return "[]" + goSliceType(arr[0] as unknown[]);
  if (typeof arr[0] === "string") return "[]string";
  if (typeof arr[0] === "boolean") return "[]bool";
  if (typeof arr[0] === "number") return Number.isInteger(arr[0]) ? "[]int" : "[]float64";
  return "[]interface{}";
}

const GO_KEYWORDS = new Set([
  "break", "case", "chan", "const", "continue", "default", "defer", "else",
  "fallthrough", "for", "func", "go", "goto", "if", "import", "interface",
  "map", "package", "range", "return", "select", "struct", "switch", "type",
  "var", "true", "false", "nil", "int", "string", "bool", "float64", "byte",
  "rune", "error", "make", "len", "cap", "append", "copy", "delete",
]);

const go: Language = {
  id: "go",
  name: "Go",
  extension: "go",
  compiler: "go-1.23.2",
  color: "#00ADD8",
  keywords: GO_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const tc = testCases[0];
    if (!tc) return `func ${fn}() {\n\t// your code here\n}\n`;
    const params = tc.input
      .map((v, i) => `${paramName(i)} ${GO_TYPES[inferType(v)] || "interface{}"}`)
      .join(", ");
    const retType = GO_TYPES[inferType(tc.expected)] || "interface{}";
    const zero = GO_ZERO[inferType(tc.expected)] || "nil";
    return `func ${fn}(${params}) ${retType} {\n\t// your code here\n\treturn ${zero}\n}\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const testCalls = testCases.map((tc, i) => {
      const args = tc.input.map((v) => goLiteral(v)).join(", ");
      return `\t{\n\t\tresult := ${fn}(${args})\n\t\tout, _ := json.Marshal(result)\n\t\tfmt.Printf("__CA__${i}__%s\\n", string(out))\n\t}`;
    }).join("\n");

    return `package main

import (
\t"encoding/json"
\t"fmt"
)

${userCode}

func main() {
${testCalls}
}
`;
  },
};

// ── C++ ──

const CPP_TYPES: Record<string, string> = {
  int: "int", float: "double", string: "string", bool: "bool",
  "int[]": "vector<int>", "float[]": "vector<double>", "string[]": "vector<string>", "bool[]": "vector<bool>",
  "int[][]": "vector<vector<int>>", "string[][]": "vector<vector<string>>",
  unknown: "auto",
};

const CPP_ZERO: Record<string, string> = {
  int: "0", float: "0.0", string: `""`, bool: "false",
  "int[]": "{}", "float[]": "{}", "string[]": "{}", "bool[]": "{}",
  "int[][]": "{}", "string[][]": "{}", unknown: "{}",
};

function cppLiteral(val: unknown): string {
  if (val === null || val === undefined) return "{}";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) {
    const elems = val.map((v) => cppLiteral(v)).join(", ");
    return `{${elems}}`;
  }
  return "{}";
}

const CPP_KEYWORDS = new Set([
  "auto", "bool", "break", "case", "catch", "class", "const", "continue",
  "default", "delete", "do", "double", "else", "enum", "explicit", "extern",
  "false", "float", "for", "friend", "goto", "if", "inline", "int", "long",
  "namespace", "new", "nullptr", "operator", "private", "protected", "public",
  "return", "short", "signed", "sizeof", "static", "struct", "switch",
  "template", "this", "throw", "true", "try", "typedef", "typename",
  "union", "unsigned", "using", "virtual", "void", "volatile", "while",
  "string", "vector", "map", "set", "pair", "unordered_map", "unordered_set",
  "include", "sort", "reverse", "min", "max", "cout", "endl", "cin",
]);

const cpp: Language = {
  id: "cpp",
  name: "C++",
  extension: "cpp",
  compiler: "gcc-13.2.0",
  color: "#f34b7d",
  keywords: CPP_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const tc = testCases[0];
    if (!tc) return `auto ${fn}() {\n    // your code here\n}\n`;
    const params = tc.input
      .map((v, i) => `${CPP_TYPES[inferType(v)] || "auto"} ${paramName(i)}`)
      .join(", ");
    const retType = CPP_TYPES[inferType(tc.expected)] || "auto";
    const zero = CPP_ZERO[inferType(tc.expected)] || "{}";
    return `${retType} ${fn}(${params}) {\n    // your code here\n    return ${zero};\n}\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const testCalls = testCases.map((tc, i) => {
      const args = tc.input.map((v) => {
        const t = inferType(v);
        const cppT = CPP_TYPES[t] || "auto";
        if (t.endsWith("[]") || t.endsWith("[][]")) {
          return `${cppT}${cppLiteral(v)}`;
        }
        return cppLiteral(v);
      }).join(", ");
      return `    try {\n        auto result_${i} = ${fn}(${args});\n        cout << "__CA__${i}__" << _serialize(result_${i}) << endl;\n    } catch (exception& e) {\n        cerr << "__CA_ERR__${i}__" << e.what() << endl;\n    }`;
    }).join("\n");

    return `#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <queue>
#include <stack>
#include <cmath>
#include <climits>
#include <numeric>
#include <sstream>
using namespace std;

template<typename T> string _serialize(const T& v) { return to_string(v); }
template<> string _serialize(const bool& v) { return v ? "true" : "false"; }
template<> string _serialize(const string& v) { return "\\"" + v + "\\""; }
template<typename T> string _serialize(const vector<T>& v) {
    string s = "[";
    for (size_t i = 0; i < v.size(); i++) {
        if (i > 0) s += ",";
        s += _serialize(v[i]);
    }
    return s + "]";
}

${userCode}

int main() {
${testCalls}
    return 0;
}
`;
  },
};

// ── C ──

const C_TYPES: Record<string, string> = {
  int: "int", float: "double", string: "char*", bool: "int",
  "int[]": "int*", "float[]": "double*", "string[]": "char**", "bool[]": "int*",
  "int[][]": "int**", "string[][]": "char***",
  unknown: "void*",
};

const C_ZERO: Record<string, string> = {
  int: "0", float: "0.0", string: `""`, bool: "0",
  "int[]": "NULL", "float[]": "NULL", "string[]": "NULL", "bool[]": "NULL",
  "int[][]": "NULL", "string[][]": "NULL", unknown: "NULL",
};

function cLiteral(val: unknown): string {
  if (val === null || val === undefined) return "0";
  if (typeof val === "boolean") return val ? "1" : "0";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) {
    const elems = val.map((v) => cLiteral(v)).join(", ");
    return `{${elems}}`;
  }
  return "0";
}

function cArrayLen(val: unknown): number {
  if (Array.isArray(val)) return val.length;
  return 0;
}

const C_KEYWORDS = new Set([
  "auto", "break", "case", "char", "const", "continue", "default", "do",
  "double", "else", "enum", "extern", "float", "for", "goto", "if",
  "inline", "int", "long", "register", "return", "short", "signed",
  "sizeof", "static", "struct", "switch", "typedef", "union", "unsigned",
  "void", "volatile", "while", "NULL", "printf", "scanf", "malloc",
  "free", "calloc", "realloc", "strlen", "strcmp", "strcpy", "memset",
  "include", "define", "true", "false",
]);

const c: Language = {
  id: "c",
  name: "C",
  extension: "c",
  compiler: "gcc-13.2.0-c",
  color: "#555555",
  keywords: C_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const tc = testCases[0];
    if (!tc) return `void ${fn}() {\n    // your code here\n}\n`;
    const retType = C_TYPES[inferType(tc.expected)] || "int";
    // For array returns, add size param
    const isArrayReturn = inferType(tc.expected).endsWith("[]");
    const params = tc.input.map((v, i) => {
      const t = inferType(v);
      if (t.endsWith("[]")) {
        return `${C_TYPES[t] || "int*"} ${paramName(i)}, int ${paramName(i)}_len`;
      }
      return `${C_TYPES[t] || "int"} ${paramName(i)}`;
    }).join(", ");
    const retSuffix = isArrayReturn ? `, int* result_len` : "";
    const zero = C_ZERO[inferType(tc.expected)] || "0";
    return `${retType} ${fn}(${params}${retSuffix}) {\n    // your code here\n    return ${zero};\n}\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const retType = inferType(testCases[0]?.expected);
    const isArrayReturn = retType.endsWith("[]");
    const isStringReturn = retType === "string";

    const testCalls = testCases.map((tc, i) => {
      // Build args with array length params
      const argParts: string[] = [];
      const declarations: string[] = [];
      tc.input.forEach((v, pi) => {
        const t = inferType(v);
        if (t.endsWith("[]") && !t.endsWith("[][]")) {
          const arr = v as unknown[];
          const cType = t === "string[]" ? "char*" : t === "int[]" ? "int" : "double";
          declarations.push(`        ${cType} _arg_${i}_${pi}[] = ${cLiteral(v)};`);
          argParts.push(`_arg_${i}_${pi}`);
          argParts.push(String(arr.length));
        } else {
          argParts.push(cLiteral(v));
        }
      });
      if (isArrayReturn) argParts.push("&_rlen");
      const args = argParts.join(", ");
      const decl = declarations.length > 0 ? declarations.join("\n") + "\n" : "";

      // Serialization based on return type
      let printCode: string;
      if (isArrayReturn) {
        const innerType = retType === "string[]" ? "string" : "int";
        if (innerType === "int") {
          printCode = `        printf("__CA__${i}__[");\n        for (int _j = 0; _j < _rlen; _j++) { if (_j > 0) printf(","); printf("%d", _r[_j]); }\n        printf("]\\n");`;
        } else {
          printCode = `        printf("__CA__${i}__[");\n        for (int _j = 0; _j < _rlen; _j++) { if (_j > 0) printf(","); printf("\\"%s\\"", _r[_j]); }\n        printf("]\\n");`;
        }
      } else if (isStringReturn) {
        printCode = `        printf("__CA__${i}__\\"%s\\"\\n", _r);`;
      } else if (retType === "bool") {
        printCode = `        printf("__CA__${i}__%s\\n", _r ? "true" : "false");`;
      } else if (retType === "float") {
        printCode = `        printf("__CA__${i}__%g\\n", _r);`;
      } else {
        printCode = `        printf("__CA__${i}__%d\\n", _r);`;
      }

      const retDecl = isArrayReturn
        ? `int _rlen = 0;\n        ${C_TYPES[retType] || "int*"} _r = ${fn}(${args});`
        : `${C_TYPES[retType] || "int"} _r = ${fn}(${args});`;

      return `    {\n${decl}        ${retDecl}\n${printCode}\n    }`;
    }).join("\n");

    return `#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <limits.h>
#include <stdbool.h>

${userCode}

int main() {
${testCalls}
    return 0;
}
`;
  },
};

// ── Rust ──

const RUST_TYPES: Record<string, string> = {
  int: "i32", float: "f64", string: "String", bool: "bool",
  "int[]": "Vec<i32>", "float[]": "Vec<f64>", "string[]": "Vec<String>", "bool[]": "Vec<bool>",
  "int[][]": "Vec<Vec<i32>>", "string[][]": "Vec<Vec<String>>",
  unknown: "i32",
};

const RUST_ZERO: Record<string, string> = {
  int: "0", float: "0.0", string: `String::new()`, bool: "false",
  "int[]": "vec![]", "float[]": "vec![]", "string[]": "vec![]", "bool[]": "vec![]",
  "int[][]": "vec![]", "string[][]": "vec![]", unknown: "0",
};

function rustLiteral(val: unknown): string {
  if (val === null || val === undefined) return "0";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return `String::from(${JSON.stringify(val)})`;
  if (Array.isArray(val)) {
    const elems = val.map((v) => rustLiteral(v)).join(", ");
    return `vec![${elems}]`;
  }
  return "0";
}

const RUST_KEYWORDS = new Set([
  "as", "async", "await", "break", "const", "continue", "crate", "dyn",
  "else", "enum", "extern", "false", "fn", "for", "if", "impl", "in",
  "let", "loop", "match", "mod", "move", "mut", "pub", "ref", "return",
  "self", "Self", "static", "struct", "super", "trait", "true", "type",
  "unsafe", "use", "where", "while", "i32", "i64", "f64", "u32", "u64",
  "usize", "bool", "String", "Vec", "Option", "Result", "Some", "None",
  "Ok", "Err", "println", "vec", "format", "panic",
]);

const rust: Language = {
  id: "rust",
  name: "Rust",
  extension: "rs",
  compiler: "rust-1.82.0",
  color: "#dea584",
  keywords: RUST_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const tc = testCases[0];
    if (!tc) return `fn ${fn}() {\n    // your code here\n}\n`;
    const params = tc.input
      .map((v, i) => `${paramName(i)}: ${RUST_TYPES[inferType(v)] || "i32"}`)
      .join(", ");
    const retType = RUST_TYPES[inferType(tc.expected)] || "i32";
    const zero = RUST_ZERO[inferType(tc.expected)] || "0";
    return `fn ${fn}(${params}) -> ${retType} {\n    // your code here\n    ${zero}\n}\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const testCalls = testCases.map((tc, i) => {
      const args = tc.input.map((v) => rustLiteral(v)).join(", ");
      return `    let result_${i} = ${fn}(${args});\n    println!("__CA__${i}__{}", _serialize(&result_${i}));`;
    }).join("\n");

    return `use std::collections::HashMap;

trait Serialize { fn serialize(&self) -> String; }
impl Serialize for i32 { fn serialize(&self) -> String { self.to_string() } }
impl Serialize for i64 { fn serialize(&self) -> String { self.to_string() } }
impl Serialize for f64 { fn serialize(&self) -> String { format!("{}", self) } }
impl Serialize for bool { fn serialize(&self) -> String { if *self { "true" } else { "false" }.to_string() } }
impl Serialize for String { fn serialize(&self) -> String { format!("\\\"{}\\\"", self) } }
impl<T: Serialize> Serialize for Vec<T> {
    fn serialize(&self) -> String {
        let inner: Vec<String> = self.iter().map(|x| x.serialize()).collect();
        format!("[{}]", inner.join(","))
    }
}
fn _serialize<T: Serialize>(v: &T) -> String { v.serialize() }

${userCode}

fn main() {
${testCalls}
}
`;
  },
};

// ── Java ──

const JAVA_TYPES: Record<string, string> = {
  int: "int", float: "double", string: "String", bool: "boolean",
  "int[]": "int[]", "float[]": "double[]", "string[]": "String[]", "bool[]": "boolean[]",
  "int[][]": "int[][]", "string[][]": "String[][]",
  unknown: "Object",
};

const JAVA_ZERO: Record<string, string> = {
  int: "0", float: "0.0", string: `""`, bool: "false",
  "int[]": "new int[]{}", "float[]": "new double[]{}", "string[]": "new String[]{}", "bool[]": "new boolean[]{}",
  "int[][]": "new int[][]{}", "string[][]": "new String[][]{}", unknown: "null",
};

function javaLiteral(val: unknown): string {
  if (val === null || val === undefined) return "null";
  if (typeof val === "boolean") return val ? "true" : "false";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) {
    if (val.length === 0) return "new int[]{}";
    const elems = val.map((v) => javaLiteral(v)).join(", ");
    if (Array.isArray(val[0])) {
      const innerType = javaArrayType(val[0] as unknown[]);
      return `new ${innerType}[]{${elems}}`;
    }
    const type = javaScalarType(val[0]);
    return `new ${type}[]{${elems}}`;
  }
  return "null";
}

function javaScalarType(val: unknown): string {
  if (typeof val === "number") return Number.isInteger(val) ? "int" : "double";
  if (typeof val === "string") return "String";
  if (typeof val === "boolean") return "boolean";
  return "Object";
}

function javaArrayType(arr: unknown[]): string {
  if (arr.length === 0) return "int[]";
  if (Array.isArray(arr[0])) return javaArrayType(arr[0] as unknown[]) + "[]";
  return javaScalarType(arr[0]) + "[]";
}

const JAVA_KEYWORDS = new Set([
  "abstract", "assert", "boolean", "break", "byte", "case", "catch", "char",
  "class", "const", "continue", "default", "do", "double", "else", "enum",
  "extends", "final", "finally", "float", "for", "goto", "if", "implements",
  "import", "instanceof", "int", "interface", "long", "native", "new", "null",
  "package", "private", "protected", "public", "return", "short", "static",
  "strictfp", "super", "switch", "synchronized", "this", "throw", "throws",
  "transient", "try", "void", "volatile", "while", "true", "false",
  "String", "System", "Integer", "Arrays", "List", "Map", "Set", "HashMap",
]);

const java: Language = {
  id: "java",
  name: "Java",
  extension: "java",
  compiler: "openjdk-jdk-22+36",
  color: "#b07219",
  keywords: JAVA_KEYWORDS,
  commentPrefix: "//",
  generateStarter(fn, testCases) {
    const tc = testCases[0];
    if (!tc) return `    static void ${fn}() {\n        // your code here\n    }\n`;
    const params = tc.input
      .map((v, i) => `${JAVA_TYPES[inferType(v)] || "Object"} ${paramName(i)}`)
      .join(", ");
    const retType = JAVA_TYPES[inferType(tc.expected)] || "Object";
    const zero = JAVA_ZERO[inferType(tc.expected)] || "null";
    return `    static ${retType} ${fn}(${params}) {\n        // your code here\n        return ${zero};\n    }\n`;
  },
  generateHarness(userCode, fn, testCases) {
    const testCalls = testCases.map((tc, i) => {
      const args = tc.input.map((v) => javaLiteral(v)).join(", ");
      return `            try {\n                var result_${i} = ${fn}(${args});\n                System.out.println("__CA__${i}__" + _s(result_${i}));\n            } catch (Exception e) {\n                System.err.println("__CA_ERR__${i}__" + e.getMessage());\n            }`;
    }).join("\n");

    return `import java.util.*;

class Main {
    static String _s(int v) { return String.valueOf(v); }
    static String _s(long v) { return String.valueOf(v); }
    static String _s(double v) { return String.valueOf(v); }
    static String _s(boolean v) { return v ? "true" : "false"; }
    static String _s(String v) { return "\\"" + v + "\\""; }
    static String _s(int[] v) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < v.length; i++) { if (i > 0) sb.append(","); sb.append(v[i]); }
        return sb.append("]").toString();
    }
    static String _s(int[][] v) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < v.length; i++) { if (i > 0) sb.append(","); sb.append(_s(v[i])); }
        return sb.append("]").toString();
    }
    static String _s(String[] v) {
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < v.length; i++) { if (i > 0) sb.append(","); sb.append(_s(v[i])); }
        return sb.append("]").toString();
    }
    static String _s(Object v) { return String.valueOf(v); }

${userCode}

    public static void main(String[] args) {
${testCalls}
    }
}
`;
  },
};

// ── Exports ──

export const LANGUAGES: Language[] = [
  javascript,
  python,
  typescript,
  c,
  cpp,
  go,
  rust,
  java,
];

export function getLanguage(id: string): Language | undefined {
  return LANGUAGES.find((l) => l.id === id);
}

export function getDefaultLanguageId(): string {
  return "javascript";
}
