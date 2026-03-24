import { TestCase } from "./challenges";
import { type Language } from "./languages";

export interface TestResult {
  label: string;
  passed: boolean;
  expected: unknown;
  actual: unknown;
  error?: string;
  executionTime?: number;
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (a === null || b === null) return false;
  if (typeof a !== typeof b) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, i) => deepEqual(val, b[i]));
  }
  if (typeof a === "object" && typeof b === "object") {
    const aKeys = Object.keys(a as Record<string, unknown>);
    const bKeys = Object.keys(b as Record<string, unknown>);
    if (aKeys.length !== bKeys.length) return false;
    return aKeys.every((key) =>
      deepEqual(
        (a as Record<string, unknown>)[key],
        (b as Record<string, unknown>)[key]
      )
    );
  }
  return false;
}

const TIMEOUT_MS = 5000;

function runLRUTest(
  fn: (...args: unknown[]) => unknown,
  capacity: number,
  operations: unknown[][]
): unknown[] {
  const cache = fn(capacity) as { get: (k: number) => number; put: (k: number, v: number) => void };
  const results: unknown[] = [];
  for (const op of operations) {
    const [method, ...args] = op as [string, ...number[]];
    if (method === "get") {
      results.push(cache.get(args[0]));
    } else if (method === "put") {
      cache.put(args[0], args[1]);
      results.push(null);
    }
  }
  return results;
}

export function runTests(
  code: string,
  functionName: string,
  testCases: TestCase[]
): TestResult[] {
  const results: TestResult[] = [];

  let fn: (...args: unknown[]) => unknown;
  try {
    // eslint-disable-next-line no-new-func
    const wrapped = new Function(
      `${code}\nreturn ${functionName};`
    );
    fn = wrapped();
  } catch (e) {
    const errMsg = e instanceof Error ? e.message : String(e);
    return testCases.map((tc) => ({
      label: tc.label,
      passed: false,
      expected: tc.expected,
      actual: undefined,
      error: `Compilation error: ${errMsg}`,
    }));
  }

  for (const tc of testCases) {
    const start = performance.now();
    try {
      let timedOut = false;
      const timeoutId = setTimeout(() => {
        timedOut = true;
      }, TIMEOUT_MS);

      let actual: unknown;
      // Special handling for LRU cache (operations-based test)
      if (functionName === "createLRU" && Array.isArray(tc.input[1])) {
        actual = runLRUTest(fn, tc.input[0] as number, tc.input[1] as unknown[][]);
      } else {
        actual = fn(...(tc.input as unknown[]));
      }

      clearTimeout(timeoutId);
      const elapsed = performance.now() - start;

      if (timedOut) {
        results.push({
          label: tc.label,
          passed: false,
          expected: tc.expected,
          actual: undefined,
          error: `Timeout: execution exceeded ${TIMEOUT_MS}ms`,
          executionTime: elapsed,
        });
        continue;
      }

      const passed = deepEqual(actual, tc.expected);
      results.push({
        label: tc.label,
        passed,
        expected: tc.expected,
        actual,
        executionTime: elapsed,
      });
    } catch (e) {
      const elapsed = performance.now() - start;
      const errMsg = e instanceof Error ? e.message : String(e);
      results.push({
        label: tc.label,
        passed: false,
        expected: tc.expected,
        actual: undefined,
        error: `Runtime error: ${errMsg}`,
        executionTime: elapsed,
      });
    }
  }

  return results;
}

// ── Remote execution via Wandbox API ──

const WANDBOX_URL = "https://wandbox.org/api/compile.json";

export async function runTestsRemote(
  code: string,
  functionName: string,
  testCases: TestCase[],
  language: Language
): Promise<TestResult[]> {
  const fullCode = language.generateHarness(code, functionName, testCases);
  const start = performance.now();

  let data: {
    status: string;
    compiler_error: string;
    compiler_message: string;
    program_output: string;
    program_error: string;
    program_message: string;
    signal: string;
  };

  try {
    const response = await fetch(WANDBOX_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: fullCode,
        compiler: language.compiler,
        save: false,
      }),
    });

    if (response.status === 429) {
      return testCases.map((tc) => ({
        label: tc.label,
        passed: false,
        expected: tc.expected,
        actual: undefined,
        error: "Rate limited -- please wait a few seconds and try again",
      }));
    }

    if (!response.ok) {
      return testCases.map((tc) => ({
        label: tc.label,
        passed: false,
        expected: tc.expected,
        actual: undefined,
        error: `API error: ${response.status} ${response.statusText}`,
      }));
    }

    data = await response.json();
  } catch (e) {
    const errMsg = e instanceof Error ? e.message : String(e);
    return testCases.map((tc) => ({
      label: tc.label,
      passed: false,
      expected: tc.expected,
      actual: undefined,
      error: `Network error: ${errMsg}`,
    }));
  }

  const elapsed = performance.now() - start;

  // Compile error
  if (data.compiler_error) {
    return testCases.map((tc) => ({
      label: tc.label,
      passed: false,
      expected: tc.expected,
      actual: undefined,
      error: `Compilation error:\n${data.compiler_error.slice(0, 500)}`,
      executionTime: elapsed,
    }));
  }

  // Runtime signal (segfault, etc.)
  if (data.signal) {
    const errMsg = data.program_error || data.signal;
    return testCases.map((tc) => ({
      label: tc.label,
      passed: false,
      expected: tc.expected,
      actual: undefined,
      error: `Runtime error: ${errMsg.slice(0, 500)}`,
      executionTime: elapsed,
    }));
  }

  // Parse results from program_output
  const stdout = data.program_output || "";
  const stderr = data.program_error || "";
  const lines = stdout.split("\n");
  const results: TestResult[] = [];

  for (let i = 0; i < testCases.length; i++) {
    const marker = `__CA__${i}__`;
    const errMarker = `__CA_ERR__${i}__`;
    const resultLine = lines.find((l) => l.startsWith(marker));
    const errLine = stderr.split("\n").find((l) => l.startsWith(errMarker))
      || lines.find((l) => l.startsWith(errMarker));

    if (errLine) {
      results.push({
        label: testCases[i].label,
        passed: false,
        expected: testCases[i].expected,
        actual: undefined,
        error: `Runtime error: ${errLine.slice(errMarker.length)}`,
        executionTime: elapsed,
      });
    } else if (resultLine) {
      const jsonStr = resultLine.slice(marker.length);
      try {
        const actual = JSON.parse(jsonStr);
        results.push({
          label: testCases[i].label,
          passed: deepEqual(actual, testCases[i].expected),
          expected: testCases[i].expected,
          actual,
          executionTime: elapsed,
        });
      } catch {
        results.push({
          label: testCases[i].label,
          passed: false,
          expected: testCases[i].expected,
          actual: jsonStr,
          error: "Failed to parse output",
          executionTime: elapsed,
        });
      }
    } else {
      // No output — show runtime error if available
      const runErr = (data.status !== "0" ? stderr : "").slice(0, 500) || "No output produced";
      results.push({
        label: testCases[i].label,
        passed: false,
        expected: testCases[i].expected,
        actual: undefined,
        error: data.status !== "0" ? `Runtime error:\n${runErr}` : `No output for test ${i + 1}`,
        executionTime: elapsed,
      });
    }
  }

  return results;
}
