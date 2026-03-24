import type { Challenge } from "./challenges";

export const devopsChallenges: Challenge[] = [
  // ══════════════════════════════════════════════════════════
  // LEVEL 1 – BEGINNER: File path manipulation basics
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-path-basename",
    title: "Extract Basename",
    difficulty: "1-beginner",
    category: "DevOps & Systems",
    description:
      "Given a file path string (using '/' separators), return the last component of the path (the file name). If the path ends with '/', return an empty string.",
    examples: [
      'basename("/usr/local/bin/node") => "node"',
      'basename("/home/user/") => ""',
      'basename("file.txt") => "file.txt"',
    ],
    constraints: ["Path uses '/' as separator", "Path is a non-empty string"],
    functionName: "basename",
    starterCode: `function basename(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/usr/local/bin/node"], expected: "node", label: 'basename("/usr/local/bin/node")' },
      { input: ["/home/user/"], expected: "", label: 'basename("/home/user/")' },
      { input: ["file.txt"], expected: "file.txt", label: 'basename("file.txt")' },
      { input: ["/a/b/c.js"], expected: "c.js", label: 'basename("/a/b/c.js")' },
      { input: ["/"], expected: "", label: 'basename("/")' },
    ],
  },
  {
    id: "devops-path-dirname",
    title: "Extract Directory Name",
    difficulty: "1-beginner",
    category: "DevOps & Systems",
    description:
      "Given a file path string, return the directory portion (everything before the last '/'). If there is no '/', return '.'.",
    examples: [
      'dirname("/usr/local/bin/node") => "/usr/local/bin"',
      'dirname("file.txt") => "."',
    ],
    constraints: ["Path uses '/' as separator"],
    functionName: "dirname",
    starterCode: `function dirname(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/usr/local/bin/node"], expected: "/usr/local/bin", label: 'dirname("/usr/local/bin/node")' },
      { input: ["file.txt"], expected: ".", label: 'dirname("file.txt")' },
      { input: ["/a/b/c.js"], expected: "/a/b", label: 'dirname("/a/b/c.js")' },
      { input: ["/root"], expected: "/", label: 'dirname("/root")' },
    ],
  },
  {
    id: "devops-path-extname",
    title: "Extract File Extension",
    difficulty: "1-beginner",
    category: "DevOps & Systems",
    description:
      "Given a filename or path, return the file extension including the dot. If there is no extension, return an empty string. Only consider the last dot in the basename.",
    examples: [
      'extname("index.html") => ".html"',
      'extname("archive.tar.gz") => ".gz"',
      'extname("Makefile") => ""',
    ],
    constraints: ["Path uses '/' as separator"],
    functionName: "extname",
    starterCode: `function extname(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["index.html"], expected: ".html", label: 'extname("index.html")' },
      { input: ["archive.tar.gz"], expected: ".gz", label: 'extname("archive.tar.gz")' },
      { input: ["Makefile"], expected: "", label: 'extname("Makefile")' },
      { input: ["/path/to/file.txt"], expected: ".txt", label: 'extname("/path/to/file.txt")' },
      { input: [".gitignore"], expected: "", label: 'extname(".gitignore")' },
    ],
  },
  {
    id: "devops-path-join",
    title: "Join Path Segments",
    difficulty: "1-beginner",
    category: "DevOps & Systems",
    description:
      "Given an array of path segments, join them with '/' separators. Collapse multiple consecutive '/' into one. Do NOT resolve '..' or '.'. Remove trailing slash unless the result is just '/'.",
    examples: [
      'joinPath(["usr", "local", "bin"]) => "usr/local/bin"',
      'joinPath(["/home", "/user"]) => "/home/user"',
    ],
    constraints: ["Segments are non-empty strings"],
    functionName: "joinPath",
    starterCode: `function joinPath(segments) {\n  // Your code here\n}`,
    testCases: [
      { input: [["usr", "local", "bin"]], expected: "usr/local/bin", label: 'joinPath(["usr","local","bin"])' },
      { input: [["/home", "/user"]], expected: "/home/user", label: 'joinPath(["/home","/user"])' },
      { input: [["/", "a", "b"]], expected: "/a/b", label: 'joinPath(["/","a","b"])' },
      { input: [["a/", "/b"]], expected: "a/b", label: 'joinPath(["a/","/b"])' },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 2 – NOVICE: File path manipulation advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-path-normalize",
    title: "Normalize Path",
    difficulty: "2-novice",
    category: "DevOps & Systems",
    description:
      "Given a Unix-style path, normalize it by resolving '.' (current dir) and '..' (parent dir), and collapsing multiple slashes. Preserve leading '/' for absolute paths.",
    examples: [
      'normalizePath("/a/b/../c") => "/a/c"',
      'normalizePath("/a/./b/../../c") => "/c"',
    ],
    constraints: ["Path uses '/' separator", "'..' at root stays at root"],
    functionName: "normalizePath",
    starterCode: `function normalizePath(path) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/a/b/../c"], expected: "/a/c", label: 'normalizePath("/a/b/../c")' },
      { input: ["/a/./b/../../c"], expected: "/c", label: 'normalizePath("/a/./b/../../c")' },
      { input: ["a/b/c"], expected: "a/b/c", label: 'normalizePath("a/b/c")' },
      { input: ["/a//b///c"], expected: "/a/b/c", label: 'normalizePath("/a//b///c")' },
      { input: ["/../a"], expected: "/a", label: 'normalizePath("/../a")' },
    ],
  },
  {
    id: "devops-path-relative",
    title: "Relative Path Between Two Paths",
    difficulty: "2-novice",
    category: "DevOps & Systems",
    description:
      "Given two absolute paths 'from' and 'to', return the relative path to get from 'from' to 'to'. Both paths are already normalized (no '..' or '.').",
    examples: [
      'relativePath("/a/b/c", "/a/d/e") => "../../d/e"',
      'relativePath("/a/b", "/a/b/c/d") => "c/d"',
    ],
    constraints: ["Both paths are absolute (start with '/')", "Paths are already normalized"],
    functionName: "relativePath",
    starterCode: `function relativePath(from, to) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/a/b/c", "/a/d/e"], expected: "../../d/e", label: 'relativePath("/a/b/c", "/a/d/e")' },
      { input: ["/a/b", "/a/b/c/d"], expected: "c/d", label: 'relativePath("/a/b", "/a/b/c/d")' },
      { input: ["/a/b/c", "/a/b/c"], expected: "", label: 'relativePath("/a/b/c", "/a/b/c")' },
      { input: ["/x/y", "/a/b"], expected: "../../a/b", label: 'relativePath("/x/y", "/a/b")' },
    ],
  },
  {
    id: "devops-path-resolve",
    title: "Resolve Path",
    difficulty: "2-novice",
    category: "DevOps & Systems",
    description:
      "Given a base absolute path and a possibly relative path, resolve the second path against the first. If the second path is absolute, return it (normalized). Otherwise combine them and normalize.",
    examples: [
      'resolvePath("/home/user", "docs/file.txt") => "/home/user/docs/file.txt"',
      'resolvePath("/home/user", "/etc/config") => "/etc/config"',
    ],
    constraints: ["Base path is absolute", "Result should be normalized"],
    functionName: "resolvePath",
    starterCode: `function resolvePath(base, target) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/home/user", "docs/file.txt"], expected: "/home/user/docs/file.txt", label: 'resolvePath("/home/user", "docs/file.txt")' },
      { input: ["/home/user", "/etc/config"], expected: "/etc/config", label: 'resolvePath("/home/user", "/etc/config")' },
      { input: ["/a/b/c", "../d"], expected: "/a/b/d", label: 'resolvePath("/a/b/c", "../d")' },
      { input: ["/a/b", "./c/d"], expected: "/a/b/c/d", label: 'resolvePath("/a/b", "./c/d")' },
    ],
  },
  {
    id: "devops-path-is-subpath",
    title: "Check If Subpath",
    difficulty: "2-novice",
    category: "DevOps & Systems",
    description:
      "Given two normalized absolute paths, return true if 'child' is a sub-path (descendant) of 'parent'. A path is NOT considered a subpath of itself.",
    examples: [
      'isSubpath("/home/user", "/home/user/docs") => true',
      'isSubpath("/home/user", "/home/username") => false',
    ],
    constraints: ["Both paths are absolute and normalized"],
    functionName: "isSubpath",
    starterCode: `function isSubpath(parent, child) {\n  // Your code here\n}`,
    testCases: [
      { input: ["/home/user", "/home/user/docs"], expected: true, label: 'isSubpath("/home/user", "/home/user/docs")' },
      { input: ["/home/user", "/home/username"], expected: false, label: 'isSubpath("/home/user", "/home/username")' },
      { input: ["/a", "/a/b/c"], expected: true, label: 'isSubpath("/a", "/a/b/c")' },
      { input: ["/a/b", "/a/b"], expected: false, label: 'isSubpath("/a/b", "/a/b") — same path' },
      { input: ["/", "/anything"], expected: true, label: 'isSubpath("/", "/anything")' },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 3 – BASIC: Glob patterns & gitignore
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-glob-simple",
    title: "Simple Glob Matcher",
    difficulty: "3-basic",
    category: "DevOps & Systems",
    description:
      "Implement a simple glob pattern matcher supporting '*' (matches any sequence of non-'/' chars) and '?' (matches exactly one non-'/' char). Return true if the filename matches the pattern.",
    examples: [
      'globMatch("*.txt", "hello.txt") => true',
      'globMatch("file?.js", "file1.js") => true',
      'globMatch("*.txt", "dir/hello.txt") => false',
    ],
    constraints: ["No '**' support needed", "'*' and '?' do not match '/'"],
    functionName: "globMatch",
    starterCode: `function globMatch(pattern, filename) {\n  // Your code here\n}`,
    testCases: [
      { input: ["*.txt", "hello.txt"], expected: true, label: 'globMatch("*.txt", "hello.txt")' },
      { input: ["file?.js", "file1.js"], expected: true, label: 'globMatch("file?.js", "file1.js")' },
      { input: ["*.txt", "dir/hello.txt"], expected: false, label: 'globMatch("*.txt", "dir/hello.txt")' },
      { input: ["test*", "testing"], expected: true, label: 'globMatch("test*", "testing")' },
      { input: ["a?c", "abc"], expected: true, label: 'globMatch("a?c", "abc")' },
      { input: ["a?c", "ac"], expected: false, label: 'globMatch("a?c", "ac")' },
    ],
  },
  {
    id: "devops-glob-doublestar",
    title: "Double-Star Glob Matcher",
    difficulty: "3-basic",
    category: "DevOps & Systems",
    description:
      "Extend glob matching to support '**' which matches any number of path segments (including zero). '*' matches within a single segment only. Return true if the filepath matches the pattern.",
    examples: [
      'globMatch2("**/*.js", "src/utils/helper.js") => true',
      'globMatch2("src/**", "src/a/b/c") => true',
    ],
    constraints: ["'**' matches zero or more directories", "'*' does not match '/'"],
    functionName: "globMatch2",
    starterCode: `function globMatch2(pattern, filepath) {\n  // Your code here\n}`,
    testCases: [
      { input: ["**/*.js", "src/utils/helper.js"], expected: true, label: 'globMatch2("**/*.js", "src/utils/helper.js")' },
      { input: ["**/*.js", "index.js"], expected: true, label: 'globMatch2("**/*.js", "index.js")' },
      { input: ["src/**", "src/a/b/c"], expected: true, label: 'globMatch2("src/**", "src/a/b/c")' },
      { input: ["src/**/*.ts", "src/lib/utils.ts"], expected: true, label: 'globMatch2("src/**/*.ts", "src/lib/utils.ts")' },
      { input: ["src/**/*.ts", "lib/utils.ts"], expected: false, label: 'globMatch2("src/**/*.ts", "lib/utils.ts")' },
    ],
  },
  {
    id: "devops-gitignore-check",
    title: "Gitignore Pattern Checker",
    difficulty: "3-basic",
    category: "DevOps & Systems",
    description:
      "Given an array of .gitignore patterns and a file path, return true if the file should be ignored. Support: simple names (match anywhere), patterns starting with '/' (root-relative), patterns ending with '/' (directories only — treat paths ending with '/' as dirs), negation with '!' prefix, and '*' wildcard.",
    examples: [
      'isIgnored(["node_modules", "*.log"], "node_modules/pkg/index.js") => true',
      'isIgnored(["*.log", "!important.log"], "important.log") => false',
    ],
    constraints: ["Patterns are processed in order", "Later patterns override earlier ones"],
    functionName: "isIgnored",
    starterCode: `function isIgnored(patterns, filepath) {\n  // Your code here\n}`,
    testCases: [
      { input: [["node_modules"], "node_modules/pkg/index.js"], expected: true, label: "node_modules match" },
      { input: [["*.log"], "error.log"], expected: true, label: "*.log matches error.log" },
      { input: [["*.log", "!important.log"], "important.log"], expected: false, label: "negation pattern" },
      { input: [["build/"], "build/"], expected: true, label: "directory pattern" },
      { input: [["build/"], "build.txt"], expected: false, label: "dir pattern does not match file" },
    ],
  },
  {
    id: "devops-gitignore-filter",
    title: "Filter Files by Gitignore",
    difficulty: "3-basic",
    category: "DevOps & Systems",
    description:
      "Given an array of .gitignore patterns and a list of file paths, return the paths that are NOT ignored. Support '*' wildcard matching (non-recursive). Patterns without '/' match the basename of any path.",
    examples: [
      'filterIgnored(["*.log", "dist"], ["src/app.ts", "error.log", "dist/bundle.js"]) => ["src/app.ts"]',
    ],
    constraints: ["Return files in original order"],
    functionName: "filterIgnored",
    starterCode: `function filterIgnored(patterns, files) {\n  // Your code here\n}`,
    testCases: [
      { input: [["*.log", "dist"], ["src/app.ts", "error.log", "dist/bundle.js"]], expected: ["src/app.ts"], label: "filter logs and dist" },
      { input: [["*.js"], ["a.ts", "b.js", "c.jsx"]], expected: ["a.ts", "c.jsx"], label: "filter .js files" },
      { input: [[], ["a.txt", "b.txt"]], expected: ["a.txt", "b.txt"], label: "no patterns" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 4 – EASY: Regex log parsing
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-parse-log-level",
    title: "Parse Log Level",
    difficulty: "4-easy",
    category: "DevOps & Systems",
    description:
      "Given a log line in the format '[LEVEL] message' or '[timestamp] [LEVEL] message', extract and return the log level as an uppercase string. Levels are: DEBUG, INFO, WARN, ERROR, FATAL.",
    examples: [
      'parseLogLevel("[ERROR] disk full") => "ERROR"',
      'parseLogLevel("[2024-01-01] [WARN] low memory") => "WARN"',
    ],
    constraints: ["Level is always one of: DEBUG, INFO, WARN, ERROR, FATAL"],
    functionName: "parseLogLevel",
    starterCode: `function parseLogLevel(line) {\n  // Your code here\n}`,
    testCases: [
      { input: ["[ERROR] disk full"], expected: "ERROR", label: "simple error" },
      { input: ["[2024-01-01] [WARN] low memory"], expected: "WARN", label: "with timestamp" },
      { input: ["[DEBUG] starting server"], expected: "DEBUG", label: "debug level" },
      { input: ["[2024-01-01T10:30:00Z] [INFO] request received"], expected: "INFO", label: "ISO timestamp + INFO" },
      { input: ["[FATAL] system crash"], expected: "FATAL", label: "fatal level" },
    ],
  },
  {
    id: "devops-parse-access-log",
    title: "Parse HTTP Access Log",
    difficulty: "4-easy",
    category: "DevOps & Systems",
    description:
      'Given an Apache/Nginx-style access log line, extract an object with: ip, method, path, status (number), and size (number). Format: \'IP - - [date] "METHOD PATH HTTP/ver" STATUS SIZE\'.',
    examples: [
      'parseAccessLog(\'192.168.1.1 - - [10/Oct/2024:13:55:36] "GET /api/users HTTP/1.1" 200 1234\') => {ip:"192.168.1.1", method:"GET", path:"/api/users", status:200, size:1234}',
    ],
    constraints: ["Return an object with the specified fields"],
    functionName: "parseAccessLog",
    starterCode: `function parseAccessLog(line) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ['192.168.1.1 - - [10/Oct/2024:13:55:36] "GET /api/users HTTP/1.1" 200 1234'],
        expected: { ip: "192.168.1.1", method: "GET", path: "/api/users", status: 200, size: 1234 },
        label: "GET request",
      },
      {
        input: ['10.0.0.5 - - [11/Oct/2024:08:00:00] "POST /login HTTP/1.1" 302 0'],
        expected: { ip: "10.0.0.5", method: "POST", path: "/login", status: 302, size: 0 },
        label: "POST redirect",
      },
      {
        input: ['172.16.0.1 - - [12/Oct/2024:12:00:00] "DELETE /api/item/5 HTTP/1.1" 404 52'],
        expected: { ip: "172.16.0.1", method: "DELETE", path: "/api/item/5", status: 404, size: 52 },
        label: "DELETE 404",
      },
    ],
  },
  {
    id: "devops-aggregate-log-levels",
    title: "Aggregate Log Levels",
    difficulty: "4-easy",
    category: "DevOps & Systems",
    description:
      "Given an array of log lines (format: '[LEVEL] message'), count the occurrences of each log level and return an object mapping level names to counts. Only count known levels: DEBUG, INFO, WARN, ERROR, FATAL.",
    examples: [
      'aggregateLogs(["[INFO] ok", "[ERROR] fail", "[INFO] done"]) => {DEBUG:0, INFO:2, WARN:0, ERROR:1, FATAL:0}',
    ],
    constraints: ["Always return all 5 level keys, defaulting to 0"],
    functionName: "aggregateLogs",
    starterCode: `function aggregateLogs(lines) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["[INFO] ok", "[ERROR] fail", "[INFO] done"]],
        expected: { DEBUG: 0, INFO: 2, WARN: 0, ERROR: 1, FATAL: 0 },
        label: "mixed levels",
      },
      {
        input: [[]],
        expected: { DEBUG: 0, INFO: 0, WARN: 0, ERROR: 0, FATAL: 0 },
        label: "empty input",
      },
      {
        input: [["[DEBUG] x", "[DEBUG] y", "[FATAL] z"]],
        expected: { DEBUG: 2, INFO: 0, WARN: 0, ERROR: 0, FATAL: 1 },
        label: "debug and fatal",
      },
    ],
  },
  {
    id: "devops-parse-key-value-log",
    title: "Parse Key-Value Log Format",
    difficulty: "4-easy",
    category: "DevOps & Systems",
    description:
      'Given a log line in key=value format (values may be quoted with double quotes if they contain spaces), parse it into an object. Example: \'level=INFO msg="request received" duration=45\'.',
    examples: [
      'parseKVLog(\'level=INFO msg="hello world" code=200\') => {level:"INFO", msg:"hello world", code:"200"}',
    ],
    constraints: ["All values are returned as strings", "Quoted values have quotes removed"],
    functionName: "parseKVLog",
    starterCode: `function parseKVLog(line) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ['level=INFO msg="hello world" code=200'],
        expected: { level: "INFO", msg: "hello world", code: "200" },
        label: "mixed quoted and unquoted",
      },
      {
        input: ["status=OK"],
        expected: { status: "OK" },
        label: "single pair",
      },
      {
        input: ['a=1 b="two three" c=4'],
        expected: { a: "1", b: "two three", c: "4" },
        label: "three pairs",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 5 – ELEMENTARY: Semver parsing
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-semver-parse",
    title: "Parse Semver String",
    difficulty: "5-elementary",
    category: "DevOps & Systems",
    description:
      "Parse a semantic version string (e.g., '1.2.3', '1.0.0-beta.1', '2.0.0+build.123') and return an object with: major, minor, patch (numbers), prerelease (string or null), build (string or null).",
    examples: [
      'parseSemver("1.2.3") => {major:1, minor:2, patch:3, prerelease:null, build:null}',
      'parseSemver("1.0.0-alpha+001") => {major:1, minor:0, patch:0, prerelease:"alpha", build:"001"}',
    ],
    constraints: ["Input is a valid semver string"],
    functionName: "parseSemver",
    starterCode: `function parseSemver(version) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1.2.3"], expected: { major: 1, minor: 2, patch: 3, prerelease: null, build: null }, label: "simple version" },
      { input: ["1.0.0-alpha+001"], expected: { major: 1, minor: 0, patch: 0, prerelease: "alpha", build: "001" }, label: "prerelease + build" },
      { input: ["0.0.1-beta.1"], expected: { major: 0, minor: 0, patch: 1, prerelease: "beta.1", build: null }, label: "prerelease only" },
      { input: ["10.20.30+build.456"], expected: { major: 10, minor: 20, patch: 30, prerelease: null, build: "build.456" }, label: "build metadata only" },
    ],
  },
  {
    id: "devops-semver-compare",
    title: "Compare Semver Versions",
    difficulty: "5-elementary",
    category: "DevOps & Systems",
    description:
      "Given two semver strings a and b (no prerelease/build), return -1 if a < b, 0 if a == b, 1 if a > b. Compare major, then minor, then patch.",
    examples: [
      'compareSemver("1.2.3", "1.2.4") => -1',
      'compareSemver("2.0.0", "1.9.9") => 1',
    ],
    constraints: ["No prerelease or build metadata"],
    functionName: "compareSemver",
    starterCode: `function compareSemver(a, b) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1.2.3", "1.2.4"], expected: -1, label: "patch diff" },
      { input: ["2.0.0", "1.9.9"], expected: 1, label: "major diff" },
      { input: ["1.0.0", "1.0.0"], expected: 0, label: "equal" },
      { input: ["1.1.0", "1.2.0"], expected: -1, label: "minor diff" },
      { input: ["0.9.9", "0.10.0"], expected: -1, label: "minor 9 vs 10" },
    ],
  },
  {
    id: "devops-semver-satisfies",
    title: "Semver Range Satisfies",
    difficulty: "5-elementary",
    category: "DevOps & Systems",
    description:
      "Given a semver version and a range specifier, return whether the version satisfies the range. Support: exact ('1.2.3'), caret ('^1.2.3' — same major, >= given), tilde ('~1.2.3' — same major.minor, >= given), '>=' and '<' comparisons.",
    examples: [
      'satisfies("1.5.0", "^1.2.3") => true',
      'satisfies("2.0.0", "^1.2.3") => false',
    ],
    constraints: ["No prerelease versions"],
    functionName: "satisfies",
    starterCode: `function satisfies(version, range) {\n  // Your code here\n}`,
    testCases: [
      { input: ["1.5.0", "^1.2.3"], expected: true, label: "caret satisfied" },
      { input: ["2.0.0", "^1.2.3"], expected: false, label: "caret major mismatch" },
      { input: ["1.2.5", "~1.2.3"], expected: true, label: "tilde satisfied" },
      { input: ["1.3.0", "~1.2.3"], expected: false, label: "tilde minor mismatch" },
      { input: ["1.2.3", "1.2.3"], expected: true, label: "exact match" },
      { input: ["2.0.0", ">=1.5.0"], expected: true, label: ">= satisfied" },
      { input: ["1.0.0", "<2.0.0"], expected: true, label: "< satisfied" },
    ],
  },
  {
    id: "devops-semver-max",
    title: "Maximum Satisfying Semver",
    difficulty: "5-elementary",
    category: "DevOps & Systems",
    description:
      "Given an array of semver version strings and a caret range ('^X.Y.Z'), return the highest version that satisfies the range. Return null if none satisfy it. Caret range means same major, >= specified version.",
    examples: [
      'maxSatisfying(["1.0.0","1.5.0","2.0.0"], "^1.2.0") => "1.5.0"',
    ],
    constraints: ["No prerelease versions"],
    functionName: "maxSatisfying",
    starterCode: `function maxSatisfying(versions, range) {\n  // Your code here\n}`,
    testCases: [
      { input: [["1.0.0", "1.5.0", "2.0.0"], "^1.2.0"], expected: "1.5.0", label: "pick highest in range" },
      { input: [["0.9.0", "0.10.0"], "^1.0.0"], expected: null, label: "none satisfy" },
      { input: [["1.2.0", "1.2.1", "1.3.0"], "^1.2.0"], expected: "1.3.0", label: "all satisfy" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 6 – INTERMEDIATE LOW: Dependency resolution
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-dep-topo-sort",
    title: "Topological Sort for Packages",
    difficulty: "6-intermediate-low",
    category: "DevOps & Systems",
    description:
      "Given a dependency graph as an object where keys are package names and values are arrays of their dependencies, return a valid installation order (topological sort). If there's a cycle, return null.",
    examples: [
      'topoSort({a:["b","c"], b:["c"], c:[]}) => ["c","b","a"]',
    ],
    constraints: ["Return null for cyclic dependencies", "Any valid topological order is accepted"],
    functionName: "topoSort",
    starterCode: `function topoSort(graph) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: ["b", "c"], b: ["c"], c: [] }], expected: ["c", "b", "a"], label: "linear chain" },
      { input: [{ x: [], y: ["x"], z: ["x"] }], expected: ["x", "y", "z"], label: "diamond" },
      { input: [{ a: ["b"], b: ["a"] }], expected: null, label: "cycle" },
      { input: [{ a: [] }], expected: ["a"], label: "single package" },
    ],
  },
  {
    id: "devops-dep-resolve",
    title: "Resolve All Dependencies",
    difficulty: "6-intermediate-low",
    category: "DevOps & Systems",
    description:
      "Given a dependency graph (object mapping package to its direct dependencies) and a target package name, return all transitive dependencies (including the target itself) in installation order. Return null if a cycle is detected.",
    examples: [
      'resolveDeps({a:["b"], b:["c"], c:[]}, "a") => ["c","b","a"]',
    ],
    constraints: ["Include the target package in the result"],
    functionName: "resolveDeps",
    starterCode: `function resolveDeps(graph, target) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: ["b"], b: ["c"], c: [] }, "a"], expected: ["c", "b", "a"], label: "full chain" },
      { input: [{ a: ["b", "c"], b: [], c: [] }, "a"], expected: ["b", "c", "a"], label: "multiple deps" },
      { input: [{ a: [] }, "a"], expected: ["a"], label: "no deps" },
      { input: [{ a: ["b"], b: ["a"] }, "a"], expected: null, label: "cycle detection" },
    ],
  },
  {
    id: "devops-dep-tree",
    title: "Build Dependency Tree",
    difficulty: "6-intermediate-low",
    category: "DevOps & Systems",
    description:
      "Given a flat dependency graph (package -> direct deps array), build a tree representation for a given root package. Return an object where each node has 'name' and 'children' (array of subtrees). Stop if a dependency has no entry in the graph (leaf with empty children).",
    examples: [
      'depTree({a:["b","c"], b:["c"], c:[]}, "a") => {name:"a", children:[{name:"b", children:[{name:"c", children:[]}]}, {name:"c", children:[]}]}',
    ],
    constraints: ["No cycle handling needed"],
    functionName: "depTree",
    starterCode: `function depTree(graph, root) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: ["b"], b: [], c: [] }, "a"],
        expected: { name: "a", children: [{ name: "b", children: [] }] },
        label: "simple tree",
      },
      {
        input: [{ x: [] }, "x"],
        expected: { name: "x", children: [] },
        label: "leaf node",
      },
    ],
  },
  {
    id: "devops-dep-find-circular",
    title: "Find Circular Dependencies",
    difficulty: "6-intermediate-low",
    category: "DevOps & Systems",
    description:
      "Given a dependency graph, find all packages that are part of any circular dependency. Return them as a sorted array. If no cycles exist, return an empty array.",
    examples: [
      'findCircular({a:["b"], b:["c"], c:["a"], d:[]}) => ["a","b","c"]',
    ],
    constraints: ["Return package names sorted alphabetically"],
    functionName: "findCircular",
    starterCode: `function findCircular(graph) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ a: ["b"], b: ["c"], c: ["a"], d: [] }], expected: ["a", "b", "c"], label: "triangle cycle" },
      { input: [{ a: ["b"], b: [], c: [] }], expected: [], label: "no cycles" },
      { input: [{ a: ["a"] }], expected: ["a"], label: "self-cycle" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 7 – INTERMEDIATE: Cron expression parser
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-cron-parse-field",
    title: "Parse Cron Field",
    difficulty: "7-intermediate",
    category: "DevOps & Systems",
    description:
      "Parse a single cron field and return an array of all matching integer values. Support: '*' (all values in range), specific numbers, comma-separated lists, ranges with '-', and step values with '/'. Given min and max for the field range.",
    examples: [
      'parseCronField("*/5", 0, 59) => [0,5,10,15,20,25,30,35,40,45,50,55]',
      'parseCronField("1,3,5", 0, 6) => [1,3,5]',
    ],
    constraints: ["min <= max", "Values are inclusive"],
    functionName: "parseCronField",
    starterCode: `function parseCronField(field, min, max) {\n  // Your code here\n}`,
    testCases: [
      { input: ["*/15", 0, 59], expected: [0, 15, 30, 45], label: "*/15 minutes" },
      { input: ["1,3,5", 0, 6], expected: [1, 3, 5], label: "comma list" },
      { input: ["1-5", 0, 9], expected: [1, 2, 3, 4, 5], label: "range" },
      { input: ["*", 1, 5], expected: [1, 2, 3, 4, 5], label: "wildcard" },
      { input: ["1-10/3", 0, 59], expected: [1, 4, 7, 10], label: "range with step" },
    ],
  },
  {
    id: "devops-cron-describe",
    title: "Describe Cron Expression",
    difficulty: "7-intermediate",
    category: "DevOps & Systems",
    description:
      "Given a 5-field cron expression (minute hour day-of-month month day-of-week), return a human-readable description. Use simple English. Fields: minute(0-59), hour(0-23), day(1-31), month(1-12), weekday(0-6, 0=Sun).",
    examples: [
      'describeCron("0 9 * * 1") => "At 09:00 on Monday"',
      'describeCron("*/5 * * * *") => "Every 5 minutes"',
    ],
    constraints: ["Only handle basic patterns: *, specific numbers, */N"],
    functionName: "describeCron",
    starterCode: `function describeCron(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["0 9 * * 1"], expected: "At 09:00 on Monday", label: "weekly on Monday" },
      { input: ["*/5 * * * *"], expected: "Every 5 minutes", label: "every 5 min" },
      { input: ["0 0 * * *"], expected: "At 00:00 every day", label: "midnight daily" },
      { input: ["30 14 1 * *"], expected: "At 14:30 on day 1 of every month", label: "monthly" },
    ],
  },
  {
    id: "devops-cron-next-run",
    title: "Cron Next Run Time",
    difficulty: "7-intermediate",
    category: "DevOps & Systems",
    description:
      "Given a simplified cron expression with only minute and hour fields (both can be '*' or a number), and a current time as [hour, minute], return the next matching [hour, minute]. If it's already matching, return the next occurrence (not current). Times wrap around at 24:00.",
    examples: [
      'cronNextRun("30 9", [8, 0]) => [9, 30]',
      'cronNextRun("0 *", [14, 30]) => [15, 0]',
    ],
    constraints: ["Return [hour, minute]"],
    functionName: "cronNextRun",
    starterCode: `function cronNextRun(cron, currentTime) {\n  // Your code here\n}`,
    testCases: [
      { input: ["30 9", [8, 0]], expected: [9, 30], label: "before target time" },
      { input: ["0 *", [14, 30]], expected: [15, 0], label: "next hour :00" },
      { input: ["30 9", [9, 30]], expected: [9, 30], label: "exact match wraps to next day same time" },
      { input: ["0 0", [23, 59]], expected: [0, 0], label: "wrap to midnight" },
    ],
  },
  {
    id: "devops-rate-limiter",
    title: "Rate Limiter",
    difficulty: "7-intermediate",
    category: "DevOps & Systems",
    description:
      "Implement a token-bucket rate limiter. Given an array of request events [{id, timestamp}] and config {maxTokens, refillRate (tokens/sec), windowSize (in seconds)}, return an array of booleans indicating whether each request is allowed. Each unique id has its own bucket, starting full.",
    examples: [
      'rateLimiter([{id:"a",timestamp:0},{id:"a",timestamp:0},{id:"a",timestamp:0}], {maxTokens:2, refillRate:1, windowSize:1}) => [true, true, false]',
    ],
    constraints: ["Timestamps are in seconds, non-decreasing"],
    functionName: "rateLimiter",
    starterCode: `function rateLimiter(events, config) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ id: "a", timestamp: 0 }, { id: "a", timestamp: 0 }, { id: "a", timestamp: 0 }],
          { maxTokens: 2, refillRate: 1, windowSize: 1 },
        ],
        expected: [true, true, false],
        label: "burst then deny",
      },
      {
        input: [
          [{ id: "a", timestamp: 0 }, { id: "a", timestamp: 2 }],
          { maxTokens: 1, refillRate: 1, windowSize: 1 },
        ],
        expected: [true, true],
        label: "refill after wait",
      },
      {
        input: [
          [{ id: "a", timestamp: 0 }, { id: "b", timestamp: 0 }],
          { maxTokens: 1, refillRate: 1, windowSize: 1 },
        ],
        expected: [true, true],
        label: "different ids",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 8 – INTERMEDIATE HIGH: Circuit breaker
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-circuit-breaker",
    title: "Circuit Breaker Simulation",
    difficulty: "8-intermediate-high",
    category: "DevOps & Systems",
    description:
      "Simulate a circuit breaker. Given an array of call results ('success' or 'failure') and config {failureThreshold, successThreshold, timeout}, return an array of states after each call. States: 'CLOSED' (normal), 'OPEN' (blocking), 'HALF_OPEN' (testing). Start CLOSED. After failureThreshold consecutive failures, go OPEN. After timeout calls in OPEN, go HALF_OPEN. In HALF_OPEN, successThreshold consecutive successes go CLOSED, any failure goes OPEN.",
    examples: [
      'circuitBreaker(["failure","failure","failure","success"], {failureThreshold:3, successThreshold:1, timeout:0}) => ["CLOSED","CLOSED","OPEN","HALF_OPEN"]',
    ],
    constraints: ["timeout is in number of skipped calls while OPEN"],
    functionName: "circuitBreaker",
    starterCode: `function circuitBreaker(calls, config) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          ["failure", "failure", "failure"],
          { failureThreshold: 3, successThreshold: 1, timeout: 0 },
        ],
        expected: ["CLOSED", "CLOSED", "OPEN"],
        label: "trips open on threshold",
      },
      {
        input: [
          ["failure", "failure", "failure", "success"],
          { failureThreshold: 3, successThreshold: 1, timeout: 0 },
        ],
        expected: ["CLOSED", "CLOSED", "OPEN", "CLOSED"],
        label: "recovers to closed",
      },
      {
        input: [
          ["success", "success", "failure", "success"],
          { failureThreshold: 1, successThreshold: 1, timeout: 0 },
        ],
        expected: ["CLOSED", "CLOSED", "OPEN", "CLOSED"],
        label: "low threshold",
      },
    ],
  },
  {
    id: "devops-retry-backoff",
    title: "Retry with Exponential Backoff",
    difficulty: "8-intermediate-high",
    category: "DevOps & Systems",
    description:
      "Given an array of attempt results (true=success, false=failure), compute the delay before each attempt using exponential backoff. Return an array of delays in ms. First attempt has delay 0. Subsequent delays: baseDelay * 2^(attempt-1), capped at maxDelay. Stop after first success or maxRetries.",
    examples: [
      'retryDelays([false, false, true], {baseDelay:100, maxDelay:1000, maxRetries:5}) => [0, 100, 200]',
    ],
    constraints: ["Return array of delays, one per attempt"],
    functionName: "retryDelays",
    starterCode: `function retryDelays(results, config) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[false, false, true], { baseDelay: 100, maxDelay: 1000, maxRetries: 5 }],
        expected: [0, 100, 200],
        label: "succeed on 3rd try",
      },
      {
        input: [[true], { baseDelay: 100, maxDelay: 1000, maxRetries: 3 }],
        expected: [0],
        label: "immediate success",
      },
      {
        input: [[false, false, false, false], { baseDelay: 100, maxDelay: 300, maxRetries: 4 }],
        expected: [0, 100, 200, 300],
        label: "capped at maxDelay",
      },
    ],
  },
  {
    id: "devops-health-check",
    title: "Service Health Check Evaluator",
    difficulty: "8-intermediate-high",
    category: "DevOps & Systems",
    description:
      "Given a service dependency tree (object where keys are service names and values are {status: 'up'|'down', deps: string[]}), determine the effective health of each service. A service is 'degraded' if any transitive dependency is down. A service is 'down' if it is down itself. Return an object mapping each service to 'up', 'degraded', or 'down'.",
    examples: [
      'healthCheck({api:{status:"up",deps:["db"]}, db:{status:"down",deps:[]}}) => {api:"degraded", db:"down"}',
    ],
    constraints: ["No cycles in dependency tree"],
    functionName: "healthCheck",
    starterCode: `function healthCheck(services) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ api: { status: "up", deps: ["db"] }, db: { status: "down", deps: [] } }],
        expected: { api: "degraded", db: "down" },
        label: "dep is down",
      },
      {
        input: [{ web: { status: "up", deps: [] }, api: { status: "up", deps: [] } }],
        expected: { web: "up", api: "up" },
        label: "all healthy",
      },
      {
        input: [{ a: { status: "up", deps: ["b"] }, b: { status: "up", deps: ["c"] }, c: { status: "down", deps: [] } }],
        expected: { a: "degraded", b: "degraded", c: "down" },
        label: "transitive degradation",
      },
    ],
  },
  {
    id: "devops-load-balancer",
    title: "Round-Robin Load Balancer",
    difficulty: "8-intermediate-high",
    category: "DevOps & Systems",
    description:
      "Implement a weighted round-robin load balancer. Given an array of servers [{name, weight}] and a number of requests n, return an array of server names showing where each request is routed. Servers with higher weight get proportionally more requests in each round.",
    examples: [
      'roundRobin([{name:"A",weight:2},{name:"B",weight:1}], 6) => ["A","A","B","A","A","B"]',
    ],
    constraints: ["Weights are positive integers"],
    functionName: "roundRobin",
    starterCode: `function roundRobin(servers, n) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "A", weight: 2 }, { name: "B", weight: 1 }], 6],
        expected: ["A", "A", "B", "A", "A", "B"],
        label: "2:1 weight ratio",
      },
      {
        input: [[{ name: "X", weight: 1 }, { name: "Y", weight: 1 }], 4],
        expected: ["X", "Y", "X", "Y"],
        label: "equal weights",
      },
      {
        input: [[{ name: "S", weight: 3 }], 3],
        expected: ["S", "S", "S"],
        label: "single server",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 9 – ADVANCED LOW: Docker layer system
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-docker-layer-hash",
    title: "Docker Layer Hash",
    difficulty: "9-advanced-low",
    category: "DevOps & Systems",
    description:
      "Given an array of file operations [{op: 'ADD'|'REMOVE', path: string, content?: string}] representing a Docker layer, compute a deterministic layer 'hash' by concatenating all operations in order as 'OP:path:content' (or 'OP:path' for REMOVE), joined by '|'. Return the resulting string.",
    examples: [
      'layerHash([{op:"ADD",path:"/a",content:"x"},{op:"REMOVE",path:"/b"}]) => "ADD:/a:x|REMOVE:/b"',
    ],
    constraints: ["Operations are processed in order"],
    functionName: "layerHash",
    starterCode: `function layerHash(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "ADD", path: "/a", content: "x" }, { op: "REMOVE", path: "/b" }]],
        expected: "ADD:/a:x|REMOVE:/b",
        label: "add and remove",
      },
      {
        input: [[{ op: "ADD", path: "/file", content: "hello" }]],
        expected: "ADD:/file:hello",
        label: "single add",
      },
      { input: [[]], expected: "", label: "empty layer" },
    ],
  },
  {
    id: "devops-docker-layer-merge",
    title: "Merge Docker Layers",
    difficulty: "9-advanced-low",
    category: "DevOps & Systems",
    description:
      "Given an array of layers, where each layer is an array of file operations [{op:'ADD'|'REMOVE', path:string, content?:string}], merge them into a final filesystem state. Return an object mapping path to content. ADD creates/overwrites files, REMOVE deletes them. Layers are applied in order.",
    examples: [
      'mergeLayers([[{op:"ADD",path:"/a",content:"1"}],[{op:"ADD",path:"/b",content:"2"},{op:"REMOVE",path:"/a"}]]) => {"/b":"2"}',
    ],
    constraints: ["Later layers override earlier ones"],
    functionName: "mergeLayers",
    starterCode: `function mergeLayers(layers) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[{ op: "ADD", path: "/a", content: "1" }], [{ op: "ADD", path: "/b", content: "2" }, { op: "REMOVE", path: "/a" }]]],
        expected: { "/b": "2" },
        label: "add then remove",
      },
      {
        input: [[[{ op: "ADD", path: "/x", content: "old" }], [{ op: "ADD", path: "/x", content: "new" }]]],
        expected: { "/x": "new" },
        label: "overwrite",
      },
      {
        input: [[]],
        expected: {},
        label: "no layers",
      },
    ],
  },
  {
    id: "devops-dockerfile-parse",
    title: "Parse Dockerfile Instructions",
    difficulty: "9-advanced-low",
    category: "DevOps & Systems",
    description:
      "Given a Dockerfile as a string, parse it into an array of instruction objects {instruction, args}. Skip empty lines and comments (lines starting with '#'). Handle line continuations (lines ending with '\\').",
    examples: [
      'parseDockerfile("FROM node:18\\nRUN npm install") => [{instruction:"FROM",args:"node:18"},{instruction:"RUN",args:"npm install"}]',
    ],
    constraints: ["Instructions are uppercase keywords at start of line"],
    functionName: "parseDockerfile",
    starterCode: `function parseDockerfile(content) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["FROM node:18\nRUN npm install"],
        expected: [{ instruction: "FROM", args: "node:18" }, { instruction: "RUN", args: "npm install" }],
        label: "basic Dockerfile",
      },
      {
        input: ["# comment\nFROM alpine\n\nCOPY . /app"],
        expected: [{ instruction: "FROM", args: "alpine" }, { instruction: "COPY", args: ". /app" }],
        label: "with comments and blanks",
      },
      {
        input: ["RUN apt-get update \\\n  && apt-get install -y curl"],
        expected: [{ instruction: "RUN", args: "apt-get update   && apt-get install -y curl" }],
        label: "line continuation",
      },
    ],
  },
  {
    id: "devops-docker-layer-cache",
    title: "Docker Layer Cache Simulation",
    difficulty: "9-advanced-low",
    category: "DevOps & Systems",
    description:
      "Given two arrays of Dockerfile instructions (old and new builds), determine which layers can be cached. A layer is cached if it and ALL previous layers have the same instruction and args as the old build. Return an array of booleans (one per new instruction) indicating cache hits.",
    examples: [
      'layerCache([{i:"FROM",a:"node"},{i:"RUN",a:"npm i"}], [{i:"FROM",a:"node"},{i:"RUN",a:"npm i"},{i:"COPY",a:". ."}]) => [true, true, false]',
    ],
    constraints: ["Cache breaks at first mismatch"],
    functionName: "layerCache",
    starterCode: `function layerCache(oldBuild, newBuild) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ i: "FROM", a: "node" }, { i: "RUN", a: "npm i" }],
          [{ i: "FROM", a: "node" }, { i: "RUN", a: "npm i" }, { i: "COPY", a: ". ." }],
        ],
        expected: [true, true, false],
        label: "partial cache",
      },
      {
        input: [
          [{ i: "FROM", a: "node" }],
          [{ i: "FROM", a: "alpine" }],
        ],
        expected: [false],
        label: "no cache",
      },
      {
        input: [
          [{ i: "FROM", a: "node" }, { i: "RUN", a: "x" }],
          [{ i: "FROM", a: "node" }, { i: "RUN", a: "x" }],
        ],
        expected: [true, true],
        label: "full cache",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 10 – ADVANCED: Docker advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-docker-multistage",
    title: "Multi-Stage Build Resolver",
    difficulty: "10-advanced",
    category: "DevOps & Systems",
    description:
      "Given a multi-stage Dockerfile as an array of stages [{name, instructions: [{instruction, args}]}], and a target stage name, determine which stages are actually needed (the target and any stages it copies from via 'COPY --from=stageName'). Return the needed stage names in build order.",
    examples: [
      'resolveStages([{name:"build",instructions:[{instruction:"FROM",args:"node"}]},{name:"prod",instructions:[{instruction:"COPY",args:"--from=build /app /app"}]}], "prod") => ["build","prod"]',
    ],
    constraints: ["Stages are in order; COPY --from references earlier stages"],
    functionName: "resolveStages",
    starterCode: `function resolveStages(stages, target) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [
            { name: "build", instructions: [{ instruction: "FROM", args: "node" }] },
            { name: "prod", instructions: [{ instruction: "COPY", args: "--from=build /app /app" }] },
          ],
          "prod",
        ],
        expected: ["build", "prod"],
        label: "two stages",
      },
      {
        input: [
          [
            { name: "a", instructions: [] },
            { name: "b", instructions: [{ instruction: "COPY", args: "--from=a /x /x" }] },
            { name: "c", instructions: [] },
          ],
          "b",
        ],
        expected: ["a", "b"],
        label: "skip unused stage",
      },
    ],
  },
  {
    id: "devops-docker-image-size",
    title: "Estimate Docker Image Size",
    difficulty: "10-advanced",
    category: "DevOps & Systems",
    description:
      "Given layers as arrays of file operations [{op:'ADD'|'REMOVE', path, size?:number}], estimate the final image size in bytes. ADD contributes its size, REMOVE reduces by removing previously added file sizes. Each layer is applied in order. Return total bytes of files in final state.",
    examples: [
      'imageSize([[{op:"ADD",path:"/a",size:100}],[{op:"ADD",path:"/b",size:50},{op:"REMOVE",path:"/a"}]]) => 50',
    ],
    constraints: ["Size is always positive for ADD"],
    functionName: "imageSize",
    starterCode: `function imageSize(layers) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[[{ op: "ADD", path: "/a", size: 100 }], [{ op: "ADD", path: "/b", size: 50 }, { op: "REMOVE", path: "/a" }]]],
        expected: 50,
        label: "add and remove",
      },
      {
        input: [[[{ op: "ADD", path: "/a", size: 100 }], [{ op: "ADD", path: "/a", size: 200 }]]],
        expected: 200,
        label: "overwrite",
      },
      { input: [[]], expected: 0, label: "empty" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 11 – ADVANCED HIGH: Config parsing (YAML/JSON/TOML)
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-parse-ini",
    title: "Parse INI Config",
    difficulty: "11-advanced-high",
    category: "DevOps & Systems",
    description:
      "Parse an INI-format config string into a nested object. Sections are defined by [section] headers. Keys before any section go under a '__global__' key. Support 'key = value' format. Ignore empty lines and comments (lines starting with '#' or ';').",
    examples: [
      'parseINI("[db]\\nhost = localhost\\nport = 5432") => {__global__:{}, db:{host:"localhost", port:"5432"}}',
    ],
    constraints: ["All values are strings", "Trim whitespace around keys and values"],
    functionName: "parseINI",
    starterCode: `function parseINI(content) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["[db]\nhost = localhost\nport = 5432"],
        expected: { __global__: {}, db: { host: "localhost", port: "5432" } },
        label: "simple section",
      },
      {
        input: ["key = value\n[section]\na = b"],
        expected: { __global__: { key: "value" }, section: { a: "b" } },
        label: "global key",
      },
      {
        input: ["# comment\n[app]\n; another comment\nname = test"],
        expected: { __global__: {}, app: { name: "test" } },
        label: "with comments",
      },
    ],
  },
  {
    id: "devops-env-expand",
    title: "Environment Variable Expansion",
    difficulty: "11-advanced-high",
    category: "DevOps & Systems",
    description:
      "Given a string and an object of environment variables, expand all occurrences of $VAR and ${VAR} with their values. If a variable is not found, replace with empty string. Support escaped dollar signs '\\$' (leave as literal '$').",
    examples: [
      'expandEnv("Hello $NAME", {NAME:"World"}) => "Hello World"',
      'expandEnv("${HOME}/bin", {HOME:"/usr"}) => "/usr/bin"',
    ],
    constraints: ["Variable names are alphanumeric plus underscore"],
    functionName: "expandEnv",
    starterCode: `function expandEnv(str, env) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello $NAME", { NAME: "World" }], expected: "Hello World", label: "simple $VAR" },
      { input: ["${HOME}/bin", { HOME: "/usr" }], expected: "/usr/bin", label: "${VAR} syntax" },
      { input: ["$MISSING value", {}], expected: " value", label: "missing var" },
      { input: ["\\$HOME", { HOME: "/usr" }], expected: "$HOME", label: "escaped dollar" },
      { input: ["$A$B", { A: "1", B: "2" }], expected: "12", label: "adjacent vars" },
    ],
  },
  {
    id: "devops-config-merge",
    title: "Deep Config Merge",
    difficulty: "11-advanced-high",
    category: "DevOps & Systems",
    description:
      "Implement a deep merge for configuration objects. Given a base config and an override config, merge them recursively. For objects, merge keys. For arrays and primitives, the override replaces the base. Return the merged object.",
    examples: [
      'configMerge({a:{b:1,c:2}}, {a:{b:10,d:3}}) => {a:{b:10,c:2,d:3}}',
    ],
    constraints: ["Only plain objects are merged deeply", "Arrays are replaced, not concatenated"],
    functionName: "configMerge",
    starterCode: `function configMerge(base, override) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: { b: 1, c: 2 } }, { a: { b: 10, d: 3 } }],
        expected: { a: { b: 10, c: 2, d: 3 } },
        label: "deep merge objects",
      },
      {
        input: [{ x: [1, 2] }, { x: [3] }],
        expected: { x: [3] },
        label: "arrays replaced",
      },
      {
        input: [{ a: 1 }, { b: 2 }],
        expected: { a: 1, b: 2 },
        label: "disjoint keys",
      },
      {
        input: [{ a: { b: { c: 1 } } }, { a: { b: { d: 2 } } }],
        expected: { a: { b: { c: 1, d: 2 } } },
        label: "triple nested",
      },
    ],
  },
  {
    id: "devops-dotenv-parse",
    title: "Parse .env File",
    difficulty: "11-advanced-high",
    category: "DevOps & Systems",
    description:
      "Parse a .env file content string into an object. Support KEY=VALUE, KEY=\"quoted value\" (remove quotes), KEY='single quoted', and # comments. Ignore empty lines. Handle inline comments after unquoted values (separated by ' #').",
    examples: [
      'parseDotenv("DB_HOST=localhost\\nDB_PORT=5432 # default port") => {DB_HOST:"localhost", DB_PORT:"5432"}',
    ],
    constraints: ["Keys are uppercase alphanumeric with underscores"],
    functionName: "parseDotenv",
    starterCode: `function parseDotenv(content) {\n  // Your code here\n}`,
    testCases: [
      {
        input: ["DB_HOST=localhost\nDB_PORT=5432"],
        expected: { DB_HOST: "localhost", DB_PORT: "5432" },
        label: "simple pairs",
      },
      {
        input: ['KEY="hello world"'],
        expected: { KEY: "hello world" },
        label: "double quoted",
      },
      {
        input: ["A=1 # comment\n# full comment\nB=2"],
        expected: { A: "1", B: "2" },
        label: "with comments",
      },
      {
        input: ["SINGLE='value'"],
        expected: { SINGLE: "value" },
        label: "single quoted",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 12 – EXPERT LOW: Config advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-json-pointer",
    title: "JSON Pointer Access",
    difficulty: "12-expert-low",
    category: "DevOps & Systems",
    description:
      "Implement JSON Pointer (RFC 6901) access. Given a JSON object and a pointer string (e.g., '/foo/bar/0'), return the value at that path. '/' separates path segments. Empty pointer '' returns the whole object. Array indices are numeric segments. Return undefined if path doesn't exist.",
    examples: [
      'jsonPointer({foo:{bar:[1,2,3]}}, "/foo/bar/1") => 2',
    ],
    constraints: ["Handle both object keys and array indices", "'~0' decodes to '~', '~1' decodes to '/'"],
    functionName: "jsonPointer",
    starterCode: `function jsonPointer(obj, pointer) {\n  // Your code here\n}`,
    testCases: [
      { input: [{ foo: { bar: [1, 2, 3] } }, "/foo/bar/1"], expected: 2, label: "nested array access" },
      { input: [{ a: 1 }, ""], expected: { a: 1 }, label: "empty pointer" },
      { input: [{ a: { b: "c" } }, "/a/b"], expected: "c", label: "nested object" },
      { input: [{ a: 1 }, "/b"], expected: undefined, label: "missing key" },
    ],
  },
  {
    id: "devops-json-patch",
    title: "JSON Patch Apply",
    difficulty: "12-expert-low",
    category: "DevOps & Systems",
    description:
      "Apply JSON Patch (RFC 6902) operations to an object. Support operations: 'add', 'remove', 'replace'. Each op has {op, path, value?}. Path uses JSON Pointer format ('/a/b'). Return the modified object (can mutate input).",
    examples: [
      'jsonPatch({a:1}, [{op:"add",path:"/b",value:2}]) => {a:1, b:2}',
    ],
    constraints: ["Paths use '/' separator", "Operations applied in order"],
    functionName: "jsonPatch",
    starterCode: `function jsonPatch(obj, patches) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: 1 }, [{ op: "add", path: "/b", value: 2 }]],
        expected: { a: 1, b: 2 },
        label: "add field",
      },
      {
        input: [{ a: 1, b: 2 }, [{ op: "remove", path: "/b" }]],
        expected: { a: 1 },
        label: "remove field",
      },
      {
        input: [{ a: 1 }, [{ op: "replace", path: "/a", value: 99 }]],
        expected: { a: 99 },
        label: "replace field",
      },
      {
        input: [{ a: { b: 1 } }, [{ op: "add", path: "/a/c", value: 2 }]],
        expected: { a: { b: 1, c: 2 } },
        label: "nested add",
      },
    ],
  },
  {
    id: "devops-config-validate",
    title: "Config Schema Validator",
    difficulty: "12-expert-low",
    category: "DevOps & Systems",
    description:
      "Given a config object and a schema definition, validate the config. Schema format: {type:'string'|'number'|'boolean'|'object', required?:boolean, properties?:{...schemas}, items?:schema}. Return an array of error strings describing any mismatches. Return empty array if valid.",
    examples: [
      'validateConfig({port:"abc"}, {type:"object",properties:{port:{type:"number",required:true}}}) => ["port: expected number, got string"]',
    ],
    constraints: ["Check type mismatches and missing required fields"],
    functionName: "validateConfig",
    starterCode: `function validateConfig(config, schema) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ port: "abc" }, { type: "object", properties: { port: { type: "number", required: true } } }],
        expected: ["port: expected number, got string"],
        label: "type mismatch",
      },
      {
        input: [{}, { type: "object", properties: { name: { type: "string", required: true } } }],
        expected: ["name: required field missing"],
        label: "missing required",
      },
      {
        input: [{ a: 1 }, { type: "object", properties: { a: { type: "number" } } }],
        expected: [],
        label: "valid config",
      },
    ],
  },
  {
    id: "devops-template-engine",
    title: "Simple Template Engine",
    difficulty: "12-expert-low",
    category: "DevOps & Systems",
    description:
      "Implement a minimal template engine. Given a template string and a data object, replace {{variable}} placeholders with values from data. Support dot notation for nested access ({{a.b.c}}). Missing values become empty string.",
    examples: [
      'render("Hello {{name}}!", {name:"World"}) => "Hello World!"',
      'render("{{user.name}}", {user:{name:"Alice"}}) => "Alice"',
    ],
    constraints: ["Only {{...}} delimiters", "Dot notation for nesting"],
    functionName: "render",
    starterCode: `function render(template, data) {\n  // Your code here\n}`,
    testCases: [
      { input: ["Hello {{name}}!", { name: "World" }], expected: "Hello World!", label: "simple replacement" },
      { input: ["{{user.name}}", { user: { name: "Alice" } }], expected: "Alice", label: "dot notation" },
      { input: ["{{missing}}", {}], expected: "", label: "missing key" },
      { input: ["{{a}} and {{b}}", { a: "1", b: "2" }], expected: "1 and 2", label: "multiple placeholders" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 13 – EXPERT: Process scheduler (FCFS, SJF)
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-scheduler-fcfs",
    title: "FCFS Process Scheduler",
    difficulty: "13-expert",
    category: "DevOps & Systems",
    description:
      "Simulate a First-Come-First-Served (FCFS) CPU scheduler. Given an array of processes [{name, arrival, burst}], return the execution order as an array of {name, start, end} objects. Processes are scheduled in arrival order. If CPU is idle, skip to next arrival.",
    examples: [
      'fcfs([{name:"P1",arrival:0,burst:3},{name:"P2",arrival:1,burst:2}]) => [{name:"P1",start:0,end:3},{name:"P2",start:3,end:5}]',
    ],
    constraints: ["Processes sorted by arrival time, then by order given"],
    functionName: "fcfs",
    starterCode: `function fcfs(processes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 3 }, { name: "P2", arrival: 1, burst: 2 }]],
        expected: [{ name: "P1", start: 0, end: 3 }, { name: "P2", start: 3, end: 5 }],
        label: "basic FCFS",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 2 }, { name: "B", arrival: 5, burst: 3 }]],
        expected: [{ name: "A", start: 0, end: 2 }, { name: "B", start: 5, end: 8 }],
        label: "idle gap",
      },
    ],
  },
  {
    id: "devops-scheduler-sjf",
    title: "SJF Process Scheduler",
    difficulty: "13-expert",
    category: "DevOps & Systems",
    description:
      "Simulate a non-preemptive Shortest Job First (SJF) CPU scheduler. When the CPU becomes available, pick the process with the shortest burst time among those that have arrived. Return the execution order as [{name, start, end}].",
    examples: [
      'sjf([{name:"P1",arrival:0,burst:6},{name:"P2",arrival:1,burst:2},{name:"P3",arrival:2,burst:1}]) — P1 runs first (only one at t=0), then P3 (burst 1), then P2 (burst 2)',
    ],
    constraints: ["Non-preemptive: once a process starts, it runs to completion"],
    functionName: "sjf",
    starterCode: `function sjf(processes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 6 }, { name: "P2", arrival: 1, burst: 2 }, { name: "P3", arrival: 2, burst: 1 }]],
        expected: [
          { name: "P1", start: 0, end: 6 },
          { name: "P3", start: 6, end: 7 },
          { name: "P2", start: 7, end: 9 },
        ],
        label: "shortest first after P1",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 1 }, { name: "B", arrival: 0, burst: 3 }, { name: "C", arrival: 0, burst: 2 }]],
        expected: [
          { name: "A", start: 0, end: 1 },
          { name: "C", start: 1, end: 3 },
          { name: "B", start: 3, end: 6 },
        ],
        label: "all arrive at 0",
      },
    ],
  },
  {
    id: "devops-scheduler-rr",
    title: "Round-Robin Process Scheduler",
    difficulty: "13-expert",
    category: "DevOps & Systems",
    description:
      "Simulate a Round-Robin CPU scheduler with a given time quantum. Processes are placed in a queue in arrival order. Each gets at most 'quantum' time units before being preempted. Return an array of execution slices [{name, start, end}].",
    examples: [
      'roundRobinScheduler([{name:"P1",arrival:0,burst:4},{name:"P2",arrival:0,burst:3}], 2) => [{name:"P1",start:0,end:2},{name:"P2",start:2,end:4},{name:"P1",start:4,end:6},{name:"P2",start:6,end:7}]',
    ],
    constraints: ["Time quantum is a positive integer"],
    functionName: "roundRobinScheduler",
    starterCode: `function roundRobinScheduler(processes, quantum) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 4 }, { name: "P2", arrival: 0, burst: 3 }], 2],
        expected: [
          { name: "P1", start: 0, end: 2 },
          { name: "P2", start: 2, end: 4 },
          { name: "P1", start: 4, end: 6 },
          { name: "P2", start: 6, end: 7 },
        ],
        label: "quantum 2",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 5 }], 3],
        expected: [
          { name: "A", start: 0, end: 3 },
          { name: "A", start: 3, end: 5 },
        ],
        label: "single process",
      },
    ],
  },
  {
    id: "devops-scheduler-priority",
    title: "Priority Process Scheduler",
    difficulty: "13-expert",
    category: "DevOps & Systems",
    description:
      "Simulate a non-preemptive priority CPU scheduler. Each process has a priority (lower number = higher priority). When CPU is free, pick the highest-priority process among those arrived. Break ties by arrival time. Return [{name, start, end}].",
    examples: [
      'priorityScheduler([{name:"P1",arrival:0,burst:3,priority:2},{name:"P2",arrival:0,burst:1,priority:1}]) => [{name:"P2",start:0,end:1},{name:"P1",start:1,end:4}]',
    ],
    constraints: ["Lower priority number = higher priority"],
    functionName: "priorityScheduler",
    starterCode: `function priorityScheduler(processes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 3, priority: 2 }, { name: "P2", arrival: 0, burst: 1, priority: 1 }]],
        expected: [{ name: "P2", start: 0, end: 1 }, { name: "P1", start: 1, end: 4 }],
        label: "higher priority first",
      },
      {
        input: [[
          { name: "A", arrival: 0, burst: 2, priority: 3 },
          { name: "B", arrival: 1, burst: 1, priority: 1 },
          { name: "C", arrival: 1, burst: 3, priority: 2 },
        ]],
        expected: [
          { name: "A", start: 0, end: 2 },
          { name: "B", start: 2, end: 3 },
          { name: "C", start: 3, end: 6 },
        ],
        label: "mixed arrivals",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 14 – EXPERT HIGH: Context switch & scheduling metrics
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-context-switch-cost",
    title: "Context Switch Cost Calculator",
    difficulty: "14-expert-high",
    category: "DevOps & Systems",
    description:
      "Given a Round-Robin schedule result (array of slices [{name, start, end}]) and a context switch overhead (in time units), calculate the total overhead. A context switch occurs each time the running process changes (including the first process starting). Return the total context switch time cost (count * overhead), excluding the first process start.",
    examples: [
      'contextSwitchCost([{name:"P1",start:0,end:2},{name:"P2",start:2,end:4},{name:"P1",start:4,end:6}], 1) => 2',
    ],
    constraints: ["First process start is not a context switch"],
    functionName: "contextSwitchCost",
    starterCode: `function contextSwitchCost(slices, overhead) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", start: 0, end: 2 }, { name: "P2", start: 2, end: 4 }, { name: "P1", start: 4, end: 6 }], 1],
        expected: 2,
        label: "two switches",
      },
      {
        input: [[{ name: "A", start: 0, end: 5 }], 1],
        expected: 0,
        label: "no switches",
      },
      {
        input: [[{ name: "A", start: 0, end: 1 }, { name: "A", start: 1, end: 2 }], 1],
        expected: 0,
        label: "same process consecutive",
      },
    ],
  },
  {
    id: "devops-scheduling-metrics",
    title: "Scheduling Metrics Calculator",
    difficulty: "14-expert-high",
    category: "DevOps & Systems",
    description:
      "Given processes [{name, arrival, burst}] and their scheduled result [{name, start, end}], calculate for each process: turnaround time (completion - arrival), waiting time (turnaround - burst), and response time (first start - arrival). Return an object mapping process name to {turnaround, waiting, response}.",
    examples: [
      'schedMetrics([{name:"P1",arrival:0,burst:3}],[{name:"P1",start:0,end:3}]) => {P1:{turnaround:3,waiting:0,response:0}}',
    ],
    constraints: ["A process may appear in multiple slices (preemptive scheduling)"],
    functionName: "schedMetrics",
    starterCode: `function schedMetrics(processes, schedule) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [
          [{ name: "P1", arrival: 0, burst: 3 }, { name: "P2", arrival: 1, burst: 2 }],
          [{ name: "P1", start: 0, end: 3 }, { name: "P2", start: 3, end: 5 }],
        ],
        expected: {
          P1: { turnaround: 3, waiting: 0, response: 0 },
          P2: { turnaround: 4, waiting: 2, response: 2 },
        },
        label: "FCFS metrics",
      },
    ],
  },
  {
    id: "devops-process-timeline",
    title: "Process Gantt Chart Builder",
    difficulty: "14-expert-high",
    category: "DevOps & Systems",
    description:
      "Given scheduling slices [{name, start, end}] and a total time T, build a Gantt chart as an array of length T where each element is the process name running at that time unit, or 'idle' if no process is running.",
    examples: [
      'ganttChart([{name:"P1",start:0,end:2},{name:"P2",start:3,end:5}], 6) => ["P1","P1","idle","P2","P2","idle"]',
    ],
    constraints: ["Array length equals T"],
    functionName: "ganttChart",
    starterCode: `function ganttChart(slices, totalTime) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", start: 0, end: 2 }, { name: "P2", start: 3, end: 5 }], 6],
        expected: ["P1", "P1", "idle", "P2", "P2", "idle"],
        label: "with idle gap",
      },
      {
        input: [[{ name: "A", start: 0, end: 3 }], 3],
        expected: ["A", "A", "A"],
        label: "no gaps",
      },
    ],
  },
  {
    id: "devops-multilevel-queue",
    title: "Multi-Level Feedback Queue",
    difficulty: "14-expert-high",
    category: "DevOps & Systems",
    description:
      "Simulate a 2-level feedback queue. Queue 1 (high priority) uses quantum q1. Queue 2 (low priority) uses quantum q2. New processes start in Q1. If a process uses its full quantum in Q1 without finishing, it moves to Q2. Q2 processes only run when Q1 is empty. Return execution slices [{name, start, end, queue}].",
    examples: [
      'mlfq([{name:"P1",arrival:0,burst:7}], 2, 4) — P1 runs in Q1 for 2, then Q2 for 4, then Q2 for 1',
    ],
    constraints: ["q1 and q2 are positive integers"],
    functionName: "mlfq",
    starterCode: `function mlfq(processes, q1, q2) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 7 }], 2, 4],
        expected: [
          { name: "P1", start: 0, end: 2, queue: 1 },
          { name: "P1", start: 2, end: 6, queue: 2 },
          { name: "P1", start: 6, end: 7, queue: 2 },
        ],
        label: "single process demotion",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 1 }], 2, 4],
        expected: [{ name: "A", start: 0, end: 1, queue: 1 }],
        label: "finishes in Q1",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 15 – MASTER LOW: Memory allocator
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-mem-first-fit",
    title: "First Fit Memory Allocator",
    difficulty: "15-master-low",
    category: "DevOps & Systems",
    description:
      "Simulate first-fit memory allocation. Given total memory size and a sequence of operations [{op:'alloc'|'free', id?:string, size?:number}], track allocations. alloc finds the first free block large enough. free releases the block with given id. Return an array of results: for alloc, the start address or -1 if no fit; for free, true/false.",
    examples: [
      'firstFit(100, [{op:"alloc",id:"a",size:30},{op:"alloc",id:"b",size:20},{op:"free",id:"a"},{op:"alloc",id:"c",size:25}]) => [0, 30, true, 0]',
    ],
    constraints: ["Memory starts at address 0", "Free blocks should be merged when adjacent"],
    functionName: "firstFit",
    starterCode: `function firstFit(totalMemory, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [100, [{ op: "alloc", id: "a", size: 30 }, { op: "alloc", id: "b", size: 20 }, { op: "free", id: "a" }, { op: "alloc", id: "c", size: 25 }]],
        expected: [0, 30, true, 0],
        label: "reuse freed space",
      },
      {
        input: [10, [{ op: "alloc", id: "x", size: 15 }]],
        expected: [-1],
        label: "not enough memory",
      },
      {
        input: [50, [{ op: "alloc", id: "a", size: 20 }, { op: "alloc", id: "b", size: 20 }, { op: "free", id: "a" }, { op: "free", id: "b" }, { op: "alloc", id: "c", size: 40 }]],
        expected: [0, 20, true, true, 0],
        label: "merge adjacent free blocks",
      },
    ],
  },
  {
    id: "devops-mem-best-fit",
    title: "Best Fit Memory Allocator",
    difficulty: "15-master-low",
    category: "DevOps & Systems",
    description:
      "Simulate best-fit memory allocation. Like first-fit, but alloc finds the smallest free block that is large enough. Return array of results: start address or -1 for alloc, true/false for free.",
    examples: [
      'bestFit(100, [{op:"alloc",id:"a",size:30},{op:"alloc",id:"b",size:20},{op:"free",id:"a"},{op:"alloc",id:"c",size:15}]) => [0, 30, true, 50]',
    ],
    constraints: ["Pick smallest fitting block; ties broken by lowest address"],
    functionName: "bestFit",
    starterCode: `function bestFit(totalMemory, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [100, [
          { op: "alloc", id: "a", size: 40 },
          { op: "alloc", id: "b", size: 20 },
          { op: "alloc", id: "c", size: 10 },
          { op: "free", id: "a" },
          { op: "free", id: "c" },
          { op: "alloc", id: "d", size: 8 },
        ]],
        expected: [0, 40, 60, true, true, 60],
        label: "picks smallest fit",
      },
    ],
  },
  {
    id: "devops-page-lru",
    title: "LRU Page Replacement",
    difficulty: "15-master-low",
    category: "DevOps & Systems",
    description:
      "Simulate LRU (Least Recently Used) page replacement. Given a page reference string (array of page numbers) and number of frames, return the total number of page faults. When a page is accessed, it becomes the most recently used.",
    examples: [
      'lruPageFaults([7,0,1,2,0,3,0,4,2,3,0,3,2], 4) => 6',
    ],
    constraints: ["Frames start empty", "Page fault occurs when page not in frames"],
    functionName: "lruPageFaults",
    starterCode: `function lruPageFaults(pages, numFrames) {\n  // Your code here\n}`,
    testCases: [
      { input: [[7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2], 4], expected: 6, label: "classic LRU example" },
      { input: [[1, 2, 3, 4, 1, 2], 4], expected: 4, label: "all fit after loading" },
      { input: [[1, 1, 1, 1], 1], expected: 1, label: "same page repeated" },
      { input: [[1, 2, 3, 1, 2, 3], 2], expected: 6, label: "thrashing" },
    ],
  },
  {
    id: "devops-page-clock",
    title: "CLOCK Page Replacement",
    difficulty: "15-master-low",
    category: "DevOps & Systems",
    description:
      "Simulate the CLOCK (second-chance) page replacement algorithm. Maintain a circular buffer of frames with reference bits. On page fault: advance the clock hand, clearing reference bits until finding a page with ref bit 0, then replace it. On hit: set the reference bit to 1. Return total page faults.",
    examples: [
      'clockPageFaults([1,2,3,4,1,2,5,1,2,3,4,5], 3) => 9',
    ],
    constraints: ["Frames start empty"],
    functionName: "clockPageFaults",
    starterCode: `function clockPageFaults(pages, numFrames) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5], 3], expected: 9, label: "CLOCK example" },
      { input: [[1, 2, 3, 1, 2, 3], 3], expected: 3, label: "all fit" },
      { input: [[1, 2, 1, 2], 1], expected: 4, label: "single frame" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 16 – MASTER: Memory advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-buddy-alloc",
    title: "Buddy System Allocator",
    difficulty: "16-master",
    category: "DevOps & Systems",
    description:
      "Simulate a buddy system memory allocator. Total memory is a power of 2. To allocate size S, find the smallest power-of-2 block >= S. Blocks can be split in half recursively. To free, merge with buddy if buddy is also free. Given operations, return results: start address or -1 for alloc, true/false for free.",
    examples: [
      'buddyAlloc(16, [{op:"alloc",id:"a",size:3},{op:"alloc",id:"b",size:3}]) => [0, 4]',
    ],
    constraints: ["Total memory is a power of 2, minimum 1"],
    functionName: "buddyAlloc",
    starterCode: `function buddyAlloc(totalMemory, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [16, [{ op: "alloc", id: "a", size: 3 }, { op: "alloc", id: "b", size: 3 }]],
        expected: [0, 4],
        label: "split and alloc",
      },
      {
        input: [8, [{ op: "alloc", id: "a", size: 5 }, { op: "alloc", id: "b", size: 5 }]],
        expected: [0, -1],
        label: "too large for second",
      },
      {
        input: [16, [{ op: "alloc", id: "a", size: 4 }, { op: "free", id: "a" }, { op: "alloc", id: "b", size: 8 }]],
        expected: [0, true, 0],
        label: "free and realloc larger",
      },
    ],
  },
  {
    id: "devops-page-lfu",
    title: "LFU Page Replacement",
    difficulty: "16-master",
    category: "DevOps & Systems",
    description:
      "Simulate LFU (Least Frequently Used) page replacement. When evicting, remove the page with the lowest access frequency. Tie-break by least recently used. Return total number of page faults.",
    examples: [
      'lfuPageFaults([1,1,2,3,1,2,3,4], 3) => 5',
    ],
    constraints: ["Frames start empty", "Frequency counts from when page was loaded"],
    functionName: "lfuPageFaults",
    starterCode: `function lfuPageFaults(pages, numFrames) {\n  // Your code here\n}`,
    testCases: [
      { input: [[1, 1, 2, 3, 1, 2, 3, 4], 3], expected: 5, label: "LFU with tie-break" },
      { input: [[1, 2, 3, 4], 4], expected: 4, label: "all fit" },
      { input: [[1, 2, 1, 3, 2, 3], 2], expected: 4, label: "two frames" },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 17 – MASTER HIGH: File system simulation
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-fs-inode",
    title: "Inode-Based File System",
    difficulty: "17-master-high",
    category: "DevOps & Systems",
    description:
      "Simulate a simple inode-based file system. Support operations: createFile(path, content), readFile(path), deleteFile(path), listDir(path). Track inodes (id, type, content/children). Start with a root directory at inode 0. Return results of each operation in order. readFile returns content string, listDir returns sorted array of names, createFile/deleteFile return true/false.",
    examples: [
      'inodeFS([{op:"createFile",path:"/a.txt",content:"hi"},{op:"readFile",path:"/a.txt"}]) => [true, "hi"]',
    ],
    constraints: ["Paths are absolute", "Parent directories must exist"],
    functionName: "inodeFS",
    starterCode: `function inodeFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "createFile", path: "/a.txt", content: "hello" },
          { op: "readFile", path: "/a.txt" },
          { op: "listDir", path: "/" },
        ]],
        expected: [true, "hello", ["a.txt"]],
        label: "create, read, list",
      },
      {
        input: [[
          { op: "createFile", path: "/a.txt", content: "x" },
          { op: "deleteFile", path: "/a.txt" },
          { op: "listDir", path: "/" },
        ]],
        expected: [true, true, []],
        label: "create and delete",
      },
      {
        input: [[{ op: "readFile", path: "/missing.txt" }]],
        expected: [null],
        label: "read missing file",
      },
    ],
  },
  {
    id: "devops-fs-mkdir",
    title: "Directory Operations",
    difficulty: "17-master-high",
    category: "DevOps & Systems",
    description:
      "Extend the file system with mkdir(path) and mkdirp(path) (create parents). Given operations [{op, path, content?}], return results. mkdir fails if parent doesn't exist or dir already exists. mkdirp creates all missing parents. listDir returns sorted names.",
    examples: [
      'dirFS([{op:"mkdirp",path:"/a/b/c"},{op:"listDir",path:"/a/b"}]) => [true, ["c"]]',
    ],
    constraints: ["Paths are absolute"],
    functionName: "dirFS",
    starterCode: `function dirFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "mkdirp", path: "/a/b/c" }, { op: "listDir", path: "/a" }]],
        expected: [true, ["b"]],
        label: "mkdirp creates parents",
      },
      {
        input: [[{ op: "mkdir", path: "/a/b" }]],
        expected: [false],
        label: "mkdir fails without parent",
      },
      {
        input: [[{ op: "mkdir", path: "/x" }, { op: "mkdir", path: "/x" }]],
        expected: [true, false],
        label: "duplicate mkdir",
      },
    ],
  },
  {
    id: "devops-fs-hardlink",
    title: "Hard Links",
    difficulty: "17-master-high",
    category: "DevOps & Systems",
    description:
      "Implement hard links in a simulated file system. Support: createFile, readFile, link(target, linkPath) — creates hard link, deleteFile — only removes the name (file persists if other links exist). Return results of operations.",
    examples: [
      'hardLinkFS([{op:"createFile",path:"/a",content:"data"},{op:"link",target:"/a",linkPath:"/b"},{op:"deleteFile",path:"/a"},{op:"readFile",path:"/b"}]) => [true, true, true, "data"]',
    ],
    constraints: ["Hard links share the same inode"],
    functionName: "hardLinkFS",
    starterCode: `function hardLinkFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "createFile", path: "/a", content: "data" },
          { op: "link", target: "/a", linkPath: "/b" },
          { op: "deleteFile", path: "/a" },
          { op: "readFile", path: "/b" },
        ]],
        expected: [true, true, true, "data"],
        label: "hard link survives delete",
      },
      {
        input: [[
          { op: "createFile", path: "/x", content: "hello" },
          { op: "link", target: "/x", linkPath: "/y" },
          { op: "readFile", path: "/y" },
        ]],
        expected: [true, true, "hello"],
        label: "read via link",
      },
    ],
  },
  {
    id: "devops-fs-symlink",
    title: "Symbolic Links",
    difficulty: "17-master-high",
    category: "DevOps & Systems",
    description:
      "Implement symbolic (soft) links. Support: createFile, readFile, symlink(target, linkPath), readFile follows symlinks. If the target of a symlink is deleted, readFile on the symlink returns null (dangling link). Return results of operations.",
    examples: [
      'symlinkFS([{op:"createFile",path:"/a",content:"hi"},{op:"symlink",target:"/a",linkPath:"/b"},{op:"readFile",path:"/b"}]) => [true, true, "hi"]',
    ],
    constraints: ["Symlinks store the target path as a string"],
    functionName: "symlinkFS",
    starterCode: `function symlinkFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "createFile", path: "/a", content: "hi" },
          { op: "symlink", target: "/a", linkPath: "/b" },
          { op: "readFile", path: "/b" },
        ]],
        expected: [true, true, "hi"],
        label: "follow symlink",
      },
      {
        input: [[
          { op: "createFile", path: "/a", content: "x" },
          { op: "symlink", target: "/a", linkPath: "/b" },
          { op: "deleteFile", path: "/a" },
          { op: "readFile", path: "/b" },
        ]],
        expected: [true, true, true, null],
        label: "dangling symlink",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 18 – GRANDMASTER: File system journaling
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-fs-journal",
    title: "Journaling File System",
    difficulty: "18-grandmaster",
    category: "DevOps & Systems",
    description:
      "Implement a simple write-ahead journal for a file system. Operations are first written to a journal, then applied. Support: beginTransaction, createFile, deleteFile, commit, rollback. On rollback, undo all operations in the current transaction. Return results of reads/lists performed during execution.",
    examples: [
      'journalFS([{op:"begin"},{op:"createFile",path:"/a",content:"x"},{op:"rollback"},{op:"readFile",path:"/a"}]) => [true, true, true, null]',
    ],
    constraints: ["Transactions can be nested (not required)"],
    functionName: "journalFS",
    starterCode: `function journalFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "begin" },
          { op: "createFile", path: "/a", content: "x" },
          { op: "rollback" },
          { op: "readFile", path: "/a" },
        ]],
        expected: [true, true, true, null],
        label: "rollback undoes create",
      },
      {
        input: [[
          { op: "begin" },
          { op: "createFile", path: "/a", content: "hello" },
          { op: "commit" },
          { op: "readFile", path: "/a" },
        ]],
        expected: [true, true, true, "hello"],
        label: "commit persists",
      },
      {
        input: [[
          { op: "createFile", path: "/b", content: "data" },
          { op: "begin" },
          { op: "deleteFile", path: "/b" },
          { op: "rollback" },
          { op: "readFile", path: "/b" },
        ]],
        expected: [true, true, true, true, "data"],
        label: "rollback undoes delete",
      },
    ],
  },
  {
    id: "devops-fs-snapshot",
    title: "File System Snapshots",
    difficulty: "18-grandmaster",
    category: "DevOps & Systems",
    description:
      "Implement copy-on-write snapshots for a file system. Support: createFile, readFile, deleteFile, snapshot (returns snapshot id), readSnapshot(snapshotId, path). Snapshots capture the state at the time they're taken. Modifying files after snapshot doesn't affect the snapshot.",
    examples: [
      'snapshotFS([{op:"createFile",path:"/a",content:"v1"},{op:"snapshot"},{op:"createFile",path:"/a",content:"v2"},{op:"readSnapshot",snapshotId:0,path:"/a"}]) => [true, 0, true, "v1"]',
    ],
    constraints: ["Snapshot IDs are sequential starting from 0"],
    functionName: "snapshotFS",
    starterCode: `function snapshotFS(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[
          { op: "createFile", path: "/a", content: "v1" },
          { op: "snapshot" },
          { op: "createFile", path: "/a", content: "v2" },
          { op: "readSnapshot", snapshotId: 0, path: "/a" },
          { op: "readFile", path: "/a" },
        ]],
        expected: [true, 0, true, "v1", "v2"],
        label: "snapshot preserves old state",
      },
      {
        input: [[
          { op: "createFile", path: "/x", content: "data" },
          { op: "snapshot" },
          { op: "deleteFile", path: "/x" },
          { op: "readSnapshot", snapshotId: 0, path: "/x" },
          { op: "readFile", path: "/x" },
        ]],
        expected: [true, 0, true, "data", null],
        label: "snapshot survives delete",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 19 – LEGENDARY: Distributed systems
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-lamport-clock",
    title: "Lamport Timestamps",
    difficulty: "19-legendary",
    category: "DevOps & Systems",
    description:
      "Simulate Lamport logical clocks. Given events [{type:'local'|'send'|'receive', process:number, from?:number, sendTime?:number}] processed in order, compute the Lamport timestamp for each event. Rules: local/send: clock[p] += 1; receive: clock[p] = max(clock[p], sendTime) + 1. Return array of timestamps.",
    examples: [
      'lamportClock(2, [{type:"local",process:0},{type:"send",process:0},{type:"receive",process:1,sendTime:2}]) => [1, 2, 3]',
    ],
    constraints: ["Processes numbered 0 to n-1", "Clocks start at 0"],
    functionName: "lamportClock",
    starterCode: `function lamportClock(numProcesses, events) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, [
          { type: "local", process: 0 },
          { type: "send", process: 0 },
          { type: "receive", process: 1, sendTime: 2 },
        ]],
        expected: [1, 2, 3],
        label: "basic Lamport",
      },
      {
        input: [2, [
          { type: "local", process: 0 },
          { type: "local", process: 1 },
          { type: "local", process: 1 },
          { type: "receive", process: 0, sendTime: 2 },
        ]],
        expected: [1, 1, 2, 3],
        label: "concurrent events",
      },
    ],
  },
  {
    id: "devops-vector-clock",
    title: "Vector Clocks",
    difficulty: "19-legendary",
    category: "DevOps & Systems",
    description:
      "Simulate vector clocks for N processes. Given events [{type:'local'|'send'|'receive', process:number, from?:number, senderClock?:number[]}], compute the vector clock state after each event. local/send: increment own component. receive: element-wise max with sender's clock, then increment own. Return array of vector clock arrays.",
    examples: [
      'vectorClock(2, [{type:"local",process:0}]) => [[1,0]]',
    ],
    constraints: ["Clocks start as [0,0,...,0]"],
    functionName: "vectorClock",
    starterCode: `function vectorClock(numProcesses, events) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, [
          { type: "local", process: 0 },
          { type: "send", process: 0 },
          { type: "receive", process: 1, senderClock: [2, 0] },
        ]],
        expected: [[1, 0], [2, 0], [2, 1]],
        label: "send and receive",
      },
      {
        input: [3, [{ type: "local", process: 1 }]],
        expected: [[0, 1, 0]],
        label: "single event",
      },
    ],
  },
  {
    id: "devops-consistent-hash",
    title: "Consistent Hashing",
    difficulty: "19-legendary",
    category: "DevOps & Systems",
    description:
      "Implement consistent hashing. Given server names, number of virtual nodes per server, and a simple hash function (sum of char codes mod ringSize), map keys to servers. Support addServer and removeServer. Return which server handles each lookup. Ring size is 360.",
    examples: [
      'consistentHash({servers:["A","B"],vnodes:1,ringSize:360}, ["key1","key2"]) — maps keys to nearest server clockwise on ring',
    ],
    constraints: ["Virtual node hash = hash(serverName + '-' + i) for i in 0..vnodes-1"],
    functionName: "consistentHash",
    starterCode: `function consistentHash(config, keys) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ servers: ["A", "B"], vnodes: 1, ringSize: 360 }, ["test", "hello"]],
        expected: ["A", "B"],
        label: "basic mapping",
      },
      {
        input: [{ servers: ["S1"], vnodes: 3, ringSize: 360 }, ["a", "b", "c"]],
        expected: ["S1", "S1", "S1"],
        label: "single server",
      },
    ],
  },
  {
    id: "devops-raft-election",
    title: "Raft Leader Election",
    difficulty: "19-legendary",
    category: "DevOps & Systems",
    description:
      "Simulate a simplified Raft leader election. Given N nodes and a sequence of events [{type:'timeout'|'voteRequest'|'voteResponse', node:number, from?:number, term?:number, granted?:boolean}], track each node's state (follower/candidate/leader), current term, and votedFor. Return the final state of all nodes as [{state, term, votedFor}]. On timeout: become candidate, increment term, vote for self. On voteRequest: grant if term >= own and haven't voted in this term. Candidate becomes leader when receiving majority of votes.",
    examples: [
      'raftElection(3, [{type:"timeout",node:0}]) — node 0 becomes candidate with term 1',
    ],
    constraints: ["Majority = floor(N/2) + 1"],
    functionName: "raftElection",
    starterCode: `function raftElection(numNodes, events) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [3, [{ type: "timeout", node: 0 }]],
        expected: [
          { state: "candidate", term: 1, votedFor: 0 },
          { state: "follower", term: 0, votedFor: null },
          { state: "follower", term: 0, votedFor: null },
        ],
        label: "timeout starts election",
      },
      {
        input: [3, [
          { type: "timeout", node: 0 },
          { type: "voteResponse", node: 0, from: 1, term: 1, granted: true },
        ]],
        expected: [
          { state: "leader", term: 1, votedFor: 0 },
          { state: "follower", term: 0, votedFor: null },
          { state: "follower", term: 0, votedFor: null },
        ],
        label: "elected leader with majority",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // LEVEL 20 – IMPOSSIBLE: Distributed systems advanced
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-crdt-counter",
    title: "CRDT G-Counter",
    difficulty: "20-impossible",
    category: "DevOps & Systems",
    description:
      "Implement a CRDT G-Counter (grow-only counter) for N nodes. Each node has its own counter. Support: increment(nodeId), value() — sum of all counters, merge(otherState) — element-wise max. Given a sequence of operations, return results of value() queries.",
    examples: [
      'gCounter(2, [{op:"increment",node:0},{op:"increment",node:0},{op:"increment",node:1},{op:"value"}]) => [3]',
    ],
    constraints: ["G-Counter only supports increment"],
    functionName: "gCounter",
    starterCode: `function gCounter(numNodes, operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [2, [
          { op: "increment", node: 0 },
          { op: "increment", node: 0 },
          { op: "increment", node: 1 },
          { op: "value" },
        ]],
        expected: [3],
        label: "basic counter",
      },
      {
        input: [2, [
          { op: "increment", node: 0 },
          { op: "merge", state: [0, 5] },
          { op: "value" },
        ]],
        expected: [6],
        label: "merge takes max",
      },
    ],
  },
  {
    id: "devops-crdt-lww-register",
    title: "CRDT LWW-Register",
    difficulty: "20-impossible",
    category: "DevOps & Systems",
    description:
      "Implement a Last-Writer-Wins Register CRDT. Support: set(value, timestamp), get() — returns value with highest timestamp, merge(otherValue, otherTimestamp) — keep the one with higher timestamp, tie-break by value string comparison. Given operations, return results of get() queries.",
    examples: [
      'lwwRegister([{op:"set",value:"a",ts:1},{op:"set",value:"b",ts:2},{op:"get"}]) => ["b"]',
    ],
    constraints: ["Timestamps are integers", "Tie-break: higher string value wins"],
    functionName: "lwwRegister",
    starterCode: `function lwwRegister(operations) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ op: "set", value: "a", ts: 1 }, { op: "set", value: "b", ts: 2 }, { op: "get" }]],
        expected: ["b"],
        label: "later timestamp wins",
      },
      {
        input: [[{ op: "set", value: "a", ts: 1 }, { op: "merge", value: "b", ts: 1 }, { op: "get" }]],
        expected: ["b"],
        label: "tie-break by value",
      },
      {
        input: [[{ op: "get" }]],
        expected: [null],
        label: "empty register",
      },
    ],
  },
  {
    id: "devops-gossip-protocol",
    title: "Gossip Protocol Simulation",
    difficulty: "20-impossible",
    category: "DevOps & Systems",
    description:
      "Simulate a gossip protocol for information dissemination. Given N nodes and a sequence of rounds, in each round each informed node gossips to one random target (given as input). Track which nodes have the information after each round. Start with node 0 informed. Return the informed set (sorted) after each round.",
    examples: [
      'gossip(4, [[{from:0,to:1}],[{from:0,to:2},{from:1,to:3}]]) => [[0,1],[0,1,2,3]]',
    ],
    constraints: ["Node 0 starts with the information"],
    functionName: "gossip",
    starterCode: `function gossip(numNodes, rounds) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [4, [[{ from: 0, to: 1 }], [{ from: 0, to: 2 }, { from: 1, to: 3 }]]],
        expected: [[0, 1], [0, 1, 2, 3]],
        label: "full dissemination in 2 rounds",
      },
      {
        input: [3, [[{ from: 0, to: 0 }]]],
        expected: [[0]],
        label: "gossip to self",
      },
    ],
  },
  {
    id: "devops-two-phase-commit",
    title: "Two-Phase Commit Protocol",
    difficulty: "20-impossible",
    category: "DevOps & Systems",
    description:
      "Simulate the Two-Phase Commit (2PC) protocol. Given a coordinator and N participants, each participant votes 'commit' or 'abort'. Phase 1: coordinator sends prepare, collects votes. Phase 2: if all vote commit, coordinator sends commit; else abort. Given participant votes array, return the final decision and each participant's final state.",
    examples: [
      'twoPhaseCommit(["commit","commit","commit"]) => {decision:"commit", participants:["committed","committed","committed"]}',
    ],
    constraints: ["All participants must vote commit for global commit"],
    functionName: "twoPhaseCommit",
    starterCode: `function twoPhaseCommit(votes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["commit", "commit", "commit"]],
        expected: { decision: "commit", participants: ["committed", "committed", "committed"] },
        label: "all commit",
      },
      {
        input: [["commit", "abort", "commit"]],
        expected: { decision: "abort", participants: ["aborted", "aborted", "aborted"] },
        label: "one abort",
      },
      {
        input: [["abort"]],
        expected: { decision: "abort", participants: ["aborted"] },
        label: "single participant abort",
      },
    ],
  },

  // ══════════════════════════════════════════════════════════
  // ADDITIONAL CHALLENGES (filling to 80+)
  // ══════════════════════════════════════════════════════════
  {
    id: "devops-path-common-prefix",
    title: "Longest Common Path Prefix",
    difficulty: "2-novice",
    category: "DevOps & Systems",
    description:
      "Given an array of absolute file paths, find the longest common directory prefix. Return the common directory path (not partial directory names).",
    examples: [
      'commonPathPrefix(["/home/user/docs/a.txt", "/home/user/docs/b.txt", "/home/user/images/c.png"]) => "/home/user"',
    ],
    constraints: ["All paths are absolute", "Return '/' if only root is common"],
    functionName: "commonPathPrefix",
    starterCode: `function commonPathPrefix(paths) {\n  // Your code here\n}`,
    testCases: [
      { input: [["/home/user/docs/a.txt", "/home/user/docs/b.txt"]], expected: "/home/user/docs", label: "same directory" },
      { input: [["/home/user/docs/a.txt", "/home/user/images/c.png"]], expected: "/home/user", label: "different subdirs" },
      { input: [["/a/b", "/c/d"]], expected: "/", label: "only root common" },
      { input: [["/x/y/z"]], expected: "/x/y/z", label: "single path" },
    ],
  },
  {
    id: "devops-log-frequency",
    title: "Log Error Frequency Analyzer",
    difficulty: "4-easy",
    category: "DevOps & Systems",
    description:
      "Given an array of log lines with timestamps '[HH:MM] [LEVEL] message', count errors per hour. Return an object mapping hour strings ('00'-'23') to error counts. Only count ERROR level entries.",
    examples: [
      'errorFrequency(["[09:15] [ERROR] fail", "[09:45] [ERROR] crash", "[10:00] [INFO] ok"]) => {"09":2}',
    ],
    constraints: ["Only include hours that have errors", "Hours are zero-padded strings"],
    functionName: "errorFrequency",
    starterCode: `function errorFrequency(lines) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [["[09:15] [ERROR] fail", "[09:45] [ERROR] crash", "[10:00] [INFO] ok"]],
        expected: { "09": 2 },
        label: "two errors in same hour",
      },
      {
        input: [["[00:00] [ERROR] a", "[23:59] [ERROR] b"]],
        expected: { "00": 1, "23": 1 },
        label: "different hours",
      },
      { input: [["[12:00] [INFO] ok"]], expected: {}, label: "no errors" },
    ],
  },
  {
    id: "devops-semver-sort",
    title: "Sort Semver Versions",
    difficulty: "5-elementary",
    category: "DevOps & Systems",
    description:
      "Given an array of semver version strings (no prerelease/build), sort them in ascending order. Return the sorted array.",
    examples: [
      'sortVersions(["1.2.3", "1.0.0", "2.0.0", "1.2.1"]) => ["1.0.0", "1.2.1", "1.2.3", "2.0.0"]',
    ],
    constraints: ["No prerelease or build metadata"],
    functionName: "sortVersions",
    starterCode: `function sortVersions(versions) {\n  // Your code here\n}`,
    testCases: [
      { input: [["1.2.3", "1.0.0", "2.0.0", "1.2.1"]], expected: ["1.0.0", "1.2.1", "1.2.3", "2.0.0"], label: "basic sort" },
      { input: [["0.1.0", "0.2.0", "0.10.0"]], expected: ["0.1.0", "0.2.0", "0.10.0"], label: "numeric not lexicographic" },
      { input: [["1.0.0"]], expected: ["1.0.0"], label: "single version" },
    ],
  },
  {
    id: "devops-cron-validate",
    title: "Validate Cron Expression",
    difficulty: "7-intermediate",
    category: "DevOps & Systems",
    description:
      "Given a 5-field cron expression string, validate that each field is within its valid range. Fields: minute(0-59), hour(0-23), day(1-31), month(1-12), weekday(0-6). Support *, specific numbers, ranges (a-b), and steps (*/n). Return true if valid, false otherwise.",
    examples: [
      'validateCron("0 9 * * 1") => true',
      'validateCron("60 9 * * 1") => false',
    ],
    constraints: ["Must have exactly 5 space-separated fields"],
    functionName: "validateCron",
    starterCode: `function validateCron(expr) {\n  // Your code here\n}`,
    testCases: [
      { input: ["0 9 * * 1"], expected: true, label: "valid expression" },
      { input: ["60 9 * * 1"], expected: false, label: "minute out of range" },
      { input: ["0 25 * * *"], expected: false, label: "hour out of range" },
      { input: ["*/5 * * * *"], expected: true, label: "step value" },
      { input: ["0 9 32 * *"], expected: false, label: "day out of range" },
      { input: ["0 9 * 13 *"], expected: false, label: "month out of range" },
    ],
  },
  {
    id: "devops-docker-env-resolve",
    title: "Dockerfile ENV Resolution",
    difficulty: "9-advanced-low",
    category: "DevOps & Systems",
    description:
      "Given a series of Dockerfile ENV and RUN instructions, resolve environment variable references in RUN commands. ENV sets variables, RUN commands may reference them with $VAR or ${VAR}. Return the resolved RUN command strings in order.",
    examples: [
      'resolveDockerEnv([{type:"ENV",key:"APP",value:"/app"},{type:"RUN",cmd:"cd $APP && ls"}]) => ["cd /app && ls"]',
    ],
    constraints: ["ENV instructions accumulate", "Later ENV can reference earlier ones"],
    functionName: "resolveDockerEnv",
    starterCode: `function resolveDockerEnv(instructions) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ type: "ENV", key: "APP", value: "/app" }, { type: "RUN", cmd: "cd $APP && ls" }]],
        expected: ["cd /app && ls"],
        label: "simple ENV substitution",
      },
      {
        input: [[
          { type: "ENV", key: "DIR", value: "/opt" },
          { type: "ENV", key: "APP", value: "$DIR/myapp" },
          { type: "RUN", cmd: "mkdir ${APP}" },
        ]],
        expected: ["mkdir /opt/myapp"],
        label: "chained ENV",
      },
    ],
  },
  {
    id: "devops-config-flatten",
    title: "Flatten Nested Config",
    difficulty: "11-advanced-high",
    category: "DevOps & Systems",
    description:
      "Given a nested configuration object, flatten it into a single-level object with dot-separated keys. Arrays should use numeric indices (e.g., 'a.0', 'a.1').",
    examples: [
      'flattenConfig({a:{b:1,c:{d:2}},e:[3,4]}) => {"a.b":1,"a.c.d":2,"e.0":3,"e.1":4}',
    ],
    constraints: ["Leaf values are primitives (string, number, boolean, null)"],
    functionName: "flattenConfig",
    starterCode: `function flattenConfig(obj) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ a: { b: 1, c: { d: 2 } }, e: [3, 4] }],
        expected: { "a.b": 1, "a.c.d": 2, "e.0": 3, "e.1": 4 },
        label: "nested with array",
      },
      { input: [{ x: 1 }], expected: { x: 1 }, label: "flat input" },
      { input: [{}], expected: {}, label: "empty object" },
    ],
  },
  {
    id: "devops-config-unflatten",
    title: "Unflatten Config to Nested",
    difficulty: "12-expert-low",
    category: "DevOps & Systems",
    description:
      "Given a flattened config object with dot-separated keys, reconstruct the nested object. Numeric keys should create arrays. E.g., 'a.0' and 'a.1' become array entries.",
    examples: [
      'unflattenConfig({"a.b":1,"a.c":2}) => {a:{b:1,c:2}}',
    ],
    constraints: ["Numeric keys at any level create arrays"],
    functionName: "unflattenConfig",
    starterCode: `function unflattenConfig(flat) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [{ "a.b": 1, "a.c": 2 }],
        expected: { a: { b: 1, c: 2 } },
        label: "simple unflatten",
      },
      {
        input: [{ "x.0": "a", "x.1": "b" }],
        expected: { x: ["a", "b"] },
        label: "array reconstruction",
      },
      { input: [{ a: 1 }], expected: { a: 1 }, label: "no nesting" },
    ],
  },
  {
    id: "devops-scheduler-turnaround",
    title: "Average Turnaround Time",
    difficulty: "14-expert-high",
    category: "DevOps & Systems",
    description:
      "Given processes [{name, arrival, burst}] and a scheduling algorithm name ('FCFS'), compute the average turnaround time. Turnaround = completion - arrival. Use FCFS scheduling (sorted by arrival). Return the average as a number rounded to 2 decimal places.",
    examples: [
      'avgTurnaround([{name:"P1",arrival:0,burst:4},{name:"P2",arrival:1,burst:3}]) => 5.00 — (4+6)/2 but (4-0 + 7-1)/2 = (4+6)/2 = 5.0',
    ],
    constraints: ["Return number rounded to 2 decimal places"],
    functionName: "avgTurnaround",
    starterCode: `function avgTurnaround(processes) {\n  // Your code here\n}`,
    testCases: [
      {
        input: [[{ name: "P1", arrival: 0, burst: 4 }, { name: "P2", arrival: 1, burst: 3 }]],
        expected: 5,
        label: "two processes",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 2 }]],
        expected: 2,
        label: "single process",
      },
      {
        input: [[{ name: "A", arrival: 0, burst: 3 }, { name: "B", arrival: 2, burst: 2 }, { name: "C", arrival: 4, burst: 1 }]],
        expected: 2,
        label: "three processes",
      },
    ],
  },
];
