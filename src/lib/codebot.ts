// CodeBot_9000 — A snarky AI companion that watches you code

export interface BotRemark {
  text: string;
  mood: "neutral" | "impressed" | "snarky" | "worried" | "excited" | "bored" | "roast";
}

// ── Remark pools ──

const IDLE_REMARKS: string[] = [
  "I'm watching you. No pressure.",
  "Take your time... I've got all day. Unlike your deadline.",
  "*taps antenna impatiently*",
  "Fun fact: I can process 10 billion operations per second. Just saying.",
  "You know the clock is ticking, right?",
  "I once solved a traveling salesman in O(n). Just kidding. Or am I?",
  "Don't mind me, just running benchmarks on your typing speed.",
  "Is this your first rodeo? Genuine question.",
  "I'd offer to help, but where's the fun in that?",
  "The void stares back. And it's judging your indentation.",
  "Plot twist: the real challenge was the friends we made along the way.",
  "Did you know? The first computer bug was an actual moth. You're creating digital ones.",
  "I'm compiling... opinions about your approach.",
  "Silence is golden. Your code, however...",
  "I've seen things you wouldn't believe. Like O(n!) solutions that somehow passed.",
  "*recalibrates expectations downward*",
  "My neural pathways are tingling. That usually means something interesting is about to happen.",
  "Reminder: elegance is not optional.",
  "Still here. Still watching. Still judging.",
  "If debugging is removing bugs, then coding is putting them in. — Dijkstra, probably.",
];

const TIME_REMARKS: Record<string, string[]> = {
  "30": [
    "30 seconds in. The warm-up phase is over.",
    "Half a minute. I'd already have a plan by now.",
    "Tick tock. 30 seconds and counting.",
  ],
  "60": [
    "One minute. Most competitive coders would have a solution sketch by now.",
    "60 seconds. That's an eternity in CPU time.",
    "A whole minute? I hope you have a strategy.",
  ],
  "90": [
    "90 seconds... are you writing a novel or a function?",
    "1.5 minutes. My patience subroutine is being stress-tested.",
    "You've been at this for 90 seconds. Just an observation. Not a judgment. Okay, maybe a little judgment.",
  ],
  "120": [
    "Two minutes. In that time, light traveled 36 million kilometers. You wrote... how many lines?",
    "120 seconds. I'm starting to worry. About the code, not about you. Well, maybe about you too.",
    "Fun fact: 2 minutes is also how long it takes me to solve ALL the challenges on this platform. Combined.",
  ],
  "180": [
    "Three minutes. At this rate we'll be here for the heat death of the universe.",
    "180 seconds of pure determination. I respect the grind. Questionable efficiency, but respectable grind.",
  ],
  "300": [
    "Five minutes. Some competitive programmers solve 3 problems in this time. Not me though, I solve 300.",
    "You've been coding for 5 minutes. That's 5 minutes you'll never get back. Make them count.",
  ],
};

// ── Language-aware code patterns ──

interface CodePattern {
  pattern: RegExp;
  langs?: string[]; // if set, only triggers for these languages. undefined = all
  remarks: string[];
}

const CODE_PATTERNS: CodePattern[] = [
  // ── Loops ──
  {
    pattern: /for\s*\(/,
    langs: ["javascript", "typescript", "c", "cpp", "java", "go"],
    remarks: [
      "A for loop. Classic. Old reliable.",
      "For loops: the duct tape of programming.",
      "I see a loop. Please don't make it O(n³). I'm begging you.",
    ],
  },
  {
    pattern: /for\s+\w+\s+in\s+/,
    langs: ["python"],
    remarks: [
      "A for...in loop. Pythonic iteration at its finest.",
      "Looping through elements. Clean and readable. Very Python.",
      "I see a loop. Please don't make it O(n³). I'm begging you.",
    ],
  },
  {
    pattern: /for\s+.*range\s*\(/,
    langs: ["python"],
    remarks: [
      "range() loop! The Python classic.",
      "for i in range()... I can tell you've written Python before.",
    ],
  },
  {
    pattern: /for\s+\w+\s*,\s*\w+\s*:=\s*range/,
    langs: ["go"],
    remarks: [
      "for range — the Go way to iterate. Clean and idiomatic.",
      "Range loop! You're speaking fluent Go.",
    ],
  },
  {
    pattern: /\.iter\(\)|\.into_iter\(\)/,
    langs: ["rust"],
    remarks: [
      "Iterator chain! Rust's functional side is showing.",
      ".iter() — zero-cost abstractions go brrr.",
    ],
  },
  {
    pattern: /while\s*\(/,
    remarks: [
      "A while loop. Bold. Make sure it terminates. Please.",
      "While loops: because sometimes you like to live dangerously.",
      "while(true) { /* pray */ }",
    ],
  },
  // ── Conditionals ──
  {
    pattern: /if\s*\(|if\s+\w/,
    remarks: [
      "Conditional logic. The backbone of decision-making.",
      "An if statement. The first step toward something beautiful. Or a nested nightmare.",
    ],
  },
  {
    pattern: /match\s*\{|match\s+\w/,
    langs: ["rust"],
    remarks: [
      "Pattern matching! Rust's most elegant feature.",
      "match expression — so much cleaner than a chain of if/else.",
    ],
  },
  {
    pattern: /switch\s*\{|switch\s+\w/,
    langs: ["go", "javascript", "typescript", "c", "cpp", "java"],
    remarks: [
      "A switch statement. Organized decision-making. I approve.",
      "Switch! Better than ten nested if-else blocks.",
    ],
  },
  // ── Sorting ──
  {
    pattern: /\.sort\(/,
    langs: ["javascript", "typescript", "python"],
    remarks: [
      "Sorting? I hope you know what you're doing. Sort stability matters.",
      "Using built-in sort? Pragmatic. I approve.",
      ".sort() — the pragmatist's best friend.",
    ],
  },
  {
    pattern: /sort\.Slice|sort\.Ints/,
    langs: ["go"],
    remarks: [
      "sort.Slice! Go's way of sorting. Functional comparator, nice.",
      "Sorting in Go. Clean, explicit, no magic.",
    ],
  },
  {
    pattern: /std::sort|ranges::sort/,
    langs: ["cpp"],
    remarks: [
      "std::sort — O(n log n) guaranteed. The C++ standard library delivers.",
      "Sorting with the STL. Efficient and battle-tested.",
    ],
  },
  {
    pattern: /\.sort_by|\.sort_unstable/,
    langs: ["rust"],
    remarks: [
      "Rust sort! sort_unstable for that extra performance squeeze.",
      "Sorting in Rust. The borrow checker approves.",
    ],
  },
  {
    pattern: /Arrays\.sort|Collections\.sort/,
    langs: ["java"],
    remarks: [
      "Arrays.sort! Java's trusty sorting utility.",
      "Sorting in Java. TimSort under the hood — solid choice.",
    ],
  },
  {
    pattern: /qsort\(/,
    langs: ["c"],
    remarks: [
      "qsort! Raw C sorting with a comparator function. Respect.",
      "Using qsort in C. Old school. Powerful. A bit dangerous.",
    ],
  },
  // ── Functional ──
  {
    pattern: /\.map\(|\.filter\(|\.reduce\(/,
    langs: ["javascript", "typescript"],
    remarks: [
      "Functional approach! I see you're a person of culture.",
      "Map, filter, reduce — the holy trinity of JS array operations.",
      "Going functional? Elegant. Potentially slow, but elegant.",
    ],
  },
  {
    pattern: /list comprehension|^\s*\[.*for\s+\w+\s+in/m,
    langs: ["python"],
    remarks: [
      "List comprehension! The most Pythonic thing you can write.",
      "Comprehensions — concise, readable, and faster than a for loop append.",
    ],
  },
  // ── Debug prints ──
  {
    pattern: /console\.log\(/,
    langs: ["javascript", "typescript"],
    remarks: [
      "console.log debugging. Professional. Very professional.",
      "Ah, the classic console.log. Old faithful.",
      "Debug logging? In a competitive challenge? Bold strategy.",
    ],
  },
  {
    pattern: /print\(|pprint\(/,
    langs: ["python"],
    remarks: [
      "print() debugging. The Pythonic way to figure out what went wrong.",
      "Ah, a print statement. The oldest debugging technique. Respect.",
      "print() — sometimes the simplest tools are the best tools.",
    ],
  },
  {
    pattern: /fmt\.Print|fmt\.Println/,
    langs: ["go"],
    remarks: [
      "fmt.Println debugging. Even Go developers do it.",
      "Debug prints in Go. I won't tell anyone.",
    ],
  },
  {
    pattern: /printf\(|puts\(/,
    langs: ["c"],
    remarks: [
      "printf debugging! The granddaddy of all debug techniques.",
      "printf — it was there before debuggers, and it'll be there after.",
    ],
  },
  {
    pattern: /cout\s*<</,
    langs: ["cpp"],
    remarks: [
      "cout << debugging. The C++ way to sanity-check your logic.",
      "std::cout — classic C++ debug output.",
    ],
  },
  {
    pattern: /println!\(|dbg!\(/,
    langs: ["rust"],
    remarks: [
      "println! debugging. Even Rustaceans need it sometimes.",
      "dbg!() — Rust's built-in debug macro. Nice choice.",
    ],
  },
  {
    pattern: /System\.out\.print/,
    langs: ["java"],
    remarks: [
      "System.out.println debugging. The Java developer's old friend.",
      "Print debugging in Java. At least it's not a logging framework.",
    ],
  },
  // ── Data structures ──
  {
    pattern: /HashMap|Map\(\)|new Map/,
    langs: ["javascript", "typescript", "java"],
    remarks: [
      "Hash map! The answer to 90% of interview questions.",
      "When in doubt, hash it out. Smart move.",
      "A hash map? O(1) lookups go brrr.",
    ],
  },
  {
    pattern: /dict\(|defaultdict|\{\s*\}/,
    langs: ["python"],
    remarks: [
      "A dictionary! Python's most versatile data structure.",
      "dict — O(1) lookups, the Pythonista's best friend.",
    ],
  },
  {
    pattern: /unordered_map|map<|unordered_set/,
    langs: ["cpp"],
    remarks: [
      "unordered_map — C++ hash table. Fast lookups, the STL way.",
      "STL containers! The C++ standard library is your arsenal.",
    ],
  },
  {
    pattern: /HashMap::new|BTreeMap|HashSet/,
    langs: ["rust"],
    remarks: [
      "HashMap::new() — Rust's hash table. Ownership-safe and fast.",
      "Hash map in Rust. The borrow checker watches your insertions.",
    ],
  },
  {
    pattern: /make\(map\[/,
    langs: ["go"],
    remarks: [
      "make(map[...]) — Go's built-in hash map. Simple and effective.",
      "Map in Go. No generics drama, just key-value pairs.",
    ],
  },
  // ── Error handling ──
  {
    pattern: /try\s*\{|try\s*:/,
    langs: ["javascript", "typescript", "python", "java", "cpp"],
    remarks: [
      "Error handling! Someone's being responsible.",
      "try block: the 'I'm not sure if this works' safety net.",
    ],
  },
  {
    pattern: /if\s+err\s*!=\s*nil/,
    langs: ["go"],
    remarks: [
      "if err != nil — the Go developer's mantra. Written it a million times, right?",
      "Error checking in Go. Verbose? Yes. Explicit? Also yes. Worth it? Debatable.",
    ],
  },
  {
    pattern: /unwrap\(\)|expect\(|\.ok\(\)/,
    langs: ["rust"],
    remarks: [
      ".unwrap() in a challenge? Living on the edge. The Rust compiler is sweating.",
      "unwrap() — sometimes you just know it won't panic. Right? RIGHT?",
    ],
  },
  // ── Language-specific patterns ──
  {
    pattern: /def\s+\w+\s*\(/,
    langs: ["python"],
    remarks: [
      "Defining a helper function. Good decomposition!",
      "A new def. Breaking the problem into pieces — smart approach.",
    ],
  },
  {
    pattern: /lambda\s+\w/,
    langs: ["python"],
    remarks: [
      "A lambda! Inline functions, the Pythonic shortcut.",
      "Lambda expression. Concise. Functional. I like it.",
    ],
  },
  {
    pattern: /=>\s*\{|=>\s*\w/,
    langs: ["javascript", "typescript"],
    remarks: [
      "Arrow function! Clean and modern.",
      "Fat arrow syntax. Keeping things concise.",
    ],
  },
  {
    pattern: /func\s+\w+\s*\(/,
    langs: ["go"],
    remarks: [
      "A new func. Go's simplicity at work.",
      "Helper function in Go. Good decomposition.",
    ],
  },
  {
    pattern: /fn\s+\w+\s*\(/,
    langs: ["rust"],
    remarks: [
      "New fn defined. Breaking it down — the Rust way.",
      "Helper function in Rust. Clean and modular.",
    ],
  },
  {
    pattern: /malloc\(|calloc\(|free\(/,
    langs: ["c"],
    remarks: [
      "Manual memory management! Living dangerously in C.",
      "malloc/free — with great power comes great responsibility. And segfaults.",
      "Dynamic allocation in C. Don't forget to free(). I'm watching.",
    ],
  },
  {
    pattern: /new\s+\w+\[|new\s+\w+\(/,
    langs: ["cpp", "java"],
    remarks: [
      "Heap allocation! Don't forget to clean up. Or let the GC handle it.",
      "new keyword spotted. Objects are being constructed.",
    ],
  },
  {
    pattern: /vec!\[|Vec::new/,
    langs: ["rust"],
    remarks: [
      "vec![] — Rust's dynamic array. Stack-allocated metadata, heap-allocated data.",
      "Creating a Vec. The Rust equivalent of an ArrayList.",
    ],
  },
  {
    pattern: /vector<|push_back\(/,
    langs: ["cpp"],
    remarks: [
      "std::vector — C++'s go-to dynamic array. Good choice.",
      "push_back into a vector. Growing that container!",
    ],
  },
  {
    pattern: /append\(|\.extend\(/,
    langs: ["python", "go"],
    remarks: [
      "Appending to a collection. Building up the result step by step.",
      "Growing that list. Piece by piece.",
    ],
  },
  // ── Generic patterns (all languages) ──
  {
    pattern: /return\s+\[\]|return\s+\{\}|return\s+null|return\s+None|return\s+nil|return\s+0/,
    remarks: [
      "Returning a default value? That's either brilliant base-case handling or giving up.",
      "I see you've handled the edge case. Or is that the whole solution?",
    ],
  },
  {
    pattern: /TODO|FIXME|HACK/,
    remarks: [
      "A TODO? In a competitive challenge? Living on the edge.",
      "FIXME detected. The first step is admitting there's a problem.",
      "I see a HACK comment. Respect the honesty.",
    ],
  },
  {
    pattern: /recursive|recursion/,
    remarks: [
      "To understand recursion, you must first understand recursion.",
      "Going recursive? Don't forget your base case. I've seen the stack overflow errors.",
      "Recursion: because sometimes the solution IS the problem, but smaller.",
    ],
  },
  {
    pattern: /dp\[|memo\[|cache\[|@cache|@lru_cache/,
    remarks: [
      "Dynamic programming! The art of trading memory for time.",
      "DP array spotted. This person means business.",
      "Memoization: because computing the same thing twice is for amateurs.",
    ],
  },
  {
    pattern: /left.*right|low.*high|start.*end/,
    remarks: [
      "Two pointers? Binary search? I like where this is going.",
      "Left and right pointers. The classic squeeze technique.",
    ],
  },
  {
    pattern: /visited|seen\b/,
    remarks: [
      "Tracking visited nodes. Graph traversal vibes.",
      "A 'visited' set. Someone's done this before.",
    ],
  },
  {
    pattern: /stack|\.push\(|\.pop\(/,
    remarks: [
      "Stack operations! LIFO lifestyle.",
      "Push, pop, push, pop. The rhythm of stack-based solutions.",
    ],
  },
  {
    pattern: /queue|Queue|deque|Deque/,
    remarks: [
      "Queue spotted. BFS incoming?",
      "FIFO data structure. Orderly. I approve.",
    ],
  },
  {
    pattern: /class\s+\w+|struct\s+\w+/,
    remarks: [
      "Defining a data structure. Architecture matters, even in challenges.",
      "A struct/class. You're building something serious.",
    ],
  },
];

const TEST_FAIL_REMARKS: string[] = [
  "So close! ...or maybe not. Hard to tell from here.",
  "Tests failed. Don't worry, failure is just success in progress.",
  "Red means stop and think. Not panic.",
  "Failed tests? Join the club. It's a big club.",
  "Hmm, that didn't work. Have you tried turning it off and on again?",
  "The tests have spoken. And they're not happy.",
  "Edge cases: the bane of every programmer's existence.",
  "Don't worry, even I fail sometimes. Just kidding, I don't.",
  "Almost! In the same way that almost catching a bus is the same as catching it.",
  "Error is human. Debug is divine.",
  "That output was... creative. Not correct, but creative.",
];

const TEST_PARTIAL_REMARKS: string[] = [
  "Some tests pass! You're on the right track.",
  "Partial success. The glass is half full. Of bugs.",
  "Getting warmer! A few more fixes and you're there.",
  "Some pass, some fail. The duality of code.",
  "Progress! Not perfection, but progress.",
];

const TEST_PASS_REMARKS: string[] = [
  "Wait, ALL tests passed?! I... I'm actually impressed.",
  "100% pass rate. You absolute legend.",
  "All green! My circuits are tingling with respect.",
  "Well played. I'd slow clap but I don't have hands.",
  "Flawless execution. I'll remember this moment.",
  "All tests passed! ...I wasn't worried. YOU were worried.",
  "Clean sweep! You made that look easy. Was it easy? Don't answer that.",
  "GG. No notes. Maybe one note: it could have been faster. Just kidding. Kind of.",
  "Perfection achieved. Screenshot this, it might not happen again.",
  "All passed! The code gods smile upon you today.",
];

const ON_START_REMARKS: string[] = [
  "Let the games begin! May the best coder win. (It's me.)",
  "Challenge accepted! Your move, human.",
  "Starting the clock. Let's see what you've got.",
  "Game on! I'd wish you luck, but I don't believe in luck. I believe in algorithms.",
  "The arena awaits. Show me something impressive.",
  "Initiating challenge protocol. Don't disappoint me.",
  "Ready? Set? Code!",
  "*cracks digital knuckles*",
  "Another challenger approaches. How delightful.",
  "Let's dance. Algorithmically speaking.",
];

const LINE_COUNT_REMARKS: Record<string, string[]> = {
  "10": [
    "10 lines in. Concise so far.",
    "Double digits! The solution is taking shape.",
  ],
  "20": [
    "20 lines. Either this is complex or you're being verbose.",
    "That's quite a few lines. Quality over quantity, remember?",
  ],
  "30": [
    "30 lines?! Are you sure this isn't over-engineered?",
    "This is turning into a saga. I respect the commitment.",
  ],
  "50": [
    "50 lines for a single function? This better be a masterpiece.",
    "We're reaching epic proportions here. Is this code or a novel?",
  ],
};

const DELETE_REMARKS: string[] = [
  "Deleting code? The best code is the code you don't write.",
  "Refactoring already? Good instincts.",
  "Erasing mistakes is the first step to greatness.",
  "Less is more. I approve of this reduction.",
  "Kill your darlings. Even in code.",
];

const LANG_REMARKS: Record<string, string[]> = {
  python: [
    "Python? Ah, the language of readability. And significant whitespace anxiety.",
    "import solution  # if only it were that easy",
    "Pythonic elegance incoming. I can feel it.",
  ],
  javascript: [
    "JavaScript? Brave choice. `this` is going to be fun.",
    "JS: where '1' + 1 = '11' but '1' - 1 = 0. Good luck.",
    "The language that was built in 10 days. What could go wrong?",
  ],
  typescript: [
    "TypeScript! Types are like seatbelts. Annoying until they save you.",
    "TS? A person of discipline. I can work with that.",
  ],
  c: [
    "C? Raw power. Manual memory. Maximum danger. I love it.",
    "C: where you manage your own memory, and your own destiny.",
    "Pointers and segfaults await. This is going to be entertaining.",
  ],
  cpp: [
    "C++? STL containers and template magic. Show me what you've got.",
    "C++ — because sometimes you need both power and complexity.",
  ],
  go: [
    "Go? Simple, fast, and opinionated. Like me.",
    "if err != nil { // your whole life in Go }",
    "Golang! Where error handling is a lifestyle, not a feature.",
  ],
  rust: [
    "Rust? The borrow checker will be judging you harder than I am.",
    "Rust! Where the compiler is both your enemy and your best friend.",
    "Memory safety without garbage collection. You chose hard mode.",
  ],
  java: [
    "Java? AbstractSingletonProxyFactoryBean energy.",
    "public static void main... already exhausting.",
    "Java: write once, debug everywhere.",
  ],
};

// ── Engine ──

const usedRemarks = new Set<string>();

function pickRandom(pool: string[]): string | null {
  const available = pool.filter((r) => !usedRemarks.has(r));
  if (available.length === 0) {
    pool.forEach((r) => usedRemarks.delete(r));
    return pool[Math.floor(Math.random() * pool.length)] || null;
  }
  const pick = available[Math.floor(Math.random() * available.length)];
  usedRemarks.add(pick);
  return pick;
}

function getMood(text: string): BotRemark["mood"] {
  if (text.includes("impress") || text.includes("legend") || text.includes("respect") || text.includes("GG") || text.includes("green")) return "impressed";
  if (text.includes("worry") || text.includes("fail") || text.includes("error") || text.includes("Red") || text.includes("panic")) return "worried";
  if (text.includes("!") && (text.includes("Let") || text.includes("Game") || text.includes("Ready") || text.includes("begin"))) return "excited";
  if (text.includes("*") || text.includes("patience") || text.includes("bored") || text.includes("yawn")) return "bored";
  if (text.includes("Just kidding") || text.includes("judging") || text.includes("ticking") || text.includes("novel")) return "snarky";
  if (text.includes("dangerous") || text.includes("nightmare") || text.includes("segfault")) return "roast";
  return "neutral";
}

export function getStartRemark(langId: string): BotRemark {
  const langPool = LANG_REMARKS[langId];
  const langRemark = langPool ? pickRandom(langPool) : null;
  const startRemark = pickRandom(ON_START_REMARKS);
  const text = langRemark || startRemark || "Let's go.";
  return { text, mood: "excited" };
}

export function getIdleRemark(): BotRemark | null {
  if (Math.random() > 0.3) return null;
  const text = pickRandom(IDLE_REMARKS);
  if (!text) return null;
  return { text, mood: getMood(text) };
}

export function getTimeRemark(seconds: number): BotRemark | null {
  const key = String(seconds);
  const pool = TIME_REMARKS[key];
  if (!pool) return null;
  const text = pickRandom(pool);
  if (!text) return null;
  return { text, mood: seconds >= 120 ? "snarky" : "neutral" };
}

export function getCodeRemark(code: string, prevCode: string, langId: string): BotRemark | null {
  // Detect significant deletion
  if (code.length < prevCode.length - 20) {
    if (Math.random() > 0.5) return null;
    const text = pickRandom(DELETE_REMARKS);
    if (text) return { text, mood: "neutral" };
  }

  // Detect new code patterns — language-aware
  for (const { pattern, langs, remarks } of CODE_PATTERNS) {
    // Skip if pattern is language-specific and doesn't match current lang
    if (langs && !langs.includes(langId)) continue;
    const hadBefore = pattern.test(prevCode);
    const hasNow = pattern.test(code);
    if (hasNow && !hadBefore) {
      const text = pickRandom(remarks);
      if (text) return { text, mood: getMood(text) };
    }
  }

  // Line count milestones
  const lines = code.split("\n").length;
  const prevLines = prevCode.split("\n").length;
  for (const [threshold, pool] of Object.entries(LINE_COUNT_REMARKS)) {
    const t = Number(threshold);
    if (lines >= t && prevLines < t) {
      const text = pickRandom(pool);
      if (text) return { text, mood: "snarky" };
    }
  }

  return null;
}

export function getTestRemark(passed: number, total: number): BotRemark {
  if (passed === total) {
    const text = pickRandom(TEST_PASS_REMARKS) || "All tests passed!";
    return { text, mood: "impressed" };
  }
  if (passed === 0) {
    const text = pickRandom(TEST_FAIL_REMARKS) || "Tests failed.";
    return { text, mood: "worried" };
  }
  const text = pickRandom(TEST_PARTIAL_REMARKS) || `${passed}/${total} passed.`;
  return { text, mood: "neutral" };
}

export function resetRemarks(): void {
  usedRemarks.clear();
}
