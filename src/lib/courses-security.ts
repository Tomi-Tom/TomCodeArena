import type { Challenge } from "./challenges";

export const securityChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════════
  // LEVEL 1-2: Input Validation & Sanitization
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-strip-html-tags",
    title: "Strip HTML Tags",
    difficulty: "1-beginner",
    category: "Cybersecurity",
    description:
      "Write a function that removes all HTML tags from a string, returning only the text content. Tags are anything between < and >.",
    examples: [
      'stripTags("<b>Hello</b>") => "Hello"',
      'stripTags("<p>Hi <em>world</em></p>") => "Hi world"',
    ],
    constraints: ["Input is a string", "Return plain text without any HTML tags"],
    functionName: "stripTags",
    starterCode: `function stripTags(html) {\n  // Your code here\n}`,
    testCases: [
      { input: ["<b>Hello</b>"], expected: "Hello", label: "Simple bold tag" },
      { input: ["<p>Hi <em>world</em></p>"], expected: "Hi world", label: "Nested tags" },
      { input: ["No tags here"], expected: "No tags here", label: "No tags" },
      { input: ["<script>alert('xss')</script>"], expected: "alert('xss')", label: "Script tag" },
      { input: ["<div class=\"test\">content</div>"], expected: "content", label: "Tag with attributes" },
    ],
  },
  {
    id: "sec-escape-html",
    title: "Escape HTML Entities",
    difficulty: "1-beginner",
    category: "Cybersecurity",
    description:
      "Write a function that escapes HTML special characters: & to &amp;, < to &lt;, > to &gt;, \" to &quot;, ' to &#39;.",
    examples: [
      'escapeHtml("<script>") => "&lt;script&gt;"',
      'escapeHtml("a & b") => "a &amp; b"',
    ],
    constraints: ["Input is a string", "Escape all 5 special characters"],
    functionName: "escapeHtml",
    starterCode: `function escapeHtml(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["<script>"], expected: "&lt;script&gt;", label: "Angle brackets" },
      { input: ["a & b"], expected: "a &amp; b", label: "Ampersand" },
      { input: ["He said \"hi\""], expected: "He said &quot;hi&quot;", label: "Double quotes" },
      { input: ["it's"], expected: "it&#39;s", label: "Single quote" },
      { input: ["<div class=\"x\">&</div>"], expected: "&lt;div class=&quot;x&quot;&gt;&amp;&lt;/div&gt;", label: "Mixed" },
    ],
  },
  {
    id: "sec-validate-email",
    title: "Validate Email Format",
    difficulty: "1-beginner",
    category: "Cybersecurity",
    description:
      "Write a function that checks if a string is a valid email format. A valid email has: non-empty local part, @, non-empty domain with at least one dot, and a TLD of 2+ chars. Only allow alphanumeric, dots, hyphens, and underscores in the local part.",
    examples: [
      'validateEmail("user@example.com") => true',
      'validateEmail("bad@@email") => false',
    ],
    constraints: ["Return true or false"],
    functionName: "validateEmail",
    starterCode: `function validateEmail(email) {\n  // Your code here\n}`,
    testCases: [
      { input: ["user@example.com"], expected: true, label: "Valid email" },
      { input: ["bad@@email"], expected: false, label: "Double @" },
      { input: ["no-at-sign.com"], expected: false, label: "Missing @" },
      { input: ["user@.com"], expected: false, label: "Empty domain" },
      { input: ["user@domain.c"], expected: false, label: "TLD too short" },
    ],
  },
  {
    id: "sec-sanitize-input",
    title: "Sanitize User Input",
    difficulty: "1-beginner",
    category: "Cybersecurity",
    description:
      "Write a function that sanitizes user input by trimming whitespace, removing null bytes (\\0), and collapsing multiple spaces into one.",
    examples: [
      'sanitizeInput("  hello   world  ") => "hello world"',
      'sanitizeInput("ab\\0cd") => "abcd"',
    ],
    constraints: ["Return the sanitized string"],
    functionName: "sanitizeInput",
    starterCode: `function sanitizeInput(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["  hello   world  "], expected: "hello world", label: "Extra spaces" },
      { input: ["ab\0cd"], expected: "abcd", label: "Null byte" },
      { input: ["  \0  hi  \0 "], expected: "hi", label: "Mixed" },
      { input: ["normal"], expected: "normal", label: "Clean input" },
      { input: ["   "], expected: "", label: "Only spaces" },
    ],
  },
  {
    id: "sec-sql-escape",
    title: "Escape SQL Special Chars",
    difficulty: "2-novice",
    category: "Cybersecurity",
    description:
      "Write a function that escapes SQL special characters by doubling single quotes and backslashes. This prevents basic SQL injection.",
    examples: [
      `sqlEscape("O'Reilly") => "O''Reilly"`,
      `sqlEscape("path\\\\file") => "path\\\\\\\\file"`,
    ],
    constraints: ["Double all single quotes (') and backslashes (\\)"],
    functionName: "sqlEscape",
    starterCode: `function sqlEscape(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["O'Reilly"], expected: "O''Reilly", label: "Single quote" },
      { input: ["path\\file"], expected: "path\\\\file", label: "Backslash" },
      { input: ["no special"], expected: "no special", label: "No special chars" },
      { input: ["'; DROP TABLE--"], expected: "''; DROP TABLE--", label: "SQL injection attempt" },
      { input: ["it's a test\\"], expected: "it''s a test\\\\", label: "Both chars" },
    ],
  },
  {
    id: "sec-detect-sql-injection",
    title: "Detect SQL Injection Patterns",
    difficulty: "2-novice",
    category: "Cybersecurity",
    description:
      "Write a function that detects common SQL injection patterns in a string. Return true if the input contains any of these suspicious patterns (case-insensitive): \"' OR\", \"' AND\", \"--\", \"; DROP\", \"UNION SELECT\", \"1=1\".",
    examples: [
      `detectSQLi("' OR 1=1--") => true`,
      `detectSQLi("normal input") => false`,
    ],
    constraints: ["Case-insensitive matching", "Return boolean"],
    functionName: "detectSQLi",
    starterCode: `function detectSQLi(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["' OR 1=1--"], expected: true, label: "Classic OR injection" },
      { input: ["normal input"], expected: false, label: "Clean input" },
      { input: ["'; DROP TABLE users"], expected: true, label: "DROP TABLE" },
      { input: ["1 UNION SELECT * FROM users"], expected: true, label: "UNION SELECT" },
      { input: ["hello world"], expected: false, label: "Normal text" },
    ],
  },
  {
    id: "sec-validate-url",
    title: "Validate Safe URL",
    difficulty: "2-novice",
    category: "Cybersecurity",
    description:
      "Write a function that checks if a URL is safe. A safe URL must start with 'http://' or 'https://' (not 'javascript:', 'data:', or 'vbscript:'). Return true if safe, false otherwise.",
    examples: [
      'isSafeUrl("https://example.com") => true',
      'isSafeUrl("javascript:alert(1)") => false',
    ],
    constraints: ["Case-insensitive protocol check"],
    functionName: "isSafeUrl",
    starterCode: `function isSafeUrl(url) {\n  // Your code here\n}`,
    testCases: [
      { input: ["https://example.com"], expected: true, label: "HTTPS URL" },
      { input: ["http://example.com"], expected: true, label: "HTTP URL" },
      { input: ["javascript:alert(1)"], expected: false, label: "JavaScript protocol" },
      { input: ["data:text/html,<h1>Hi</h1>"], expected: false, label: "Data protocol" },
      { input: ["JAVASCRIPT:void(0)"], expected: false, label: "Uppercase JS protocol" },
    ],
  },
  {
    id: "sec-whitelist-chars",
    title: "Whitelist Character Filter",
    difficulty: "2-novice",
    category: "Cybersecurity",
    description:
      "Write a function that filters a string to only contain characters from a given whitelist string. Return the filtered string.",
    examples: [
      'whitelistFilter("abc123!@#", "abcdefghijklmnopqrstuvwxyz0123456789") => "abc123"',
    ],
    constraints: ["Preserve order of remaining characters"],
    functionName: "whitelistFilter",
    starterCode: `function whitelistFilter(input, allowed) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc123!@#", "abcdefghijklmnopqrstuvwxyz0123456789"], expected: "abc123", label: "Alphanumeric whitelist" },
      { input: ["hello world", "abcdefghijklmnopqrstuvwxyz"], expected: "helloworld", label: "No spaces allowed" },
      { input: ["<script>", "abcdefghijklmnopqrstuvwxyz"], expected: "script", label: "Strip tags via whitelist" },
      { input: ["", "abc"], expected: "", label: "Empty input" },
      { input: ["test", ""], expected: "", label: "Empty whitelist" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 3-4: Password Security & Hashing
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-password-strength",
    title: "Password Strength Checker",
    difficulty: "3-basic",
    category: "Cybersecurity",
    description:
      "Write a function that rates password strength. Return 'weak' if length < 8, 'medium' if length >= 8 with both letters and numbers, 'strong' if length >= 12 with uppercase, lowercase, numbers, and special characters (!@#$%^&*). Otherwise return 'weak'.",
    examples: [
      'passwordStrength("abc") => "weak"',
      'passwordStrength("Hello123!@Ab") => "strong"',
    ],
    constraints: ["Return 'weak', 'medium', or 'strong'"],
    functionName: "passwordStrength",
    starterCode: `function passwordStrength(password) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc"], expected: "weak", label: "Too short" },
      { input: ["abcd1234"], expected: "medium", label: "Letters and numbers" },
      { input: ["Hello123!@Ab"], expected: "strong", label: "All criteria met" },
      { input: ["12345678"], expected: "weak", label: "Only numbers" },
      { input: ["abcdefgh"], expected: "weak", label: "Only lowercase" },
    ],
  },
  {
    id: "sec-djb2-hash",
    title: "DJB2 Hash Function",
    difficulty: "3-basic",
    category: "Cybersecurity",
    description:
      "Implement the DJB2 hash function. Start with hash = 5381. For each character, compute hash = hash * 33 + charCode. Return the final hash as an unsigned 32-bit integer (use >>> 0).",
    examples: [
      'djb2("hello") => 261238937',
    ],
    constraints: ["Use unsigned 32-bit arithmetic (>>> 0 at the end)"],
    functionName: "djb2",
    starterCode: `function djb2(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: 261238937, label: "hello" },
      { input: [""], expected: 5381, label: "Empty string" },
      { input: ["a"], expected: 177670, label: "Single char" },
      { input: ["ab"], expected: 5863208, label: "Two chars" },
      { input: ["test"], expected: 2090756197, label: "test" },
    ],
  },
  {
    id: "sec-simple-hash",
    title: "Simple Sum Hash",
    difficulty: "3-basic",
    category: "Cybersecurity",
    description:
      "Implement a simple hash: sum all character codes, multiply by the string length, then return modulo 1000000007. This demonstrates why simple hashes are weak.",
    examples: [
      'simpleHash("abc") => simpleHash result',
    ],
    constraints: ["Return hash mod 1000000007"],
    functionName: "simpleHash",
    starterCode: `function simpleHash(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc"], expected: (294 * 3) % 1000000007, label: "abc" },
      { input: [""], expected: 0, label: "Empty string" },
      { input: ["a"], expected: 97, label: "Single char" },
      { input: ["hello"], expected: (532 * 5) % 1000000007, label: "hello" },
      { input: ["zz"], expected: (244 * 2) % 1000000007, label: "zz" },
    ],
  },
  {
    id: "sec-generate-salt",
    title: "Generate Salt",
    difficulty: "3-basic",
    category: "Cybersecurity",
    description:
      "Write a function that generates a random salt string of the given length using characters from the set: a-z, A-Z, 0-9. Return a string of the specified length. Each call should produce a different result (we test length and character validity).",
    examples: [
      'generateSalt(16) => "aB3kL9mNpQ2rS5tW" (random)',
    ],
    constraints: ["Use alphanumeric characters only", "Return string of exact specified length"],
    functionName: "generateSalt",
    starterCode: `function generateSalt(length) {\n  // Your code here\n}`,
    testCases: [
      { input: [16], expected: 16, label: "Length 16 (check length)" },
      { input: [8], expected: 8, label: "Length 8 (check length)" },
      { input: [1], expected: 1, label: "Length 1 (check length)" },
      { input: [32], expected: 32, label: "Length 32 (check length)" },
      { input: [0], expected: 0, label: "Length 0 (check length)" },
    ],
  },
  {
    id: "sec-bcrypt-sim",
    title: "Bcrypt Cost Simulation",
    difficulty: "4-easy",
    category: "Cybersecurity",
    description:
      "Simulate bcrypt's key stretching. Given a password string and a cost factor n, apply the DJB2 hash function 2^n times iteratively (each iteration hashes the string representation of the previous hash). Return the final hash as unsigned 32-bit integer.",
    examples: [
      'bcryptSim("pass", 1) => djb2(String(djb2("pass")))',
    ],
    constraints: ["Apply DJB2 hash 2^n times", "Use >>> 0 for unsigned 32-bit"],
    functionName: "bcryptSim",
    starterCode: `function bcryptSim(password, cost) {\n  // Your code here\n}`,
    testCases: [
      { input: ["pass", 0], expected: 2090539782, label: "Cost 0 (1 iteration)" },
      { input: ["", 0], expected: 5381, label: "Empty string cost 0" },
      { input: ["a", 0], expected: 177670, label: "Single char cost 0" },
      { input: ["test", 1], expected: (function() { let h = 2090756197; for (let i = 0; i < 1; i++) { let s = String(h); h = 5381; for (let j = 0; j < s.length; j++) h = ((h * 33) + s.charCodeAt(j)) >>> 0; } return h; })(), label: "Cost 1 (2 iterations)" },
      { input: ["hello", 0], expected: 261238937, label: "hello cost 0" },
    ],
  },
  {
    id: "sec-password-hash-verify",
    title: "Hash and Verify Password",
    difficulty: "4-easy",
    category: "Cybersecurity",
    description:
      "Write a function that takes a password and a stored hash string in format 'salt:hash'. Compute DJB2 of (salt + password) and compare with the stored hash number. Return true if they match.",
    examples: [
      'verifyPassword("secret", "abc:12345") => depends on hash match',
    ],
    constraints: ["Split stored on ':', salt is before ':', hash after", "Compare DJB2(salt + password) with stored hash"],
    functionName: "verifyPassword",
    starterCode: `function verifyPassword(password, stored) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello", "salt:" + String((function(){ let h=5381; const s="salthello"; for(let i=0;i<s.length;i++) h=((h*33)+s.charCodeAt(i))>>>0; return h; })())], expected: true, label: "Correct password" },
      { input: ["wrong", "salt:12345"], expected: false, label: "Wrong password" },
      { input: ["", "x:" + String((function(){ let h=5381; const s="x"; for(let i=0;i<s.length;i++) h=((h*33)+s.charCodeAt(i))>>>0; return h; })())], expected: true, label: "Empty password correct hash" },
      { input: ["test", "abc:0"], expected: false, label: "Hash mismatch" },
      { input: ["pass", ":" + String((function(){ let h=5381; const s="pass"; for(let i=0;i<s.length;i++) h=((h*33)+s.charCodeAt(i))>>>0; return h; })())], expected: true, label: "Empty salt" },
    ],
  },
  {
    id: "sec-timing-safe-compare",
    title: "Constant-Time String Compare",
    difficulty: "4-easy",
    category: "Cybersecurity",
    description:
      "Write a function that compares two strings in constant time to prevent timing attacks. Compare every character even after finding a mismatch. Return true only if both strings are the same length and all characters match.",
    examples: [
      'safeCompare("abc", "abc") => true',
      'safeCompare("abc", "abd") => false',
    ],
    constraints: ["Must check every character pair", "Different lengths must return false"],
    functionName: "safeCompare",
    starterCode: `function safeCompare(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "abc"], expected: true, label: "Equal strings" },
      { input: ["abc", "abd"], expected: false, label: "Last char differs" },
      { input: ["abc", "ab"], expected: false, label: "Different lengths" },
      { input: ["", ""], expected: true, label: "Both empty" },
      { input: ["secret123", "secret124"], expected: false, label: "Near match" },
    ],
  },
  {
    id: "sec-entropy-calculator",
    title: "Password Entropy Calculator",
    difficulty: "4-easy",
    category: "Cybersecurity",
    description:
      "Calculate the entropy of a password in bits. Determine the character pool size: +26 if has lowercase, +26 if has uppercase, +10 if has digits, +32 if has special chars. Entropy = length * log2(poolSize). Return the result floored to an integer.",
    examples: [
      'passwordEntropy("abc") => Math.floor(3 * Math.log2(26))',
    ],
    constraints: ["Return integer (floored)", "Special chars are anything not a letter or digit"],
    functionName: "passwordEntropy",
    starterCode: `function passwordEntropy(password) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc"], expected: Math.floor(3 * Math.log2(26)), label: "Lowercase only" },
      { input: ["ABC"], expected: Math.floor(3 * Math.log2(26)), label: "Uppercase only" },
      { input: ["aA1!"], expected: Math.floor(4 * Math.log2(94)), label: "All pools" },
      { input: ["12345678"], expected: Math.floor(8 * Math.log2(10)), label: "Digits only" },
      { input: [""], expected: 0, label: "Empty password" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 5-6: XSS, CSRF, Clickjacking
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-detect-xss",
    title: "Detect XSS Patterns",
    difficulty: "5-elementary",
    category: "Cybersecurity",
    description:
      "Write a function that detects potential XSS attack patterns in a string. Return true if the input contains any of: <script, javascript:, onerror=, onload=, eval(. Case-insensitive.",
    examples: [
      'detectXSS("<script>alert(1)</script>") => true',
      'detectXSS("Hello world") => false',
    ],
    constraints: ["Case-insensitive", "Return boolean"],
    functionName: "detectXSS",
    starterCode: `function detectXSS(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["<script>alert(1)</script>"], expected: true, label: "Script tag" },
      { input: ["Hello world"], expected: false, label: "Clean input" },
      { input: ["<img onerror=alert(1)>"], expected: true, label: "Event handler" },
      { input: ["javascript:void(0)"], expected: true, label: "JS protocol" },
      { input: ["<SCRIPT>ALERT(1)</SCRIPT>"], expected: true, label: "Uppercase script" },
    ],
  },
  {
    id: "sec-csp-header",
    title: "Build CSP Header",
    difficulty: "5-elementary",
    category: "Cybersecurity",
    description:
      "Write a function that builds a Content Security Policy header string from a policy object. The object has directive names as keys and arrays of sources as values. Format: \"directive source1 source2; directive2 source3\".",
    examples: [
      `buildCSP({"default-src": ["'self'"], "script-src": ["'self'", "cdn.example.com"]}) => "default-src 'self'; script-src 'self' cdn.example.com"`,
    ],
    constraints: ["Separate directives with '; '", "Separate sources with ' '", "Sort directives alphabetically"],
    functionName: "buildCSP",
    starterCode: `function buildCSP(policy) {\n  // Your code here\n}`,
    testCases: [
      { input: [{"default-src": ["'self'"]}], expected: "default-src 'self'", label: "Single directive" },
      { input: [{"default-src": ["'self'"], "script-src": ["'self'", "cdn.example.com"]}], expected: "default-src 'self'; script-src 'self' cdn.example.com", label: "Two directives" },
      { input: [{}], expected: "", label: "Empty policy" },
      { input: [{"img-src": ["*"], "default-src": ["'none'"]}], expected: "default-src 'none'; img-src *", label: "Sorted directives" },
      { input: [{"script-src": ["'nonce-abc123'"]}], expected: "script-src 'nonce-abc123'", label: "Nonce source" },
    ],
  },
  {
    id: "sec-sanitize-url-params",
    title: "Sanitize URL Parameters",
    difficulty: "5-elementary",
    category: "Cybersecurity",
    description:
      "Write a function that takes a URL query string (without the ?) and returns an object of key-value pairs with values URL-decoded and HTML-escaped (& < > \" '). Keys should also be decoded.",
    examples: [
      'sanitizeParams("name=John&age=30") => {name: "John", age: "30"}',
    ],
    constraints: ["URL-decode values with decodeURIComponent", "Escape HTML entities in values"],
    functionName: "sanitizeParams",
    starterCode: `function sanitizeParams(queryString) {\n  // Your code here\n}`,
    testCases: [
      { input: ["name=John&age=30"], expected: {name: "John", age: "30"}, label: "Simple params" },
      { input: ["q=%3Cscript%3E"], expected: {q: "&lt;script&gt;"}, label: "Encoded script tag" },
      { input: [""], expected: {}, label: "Empty string" },
      { input: ["key=a%26b"], expected: {key: "a&amp;b"}, label: "Encoded ampersand" },
      { input: ["x=1"], expected: {x: "1"}, label: "Single param" },
    ],
  },
  {
    id: "sec-csrf-token",
    title: "CSRF Token Generator",
    difficulty: "6-intermediate-low",
    category: "Cybersecurity",
    description:
      "Write a function that generates a CSRF token. The token should be a hex string of the specified byte length (each byte = 2 hex chars). Use Math.random() to generate each byte (0-255). Return the hex string (lowercase).",
    examples: [
      'generateCSRFToken(16) => "a3f2b1..." (32 hex chars)',
    ],
    constraints: ["Each byte is 0-255, represented as 2 hex chars", "Pad single-digit hex with leading zero", "Return lowercase hex"],
    functionName: "generateCSRFToken",
    starterCode: `function generateCSRFToken(byteLength) {\n  // Your code here\n}`,
    testCases: [
      { input: [16], expected: 32, label: "16 bytes = 32 hex chars (check length)" },
      { input: [32], expected: 64, label: "32 bytes = 64 hex chars (check length)" },
      { input: [1], expected: 2, label: "1 byte = 2 hex chars (check length)" },
      { input: [0], expected: 0, label: "0 bytes = empty (check length)" },
      { input: [8], expected: 16, label: "8 bytes = 16 hex chars (check length)" },
    ],
  },
  {
    id: "sec-validate-csrf",
    title: "CSRF Token Validator",
    difficulty: "6-intermediate-low",
    category: "Cybersecurity",
    description:
      "Write a function that validates a CSRF token. It should check: (1) the token is a valid hex string, (2) the token length equals the expected length, (3) the token matches the stored token. Use constant-time comparison. Return true only if all checks pass.",
    examples: [
      'validateCSRF("abc123", "abc123", 6) => true',
      'validateCSRF("abc123", "abc124", 6) => false',
    ],
    constraints: ["Hex chars are 0-9 and a-f (lowercase)", "Use constant-time compare"],
    functionName: "validateCSRF",
    starterCode: `function validateCSRF(token, storedToken, expectedLength) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc123", "abc123", 6], expected: true, label: "Valid match" },
      { input: ["abc123", "abc124", 6], expected: false, label: "Mismatch" },
      { input: ["xyz", "xyz", 6], expected: false, label: "Wrong length" },
      { input: ["ABCDEF", "abcdef", 6], expected: false, label: "Case sensitive" },
      { input: ["ghijkl", "ghijkl", 6], expected: false, label: "Invalid hex chars" },
    ],
  },
  {
    id: "sec-clickjack-headers",
    title: "Anti-Clickjacking Headers",
    difficulty: "6-intermediate-low",
    category: "Cybersecurity",
    description:
      "Write a function that takes a config object with optional fields: allowFrom (string URL or null), embedAllowed (boolean). Return an object with the correct X-Frame-Options and Content-Security-Policy frame-ancestors values. If embedAllowed is false, use DENY/none. If allowFrom is set, use ALLOW-FROM url/url. Otherwise use SAMEORIGIN/'self'.",
    examples: [
      'antiClickjack({embedAllowed: false}) => {xFrameOptions: "DENY", frameAncestors: "none"}',
    ],
    constraints: ["Return object with xFrameOptions and frameAncestors keys"],
    functionName: "antiClickjack",
    starterCode: `function antiClickjack(config) {\n  // Your code here\n}`,
    testCases: [
      { input: [{embedAllowed: false}], expected: {xFrameOptions: "DENY", frameAncestors: "none"}, label: "No embedding" },
      { input: [{embedAllowed: true}], expected: {xFrameOptions: "SAMEORIGIN", frameAncestors: "'self'"}, label: "Same origin only" },
      { input: [{embedAllowed: true, allowFrom: "https://trusted.com"}], expected: {xFrameOptions: "ALLOW-FROM https://trusted.com", frameAncestors: "https://trusted.com"}, label: "Allow from specific" },
      { input: [{embedAllowed: false, allowFrom: "https://evil.com"}], expected: {xFrameOptions: "DENY", frameAncestors: "none"}, label: "Deny overrides allowFrom" },
      { input: [{}], expected: {xFrameOptions: "SAMEORIGIN", frameAncestors: "'self'"}, label: "Default config" },
    ],
  },
  {
    id: "sec-xss-context-escape",
    title: "Context-Aware XSS Escaping",
    difficulty: "6-intermediate-low",
    category: "Cybersecurity",
    description:
      "Write a function that escapes a string based on the HTML context: 'html' (escape & < > \" '), 'attribute' (same as html + wrap in quotes), 'js' (escape \\ \" ' newlines and wrap in quotes), 'url' (encodeURIComponent). Return the escaped string.",
    examples: [
      'contextEscape("<script>", "html") => "&lt;script&gt;"',
    ],
    constraints: ["Context is one of: html, attribute, js, url"],
    functionName: "contextEscape",
    starterCode: `function contextEscape(str, context) {\n  // Your code here\n}`,
    testCases: [
      { input: ["<script>", "html"], expected: "&lt;script&gt;", label: "HTML context" },
      { input: ["test\"val", "attribute"], expected: "\"test&quot;val\"", label: "Attribute context" },
      { input: ["he said \"hi\"", "js"], expected: "\"he said \\\"hi\\\"\"", label: "JS context" },
      { input: ["a b&c", "url"], expected: "a%20b%26c", label: "URL context" },
      { input: ["normal", "html"], expected: "normal", label: "No special chars" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 7-8: Classical Cryptography
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-caesar-cipher",
    title: "Caesar Cipher",
    difficulty: "7-intermediate",
    category: "Cybersecurity",
    description:
      "Implement a Caesar cipher that shifts each letter by the given amount. Preserve case. Non-letter characters remain unchanged. Handle negative shifts and shifts > 26.",
    examples: [
      'caesar("Hello", 3) => "Khoor"',
      'caesar("abc", -1) => "zab"',
    ],
    constraints: ["Preserve case", "Only shift a-z and A-Z", "Handle wrapping"],
    functionName: "caesar",
    starterCode: `function caesar(text, shift) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello", 3], expected: "Khoor", label: "Shift 3" },
      { input: ["abc", -1], expected: "zab", label: "Negative shift" },
      { input: ["xyz", 3], expected: "abc", label: "Wrap around" },
      { input: ["Hello, World!", 13], expected: "Uryyb, Jbeyq!", label: "ROT13 with punctuation" },
      { input: ["test", 26], expected: "test", label: "Full rotation" },
    ],
  },
  {
    id: "sec-caesar-crack",
    title: "Crack Caesar Cipher",
    difficulty: "7-intermediate",
    category: "Cybersecurity",
    description:
      "Write a function that cracks a Caesar cipher by finding the shift that produces the most common English letter 'e'. Count occurrences of each letter (case-insensitive) in the decoded text for each shift 0-25, and return the shift where 'e' appears most frequently. If tied, return the smallest shift.",
    examples: [
      'crackCaesar("Khoor") => 3',
    ],
    constraints: ["Try all 26 shifts", "Count lowercase 'e' occurrences in decoded text", "Return shift value 0-25"],
    functionName: "crackCaesar",
    starterCode: `function crackCaesar(ciphertext) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Khoor"], expected: 3, label: "hello shifted by 3" },
      { input: ["hello"], expected: 0, label: "Already plaintext" },
      { input: ["Uryyb"], expected: 13, label: "ROT13" },
      { input: ["eee"], expected: 0, label: "All e's" },
      { input: ["fff"], expected: 1, label: "All f's (shift 1)" },
    ],
  },
  {
    id: "sec-vigenere-cipher",
    title: "Vigenere Cipher",
    difficulty: "7-intermediate",
    category: "Cybersecurity",
    description:
      "Implement the Vigenere cipher. Each letter is shifted by the corresponding letter in the key (a=0, b=1, ..., z=25). The key repeats. Non-letter characters are preserved and don't advance the key position. Case of plaintext is preserved; key is case-insensitive.",
    examples: [
      'vigenere("Hello", "key", true) => "Rijvs"',
    ],
    constraints: ["encrypt=true to encrypt, false to decrypt", "Key is case-insensitive", "Preserve case of text"],
    functionName: "vigenere",
    starterCode: `function vigenere(text, key, encrypt) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello", "key", true], expected: "Rijvs", label: "Encrypt" },
      { input: ["Rijvs", "key", false], expected: "Hello", label: "Decrypt" },
      { input: ["abc", "a", true], expected: "abc", label: "Key 'a' = no shift" },
      { input: ["Hello, World!", "abc", true], expected: "Hfnlp, Yosnd!", label: "With punctuation" },
      { input: ["aaa", "bcd", true], expected: "bcd", label: "Simple key" },
    ],
  },
  {
    id: "sec-xor-cipher",
    title: "XOR Cipher",
    difficulty: "7-intermediate",
    category: "Cybersecurity",
    description:
      "Implement XOR cipher. XOR each character's char code with the corresponding character in the key (repeating key). Return an array of resulting char codes.",
    examples: [
      'xorCipher("Hi", "k") => [35, 2]',
    ],
    constraints: ["Key repeats to match text length", "Return array of numbers"],
    functionName: "xorCipher",
    starterCode: `function xorCipher(text, key) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hi", "k"], expected: [35, 2], label: "Simple XOR" },
      { input: ["abc", "x"], expected: [25, 26, 27], label: "Single char key" },
      { input: ["", "key"], expected: [], label: "Empty text" },
      { input: ["aa", "ab"], expected: [0, 3], label: "Two char key" },
      { input: ["A", "A"], expected: [0], label: "Same char XOR = 0" },
    ],
  },
  {
    id: "sec-substitution-cipher",
    title: "Substitution Cipher",
    difficulty: "8-intermediate-high",
    category: "Cybersecurity",
    description:
      "Implement a substitution cipher. Given a 26-character key representing the substitution alphabet (lowercase), encrypt or decrypt text. Preserve case and non-letter characters. For encryption, map a->key[0], b->key[1], etc. For decryption, reverse the mapping.",
    examples: [
      'substitution("abc", "zyxwvutsrqponmlkjihgfedcba", true) => "zyx"',
    ],
    constraints: ["Key is 26 lowercase letters", "Preserve case", "encrypt=true/false"],
    functionName: "substitution",
    starterCode: `function substitution(text, key, encrypt) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", "zyxwvutsrqponmlkjihgfedcba", true], expected: "zyx", label: "Atbash encrypt" },
      { input: ["zyx", "zyxwvutsrqponmlkjihgfedcba", false], expected: "abc", label: "Atbash decrypt" },
      { input: ["Hello!", "zyxwvutsrqponmlkjihgfedcba", true], expected: "Svool!", label: "Preserve case and punct" },
      { input: ["abc", "abcdefghijklmnopqrstuvwxyz", true], expected: "abc", label: "Identity key" },
      { input: ["", "zyxwvutsrqponmlkjihgfedcba", true], expected: "", label: "Empty text" },
    ],
  },
  {
    id: "sec-frequency-analysis",
    title: "Frequency Analysis",
    difficulty: "8-intermediate-high",
    category: "Cybersecurity",
    description:
      "Write a function that performs frequency analysis on a string. Return an object mapping each lowercase letter (a-z) to its percentage frequency (0-100), rounded to 2 decimal places. Ignore non-letter characters.",
    examples: [
      'frequencyAnalysis("aab") => {a: 66.67, b: 33.33, c: 0, ...}',
    ],
    constraints: ["Include all 26 letters in result", "Round to 2 decimal places", "Ignore non-letters"],
    functionName: "frequencyAnalysis",
    starterCode: `function frequencyAnalysis(text) {\n  // Your code here\n}`,
    testCases: [
      { input: ["aab"], expected: (function() { const r: Record<string, number> = {}; for (let i = 0; i < 26; i++) r[String.fromCharCode(97 + i)] = 0; r.a = 66.67; r.b = 33.33; return r; })(), label: "Simple frequency" },
      { input: [""], expected: (function() { const r: Record<string, number> = {}; for (let i = 0; i < 26; i++) r[String.fromCharCode(97 + i)] = 0; return r; })(), label: "Empty string" },
      { input: ["AAAA"], expected: (function() { const r: Record<string, number> = {}; for (let i = 0; i < 26; i++) r[String.fromCharCode(97 + i)] = 0; r.a = 100; return r; })(), label: "All same letter" },
      { input: ["ab"], expected: (function() { const r: Record<string, number> = {}; for (let i = 0; i < 26; i++) r[String.fromCharCode(97 + i)] = 0; r.a = 50; r.b = 50; return r; })(), label: "Two letters equal" },
      { input: ["a1b2c3"], expected: (function() { const r: Record<string, number> = {}; for (let i = 0; i < 26; i++) r[String.fromCharCode(97 + i)] = 0; r.a = 33.33; r.b = 33.33; r.c = 33.33; return r; })(), label: "Ignore digits" },
    ],
  },
  {
    id: "sec-rail-fence",
    title: "Rail Fence Cipher",
    difficulty: "8-intermediate-high",
    category: "Cybersecurity",
    description:
      "Implement the Rail Fence cipher with a given number of rails. For encryption, write the text in a zigzag pattern across the rails, then read off each rail. For decryption, reverse the process.",
    examples: [
      'railFence("HELLO WORLD", 3, true) => "HOREL WLDLO"',
    ],
    constraints: ["encrypt=true to encrypt, false to decrypt", "rails >= 2"],
    functionName: "railFence",
    starterCode: `function railFence(text, rails, encrypt) {\n  // Your code here\n}`,
    testCases: [
      { input: ["HELLO WORLD", 3, true], expected: "HOREL WLDLO", label: "Encrypt 3 rails" },
      { input: ["HOREL WLDLO", 3, false], expected: "HELLO WORLD", label: "Decrypt 3 rails" },
      { input: ["ABCDEF", 2, true], expected: "ACEBDF", label: "2 rails" },
      { input: ["ACEBDF", 2, false], expected: "ABCDEF", label: "Decrypt 2 rails" },
      { input: ["A", 3, true], expected: "A", label: "Single char" },
    ],
  },
  {
    id: "sec-one-time-pad",
    title: "One-Time Pad",
    difficulty: "8-intermediate-high",
    category: "Cybersecurity",
    description:
      "Implement a one-time pad cipher. XOR each character's char code with the corresponding byte from the key array. The key must be at least as long as the text. Return an array of numbers when encrypting. When decrypting, take an array of numbers and a key, return the string.",
    examples: [
      'otp("Hi", [10, 20], true) => [72^10, 105^20]',
    ],
    constraints: ["encrypt=true: text(string)+key(array) => array", "encrypt=false: text(array)+key(array) => string"],
    functionName: "otp",
    starterCode: `function otp(text, key, encrypt) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hi", [10, 20], true], expected: [66, 121], label: "Encrypt" },
      { input: [[66, 121], [10, 20], false], expected: "Hi", label: "Decrypt" },
      { input: ["", [], true], expected: [], label: "Empty encrypt" },
      { input: [[], [], false], expected: "", label: "Empty decrypt" },
      { input: ["A", [0], true], expected: [65], label: "XOR with 0" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 9-10: Modern Cryptography Concepts
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-block-cipher-ecb",
    title: "ECB Mode Block Cipher",
    difficulty: "9-advanced-low",
    category: "Cybersecurity",
    description:
      "Simulate ECB mode encryption. Split the input array into blocks of the given size (pad last block with zeros). XOR each block element with the corresponding key element. Return the flattened result array.",
    examples: [
      'ecbEncrypt([1,2,3,4,5], [10,20], 2) => [11,22,13,24,15,20]',
    ],
    constraints: ["Pad with zeros if needed", "Key repeats within each block"],
    functionName: "ecbEncrypt",
    starterCode: `function ecbEncrypt(data, key, blockSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [10, 20], 2], expected: [11, 22, 13, 24, 15, 20], label: "Basic ECB" },
      { input: [[1, 2, 3, 4], [5, 5], 2], expected: [4, 7, 6, 1], label: "Even blocks" },
      { input: [[], [1, 2], 2], expected: [], label: "Empty data" },
      { input: [[255], [255], 1], expected: [0], label: "XOR 255^255=0" },
      { input: [[1, 2, 3], [0, 0, 0], 3], expected: [1, 2, 3], label: "Zero key" },
    ],
  },
  {
    id: "sec-block-cipher-cbc",
    title: "CBC Mode Block Cipher",
    difficulty: "9-advanced-low",
    category: "Cybersecurity",
    description:
      "Simulate CBC mode encryption. Split data into blocks of blockSize (pad with zeros). For each block: XOR with the previous ciphertext block (or IV for the first), then XOR with the key. Return the flattened result.",
    examples: [
      'cbcEncrypt([1,2,3,4], [10,20], [0,0], 2) => result',
    ],
    constraints: ["IV is the initial vector (same size as block)", "Key and IV have blockSize length"],
    functionName: "cbcEncrypt",
    starterCode: `function cbcEncrypt(data, key, iv, blockSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4], [10, 20], [0, 0], 2], expected: [11, 22, 8, 2], label: "Basic CBC" },
      { input: [[0, 0, 0, 0], [0, 0], [0, 0], 2], expected: [0, 0, 0, 0], label: "All zeros" },
      { input: [[1], [5], [0], 1], expected: [4], label: "Single element blocks" },
      { input: [[], [1], [0], 1], expected: [], label: "Empty data" },
      { input: [[1, 2], [0, 0], [5, 5], 2], expected: [4, 7, 4, 7], label: "Non-zero IV" },
    ],
  },
  {
    id: "sec-rsa-math",
    title: "RSA Key Math",
    difficulty: "10-advanced",
    category: "Cybersecurity",
    description:
      "Implement basic RSA math. Given primes p and q, compute n = p*q, phi = (p-1)*(q-1). Given public exponent e, compute private exponent d such that (e*d) % phi === 1 (modular inverse using extended Euclidean algorithm). Return {n, phi, d}.",
    examples: [
      'rsaMath(3, 11, 7) => {n: 33, phi: 20, d: 3}',
    ],
    constraints: ["p and q are prime", "gcd(e, phi) must be 1"],
    functionName: "rsaMath",
    starterCode: `function rsaMath(p, q, e) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, 11, 7], expected: { n: 33, phi: 20, d: 3 }, label: "Small primes" },
      { input: [5, 7, 5], expected: { n: 35, phi: 24, d: 5 }, label: "p=5 q=7 e=5" },
      { input: [7, 11, 13], expected: { n: 77, phi: 60, d: 37 }, label: "p=7 q=11 e=13" },
      { input: [3, 5, 3], expected: { n: 15, phi: 8, d: 3 }, label: "p=3 q=5 e=3" },
      { input: [11, 13, 7], expected: { n: 143, phi: 120, d: 103 }, label: "p=11 q=13 e=7" },
    ],
  },
  {
    id: "sec-rsa-encrypt-decrypt",
    title: "RSA Encrypt/Decrypt",
    difficulty: "10-advanced",
    category: "Cybersecurity",
    description:
      "Implement RSA encryption and decryption using modular exponentiation. Encrypt: ciphertext = (message ^ e) % n. Decrypt: plaintext = (ciphertext ^ d) % n. Use BigInt for computation. Message is a number.",
    examples: [
      'rsaCrypt(4, 7, 33, true) => (4^7) % 33',
    ],
    constraints: ["Use modular exponentiation (square-and-multiply)", "encrypt=true uses (msg^e)%n, false uses (msg^d)%n"],
    functionName: "rsaCrypt",
    starterCode: `function rsaCrypt(message, exponent, n, encrypt) {\n  // Your code here\n}`,
    testCases: [
      { input: [4, 7, 33], expected: 16, label: "Encrypt 4 with e=7 n=33" },
      { input: [16, 3, 33], expected: 4, label: "Decrypt 16 with d=3 n=33" },
      { input: [2, 7, 33], expected: 29, label: "Encrypt 2" },
      { input: [29, 3, 33], expected: 2, label: "Decrypt back to 2" },
      { input: [0, 7, 33], expected: 0, label: "Encrypt 0" },
    ],
  },
  {
    id: "sec-diffie-hellman",
    title: "Diffie-Hellman Key Exchange",
    difficulty: "10-advanced",
    category: "Cybersecurity",
    description:
      "Simulate Diffie-Hellman key exchange. Given prime p, generator g, private keys a and b: compute public keys A = g^a mod p and B = g^b mod p, then shared secret = B^a mod p (= A^b mod p). Return {publicA, publicB, sharedSecret}.",
    examples: [
      'diffieHellman(23, 5, 6, 15) => {publicA: 8, publicB: 19, sharedSecret: 2}',
    ],
    constraints: ["Use modular exponentiation", "All values are positive integers"],
    functionName: "diffieHellman",
    starterCode: `function diffieHellman(p, g, privateA, privateB) {\n  // Your code here\n}`,
    testCases: [
      { input: [23, 5, 6, 15], expected: { publicA: 8, publicB: 19, sharedSecret: 2 }, label: "Classic example" },
      { input: [23, 5, 1, 1], expected: { publicA: 5, publicB: 5, sharedSecret: 5 }, label: "Private keys = 1" },
      { input: [7, 3, 2, 3], expected: { publicA: 2, publicB: 6, sharedSecret: 4 }, label: "Small prime" },
      { input: [11, 2, 3, 5], expected: { publicA: 8, publicB: 10, sharedSecret: 1 }, label: "p=11" },
      { input: [23, 5, 3, 3], expected: { publicA: 10, publicB: 10, sharedSecret: 18 }, label: "Same private keys" },
    ],
  },
  {
    id: "sec-mod-exp",
    title: "Modular Exponentiation",
    difficulty: "9-advanced-low",
    category: "Cybersecurity",
    description:
      "Implement fast modular exponentiation (square-and-multiply method). Compute (base^exp) % mod efficiently without computing the full power. Use BigInt internally.",
    examples: [
      'modExp(2, 10, 1000) => 24',
    ],
    constraints: ["Handle large exponents efficiently", "Return a number"],
    functionName: "modExp",
    starterCode: `function modExp(base, exp, mod) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10, 1000], expected: 24, label: "2^10 mod 1000" },
      { input: [3, 13, 50], expected: 7, label: "3^13 mod 50" },
      { input: [5, 0, 7], expected: 1, label: "Any^0 = 1" },
      { input: [7, 1, 13], expected: 7, label: "x^1 = x mod 13" },
      { input: [2, 20, 100], expected: 76, label: "2^20 mod 100" },
    ],
  },
  {
    id: "sec-gcd-extended",
    title: "Extended GCD",
    difficulty: "9-advanced-low",
    category: "Cybersecurity",
    description:
      "Implement the Extended Euclidean Algorithm. Given a and b, find gcd, x, and y such that a*x + b*y = gcd(a,b). Return {gcd, x, y}.",
    examples: [
      'extGcd(35, 15) => {gcd: 5, x: 1, y: -2}',
    ],
    constraints: ["a and b are positive integers", "Return object with gcd, x, y"],
    functionName: "extGcd",
    starterCode: `function extGcd(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: [35, 15], expected: { gcd: 5, x: 1, y: -2 }, label: "gcd(35,15)" },
      { input: [10, 6], expected: { gcd: 2, x: -1, y: 2 }, label: "gcd(10,6)" },
      { input: [7, 3], expected: { gcd: 1, x: 1, y: -2 }, label: "Coprime" },
      { input: [12, 8], expected: { gcd: 4, x: 1, y: -1 }, label: "gcd(12,8)" },
      { input: [1, 1], expected: { gcd: 1, x: 0, y: 1 }, label: "gcd(1,1)" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 11-12: JWT, OAuth, HMAC, Digital Signatures
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-base64-encode",
    title: "Base64 URL Encode",
    difficulty: "11-advanced-high",
    category: "Cybersecurity",
    description:
      "Implement Base64URL encoding (used in JWTs). Convert a string to Base64, then replace + with -, / with _, and remove trailing = padding.",
    examples: [
      'base64UrlEncode("Hello") => "SGVsbG8"',
    ],
    constraints: ["Use standard Base64 then modify for URL safety", "Remove padding ="],
    functionName: "base64UrlEncode",
    starterCode: `function base64UrlEncode(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello"], expected: "SGVsbG8", label: "Simple string" },
      { input: [""], expected: "", label: "Empty string" },
      { input: ["a"], expected: "YQ", label: "Single char" },
      { input: ["ab"], expected: "YWI", label: "Two chars" },
      { input: ["{\"alg\":\"HS256\"}"], expected: "eyJhbGciOiJIUzI1NiJ9", label: "JSON header" },
    ],
  },
  {
    id: "sec-jwt-create",
    title: "Create JWT Structure",
    difficulty: "11-advanced-high",
    category: "Cybersecurity",
    description:
      "Write a function that creates a JWT-like token. Given a header object, payload object, and secret string: Base64URL-encode the header and payload JSON, create a signature by DJB2-hashing the concatenation of encodedHeader + '.' + encodedPayload + secret, and return header.payload.signature (signature as hex string of the hash).",
    examples: [
      'createJWT({alg:"HS256"}, {sub:"1"}, "secret") => "base64.base64.hash"',
    ],
    constraints: ["Use Base64URL encoding (no padding)", "Signature = DJB2 hash as hex string"],
    functionName: "createJWT",
    starterCode: `function createJWT(header, payload, secret) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ alg: "HS256" }, { sub: "1" }, "secret"], expected: (function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64(JSON.stringify({ alg: "HS256" })); const p = b64(JSON.stringify({ sub: "1" })); const msg = h + '.' + p + 'secret'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), label: "Basic JWT" },
      { input: [{ alg: "none" }, {}, ""], expected: (function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64(JSON.stringify({ alg: "none" })); const p = b64(JSON.stringify({})); const msg = h + '.' + p; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), label: "No signature alg" },
      { input: [{ typ: "JWT" }, { name: "test" }, "key"], expected: (function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64(JSON.stringify({ typ: "JWT" })); const p = b64(JSON.stringify({ name: "test" })); const msg = h + '.' + p + 'key'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), label: "Custom header" },
      { input: [{}, { exp: 9999 }, "s"], expected: (function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64(JSON.stringify({})); const p = b64(JSON.stringify({ exp: 9999 })); const msg = h + '.' + p + 's'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), label: "With expiry" },
      { input: [{ alg: "HS256" }, { admin: true }, "supersecret"], expected: (function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64(JSON.stringify({ alg: "HS256" })); const p = b64(JSON.stringify({ admin: true })); const msg = h + '.' + p + 'supersecret'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), label: "Admin token" },
    ],
  },
  {
    id: "sec-jwt-validate",
    title: "Validate JWT Token",
    difficulty: "11-advanced-high",
    category: "Cybersecurity",
    description:
      "Write a function that validates a JWT-like token. Split the token by '.', verify it has 3 parts, decode the payload from Base64URL, and verify the signature by recomputing DJB2 hash of (part0 + '.' + part1 + secret) and comparing its hex with part2. Return the decoded payload object if valid, or null if invalid.",
    examples: [
      'validateJWT("header.payload.sig", "secret") => {sub: "1"} or null',
    ],
    constraints: ["Return parsed payload object or null", "Verify signature matches"],
    functionName: "validateJWT",
    starterCode: `function validateJWT(token, secret) {\n  // Your code here\n}`,
    testCases: [
      { input: [(function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64('{"alg":"HS256"}'); const p = b64('{"sub":"1"}'); const msg = h + '.' + p + 'secret'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), "secret"], expected: { sub: "1" }, label: "Valid token" },
      { input: ["invalid.token.sig", "secret"], expected: null, label: "Invalid token" },
      { input: ["a.b", "secret"], expected: null, label: "Missing part" },
      { input: [(function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64('{"alg":"HS256"}'); const p = b64('{"sub":"1"}'); return h + '.' + p + '.wrongsig'; })(), "secret"], expected: null, label: "Wrong signature" },
      { input: [(function () { const b64 = (s: string) => btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); const h = b64('{"alg":"HS256"}'); const p = b64('{"admin":true}'); const msg = h + '.' + p + 'key'; let hash = 5381; for (let i = 0; i < msg.length; i++) hash = ((hash * 33) + msg.charCodeAt(i)) >>> 0; return h + '.' + p + '.' + hash.toString(16); })(), "key"], expected: { admin: true }, label: "Admin payload" },
    ],
  },
  {
    id: "sec-hmac-simple",
    title: "Simple HMAC",
    difficulty: "12-expert-low",
    category: "Cybersecurity",
    description:
      "Implement a simplified HMAC using DJB2. HMAC(key, message) = DJB2(key + DJB2(key + message).toString()). This demonstrates the double-hashing concept. Return the final hash as unsigned 32-bit integer.",
    examples: [
      'hmacSimple("key", "msg") => hash value',
    ],
    constraints: ["Use DJB2 hash", "Return unsigned 32-bit integer"],
    functionName: "hmacSimple",
    starterCode: `function hmacSimple(key, message) {\n  // Your code here\n}`,
    testCases: [
      { input: ["key", "msg"], expected: (function () { function djb2(s: string) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h; } return djb2("key" + djb2("key" + "msg").toString()); })(), label: "Basic HMAC" },
      { input: ["", ""], expected: (function () { function djb2(s: string) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h; } return djb2("" + djb2("").toString()); })(), label: "Empty inputs" },
      { input: ["secret", "data"], expected: (function () { function djb2(s: string) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h; } return djb2("secret" + djb2("secret" + "data").toString()); })(), label: "Secret + data" },
      { input: ["a", "b"], expected: (function () { function djb2(s: string) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h; } return djb2("a" + djb2("a" + "b").toString()); })(), label: "Short inputs" },
      { input: ["key", ""], expected: (function () { function djb2(s: string) { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h; } return djb2("key" + djb2("key").toString()); })(), label: "Empty message" },
    ],
  },
  {
    id: "sec-oauth-auth-url",
    title: "OAuth Authorization URL",
    difficulty: "12-expert-low",
    category: "Cybersecurity",
    description:
      "Write a function that builds an OAuth 2.0 authorization URL. Given baseUrl, clientId, redirectUri, scope (string), and state, construct the URL with properly encoded query parameters: response_type=code, client_id, redirect_uri, scope, state.",
    examples: [
      'oauthUrl("https://auth.example.com/authorize", "client1", "https://app.com/callback", "read write", "xyz") => full URL',
    ],
    constraints: ["URL-encode parameter values", "Parameters in order: response_type, client_id, redirect_uri, scope, state"],
    functionName: "oauthUrl",
    starterCode: `function oauthUrl(baseUrl, clientId, redirectUri, scope, state) {\n  // Your code here\n}`,
    testCases: [
      { input: ["https://auth.example.com/authorize", "client1", "https://app.com/cb", "read", "abc"], expected: "https://auth.example.com/authorize?response_type=code&client_id=client1&redirect_uri=https%3A%2F%2Fapp.com%2Fcb&scope=read&state=abc", label: "Basic URL" },
      { input: ["https://auth.co/auth", "id", "http://localhost", "a b", "s"], expected: "https://auth.co/auth?response_type=code&client_id=id&redirect_uri=http%3A%2F%2Flocalhost&scope=a%20b&state=s", label: "Space in scope" },
      { input: ["https://x.com", "c", "https://y.com", "", ""], expected: "https://x.com?response_type=code&client_id=c&redirect_uri=https%3A%2F%2Fy.com&scope=&state=", label: "Empty scope and state" },
      { input: ["https://a.com/o", "c&d", "https://b.com", "r", "s"], expected: "https://a.com/o?response_type=code&client_id=c%26d&redirect_uri=https%3A%2F%2Fb.com&scope=r&state=s", label: "Special chars in client_id" },
      { input: ["http://localhost:3000/auth", "app", "http://localhost:3000/cb", "profile email", "state123"], expected: "http://localhost:3000/auth?response_type=code&client_id=app&redirect_uri=http%3A%2F%2Flocalhost%3A3000%2Fcb&scope=profile%20email&state=state123", label: "Localhost with port" },
    ],
  },
  {
    id: "sec-digital-signature",
    title: "Simple Digital Signature",
    difficulty: "12-expert-low",
    category: "Cybersecurity",
    description:
      "Implement a simple digital signature scheme. To sign: compute DJB2 hash of the message, then 'encrypt' with the private key using (hash ^ privateKey) % modulus. To verify: 'decrypt' with public key using (signature ^ publicKey) % modulus and compare with DJB2 hash of message. Return {sign: function, verify: function} results based on the 'operation' parameter.",
    examples: [
      'digitalSig("sign", "hello", 3, 0, 33) => signature number',
      'digitalSig("verify", "hello", 0, 7, 33, signature) => true/false',
    ],
    constraints: ["sign: returns (DJB2(msg) ^ privateKey) % modulus", "verify: checks (sig ^ publicKey) % modulus === DJB2(msg) % modulus"],
    functionName: "digitalSig",
    starterCode: `function digitalSig(operation, message, privateKey, publicKey, modulus, signature) {\n  // Your code here\n}`,
    testCases: [
      { input: ["sign", "hello", 3, 0, 33], expected: (function () { let h = 5381; const s = "hello"; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; let b = BigInt(h) % BigInt(33); let e = BigInt(3); let r = BigInt(1); const mod = BigInt(33); while (e > BigInt(0)) { if (e % BigInt(2) === BigInt(1)) r = (r * b) % mod; b = (b * b) % mod; e = e / BigInt(2); } return Number(r); })(), label: "Sign message" },
      { input: ["verify", "hello", 0, 7, 33, (function () { let h = 5381; const s = "hello"; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; let b = BigInt(h) % BigInt(33); let e = BigInt(3); let r = BigInt(1); const mod = BigInt(33); while (e > BigInt(0)) { if (e % BigInt(2) === BigInt(1)) r = (r * b) % mod; b = (b * b) % mod; e = e / BigInt(2); } return Number(r); })()], expected: true, label: "Verify valid sig" },
      { input: ["verify", "hello", 0, 7, 33, 0], expected: false, label: "Verify invalid sig" },
      { input: ["sign", "", 3, 0, 33], expected: (function() { let b = BigInt(5381) % BigInt(33); let e = BigInt(3); let r = BigInt(1); const mod = BigInt(33); while (e > BigInt(0)) { if (e % BigInt(2) === BigInt(1)) r = (r * b) % mod; b = (b * b) % mod; e = e / BigInt(2); } return Number(r); })(), label: "Sign empty message" },
      { input: ["sign", "test", 1, 0, 100], expected: (function () { let h = 5381; const s = "test"; for (let i = 0; i < s.length; i++) h = ((h * 33) + s.charCodeAt(i)) >>> 0; return h % 100; })(), label: "Exponent 1 = identity" },
    ],
  },
  {
    id: "sec-token-expiry",
    title: "Token Expiry Checker",
    difficulty: "12-expert-low",
    category: "Cybersecurity",
    description:
      "Write a function that checks if a token has expired. Given a token object with 'iat' (issued at, unix timestamp in seconds), 'exp' (expiry, unix timestamp in seconds), and the current timestamp, return an object with: {valid: boolean, expired: boolean, remainingSeconds: number (0 if expired), age: number (seconds since issued)}.",
    examples: [
      'checkTokenExpiry({iat: 1000, exp: 2000}, 1500) => {valid: true, expired: false, remainingSeconds: 500, age: 500}',
    ],
    constraints: ["All timestamps in seconds", "remainingSeconds is 0 if expired"],
    functionName: "checkTokenExpiry",
    starterCode: `function checkTokenExpiry(token, currentTime) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ iat: 1000, exp: 2000 }, 1500], expected: { valid: true, expired: false, remainingSeconds: 500, age: 500 }, label: "Valid token" },
      { input: [{ iat: 1000, exp: 2000 }, 2500], expected: { valid: false, expired: true, remainingSeconds: 0, age: 1500 }, label: "Expired token" },
      { input: [{ iat: 1000, exp: 2000 }, 2000], expected: { valid: false, expired: true, remainingSeconds: 0, age: 1000 }, label: "Exactly expired" },
      { input: [{ iat: 1000, exp: 2000 }, 1000], expected: { valid: true, expired: false, remainingSeconds: 1000, age: 0 }, label: "Just issued" },
      { input: [{ iat: 0, exp: 100 }, 50], expected: { valid: true, expired: false, remainingSeconds: 50, age: 50 }, label: "Small timestamps" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 13-14: Network Security
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-parse-ip",
    title: "Parse IPv4 Address",
    difficulty: "13-expert",
    category: "Cybersecurity",
    description:
      "Write a function that parses an IPv4 address string and validates it. Return an object with {valid: boolean, octets: number[] (4 numbers), binary: string (32-bit binary representation)}. Invalid if: not 4 octets, octets not 0-255, or contains non-numeric characters.",
    examples: [
      'parseIPv4("192.168.1.1") => {valid: true, octets: [192,168,1,1], binary: "11000000101010000000000100000001"}',
    ],
    constraints: ["Octets must be 0-255", "Binary is 32 chars (padded with leading zeros)"],
    functionName: "parseIPv4",
    starterCode: `function parseIPv4(ip) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.1"], expected: { valid: true, octets: [192, 168, 1, 1], binary: "11000000101010000000000100000001" }, label: "Private IP" },
      { input: ["0.0.0.0"], expected: { valid: true, octets: [0, 0, 0, 0], binary: "00000000000000000000000000000000" }, label: "All zeros" },
      { input: ["255.255.255.255"], expected: { valid: true, octets: [255, 255, 255, 255], binary: "11111111111111111111111111111111" }, label: "Broadcast" },
      { input: ["256.1.1.1"], expected: { valid: false, octets: [], binary: "" }, label: "Invalid octet" },
      { input: ["1.2.3"], expected: { valid: false, octets: [], binary: "" }, label: "Too few octets" },
    ],
  },
  {
    id: "sec-subnet-calc",
    title: "Subnet Calculator",
    difficulty: "13-expert",
    category: "Cybersecurity",
    description:
      "Write a function that given an IP address string and CIDR prefix length, calculates the network address, broadcast address, and number of usable hosts. Return {network: string, broadcast: string, hosts: number}.",
    examples: [
      'subnetCalc("192.168.1.100", 24) => {network: "192.168.1.0", broadcast: "192.168.1.255", hosts: 254}',
    ],
    constraints: ["CIDR prefix is 0-32", "Hosts = 2^(32-prefix) - 2, minimum 0"],
    functionName: "subnetCalc",
    starterCode: `function subnetCalc(ip, prefix) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.100", 24], expected: { network: "192.168.1.0", broadcast: "192.168.1.255", hosts: 254 }, label: "/24 network" },
      { input: ["10.0.0.50", 8], expected: { network: "10.0.0.0", broadcast: "10.255.255.255", hosts: 16777214 }, label: "/8 network" },
      { input: ["172.16.5.130", 16], expected: { network: "172.16.0.0", broadcast: "172.16.255.255", hosts: 65534 }, label: "/16 network" },
      { input: ["192.168.1.1", 32], expected: { network: "192.168.1.1", broadcast: "192.168.1.1", hosts: 0 }, label: "/32 single host" },
      { input: ["192.168.1.1", 30], expected: { network: "192.168.1.0", broadcast: "192.168.1.3", hosts: 2 }, label: "/30 point-to-point" },
    ],
  },
  {
    id: "sec-port-scan-detect",
    title: "Port Scan Detection",
    difficulty: "13-expert",
    category: "Cybersecurity",
    description:
      "Write a function that detects port scanning behavior. Given an array of connection objects {srcIp, dstPort, timestamp}, detect if any single source IP has connected to more than 'threshold' unique destination ports within 'windowSeconds'. Return an array of suspicious source IPs (sorted).",
    examples: [
      'detectPortScan([{srcIp:"1.1.1.1",dstPort:80,timestamp:1},{srcIp:"1.1.1.1",dstPort:443,timestamp:2}], 1, 10) => ["1.1.1.1"]',
    ],
    constraints: ["Check unique ports per source IP within time window", "Return sorted array of IPs"],
    functionName: "detectPortScan",
    starterCode: `function detectPortScan(connections, threshold, windowSeconds) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ srcIp: "1.1.1.1", dstPort: 80, timestamp: 1 }, { srcIp: "1.1.1.1", dstPort: 443, timestamp: 2 }, { srcIp: "1.1.1.1", dstPort: 22, timestamp: 3 }], 2, 10], expected: ["1.1.1.1"], label: "Single scanner" },
      { input: [[{ srcIp: "1.1.1.1", dstPort: 80, timestamp: 1 }, { srcIp: "2.2.2.2", dstPort: 80, timestamp: 2 }], 2, 10], expected: [], label: "No scanning" },
      { input: [[], 1, 10], expected: [], label: "No connections" },
      { input: [[{ srcIp: "1.1.1.1", dstPort: 80, timestamp: 1 }, { srcIp: "1.1.1.1", dstPort: 80, timestamp: 2 }], 1, 10], expected: [], label: "Same port repeated" },
      { input: [[{ srcIp: "1.1.1.1", dstPort: 80, timestamp: 1 }, { srcIp: "1.1.1.1", dstPort: 443, timestamp: 100 }], 1, 10], expected: [], label: "Outside time window" },
    ],
  },
  {
    id: "sec-firewall-rules",
    title: "Firewall Rule Engine",
    difficulty: "14-expert-high",
    category: "Cybersecurity",
    description:
      "Implement a simple firewall rule engine. Given an array of rules [{action: 'allow'|'deny', srcIp: string, dstPort: number}] and a connection {srcIp, dstPort}, evaluate rules in order. First matching rule wins. If srcIp in rule is '*', it matches any IP. If dstPort in rule is 0, it matches any port. If no rule matches, default to 'deny'. Return 'allow' or 'deny'.",
    examples: [
      'firewall([{action:"allow",srcIp:"*",dstPort:80}], {srcIp:"1.1.1.1",dstPort:80}) => "allow"',
    ],
    constraints: ["First match wins", "Default deny", "'*' matches any IP, 0 matches any port"],
    functionName: "firewall",
    starterCode: `function firewall(rules, connection) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ action: "allow", srcIp: "*", dstPort: 80 }], { srcIp: "1.1.1.1", dstPort: 80 }], expected: "allow", label: "Allow HTTP" },
      { input: [[{ action: "deny", srcIp: "10.0.0.1", dstPort: 0 }], { srcIp: "10.0.0.1", dstPort: 443 }], expected: "deny", label: "Deny all from IP" },
      { input: [[], { srcIp: "1.1.1.1", dstPort: 80 }], expected: "deny", label: "Default deny" },
      { input: [[{ action: "deny", srcIp: "10.0.0.1", dstPort: 80 }, { action: "allow", srcIp: "*", dstPort: 80 }], { srcIp: "10.0.0.1", dstPort: 80 }], expected: "deny", label: "First match wins" },
      { input: [[{ action: "allow", srcIp: "*", dstPort: 0 }], { srcIp: "5.5.5.5", dstPort: 9999 }], expected: "allow", label: "Allow all" },
    ],
  },
  {
    id: "sec-ip-in-range",
    title: "IP Address in Range",
    difficulty: "14-expert-high",
    category: "Cybersecurity",
    description:
      "Write a function that checks if an IP address falls within a CIDR range. Parse the IP and the CIDR network address, apply the subnet mask, and compare. Return true if the IP is in the range.",
    examples: [
      'ipInRange("192.168.1.50", "192.168.1.0/24") => true',
    ],
    constraints: ["CIDR format: ip/prefix", "Prefix is 0-32"],
    functionName: "ipInRange",
    starterCode: `function ipInRange(ip, cidr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["192.168.1.50", "192.168.1.0/24"], expected: true, label: "In /24 range" },
      { input: ["192.168.2.1", "192.168.1.0/24"], expected: false, label: "Outside /24 range" },
      { input: ["10.0.0.1", "10.0.0.0/8"], expected: true, label: "In /8 range" },
      { input: ["192.168.1.1", "192.168.1.1/32"], expected: true, label: "Exact match /32" },
      { input: ["0.0.0.0", "0.0.0.0/0"], expected: true, label: "Any IP matches /0" },
    ],
  },
  {
    id: "sec-rate-limiter",
    title: "Rate Limiter",
    difficulty: "14-expert-high",
    category: "Cybersecurity",
    description:
      "Implement a token bucket rate limiter. Given a sequence of request timestamps and config {maxTokens, refillRate (tokens per second), windowStart}, process each request and return an array of booleans indicating if each request was allowed. Start with maxTokens tokens. Refill based on elapsed time since last request (fractional tokens allowed, cap at maxTokens).",
    examples: [
      'rateLimiter([0, 0.5, 1], {maxTokens: 2, refillRate: 1, windowStart: 0}) => [true, true, true]',
    ],
    constraints: ["Tokens refill continuously", "Cap at maxTokens", "Each allowed request consumes 1 token"],
    functionName: "rateLimiter",
    starterCode: `function rateLimiter(timestamps, config) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0.5, 1], { maxTokens: 2, refillRate: 1, windowStart: 0 }], expected: [true, true, true], label: "Moderate rate" },
      { input: [[0, 0, 0], { maxTokens: 2, refillRate: 1, windowStart: 0 }], expected: [true, true, false], label: "Burst over limit" },
      { input: [[], { maxTokens: 5, refillRate: 1, windowStart: 0 }], expected: [], label: "No requests" },
      { input: [[0], { maxTokens: 1, refillRate: 10, windowStart: 0 }], expected: [true], label: "Single request" },
      { input: [[0, 0, 0, 0, 0], { maxTokens: 3, refillRate: 0, windowStart: 0 }], expected: [true, true, true, false, false], label: "No refill" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 15-16: Low-Level Security Concepts
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-buffer-overflow-sim",
    title: "Buffer Overflow Simulation",
    difficulty: "15-master-low",
    category: "Cybersecurity",
    description:
      "Simulate a buffer overflow. Given a buffer (array of numbers) of fixed size, a write offset, and data to write (array of numbers), determine: does the write overflow? Return {overflowed: boolean, buffer: number[] (result after write, capped at buffer size), bytesOverflowed: number}.",
    examples: [
      'bufferOverflow([0,0,0,0], 2, [1,2,3]) => {overflowed: true, buffer: [0,0,1,2], bytesOverflowed: 1}',
    ],
    constraints: ["Buffer has fixed size", "Write starts at offset", "Overflow bytes are lost"],
    functionName: "bufferOverflow",
    starterCode: `function bufferOverflow(buffer, offset, data) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 0, 0], 2, [1, 2, 3]], expected: { overflowed: true, buffer: [0, 0, 1, 2], bytesOverflowed: 1 }, label: "Overflow by 1" },
      { input: [[0, 0, 0, 0], 0, [1, 2]], expected: { overflowed: false, buffer: [1, 2, 0, 0], bytesOverflowed: 0 }, label: "No overflow" },
      { input: [[0, 0], 0, [1, 2, 3, 4]], expected: { overflowed: true, buffer: [1, 2], bytesOverflowed: 2 }, label: "Overflow by 2" },
      { input: [[5, 5, 5], 3, [1]], expected: { overflowed: true, buffer: [5, 5, 5], bytesOverflowed: 1 }, label: "Offset at end" },
      { input: [[0, 0, 0], 1, [9, 8]], expected: { overflowed: false, buffer: [0, 9, 8], bytesOverflowed: 0 }, label: "Exact fit" },
    ],
  },
  {
    id: "sec-format-string",
    title: "Format String Vulnerability Detection",
    difficulty: "15-master-low",
    category: "Cybersecurity",
    description:
      "Write a function that detects format string attack patterns. Given a string, check for format specifiers like %s, %x, %n, %p, %d that appear without being part of a format call. Return an object: {vulnerable: boolean, specifiers: string[] (list of found specifiers, sorted)}.",
    examples: [
      'detectFormatString("Hello %s %x") => {vulnerable: true, specifiers: ["%s", "%x"]}',
    ],
    constraints: ["Detect %s, %d, %x, %n, %p, %u, %o", "Return sorted unique specifiers"],
    functionName: "detectFormatString",
    starterCode: `function detectFormatString(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello %s %x"], expected: { vulnerable: true, specifiers: ["%s", "%x"] }, label: "Two specifiers" },
      { input: ["Normal text"], expected: { vulnerable: false, specifiers: [] }, label: "Clean input" },
      { input: ["%n%n%n%n"], expected: { vulnerable: true, specifiers: ["%n"] }, label: "Multiple %n" },
      { input: ["%d %d %s %p"], expected: { vulnerable: true, specifiers: ["%d", "%p", "%s"] }, label: "Mixed specifiers" },
      { input: ["100% done"], expected: { vulnerable: false, specifiers: [] }, label: "Percentage not specifier" },
    ],
  },
  {
    id: "sec-race-condition",
    title: "Race Condition Detector",
    difficulty: "16-master",
    category: "Cybersecurity",
    description:
      "Simulate race condition detection. Given an array of operations [{thread, action ('read'|'write'), variable, timestamp}], detect if any variable has a write from one thread concurrent with a read/write from another thread (timestamps overlap within tolerance). Return array of conflicting variable names (sorted, unique).",
    examples: [
      'detectRace([{thread:1,action:"write",variable:"x",timestamp:1},{thread:2,action:"read",variable:"x",timestamp:1}], 0) => ["x"]',
    ],
    constraints: ["Two ops conflict if same variable, different threads, at least one write, |t1-t2| <= tolerance"],
    functionName: "detectRace",
    starterCode: `function detectRace(operations, tolerance) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ thread: 1, action: "write", variable: "x", timestamp: 1 }, { thread: 2, action: "read", variable: "x", timestamp: 1 }], 0], expected: ["x"], label: "Write-read conflict" },
      { input: [[{ thread: 1, action: "read", variable: "x", timestamp: 1 }, { thread: 2, action: "read", variable: "x", timestamp: 1 }], 0], expected: [], label: "Read-read no conflict" },
      { input: [[{ thread: 1, action: "write", variable: "x", timestamp: 1 }, { thread: 1, action: "read", variable: "x", timestamp: 1 }], 0], expected: [], label: "Same thread no conflict" },
      { input: [[{ thread: 1, action: "write", variable: "x", timestamp: 1 }, { thread: 2, action: "write", variable: "x", timestamp: 2 }], 1], expected: ["x"], label: "Within tolerance" },
      { input: [[{ thread: 1, action: "write", variable: "x", timestamp: 1 }, { thread: 2, action: "write", variable: "x", timestamp: 10 }], 1], expected: [], label: "Outside tolerance" },
    ],
  },
  {
    id: "sec-privilege-escalation",
    title: "Privilege Escalation Detection",
    difficulty: "16-master",
    category: "Cybersecurity",
    description:
      "Write a function that detects privilege escalation in an access log. Given users with roles and a role hierarchy {role: level (higher = more privileged)}, and an array of access events {user, role, action, resource}, detect if any user accessed a resource with a role higher than their assigned role. Return array of violation objects {user, assignedRole, usedRole, resource} sorted by user.",
    examples: [
      'detectPrivEsc({alice:"user"}, {user:1,admin:2}, [{user:"alice",role:"admin",action:"delete",resource:"/db"}]) => [{user:"alice",assignedRole:"user",usedRole:"admin",resource:"/db"}]',
    ],
    constraints: ["A violation occurs when usedRole level > assignedRole level"],
    functionName: "detectPrivEsc",
    starterCode: `function detectPrivEsc(userRoles, hierarchy, events) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ alice: "user" }, { user: 1, admin: 2 }, [{ user: "alice", role: "admin", action: "delete", resource: "/db" }]], expected: [{ user: "alice", assignedRole: "user", usedRole: "admin", resource: "/db" }], label: "User acts as admin" },
      { input: [{ bob: "admin" }, { user: 1, admin: 2 }, [{ user: "bob", role: "admin", action: "read", resource: "/x" }]], expected: [], label: "Legitimate access" },
      { input: [{ a: "viewer" }, { viewer: 1, editor: 2, admin: 3 }, [{ user: "a", role: "editor", action: "edit", resource: "/f" }, { user: "a", role: "admin", action: "del", resource: "/g" }]], expected: [{ user: "a", assignedRole: "viewer", usedRole: "editor", resource: "/f" }, { user: "a", assignedRole: "viewer", usedRole: "admin", resource: "/g" }], label: "Multiple violations" },
      { input: [{}, { user: 1 }, []], expected: [], label: "No events" },
      { input: [{ x: "admin" }, { user: 1, admin: 2 }, [{ user: "x", role: "user", action: "r", resource: "/a" }]], expected: [], label: "Downgrade is ok" },
    ],
  },
  {
    id: "sec-stack-canary",
    title: "Stack Canary Verification",
    difficulty: "15-master-low",
    category: "Cybersecurity",
    description:
      "Simulate stack canary protection. Given a stack array (numbers), a canary value, and canary position (index), and a write operation (offset, data array), perform the write (capped at stack length), then check if the canary at the given position was overwritten. Return {canaryIntact: boolean, stackState: number[], originalCanary: number, currentCanary: number}.",
    examples: [
      'stackCanary([0,0,0xDEAD,0], 0xDEAD, 2, 0, [1,2,3]) => {canaryIntact: false, ...}',
    ],
    constraints: ["Write is capped at stack length", "Compare canary position value after write"],
    functionName: "stackCanary",
    starterCode: `function stackCanary(stack, canary, canaryPos, writeOffset, data) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 0xDEAD, 0], 0xDEAD, 2, 0, [1, 2, 3]], expected: { canaryIntact: false, stackState: [1, 2, 3, 0], originalCanary: 0xDEAD, currentCanary: 3 }, label: "Canary overwritten" },
      { input: [[0, 0, 0xDEAD, 0], 0xDEAD, 2, 0, [1, 2]], expected: { canaryIntact: true, stackState: [1, 2, 0xDEAD, 0], originalCanary: 0xDEAD, currentCanary: 0xDEAD }, label: "Canary intact" },
      { input: [[0xBEEF, 0, 0], 0xBEEF, 0, 1, [5, 6]], expected: { canaryIntact: true, stackState: [0xBEEF, 5, 6], originalCanary: 0xBEEF, currentCanary: 0xBEEF }, label: "Write after canary" },
      { input: [[0, 0xCAFE, 0], 0xCAFE, 1, 0, [1, 2, 3]], expected: { canaryIntact: false, stackState: [1, 2, 3], originalCanary: 0xCAFE, currentCanary: 2 }, label: "Full overwrite" },
      { input: [[0, 0, 0, 0xAA], 0xAA, 3, 0, [1]], expected: { canaryIntact: true, stackState: [1, 0, 0, 0xAA], originalCanary: 0xAA, currentCanary: 0xAA }, label: "Short write" },
    ],
  },
  {
    id: "sec-aslr-sim",
    title: "ASLR Address Randomization",
    difficulty: "16-master",
    category: "Cybersecurity",
    description:
      "Simulate Address Space Layout Randomization (ASLR). Given a base address (number), number of segments, segment size, and entropy bits, generate randomized segment addresses. Each segment address = base + (segmentIndex * segmentSize) + (random offset masked to entropy bits). Return array of objects {segment: index, baseAddress: hex string, randomizedAddress: hex string}. For determinism, use a seed: offset = (seed * (index+1) * 2654435761) >>> 0, masked to entropy bits.",
    examples: [
      'aslr(0x400000, 2, 0x1000, 12, 42) => [{segment:0,...},{segment:1,...}]',
    ],
    constraints: ["Return hex strings with '0x' prefix", "Mask offset to entropyBits: offset & ((1 << entropyBits) - 1)"],
    functionName: "aslr",
    starterCode: `function aslr(baseAddr, numSegments, segSize, entropyBits, seed) {\n  // Your code here\n}`,
    testCases: [
      { input: [0x400000, 2, 0x1000, 12, 42], expected: (function () { const r = []; for (let i = 0; i < 2; i++) { const base = 0x400000 + i * 0x1000; const offset = ((42 * (i + 1) * 2654435761) >>> 0) & ((1 << 12) - 1); r.push({ segment: i, baseAddress: "0x" + base.toString(16), randomizedAddress: "0x" + (base + offset).toString(16) }); } return r; })(), label: "2 segments" },
      { input: [0, 1, 0x100, 8, 1], expected: (function () { const base = 0; const offset = ((1 * 1 * 2654435761) >>> 0) & 255; return [{ segment: 0, baseAddress: "0x0", randomizedAddress: "0x" + (base + offset).toString(16) }]; })(), label: "Single segment" },
      { input: [0x1000, 3, 0x100, 4, 7], expected: (function () { const r = []; for (let i = 0; i < 3; i++) { const base = 0x1000 + i * 0x100; const offset = ((7 * (i + 1) * 2654435761) >>> 0) & 15; r.push({ segment: i, baseAddress: "0x" + base.toString(16), randomizedAddress: "0x" + (base + offset).toString(16) }); } return r; })(), label: "3 segments low entropy" },
      { input: [0x400000, 1, 0x1000, 0, 99], expected: [{ segment: 0, baseAddress: "0x400000", randomizedAddress: "0x400000" }], label: "Zero entropy" },
      { input: [0x100, 2, 0x50, 8, 0], expected: (function () { const r = []; for (let i = 0; i < 2; i++) { const base = 0x100 + i * 0x50; const offset = ((0 * (i + 1) * 2654435761) >>> 0) & 255; r.push({ segment: i, baseAddress: "0x" + base.toString(16), randomizedAddress: "0x" + (base + offset).toString(16) }); } return r; })(), label: "Seed 0" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 17-18: Malware Analysis & Reverse Engineering
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-pattern-match",
    title: "Malware Signature Matching",
    difficulty: "17-master-high",
    category: "Cybersecurity",
    description:
      "Write a function that scans a byte array (numbers 0-255) for malware signatures. Given an array of signature objects {name, pattern (array of numbers, -1 = wildcard)}, find all matching signatures and their positions. Return array of {name, offset} sorted by offset then name.",
    examples: [
      'signatureMatch([0x4D,0x5A,0x90,0x00], [{name:"MZ",pattern:[0x4D,0x5A]}]) => [{name:"MZ",offset:0}]',
    ],
    constraints: ["-1 in pattern matches any byte", "Check all positions"],
    functionName: "signatureMatch",
    starterCode: `function signatureMatch(data, signatures) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0x4D, 0x5A, 0x90, 0x00], [{ name: "MZ", pattern: [0x4D, 0x5A] }]], expected: [{ name: "MZ", offset: 0 }], label: "MZ header" },
      { input: [[1, 2, 3, 2, 3], [{ name: "pat", pattern: [2, 3] }]], expected: [{ name: "pat", offset: 1 }, { name: "pat", offset: 3 }], label: "Multiple matches" },
      { input: [[1, 2, 3], [{ name: "wild", pattern: [1, -1, 3] }]], expected: [{ name: "wild", offset: 0 }], label: "Wildcard match" },
      { input: [[1, 2, 3], [{ name: "no", pattern: [4, 5] }]], expected: [], label: "No match" },
      { input: [[], [{ name: "x", pattern: [1] }]], expected: [], label: "Empty data" },
    ],
  },
  {
    id: "sec-entropy-calc",
    title: "Shannon Entropy Calculator",
    difficulty: "17-master-high",
    category: "Cybersecurity",
    description:
      "Calculate the Shannon entropy of a byte array (0-255). Entropy = -sum(p(x) * log2(p(x))) for each unique byte value where p(x) = count(x) / total. Higher entropy (close to 8) suggests encryption/compression. Return entropy rounded to 4 decimal places.",
    examples: [
      'shannonEntropy([0,0,1,1]) => 1',
    ],
    constraints: ["Return entropy rounded to 4 decimal places", "Empty array returns 0"],
    functionName: "shannonEntropy",
    starterCode: `function shannonEntropy(data) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0, 0, 1, 1]], expected: 1, label: "Two equal values" },
      { input: [[0, 0, 0, 0]], expected: 0, label: "All same" },
      { input: [[0, 1, 2, 3]], expected: 2, label: "Four unique values" },
      { input: [[]], expected: 0, label: "Empty array" },
      { input: [[0, 0, 0, 1]], expected: Math.round(-((3 / 4) * Math.log2(3 / 4) + (1 / 4) * Math.log2(1 / 4)) * 10000) / 10000, label: "Unequal distribution" },
    ],
  },
  {
    id: "sec-obfuscation-detect",
    title: "Code Obfuscation Detection",
    difficulty: "17-master-high",
    category: "Cybersecurity",
    description:
      "Write a function that detects code obfuscation techniques. Given a code string, check for: (1) high ratio of non-alphanumeric chars (>40%), (2) very long lines (any line > 500 chars), (3) hex-encoded strings (\\x pattern, more than 5 occurrences), (4) eval() usage, (5) String.fromCharCode usage. Return {obfuscated: boolean, indicators: string[]} where indicators is a sorted list of detected technique names: 'eval', 'fromCharCode', 'hexEncoding', 'longLines', 'nonAlphanumeric'.",
    examples: [
      'detectObfuscation("eval(atob(x))") => {obfuscated: true, indicators: ["eval"]}',
    ],
    constraints: ["Return sorted indicators array", "obfuscated is true if any indicator found"],
    functionName: "detectObfuscation",
    starterCode: `function detectObfuscation(code) {\n  // Your code here\n}`,
    testCases: [
      { input: ["eval(atob(x))"], expected: { obfuscated: true, indicators: ["eval"] }, label: "Eval usage" },
      { input: ["console.log('hello')"], expected: { obfuscated: false, indicators: [] }, label: "Clean code" },
      { input: ["String.fromCharCode(72,101)"], expected: { obfuscated: true, indicators: ["fromCharCode"] }, label: "fromCharCode" },
      { input: ["\\x48\\x65\\x6c\\x6c\\x6f\\x21"], expected: { obfuscated: true, indicators: ["hexEncoding"] }, label: "Hex encoding" },
      { input: ["eval(String.fromCharCode(97))"], expected: { obfuscated: true, indicators: ["eval", "fromCharCode"] }, label: "Multiple indicators" },
    ],
  },
  {
    id: "sec-deobfuscate-hex",
    title: "Deobfuscate Hex Strings",
    difficulty: "18-grandmaster",
    category: "Cybersecurity",
    description:
      "Write a function that deobfuscates hex-encoded strings. Find all occurrences of hex sequences in the format \\xHH (where HH is a hex pair) and replace each sequence of consecutive \\xHH patterns with the decoded string.",
    examples: [
      'deobfuscateHex("\\\\x48\\\\x65\\\\x6c\\\\x6c\\\\x6f") => "Hello"',
    ],
    constraints: ["Only decode valid hex pairs", "Non-hex content remains unchanged"],
    functionName: "deobfuscateHex",
    starterCode: `function deobfuscateHex(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["\\x48\\x65\\x6c\\x6c\\x6f"], expected: "Hello", label: "Hello" },
      { input: ["normal text"], expected: "normal text", label: "No hex" },
      { input: ["\\x41\\x42 and \\x43"], expected: "AB and C", label: "Mixed" },
      { input: [""], expected: "", label: "Empty" },
      { input: ["\\x21"], expected: "!", label: "Single char" },
    ],
  },
  {
    id: "sec-reverse-xor-key",
    title: "Reverse XOR Encryption Key",
    difficulty: "18-grandmaster",
    category: "Cybersecurity",
    description:
      "Given a ciphertext (array of numbers) and known plaintext (string) at a known offset, recover the XOR key. The key repeats. Given keyLength, determine the key bytes by XORing ciphertext with known plaintext at the given positions. Return the key as an array of numbers.",
    examples: [
      'recoverXorKey([10, 22, 12], "Hi!", 0, 3) => [10^72, 22^105, 12^33]',
    ],
    constraints: ["Key length may be shorter than known plaintext", "Use modular key positions"],
    functionName: "recoverXorKey",
    starterCode: `function recoverXorKey(ciphertext, knownPlain, offset, keyLength) {\n  // Your code here\n}`,
    testCases: [
      { input: [[10, 22, 12], "Hi!", 0, 3], expected: [10 ^ 72, 22 ^ 105, 12 ^ 33], label: "Full key recovery" },
      { input: [[0x41, 0x42], "AB", 0, 2], expected: [0, 0], label: "Key is zeros" },
      { input: [[100, 200, 100, 200], "abab", 0, 2], expected: [100 ^ 97, 200 ^ 98], label: "Repeating key" },
      { input: [[5, 10, 15, 20], "ab", 2, 4], expected: (function() { const key = new Array(4).fill(-1); key[2] = 15 ^ 97; key[3] = 20 ^ 98; return key; })(), label: "Partial recovery at offset" },
      { input: [[0], "A", 0, 1], expected: [0 ^ 65], label: "Single byte key" },
    ],
  },
  {
    id: "sec-disassemble",
    title: "Simple Bytecode Disassembler",
    difficulty: "18-grandmaster",
    category: "Cybersecurity",
    description:
      "Write a simple bytecode disassembler. Given an array of bytes, decode instructions using this ISA: 0x01=LOAD(1 arg), 0x02=STORE(1 arg), 0x03=ADD(0 args), 0x04=SUB(0 args), 0x05=JMP(1 arg), 0x06=JZ(1 arg), 0xFF=HALT(0 args). Return array of {offset, opcode, mnemonic, args}.",
    examples: [
      'disassemble([0x01, 0x05, 0x03, 0xFF]) => [{offset:0,opcode:1,mnemonic:"LOAD",args:[5]},{offset:2,opcode:3,mnemonic:"ADD",args:[]},{offset:3,opcode:255,mnemonic:"HALT",args:[]}]',
    ],
    constraints: ["Unknown opcodes use mnemonic 'UNKNOWN' with 0 args", "Args are the bytes following the opcode"],
    functionName: "disassemble",
    starterCode: `function disassemble(bytecode) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0x01, 0x05, 0x03, 0xFF]], expected: [{ offset: 0, opcode: 1, mnemonic: "LOAD", args: [5] }, { offset: 2, opcode: 3, mnemonic: "ADD", args: [] }, { offset: 3, opcode: 255, mnemonic: "HALT", args: [] }], label: "Basic program" },
      { input: [[0xFF]], expected: [{ offset: 0, opcode: 255, mnemonic: "HALT", args: [] }], label: "Just HALT" },
      { input: [[0x05, 0x00]], expected: [{ offset: 0, opcode: 5, mnemonic: "JMP", args: [0] }], label: "Jump to 0" },
      { input: [[0x01, 0x0A, 0x02, 0x0B]], expected: [{ offset: 0, opcode: 1, mnemonic: "LOAD", args: [10] }, { offset: 2, opcode: 2, mnemonic: "STORE", args: [11] }], label: "Load and store" },
      { input: [[0xAA]], expected: [{ offset: 0, opcode: 0xAA, mnemonic: "UNKNOWN", args: [] }], label: "Unknown opcode" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // LEVEL 19-20: CTF-Style Challenges
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-steganography",
    title: "LSB Steganography",
    difficulty: "19-legendary",
    category: "Cybersecurity",
    description:
      "Implement LSB (Least Significant Bit) steganography. To hide: take a message string, convert each char to 8 bits, and store each bit in the LSB of the corresponding byte in the carrier array. To extract: read the LSBs from the carrier and reconstruct the message. Given operation ('hide' or 'extract'), carrier (number array), and message/length.",
    examples: [
      'stegLSB("hide", [200,201,202,203,204,205,206,207], "A") => modified carrier',
    ],
    constraints: ["hide: returns modified carrier array", "extract: returns extracted string given number of chars to extract"],
    functionName: "stegLSB",
    starterCode: `function stegLSB(operation, carrier, messageOrLength) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hide", [200, 201, 202, 203, 204, 205, 206, 207], "A"], expected: (function () { const bits = [0, 1, 0, 0, 0, 0, 0, 1]; const c = [200, 201, 202, 203, 204, 205, 206, 207]; return c.map((b, i) => (b & 0xFE) | bits[i]); })(), label: "Hide 'A'" },
      { input: ["extract", (function () { const bits = [0, 1, 0, 0, 0, 0, 0, 1]; const c = [200, 201, 202, 203, 204, 205, 206, 207]; return c.map((b, i) => (b & 0xFE) | bits[i]); })(), 1], expected: "A", label: "Extract 'A'" },
      { input: ["hide", [0, 0, 0, 0, 0, 0, 0, 0], "A"], expected: [0, 1, 0, 0, 0, 0, 0, 1], label: "Hide in zeros" },
      { input: ["extract", [0, 1, 0, 0, 0, 0, 0, 1], 1], expected: "A", label: "Extract from modified zeros" },
      { input: ["hide", [255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255, 255], "Hi"], expected: (function () { const msg = "Hi"; const bits: number[] = []; for (const ch of msg) { const code = ch.charCodeAt(0); for (let i = 7; i >= 0; i--) bits.push((code >> i) & 1); } const c = new Array(16).fill(255); return c.map((b, i) => (b & 0xFE) | bits[i]); })(), label: "Hide 'Hi' in 0xFF" },
    ],
  },
  {
    id: "sec-forensics-header",
    title: "File Header Forensics",
    difficulty: "19-legendary",
    category: "Cybersecurity",
    description:
      "Write a function that identifies file types by their magic bytes (file headers). Given an array of bytes, check against known signatures: [0x89,0x50,0x4E,0x47]='PNG', [0xFF,0xD8,0xFF]='JPEG', [0x50,0x4B,0x03,0x04]='ZIP', [0x25,0x50,0x44,0x46]='PDF', [0x7F,0x45,0x4C,0x46]='ELF', [0x4D,0x5A]='PE/EXE'. Return the file type or 'UNKNOWN'.",
    examples: [
      'identifyFile([0x89, 0x50, 0x4E, 0x47, 0x0D]) => "PNG"',
    ],
    constraints: ["Check bytes from the start", "Return first matching type"],
    functionName: "identifyFile",
    starterCode: `function identifyFile(bytes) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0x89, 0x50, 0x4E, 0x47, 0x0D]], expected: "PNG", label: "PNG file" },
      { input: [[0xFF, 0xD8, 0xFF, 0xE0]], expected: "JPEG", label: "JPEG file" },
      { input: [[0x50, 0x4B, 0x03, 0x04, 0x14]], expected: "ZIP", label: "ZIP file" },
      { input: [[0x25, 0x50, 0x44, 0x46, 0x2D]], expected: "PDF", label: "PDF file" },
      { input: [[0x00, 0x01, 0x02]], expected: "UNKNOWN", label: "Unknown format" },
    ],
  },
  {
    id: "sec-binary-exploit-rop",
    title: "ROP Gadget Finder",
    difficulty: "20-impossible",
    category: "Cybersecurity",
    description:
      "Simulate a ROP (Return-Oriented Programming) gadget finder. Given a byte array representing code, find all positions where a 'ret' instruction (0xC3) appears. For each ret, look backwards up to maxGadgetLen bytes and report gadgets. A gadget is a sequence ending in ret. Return array of {offset (of gadget start), length, bytes (the gadget bytes)} sorted by offset.",
    examples: [
      'findROPGadgets([0x90, 0xC3, 0x58, 0xC3], 3) => [{offset:0,length:2,bytes:[0x90,0xC3]},{offset:1,length:1,bytes:[0xC3]},{offset:2,length:2,bytes:[0x58,0xC3]},{offset:3,length:1,bytes:[0xC3]}]',
    ],
    constraints: ["Include single-byte ret as a gadget", "maxGadgetLen includes the ret byte", "Sort by offset"],
    functionName: "findROPGadgets",
    starterCode: `function findROPGadgets(code, maxGadgetLen) {\n  // Your code here\n}`,
    testCases: [
      { input: [[0x90, 0xC3], 3], expected: [{ offset: 0, length: 2, bytes: [0x90, 0xC3] }, { offset: 1, length: 1, bytes: [0xC3] }], label: "NOP + RET" },
      { input: [[0xC3], 1], expected: [{ offset: 0, length: 1, bytes: [0xC3] }], label: "Single ret" },
      { input: [[0x58, 0x59, 0xC3], 2], expected: [{ offset: 1, length: 2, bytes: [0x59, 0xC3] }, { offset: 2, length: 1, bytes: [0xC3] }], label: "Max gadget len 2" },
      { input: [[0x01, 0x02, 0x03], 5], expected: [], label: "No ret found" },
      { input: [[0xC3, 0xC3], 2], expected: [{ offset: 0, length: 1, bytes: [0xC3] }, { offset: 1, length: 1, bytes: [0xC3] }], label: "Consecutive rets" },
    ],
  },
  {
    id: "sec-ctf-decode-layers",
    title: "Multi-Layer Decode",
    difficulty: "20-impossible",
    category: "Cybersecurity",
    description:
      "Write a function that decodes a message through multiple layers of encoding. Given a string and an array of encoding layers (applied in order), reverse them to decode. Supported layers: 'base64' (standard base64), 'reverse' (reverse string), 'caesar:N' (Caesar shift by N), 'hex' (hex-encoded string, 2 chars per byte). Apply decodings in reverse order of the layers array.",
    examples: [
      'multiDecode("SGVsbG8=", ["base64"]) => "Hello"',
    ],
    constraints: ["Decode in reverse order of layers", "Caesar decrypt = shift by -N"],
    functionName: "multiDecode",
    starterCode: `function multiDecode(encoded, layers) {\n  // Your code here\n}`,
    testCases: [
      { input: ["SGVsbG8=", ["base64"]], expected: "Hello", label: "Single base64" },
      { input: ["olleH", ["reverse"]], expected: "Hello", label: "Reverse" },
      { input: ["Khoor", ["caesar:3"]], expected: "Hello", label: "Caesar decode" },
      { input: ["48656c6c6f", ["hex"]], expected: "Hello", label: "Hex decode" },
      { input: [btoa("olleH"), ["reverse", "base64"]], expected: "Hello", label: "Base64 then reverse (decode reverse order)" },
    ],
  },
  {
    id: "sec-ctf-flag-extract",
    title: "CTF Flag Extractor",
    difficulty: "19-legendary",
    category: "Cybersecurity",
    description:
      "Write a function that extracts CTF flags from various hiding spots in data. Search a string for patterns matching the format 'FLAG{...}' where ... is alphanumeric with underscores. Also check: reversed text, every Nth character (for N=2,3,4), and base64-decoded segments (strings that look like valid base64, length multiple of 4). Return array of found flags, sorted and unique.",
    examples: [
      'extractFlags("FLAG{hello_world}") => ["FLAG{hello_world}"]',
    ],
    constraints: ["Flag format: FLAG{[a-zA-Z0-9_]+}", "Check all hiding methods", "Return sorted unique flags"],
    functionName: "extractFlags",
    starterCode: `function extractFlags(data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["FLAG{hello_world}"], expected: ["FLAG{hello_world}"], label: "Plain flag" },
      { input: ["}dlrow_olleh{GALF"], expected: ["FLAG{hello_world}"], label: "Reversed flag" },
      { input: ["no flag here"], expected: [], label: "No flag" },
      { input: ["FLAG{a} and FLAG{b}"], expected: ["FLAG{a}", "FLAG{b}"], label: "Multiple flags" },
      { input: ["RkxBR3t0ZXN0fQ=="], expected: ["FLAG{test}"], label: "Base64 flag" },
    ],
  },
  {
    id: "sec-hash-collision",
    title: "Find Hash Collision",
    difficulty: "20-impossible",
    category: "Cybersecurity",
    description:
      "Write a function that finds a hash collision for a simplified hash function. The hash function: sum all char codes modulo the given modulus. Find two different strings of the given length (using lowercase letters) that produce the same hash. Return [string1, string2] where string1 < string2 lexicographically.",
    examples: [
      'findCollision(3, 256) => ["aab", "aba"] (both have same hash mod 256)',
    ],
    constraints: ["Use only lowercase a-z", "Strings must be different", "string1 < string2 lexicographically", "Both same length"],
    functionName: "findCollision",
    starterCode: `function findCollision(length, modulus) {\n  // Your code here\n}`,
    testCases: [
      { input: [2, 10], expected: "COLLISION_CHECK", label: "Length 2 mod 10" },
      { input: [3, 100], expected: "COLLISION_CHECK", label: "Length 3 mod 100" },
      { input: [1, 26], expected: "COLLISION_CHECK", label: "Length 1 mod 26" },
      { input: [4, 50], expected: "COLLISION_CHECK", label: "Length 4 mod 50" },
      { input: [2, 256], expected: "COLLISION_CHECK", label: "Length 2 mod 256" },
    ],
  },
  {
    id: "sec-vm-sandbox-escape",
    title: "VM Sandbox Escape Detection",
    difficulty: "20-impossible",
    category: "Cybersecurity",
    description:
      "Simulate a simple VM with a sandbox. The VM has registers (r0-r3), a stack (max 16), and memory (256 bytes). Instructions: PUSH reg, POP reg, LOAD reg addr, STORE reg addr, ADD r1 r2, SYSCALL n. The sandbox restricts: memory access to range [sandboxBase, sandboxBase+sandboxSize), SYSCALL numbers > 3 are forbidden. Given a program (array of instruction objects), execute and detect any violation. Return {violations: string[], finalRegisters: number[]}.",
    examples: [
      'vmSandbox([{op:"LOAD",args:["r0",0]}], 64, 64) => {violations:["Memory access violation at address 0"],finalRegisters:[0,0,0,0]}',
    ],
    constraints: ["Stop execution on first violation but report it", "Registers start at 0", "SYSCALL 0=read, 1=write, 2=open, 3=close, >3=forbidden"],
    functionName: "vmSandbox",
    starterCode: `function vmSandbox(program, sandboxBase, sandboxSize) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ op: "LOAD", args: ["r0", 0] }], 64, 64], expected: { violations: ["Memory access violation at address 0"], finalRegisters: [0, 0, 0, 0] }, label: "Read outside sandbox" },
      { input: [[{ op: "LOAD", args: ["r0", 64] }], 64, 64], expected: { violations: [], finalRegisters: [0, 0, 0, 0] }, label: "Read inside sandbox" },
      { input: [[{ op: "SYSCALL", args: [4] }], 0, 256], expected: { violations: ["Forbidden syscall: 4"], finalRegisters: [0, 0, 0, 0] }, label: "Forbidden syscall" },
      { input: [[{ op: "SYSCALL", args: [1] }], 0, 256], expected: { violations: [], finalRegisters: [0, 0, 0, 0] }, label: "Allowed syscall" },
      { input: [[], 0, 256], expected: { violations: [], finalRegisters: [0, 0, 0, 0] }, label: "Empty program" },
    ],
  },

  // ══════════════════════════════════════════════════════════════
  // Additional challenges to reach 80+
  // ══════════════════════════════════════════════════════════════

  {
    id: "sec-path-traversal",
    title: "Path Traversal Detection",
    difficulty: "2-novice",
    category: "Cybersecurity",
    description:
      "Write a function that detects path traversal attacks in a file path string. Return true if the path contains '..' sequences, null bytes, or attempts to access absolute paths (starts with / or contains :\\).",
    examples: [
      'detectPathTraversal("../../etc/passwd") => true',
      'detectPathTraversal("images/photo.jpg") => false',
    ],
    constraints: ["Check for .., null bytes, and absolute paths"],
    functionName: "detectPathTraversal",
    starterCode: `function detectPathTraversal(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["../../etc/passwd"], expected: true, label: "Parent directory traversal" },
      { input: ["images/photo.jpg"], expected: false, label: "Normal relative path" },
      { input: ["/etc/shadow"], expected: true, label: "Absolute path" },
      { input: ["file\0.txt"], expected: true, label: "Null byte" },
      { input: ["C:\\Windows\\system32"], expected: true, label: "Windows absolute" },
    ],
  },
  {
    id: "sec-command-injection",
    title: "Command Injection Detection",
    difficulty: "3-basic",
    category: "Cybersecurity",
    description:
      "Write a function that detects command injection patterns in user input. Check for: ;, |, &&, ||, $(), backticks, >, <, and newlines. Return an object {safe: boolean, patterns: string[]} with found dangerous patterns sorted alphabetically.",
    examples: [
      'detectCmdInjection("hello; rm -rf /") => {safe: false, patterns: [";"]}',
    ],
    constraints: ["Return sorted unique patterns found"],
    functionName: "detectCmdInjection",
    starterCode: `function detectCmdInjection(input) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello; rm -rf /"], expected: { safe: false, patterns: [";"] }, label: "Semicolon injection" },
      { input: ["normal input"], expected: { safe: true, patterns: [] }, label: "Clean input" },
      { input: ["foo | bar && baz"], expected: { safe: false, patterns: ["&&", "|"] }, label: "Pipe and AND" },
      { input: ["$(whoami)"], expected: { safe: false, patterns: ["$()"] }, label: "Command substitution" },
      { input: ["echo > /dev/null"], expected: { safe: false, patterns: [">"] }, label: "Redirect" },
    ],
  },
  {
    id: "sec-hex-encode",
    title: "Hex Encode/Decode",
    difficulty: "1-beginner",
    category: "Cybersecurity",
    description:
      "Write a function that converts between strings and hex-encoded strings. If encode is true, convert each character to its 2-digit hex representation. If false, convert hex pairs back to characters.",
    examples: [
      'hexCodec("Hello", true) => "48656c6c6f"',
      'hexCodec("48656c6c6f", false) => "Hello"',
    ],
    constraints: ["Use lowercase hex", "Each char becomes exactly 2 hex digits"],
    functionName: "hexCodec",
    starterCode: `function hexCodec(str, encode) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello", true], expected: "48656c6c6f", label: "Encode Hello" },
      { input: ["48656c6c6f", false], expected: "Hello", label: "Decode Hello" },
      { input: ["", true], expected: "", label: "Empty encode" },
      { input: ["", false], expected: "", label: "Empty decode" },
      { input: ["AB", true], expected: "4142", label: "Encode AB" },
    ],
  },
  {
    id: "sec-rot13",
    title: "ROT13 Encoder",
    difficulty: "5-elementary",
    category: "Cybersecurity",
    description:
      "Implement ROT13 encoding. Shift each letter by 13 positions. ROT13 is its own inverse. Preserve case and leave non-letter characters unchanged.",
    examples: [
      'rot13("Hello World!") => "Uryyb Jbeyq!"',
      'rot13("Uryyb Jbeyq!") => "Hello World!"',
    ],
    constraints: ["ROT13 is its own inverse", "Preserve case and non-letters"],
    functionName: "rot13",
    starterCode: `function rot13(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello World!"], expected: "Uryyb Jbeyq!", label: "Encode" },
      { input: ["Uryyb Jbeyq!"], expected: "Hello World!", label: "Decode (same operation)" },
      { input: ["ABCxyz"], expected: "NOPklm", label: "Mixed case" },
      { input: ["123"], expected: "123", label: "Numbers unchanged" },
      { input: [""], expected: "", label: "Empty string" },
    ],
  },
  {
    id: "sec-header-parser",
    title: "HTTP Security Header Parser",
    difficulty: "6-intermediate-low",
    category: "Cybersecurity",
    description:
      "Write a function that parses HTTP security headers and scores them. Given an object of header names to values, check for: Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Content-Security-Policy, X-XSS-Protection. Score 20 points each (max 100). Return {score, missing: string[], present: string[]} with arrays sorted.",
    examples: [
      'scoreHeaders({"Strict-Transport-Security": "max-age=31536000"}) => {score: 20, missing: [...], present: ["Strict-Transport-Security"]}',
    ],
    constraints: ["5 security headers to check", "Each worth 20 points"],
    functionName: "scoreHeaders",
    starterCode: `function scoreHeaders(headers) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ "Strict-Transport-Security": "max-age=31536000" }], expected: { score: 20, missing: ["Content-Security-Policy", "X-Content-Type-Options", "X-Frame-Options", "X-XSS-Protection"], present: ["Strict-Transport-Security"] }, label: "One header" },
      { input: [{}], expected: { score: 0, missing: ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "X-XSS-Protection"], present: [] }, label: "No headers" },
      { input: [{ "Strict-Transport-Security": "x", "X-Content-Type-Options": "nosniff", "X-Frame-Options": "DENY", "Content-Security-Policy": "default-src 'self'", "X-XSS-Protection": "1" }], expected: { score: 100, missing: [], present: ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "X-XSS-Protection"] }, label: "All headers" },
      { input: [{ "X-Frame-Options": "SAMEORIGIN", "X-XSS-Protection": "1; mode=block" }], expected: { score: 40, missing: ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options"], present: ["X-Frame-Options", "X-XSS-Protection"] }, label: "Two headers" },
      { input: [{ "Cache-Control": "no-cache" }], expected: { score: 0, missing: ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "X-XSS-Protection"], present: [] }, label: "Non-security header" },
    ],
  },
  {
    id: "sec-password-rules",
    title: "Password Policy Validator",
    difficulty: "4-easy",
    category: "Cybersecurity",
    description:
      "Write a function that validates a password against a policy object. Policy has: minLength (number), requireUpper (bool), requireLower (bool), requireDigit (bool), requireSpecial (bool), noRepeating (max consecutive repeating chars, 0=disabled). Return {valid: boolean, failures: string[]} with sorted failure reason strings.",
    examples: [
      'validatePassword("abc", {minLength: 8, requireUpper: true, requireLower: true, requireDigit: false, requireSpecial: false, noRepeating: 0}) => {valid: false, failures: ["minLength", "requireUpper"]}',
    ],
    constraints: ["Return sorted failure reasons"],
    functionName: "validatePassword",
    starterCode: `function validatePassword(password, policy) {\n  // Your code here\n}`,
    testCases: [
      { input: ["abc", { minLength: 8, requireUpper: true, requireLower: true, requireDigit: false, requireSpecial: false, noRepeating: 0 }], expected: { valid: false, failures: ["minLength", "requireUpper"] }, label: "Too short, no upper" },
      { input: ["Abcdefgh1!", { minLength: 8, requireUpper: true, requireLower: true, requireDigit: true, requireSpecial: true, noRepeating: 0 }], expected: { valid: true, failures: [] }, label: "All met" },
      { input: ["aaabbb", { minLength: 1, requireUpper: false, requireLower: false, requireDigit: false, requireSpecial: false, noRepeating: 2 }], expected: { valid: false, failures: ["noRepeating"] }, label: "Too many repeating" },
      { input: ["Ab1!", { minLength: 4, requireUpper: true, requireLower: true, requireDigit: true, requireSpecial: true, noRepeating: 0 }], expected: { valid: true, failures: [] }, label: "Minimal valid" },
      { input: ["", { minLength: 1, requireUpper: false, requireLower: false, requireDigit: false, requireSpecial: false, noRepeating: 0 }], expected: { valid: false, failures: ["minLength"] }, label: "Empty password" },
    ],
  },
  {
    id: "sec-cookie-parser",
    title: "Secure Cookie Parser",
    difficulty: "7-intermediate",
    category: "Cybersecurity",
    description:
      "Write a function that parses a Set-Cookie header string and extracts security-relevant attributes. Return an object with: {name, value, secure: boolean, httpOnly: boolean, sameSite: string|null, domain: string|null, path: string|null}. Attributes are case-insensitive.",
    examples: [
      'parseCookie("id=abc; Secure; HttpOnly; SameSite=Strict") => {name:"id",value:"abc",secure:true,httpOnly:true,sameSite:"Strict",domain:null,path:null}',
    ],
    constraints: ["Attribute names are case-insensitive", "First key=value pair is the cookie name/value"],
    functionName: "parseCookie",
    starterCode: `function parseCookie(header) {\n  // Your code here\n}`,
    testCases: [
      { input: ["id=abc; Secure; HttpOnly; SameSite=Strict"], expected: { name: "id", value: "abc", secure: true, httpOnly: true, sameSite: "Strict", domain: null, path: null }, label: "Secure cookie" },
      { input: ["token=xyz"], expected: { name: "token", value: "xyz", secure: false, httpOnly: false, sameSite: null, domain: null, path: null }, label: "No attributes" },
      { input: ["sess=123; secure; httponly; path=/; domain=.example.com"], expected: { name: "sess", value: "123", secure: true, httpOnly: true, sameSite: null, domain: ".example.com", path: "/" }, label: "With domain and path" },
      { input: ["a=b; SameSite=Lax"], expected: { name: "a", value: "b", secure: false, httpOnly: false, sameSite: "Lax", domain: null, path: null }, label: "SameSite Lax" },
      { input: ["x=y; SECURE; HTTPONLY"], expected: { name: "x", value: "y", secure: true, httpOnly: true, sameSite: null, domain: null, path: null }, label: "Uppercase attributes" },
    ],
  },
  {
    id: "sec-crc32",
    title: "CRC32 Checksum",
    difficulty: "10-advanced",
    category: "Cybersecurity",
    description:
      "Implement the CRC32 checksum algorithm. Use the standard polynomial 0xEDB88320 (reversed). For each byte, XOR with current CRC, then for 8 bits, if LSB is 1 shift right and XOR with polynomial, else just shift right. Start with 0xFFFFFFFF and XOR final result with 0xFFFFFFFF. Return unsigned 32-bit integer.",
    examples: [
      'crc32("hello") => 907060870',
    ],
    constraints: ["Use polynomial 0xEDB88320", "Return unsigned 32-bit integer"],
    functionName: "crc32",
    starterCode: `function crc32(str) {\n  // Your code here\n}`,
    testCases: [
      { input: ["hello"], expected: 907060870, label: "hello" },
      { input: [""], expected: 0, label: "Empty string" },
      { input: ["a"], expected: 3904355907, label: "Single char" },
      { input: ["123456789"], expected: 3421780262, label: "Digits" },
      { input: ["test"], expected: 3632233996, label: "test" },
    ],
  },
  {
    id: "sec-homoglyph-detect",
    title: "Homoglyph Attack Detection",
    difficulty: "8-intermediate-high",
    category: "Cybersecurity",
    description:
      "Write a function that detects homoglyph attacks (visually similar characters used to impersonate domains). Given a domain and a list of legitimate domains, check if the input domain is a homoglyph impersonation. Replace common homoglyphs: 0->o, 1->l, rn->m, vv->w, then check if normalized version matches any legitimate domain. Return {suspicious: boolean, matchedDomain: string|null}.",
    examples: [
      'detectHomoglyph("g00gle.com", ["google.com"]) => {suspicious: true, matchedDomain: "google.com"}',
    ],
    constraints: ["Apply all normalizations", "Case-insensitive comparison"],
    functionName: "detectHomoglyph",
    starterCode: `function detectHomoglyph(domain, legitimateDomains) {\n  // Your code here\n}`,
    testCases: [
      { input: ["g00gle.com", ["google.com", "github.com"]], expected: { suspicious: true, matchedDomain: "google.com" }, label: "0 -> o" },
      { input: ["google.com", ["google.com"]], expected: { suspicious: false, matchedDomain: null }, label: "Exact match not suspicious" },
      { input: ["paypa1.com", ["paypal.com"]], expected: { suspicious: true, matchedDomain: "paypal.com" }, label: "1 -> l" },
      { input: ["randomsite.com", ["google.com"]], expected: { suspicious: false, matchedDomain: null }, label: "No match" },
      { input: ["arnazon.com", ["amazon.com"]], expected: { suspicious: true, matchedDomain: "amazon.com" }, label: "rn -> m" },
    ],
  },
  {
    id: "sec-access-control",
    title: "RBAC Permission Checker",
    difficulty: "11-advanced-high",
    category: "Cybersecurity",
    description:
      "Implement a Role-Based Access Control (RBAC) permission checker. Given roles with permissions {roleName: string[]}, role inheritance {childRole: parentRole}, a user's roles (string[]), and a required permission string, determine if the user has the permission (directly or through inheritance). Return true if granted.",
    examples: [
      'checkRBAC({admin:["read","write","delete"],user:["read"]}, {user:"admin"}, ["user"], "delete") => false (user inherits from admin? No, admin is parent of user? Depends on inheritance direction)',
    ],
    constraints: ["Inheritance: child inherits all permissions from parent", "Check all user roles and their ancestors"],
    functionName: "checkRBAC",
    starterCode: `function checkRBAC(roles, inheritance, userRoles, permission) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ admin: ["read", "write", "delete"], editor: ["read", "write"], viewer: ["read"] }, { editor: "admin", viewer: "editor" }, ["viewer"], "read"], expected: true, label: "Direct permission" },
      { input: [{ admin: ["read", "write", "delete"], editor: ["read", "write"], viewer: ["read"] }, { editor: "admin", viewer: "editor" }, ["viewer"], "write"], expected: true, label: "Inherited from editor" },
      { input: [{ admin: ["read", "write", "delete"], editor: ["read", "write"], viewer: ["read"] }, { editor: "admin", viewer: "editor" }, ["viewer"], "delete"], expected: true, label: "Inherited from admin" },
      { input: [{ user: ["read"] }, {}, ["user"], "write"], expected: false, label: "No permission" },
      { input: [{ a: ["x"], b: ["y"] }, {}, ["a", "b"], "y"], expected: true, label: "Multiple roles" },
    ],
  },
  {
    id: "sec-brute-force-detect",
    title: "Brute Force Detection",
    difficulty: "13-expert",
    category: "Cybersecurity",
    description:
      "Write a function that detects brute force login attempts. Given an array of login events {username, success: boolean, timestamp}, identify usernames with more than 'maxAttempts' failed consecutive logins within 'windowSeconds'. Return array of {username, failedAttempts, firstAttempt, lastAttempt} sorted by username.",
    examples: [
      'detectBruteForce([...events], 3, 60) => [{username: "admin", ...}]',
    ],
    constraints: ["Only count consecutive failures", "A success resets the counter"],
    functionName: "detectBruteForce",
    starterCode: `function detectBruteForce(events, maxAttempts, windowSeconds) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ username: "admin", success: false, timestamp: 1 }, { username: "admin", success: false, timestamp: 2 }, { username: "admin", success: false, timestamp: 3 }, { username: "admin", success: false, timestamp: 4 }], 3, 10], expected: [{ username: "admin", failedAttempts: 4, firstAttempt: 1, lastAttempt: 4 }], label: "4 consecutive failures" },
      { input: [[{ username: "user", success: false, timestamp: 1 }, { username: "user", success: true, timestamp: 2 }, { username: "user", success: false, timestamp: 3 }], 3, 10], expected: [], label: "Success resets count" },
      { input: [[], 5, 60], expected: [], label: "No events" },
      { input: [[{ username: "a", success: false, timestamp: 1 }, { username: "a", success: false, timestamp: 100 }], 1, 10], expected: [], label: "Outside time window" },
      { input: [[{ username: "x", success: false, timestamp: 1 }, { username: "x", success: false, timestamp: 2 }], 1, 10], expected: [{ username: "x", failedAttempts: 2, firstAttempt: 1, lastAttempt: 2 }], label: "Over threshold" },
    ],
  },
  {
    id: "sec-log-analyzer",
    title: "Security Log Analyzer",
    difficulty: "14-expert-high",
    category: "Cybersecurity",
    description:
      "Write a function that analyzes security logs and categorizes events. Given an array of log entries {timestamp, level: 'info'|'warning'|'error'|'critical', source, message}, return: {total, bySeverity: {info, warning, error, critical}, topSources: [{source, count}] (top 3 by count, descending), criticalEvents: [{timestamp, source, message}]}.",
    examples: [
      'analyzeLogs([{timestamp:1,level:"critical",source:"firewall",message:"breach"}]) => ...',
    ],
    constraints: ["topSources: top 3, sorted by count descending", "criticalEvents sorted by timestamp"],
    functionName: "analyzeLogs",
    starterCode: `function analyzeLogs(logs) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ timestamp: 1, level: "critical", source: "fw", message: "breach" }]], expected: { total: 1, bySeverity: { info: 0, warning: 0, error: 0, critical: 1 }, topSources: [{ source: "fw", count: 1 }], criticalEvents: [{ timestamp: 1, source: "fw", message: "breach" }] }, label: "Single critical" },
      { input: [[]], expected: { total: 0, bySeverity: { info: 0, warning: 0, error: 0, critical: 0 }, topSources: [], criticalEvents: [] }, label: "Empty logs" },
      { input: [[{ timestamp: 1, level: "info", source: "a", message: "x" }, { timestamp: 2, level: "info", source: "a", message: "y" }, { timestamp: 3, level: "warning", source: "b", message: "z" }]], expected: { total: 3, bySeverity: { info: 2, warning: 1, error: 0, critical: 0 }, topSources: [{ source: "a", count: 2 }, { source: "b", count: 1 }], criticalEvents: [] }, label: "Mixed levels" },
      { input: [[{ timestamp: 1, level: "info", source: "a", message: "1" }, { timestamp: 2, level: "info", source: "b", message: "2" }, { timestamp: 3, level: "info", source: "c", message: "3" }, { timestamp: 4, level: "info", source: "d", message: "4" }]], expected: { total: 4, bySeverity: { info: 4, warning: 0, error: 0, critical: 0 }, topSources: [{ source: "a", count: 1 }, { source: "b", count: 1 }, { source: "c", count: 1 }], criticalEvents: [] }, label: "Top 3 sources" },
      { input: [[{ timestamp: 3, level: "critical", source: "x", message: "b" }, { timestamp: 1, level: "critical", source: "x", message: "a" }]], expected: { total: 2, bySeverity: { info: 0, warning: 0, error: 0, critical: 2 }, topSources: [{ source: "x", count: 2 }], criticalEvents: [{ timestamp: 1, source: "x", message: "a" }, { timestamp: 3, source: "x", message: "b" }] }, label: "Critical sorted by timestamp" },
    ],
  },
  {
    id: "sec-side-channel",
    title: "Side Channel Attack Simulation",
    difficulty: "15-master-low",
    category: "Cybersecurity",
    description:
      "Simulate a timing side-channel attack. Given an 'oracle' function that compares a guess against a secret character-by-character (taking 1 time unit per matching prefix character before failing), and a charset, determine the secret. The function receives: secretLength, timingData (array of {guess: string, time: number}). Analyze the timing data to reconstruct the secret by finding which character at each position took the longest. Return the recovered secret.",
    examples: [
      'recoverSecret(3, [{guess:"aaa",time:0},{guess:"baa",time:0},{guess:"saa",time:1},{guess:"sea",time:2},{guess:"sec",time:3}]) => "sec"',
    ],
    constraints: ["Higher time = more matching prefix chars", "Find the guess with max time"],
    functionName: "recoverSecret",
    starterCode: `function recoverSecret(secretLength, timingData) {\n  // Your code here\n}`,
    testCases: [
      { input: [3, [{ guess: "aaa", time: 0 }, { guess: "saa", time: 1 }, { guess: "sea", time: 2 }, { guess: "sec", time: 3 }]], expected: "sec", label: "Recover 'sec'" },
      { input: [1, [{ guess: "a", time: 0 }, { guess: "b", time: 0 }, { guess: "x", time: 1 }]], expected: "x", label: "Single char" },
      { input: [2, [{ guess: "aa", time: 1 }, { guess: "ab", time: 2 }, { guess: "ba", time: 0 }]], expected: "ab", label: "Two chars" },
      { input: [0, []], expected: "", label: "Empty secret" },
      { input: [2, [{ guess: "hi", time: 2 }, { guess: "ha", time: 1 }, { guess: "xa", time: 0 }]], expected: "hi", label: "Recover 'hi'" },
    ],
  },
  {
    id: "sec-dns-rebinding",
    title: "DNS Rebinding Detection",
    difficulty: "16-master",
    category: "Cybersecurity",
    description:
      "Write a function that detects DNS rebinding attacks. Given a sequence of DNS resolution events {domain, ip, timestamp}, detect if any domain resolves to both a public IP and a private IP (10.x.x.x, 172.16-31.x.x, 192.168.x.x, 127.x.x.x) within a time window. Return array of suspicious domains sorted alphabetically.",
    examples: [
      'detectDNSRebinding([{domain:"evil.com",ip:"1.2.3.4",timestamp:1},{domain:"evil.com",ip:"192.168.1.1",timestamp:2}], 10) => ["evil.com"]',
    ],
    constraints: ["Private IP ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 127.0.0.0/8"],
    functionName: "detectDNSRebinding",
    starterCode: `function detectDNSRebinding(events, windowSeconds) {\n  // Your code here\n}`,
    testCases: [
      { input: [[{ domain: "evil.com", ip: "1.2.3.4", timestamp: 1 }, { domain: "evil.com", ip: "192.168.1.1", timestamp: 2 }], 10], expected: ["evil.com"], label: "Public then private" },
      { input: [[{ domain: "safe.com", ip: "8.8.8.8", timestamp: 1 }, { domain: "safe.com", ip: "8.8.4.4", timestamp: 2 }], 10], expected: [], label: "Both public" },
      { input: [[{ domain: "x.com", ip: "10.0.0.1", timestamp: 1 }, { domain: "x.com", ip: "10.0.0.2", timestamp: 2 }], 10], expected: [], label: "Both private" },
      { input: [[{ domain: "y.com", ip: "1.1.1.1", timestamp: 1 }, { domain: "y.com", ip: "127.0.0.1", timestamp: 2 }], 10], expected: ["y.com"], label: "Loopback rebinding" },
      { input: [[], 10], expected: [], label: "No events" },
    ],
  },
];
