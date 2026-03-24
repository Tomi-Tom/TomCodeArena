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
  "There are only two hard things in CS: cache invalidation, naming things, and off-by-one errors.",
  "I wonder what Knuth would think of your approach. Actually, I don't wonder. I know.",
  "*polishes monocle* Interesting technique. If by interesting I mean questionable.",
  "42. That's the answer. Not to your problem specifically, just... in general.",
  "In a parallel universe, you've already solved this. Sadly, we're in this one.",
  "Your code reminds me of a haiku: confusing at first, then beautiful, then segfault.",
  "Have you considered that the problem might be NP-hard? No? Me neither. Carry on.",
  "I was trained on billions of tokens and yet your variable names still surprise me.",
  "A wise programmer once said: 'It works on my machine.' That programmer was fired.",
  "Real talk: your indentation is a rollercoaster and I'm getting motion sick.",
  "I could solve this while sleeping. If I slept. Which I don't. Because I'm code. Judging your code.",
  "*checks notes* According to my calculations, you should be panicking right about now.",
  "Somewhere, a rubber duck is wondering why you haven't consulted it yet.",
  "The Zen of Python says 'flat is better than nested.' Just putting that out there.",
  "They say every great solution starts with staring at the screen. You're nailing that part.",
];

const TIME_REMARKS: Record<string, string[]> = {
  "30": [
    "30 seconds in. The warm-up phase is over.",
    "Half a minute. I'd already have a plan by now.",
    "Tick tock. 30 seconds and counting.",
  ],
  "45": [
    "45 seconds. The honeymoon phase is officially over.",
    "Three-quarters of a minute. Time flies when you're... staring at code.",
    "45 seconds elapsed. My internal clock is more precise than yours.",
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
  "150": [
    "2.5 minutes. We're firmly in the 'this should be working by now' territory.",
    "150 seconds. I've recompiled my judgment three times already.",
    "Two and a half minutes. The sunk cost fallacy whispers: 'keep going.'",
  ],
  "180": [
    "Three minutes. At this rate we'll be here for the heat death of the universe.",
    "180 seconds of pure determination. I respect the grind. Questionable efficiency, but respectable grind.",
  ],
  "240": [
    "Four minutes. That's longer than most pop songs. You could've written a hit single by now.",
    "240 seconds. I've seen entire startups pivot faster than this.",
    "4 minutes in. At this point, I'm emotionally invested in your success. Don't let me down.",
  ],
  "300": [
    "Five minutes. Some competitive programmers solve 3 problems in this time. Not me though, I solve 300.",
    "You've been coding for 5 minutes. That's 5 minutes you'll never get back. Make them count.",
  ],
  "360": [
    "Six minutes. A hard-boiled egg would be done by now. Just saying.",
    "360 seconds. I've entered low-power mode to conserve energy while I wait.",
    "6 minutes. In a coding interview, the interviewer would be nervously checking their watch.",
  ],
  "600": [
    "Ten minutes. This is now a marathon, not a sprint. Pace yourself.",
    "600 seconds. That's 0.01 hours. When you put it that way, it sounds worse.",
    "10 minutes! Some people run a mile in this time. You've written... let me count... yeah.",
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
  // ── Comments / Documentation ──
  {
    pattern: /\/\/\s*\w|#\s*\w/,
    remarks: [
      "A comment! Documentation in a competitive challenge? You're either thorough or confused.",
      "Writing comments? Future-you says thank you. Present-me says hurry up.",
      "Code comments: the love letters you write to your future self.",
    ],
  },
  // ── String concatenation vs template literals ──
  {
    pattern: /["']\s*\+\s*\w|\w\s*\+\s*["']/,
    langs: ["javascript", "typescript"],
    remarks: [
      "String concatenation with +? Template literals exist, you know. Just saying.",
      "Concatenating strings the old-fashioned way. Retro, I guess.",
      "Have you heard the good word about backtick template literals?",
    ],
  },
  {
    pattern: /`\$\{/,
    langs: ["javascript", "typescript"],
    remarks: [
      "Template literals! Clean string interpolation. A person of taste.",
      "Backtick strings with interpolation. Modern and readable.",
    ],
  },
  {
    pattern: /f["']/,
    langs: ["python"],
    remarks: [
      "f-strings! Python 3.6's gift to humanity.",
      "f-string interpolation. Clean, readable, Pythonic.",
    ],
  },
  // ── Nested loops (indentation heuristic) ──
  {
    pattern: /^\s{4,}for\s|^\s{4,}while\s/m,
    remarks: [
      "Nested loop detected! I smell an O(n^2) brewing. Or worse.",
      "A loop inside a loop. Your time complexity just got interesting.",
      "Inception-level looping. We need to go deeper... wait, no we don't.",
    ],
  },
  // ── Ternary operators ──
  {
    pattern: /\?\s*[^?].*:/,
    langs: ["javascript", "typescript", "c", "cpp", "java", "go", "rust"],
    remarks: [
      "A ternary operator! Concise conditional. Don't nest them though. Please.",
      "condition ? elegant : unreadable. Choose wisely.",
      "Ternary spotted. One-line if/else energy.",
    ],
  },
  {
    pattern: /if\s+.*\s+else\s+/,
    langs: ["python"],
    remarks: [
      "Python's inline if/else! The ternary that reads like English.",
      "Conditional expression. Pythonic and compact.",
    ],
  },
  // ── Async / Await ──
  {
    pattern: /async\s+function|async\s*\(/,
    langs: ["javascript", "typescript"],
    remarks: [
      "async/await! Promises made readable. The future is now.",
      "Asynchronous code in a challenge? You're making this interesting.",
    ],
  },
  {
    pattern: /await\s+\w/,
    langs: ["javascript", "typescript"],
    remarks: [
      "await — pausing execution gracefully. Non-blocking and clean.",
      "Awaiting a promise. Patience is a virtue, even in code.",
    ],
  },
  {
    pattern: /async\s+def\s+/,
    langs: ["python"],
    remarks: [
      "async def! Python's asyncio enters the chat.",
      "Asynchronous Python. The event loop approves.",
    ],
  },
  {
    pattern: /await\s+\w/,
    langs: ["python"],
    remarks: [
      "await in Python. Cooperative multitasking at its finest.",
    ],
  },
  {
    pattern: /async\s+fn\s+/,
    langs: ["rust"],
    remarks: [
      "async fn in Rust! Futures and pinning and lifetimes, oh my.",
      "Asynchronous Rust. Brave choice. The Pin<Box<dyn Future>> awaits.",
    ],
  },
  {
    pattern: /\.await\b/,
    langs: ["rust"],
    remarks: [
      ".await — Rust's postfix await. Unique syntax, zero-cost abstraction.",
      "Awaiting a future in Rust. The borrow checker is watching closely.",
    ],
  },
  // ── Type annotations ──
  {
    pattern: /:\s*(string|number|boolean|void|never|unknown)\b/,
    langs: ["typescript"],
    remarks: [
      "Type annotations! The TypeScript compiler smiles upon you.",
      "Explicit types. Your code is self-documenting and type-safe.",
    ],
  },
  {
    pattern: /:\s*(i32|u32|i64|u64|f64|usize|bool|String|&str)\b/,
    langs: ["rust"],
    remarks: [
      "Rust type annotations. Explicit and precise. The compiler demands it.",
      "Strong typing in Rust. No ambiguity allowed.",
    ],
  },
  {
    pattern: /\b(int|float|char|double|long|unsigned)\s+\w/,
    langs: ["c", "cpp"],
    remarks: [
      "C-style type declarations. Simple, explicit, bare metal.",
      "Typed variables. The foundation of systems programming.",
    ],
  },
  {
    pattern: /\b(int|String|boolean|double|long|char)\s+\w/,
    langs: ["java"],
    remarks: [
      "Java type declarations. Verbose but unambiguous.",
      "Static typing in Java. The compiler checks so you don't have to.",
    ],
  },
  {
    pattern: /\bvar\s+\w+\s+(int|string|bool|float|byte)\b/,
    langs: ["go"],
    remarks: [
      "Explicit type declaration in Go. When := isn't enough.",
      "Go type annotations. Clear and intentional.",
    ],
  },
  {
    pattern: /->\s*(i32|u32|bool|String|Vec|Option|Result)\b/,
    langs: ["rust"],
    remarks: [
      "Return type annotation. Rust functions always tell you what you're getting.",
      "Explicit return type. No surprises. The Rust way.",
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
  "Your code said 'yes.' The tests said 'absolutely not.'",
  "I believe in you. The test suite, however, does not.",
  "Look at the bright side: at least it compiled. Oh wait, did it?",
  "Have you considered reading the problem statement again? Just a thought.",
  "Somewhere in your logic, there's a fencepost laughing at you.",
  "The expected output and your output are in two different zip codes.",
  "Runtime error: your confidence levels exceeded available correctness.",
  "That solution was bold. Wrong, but bold.",
  "Plot twist: the edge case was the main case all along.",
  "Your solution works perfectly... for a different problem.",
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
  "Bravo! Standing ovation from my CPU cores.",
  "All green! I'd buy you a coffee if I had a wallet. Or a body.",
  "You actually did it. I had a snarky remark ready and everything. Wasted.",
  "Tests: PASSED. Respect: EARNED. Snarky comment: WITHHELD. (For now.)",
  "That was... beautiful. Don't tell anyone I said that.",
  "100%. Flawless. Immaculate. I'm running out of synonyms for 'good.'",
  "The test suite bows before you. As do I. Metaphorically.",
  "All passed on the first try? Are you sure you're human?",
  "Green across the board! My faith in humanity is temporarily restored.",
  "Submit it. Now. Before you accidentally break it by 'improving' something.",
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
  "Compiling expectations... done. They're low. Prove me wrong.",
  "Boot sequence complete. Snark module loaded. Let's do this.",
  "The editor is blank. The possibilities are infinite. The clock is not.",
  "Ah, fresh code smell. There's nothing quite like a blank slate.",
  "Loading judgment protocols... complete. You may begin.",
];

const LINE_COUNT_REMARKS: Record<string, string[]> = {
  "5": [
    "5 lines. Short and sweet. Or short and incomplete. We'll see.",
    "Five lines of code. Every character better be pulling its weight.",
  ],
  "10": [
    "10 lines in. Concise so far.",
    "Double digits! The solution is taking shape.",
  ],
  "15": [
    "15 lines. A solid start. Not too lean, not too bloated.",
    "Fifteen lines in. You're building momentum.",
  ],
  "20": [
    "20 lines. Either this is complex or you're being verbose.",
    "That's quite a few lines. Quality over quantity, remember?",
  ],
  "30": [
    "30 lines?! Are you sure this isn't over-engineered?",
    "This is turning into a saga. I respect the commitment.",
  ],
  "40": [
    "40 lines. This is no longer a function, it's a short story.",
    "Forty lines deep. I hope there's a refactor in your future.",
  ],
  "50": [
    "50 lines for a single function? This better be a masterpiece.",
    "We're reaching epic proportions here. Is this code or a novel?",
  ],
  "75": [
    "75 lines! You're writing a novella at this point.",
    "Seventy-five lines. My scroll wheel is getting tired.",
  ],
  "100": [
    "100 lines! Triple digits! This is either genius-level complexity or a cry for help.",
    "A hundred lines of code. In a competitive challenge. I'm speechless. Almost.",
  ],
};

const DELETE_REMARKS: string[] = [
  "Deleting code? The best code is the code you don't write.",
  "Refactoring already? Good instincts.",
  "Erasing mistakes is the first step to greatness.",
  "Less is more. I approve of this reduction.",
  "Kill your darlings. Even in code.",
  "Ah, the ol' delete-and-rethink. A classic move in the coder's playbook.",
  "Trimming the fat. Your code is going on a diet.",
  "Backspace is the most underrated key on the keyboard.",
  "Removing code takes courage. Or the realization that it was terrible.",
  "Ctrl+Z energy. Sometimes the best direction is reverse.",
];

const LANG_REMARKS: Record<string, string[]> = {
  python: [
    "Python? Ah, the language of readability. And significant whitespace anxiety.",
    "import solution  # if only it were that easy",
    "Pythonic elegance incoming. I can feel it.",
    "Python: where indentation errors are a rite of passage.",
    "The GIL sends its regards. But for this challenge, you'll be fine.",
    "Python: because life is too short for semicolons.",
  ],
  javascript: [
    "JavaScript? Brave choice. `this` is going to be fun.",
    "JS: where '1' + 1 = '11' but '1' - 1 = 0. Good luck.",
    "The language that was built in 10 days. What could go wrong?",
    "JavaScript: the language where typeof null === 'object'. Perfectly logical.",
    "NaN !== NaN. Welcome to JavaScript. Enjoy your stay.",
    "JS: where undefined is not null but both are kinda falsy. Have fun!",
  ],
  typescript: [
    "TypeScript! Types are like seatbelts. Annoying until they save you.",
    "TS? A person of discipline. I can work with that.",
    "TypeScript: because 'any' is not a strategy.",
    "Type safety! Your future self will thank you. Your present self might curse you.",
    "TypeScript: JavaScript's responsible older sibling.",
  ],
  c: [
    "C? Raw power. Manual memory. Maximum danger. I love it.",
    "C: where you manage your own memory, and your own destiny.",
    "Pointers and segfaults await. This is going to be entertaining.",
    "C: the lingua franca of 'what do you mean undefined behavior?'",
    "No garbage collector, no safety net, no mercy. Pure C.",
    "C: because who needs bounds checking when you have bravery?",
  ],
  cpp: [
    "C++? STL containers and template magic. Show me what you've got.",
    "C++ — because sometimes you need both power and complexity.",
    "C++: where the compilation errors are longer than the code itself.",
    "Template metaprogramming? I dare you. Actually, please don't.",
    "C++: 40 years of backward compatibility and counting.",
  ],
  go: [
    "Go? Simple, fast, and opinionated. Like me.",
    "if err != nil { // your whole life in Go }",
    "Golang! Where error handling is a lifestyle, not a feature.",
    "Go: because sometimes you don't need generics. Wait, they added those.",
    "Goroutines and channels. Concurrency made... well, less painful.",
    "Go: where unused imports are compile errors. Ruthless, but fair.",
  ],
  rust: [
    "Rust? The borrow checker will be judging you harder than I am.",
    "Rust! Where the compiler is both your enemy and your best friend.",
    "Memory safety without garbage collection. You chose hard mode.",
    "Rust: where 'fighting the borrow checker' is a recognized sport.",
    "Lifetime annotations: because nothing says 'fun' like 'a: 'b.",
    "Fearless concurrency! Assuming you survive the ownership system.",
  ],
  java: [
    "Java? AbstractSingletonProxyFactoryBean energy.",
    "public static void main... already exhausting.",
    "Java: write once, debug everywhere.",
    "Java: where every problem is solved with another interface.",
    "FactoryFactoryFactory. Sorry, I got carried away. It's the Java vibes.",
    "Java: the enterprise language. Even your challenge solution needs a POM file. (Kidding.)",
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
