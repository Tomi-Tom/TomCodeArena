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

const CODE_PATTERN_REMARKS: { pattern: RegExp; remarks: string[] }[] = [
  {
    pattern: /for\s*\(/,
    remarks: [
      "A for loop? Classic. Old reliable.",
      "For loops: the duct tape of programming.",
      "Ah yes, the trusty for loop. Can't go wrong. Well, you can, but let's stay positive.",
      "I see a loop. Please don't make it O(n³). I'm begging you.",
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
  {
    pattern: /if\s*\(/,
    remarks: [
      "Conditional logic. The backbone of decision-making. Unlike my decisions, yours might have bugs.",
      "if (solution.isCorrect) celebrate(); else debug();",
      "An if statement. The first step toward something beautiful. Or a nested nightmare.",
    ],
  },
  {
    pattern: /\.sort\(/,
    remarks: [
      "Sorting? I hope you know what you're doing. Sort stability matters, you know.",
      "Using built-in sort? Pragmatic. I approve.",
      ".sort() — the lazy programmer's best friend. Not judging. Much.",
    ],
  },
  {
    pattern: /\.map\(|\.filter\(|\.reduce\(/,
    remarks: [
      "Functional approach! I see you're a person of culture.",
      "Map, filter, reduce — the holy trinity of array operations.",
      "Going functional? Elegant. Potentially slow, but elegant.",
    ],
  },
  {
    pattern: /console\.log|print\(|fmt\.Print|System\.out/,
    remarks: [
      "Debug prints? The oldest debugging technique known to humanity.",
      "console.log debugging. Professional. Very professional.",
      "Ah, print debugging. printf was there before debuggers, and it'll be there after.",
    ],
  },
  {
    pattern: /return\s+\[\]|return\s+\{\}|return\s+null|return\s+0|return\s+"""/,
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
    pattern: /HashMap|Map\(|dict\(|unordered_map|HashMap::new/,
    remarks: [
      "Hash map! The answer to 90% of interview questions.",
      "When in doubt, hash it out. Smart move.",
      "A hash map? O(1) lookups go brrr.",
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
    pattern: /Math\.|math\.|sqrt|pow|abs|floor|ceil/,
    remarks: [
      "Math operations! Things are getting numerical.",
      "Crunching numbers. My favorite kind of crunching.",
    ],
  },
  {
    pattern: /try\s*{|try:|except|catch\s*\(/,
    remarks: [
      "Error handling! Someone's being responsible.",
      "try/catch: the 'I'm not sure if this works' safety net.",
      "Exception handling? What could possibly go wrong? ...Oh.",
    ],
  },
  {
    pattern: /class\s+\w+|struct\s+\w+/,
    remarks: [
      "Creating a class? Object-oriented problem solving. I respect the architecture.",
      "A class definition. You're building something serious.",
    ],
  },
  {
    pattern: /dp\[|memo\[|cache\[/,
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
    pattern: /stack\.|\.push\(|\.pop\(/,
    remarks: [
      "Stack operations! LIFO lifestyle.",
      "Push, pop, push, pop. The rhythm of stack-based solutions.",
    ],
  },
  {
    pattern: /queue|Queue|deque/,
    remarks: [
      "Queue spotted. BFS incoming?",
      "FIFO data structure. Orderly. I approve.",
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
  "The test expected something different. Story of my life, honestly.",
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
  "Flawless execution. I'll remember this moment. Then immediately try to beat your time.",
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
    // Reset pool if exhausted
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
  if (text.includes("roast") || text.includes("dangerous") || text.includes("nightmare")) return "roast";
  return "neutral";
}

export function getStartRemark(langId: string): BotRemark {
  // Language-specific + start remark
  const langPool = LANG_REMARKS[langId];
  const langRemark = langPool ? pickRandom(langPool) : null;
  const startRemark = pickRandom(ON_START_REMARKS);
  const text = langRemark || startRemark || "Let's go.";
  return { text, mood: "excited" };
}

export function getIdleRemark(): BotRemark | null {
  if (Math.random() > 0.3) return null; // Don't always comment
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

export function getCodeRemark(code: string, prevCode: string): BotRemark | null {
  // Detect significant deletion
  if (code.length < prevCode.length - 20) {
    if (Math.random() > 0.5) return null;
    const text = pickRandom(DELETE_REMARKS);
    if (text) return { text, mood: "neutral" };
  }

  // Detect new code patterns
  for (const { pattern, remarks } of CODE_PATTERN_REMARKS) {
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
