"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getChallenge, getChallenges, getDifficultyInfo, TIER_COLORS } from "@/lib/challenges";
import { runTests, runTestsRemote, type TestResult } from "@/lib/runner";
import { saveEntry, getBestForChallenge, getStreak } from "@/lib/leaderboard";
import { LANGUAGES, getLanguage, getDefaultLanguageId, type Language } from "@/lib/languages";

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
}

// Basic syntax highlighting: produces HTML with colored spans
function highlightCode(code: string, keywords: Set<string>, commentPrefix: string): string {
  const escape = (s: string) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  const lines = code.split("\n");
  return lines
    .map((line) => {
      let result = "";
      let i = 0;
      while (i < line.length) {
        // Single-line comment
        if (
          (commentPrefix === "//" && line[i] === "/" && line[i + 1] === "/") ||
          (commentPrefix === "#" && line[i] === "#")
        ) {
          result += `<span class="hl-comment">${escape(line.slice(i))}</span>`;
          i = line.length;
          continue;
        }
        // String (double or single quote or backtick)
        if (line[i] === '"' || line[i] === "'" || line[i] === "`") {
          const quote = line[i];
          let j = i + 1;
          while (j < line.length && line[j] !== quote) {
            if (line[j] === "\\") j++;
            j++;
          }
          j = Math.min(j + 1, line.length);
          result += `<span class="hl-string">${escape(line.slice(i, j))}</span>`;
          i = j;
          continue;
        }
        // Number
        if (/\d/.test(line[i]) && (i === 0 || !/\w/.test(line[i - 1]))) {
          let j = i;
          while (j < line.length && /[\d.]/.test(line[j])) j++;
          result += `<span class="hl-number">${escape(line.slice(i, j))}</span>`;
          i = j;
          continue;
        }
        // Word (keyword or identifier)
        if (/[a-zA-Z_$]/.test(line[i])) {
          let j = i;
          while (j < line.length && /[\w$]/.test(line[j])) j++;
          const word = line.slice(i, j);
          if (keywords.has(word)) {
            result += `<span class="hl-keyword">${escape(word)}</span>`;
          } else {
            result += escape(word);
          }
          i = j;
          continue;
        }
        // Brackets / parens
        if ("()[]{}".includes(line[i])) {
          result += `<span class="hl-bracket">${escape(line[i])}</span>`;
          i++;
          continue;
        }
        result += escape(line[i]);
        i++;
      }
      return result;
    })
    .join("\n");
}

// Particle system for victory - dramatic burst effect
function VictoryParticles() {
  const particles = useMemo(() => {
    const colors = ["#d4af37", "#b8962e", "#f0d78c", "#8a6d3b", "#a0845c", "#e8c55a"];
    // Create multiple waves of particles
    return Array.from({ length: 60 }, (_, i) => {
      const angle = (Math.random() * 360) * (Math.PI / 180);
      const distance = 60 + Math.random() * 160;
      return {
        id: i,
        left: `${30 + Math.random() * 40}%`,
        top: `${30 + Math.random() * 40}%`,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: `${Math.random() * 1.5}s`,
        duration: `${1.2 + Math.random() * 1.8}s`,
        x: `${Math.cos(angle) * distance}px`,
        y: `${Math.sin(angle) * distance - 60}px`,
        size: 2 + Math.random() * 6,
        type: i % 4 === 0 ? "sparkle" : "burst",
      };
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
      {particles.map((p) => (
        <div
          key={p.id}
          className={p.type === "sparkle" ? "particle-sparkle" : "particle-burst"}
          style={{
            left: p.left,
            top: p.top,
            backgroundColor: p.color,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
            "--particle-x": p.x,
            "--particle-y": p.y,
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
            borderRadius: p.type === "sparkle" ? "0" : "50%",
            transform: p.type === "sparkle" ? "rotate(45deg)" : undefined,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

// Animated checkmark SVG
function AnimatedCheck({ delay }: { delay: number }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" stroke="#00ff88" strokeWidth="2" fill="rgba(0,255,136,0.1)"
        style={{ opacity: 0, animation: `fade-in 0.3s ease-out ${delay}ms forwards` }} />
      <polyline
        points="8 12 11 15 16 9"
        stroke="#00ff88"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="20"
        style={{
          strokeDashoffset: 20,
          animation: `checkmark-draw 0.4s ease-out ${delay + 150}ms forwards`,
        }}
      />
    </svg>
  );
}

// Animated cross SVG
function AnimatedCross({ delay }: { delay: number }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" stroke="#ff4466" strokeWidth="2" fill="rgba(255,68,102,0.1)"
        style={{ opacity: 0, animation: `fade-in 0.3s ease-out ${delay}ms forwards` }} />
      <line x1="9" y1="9" x2="15" y2="15" stroke="#ff4466" strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray="20"
        style={{ strokeDashoffset: 20, animation: `cross-draw 0.4s ease-out ${delay + 100}ms forwards` }} />
      <line x1="15" y1="9" x2="9" y2="15" stroke="#ff4466" strokeWidth="2.5" strokeLinecap="round"
        strokeDasharray="20"
        style={{ strokeDashoffset: 20, animation: `cross-draw 0.4s ease-out ${delay + 200}ms forwards` }} />
    </svg>
  );
}

// Streak flame icon
function StreakFlame({ count }: { count: number }) {
  const size = Math.min(14 + count * 2, 28);
  const intensity = Math.min(0.4 + count * 0.1, 1);
  return (
    <span className="streak-flame inline-flex items-center gap-1">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        className="streak-flame-icon"
        style={{ filter: `drop-shadow(0 0 ${3 + count}px rgba(212, 175, 55, ${intensity}))` }}
      >
        <path
          d="M12 23c-4.97 0-9-3.58-9-8 0-3.07 2.31-6.64 4-8.5 0 0 1.5 2.5 3 2.5.82 0 1-1 1-2 0-2-1-3.5-2-5 3 0 7 3 7 7 0 1-.5 2-1.5 2S13 9 13 8c0 0-1.5 2-1.5 4.5 0 1.93 1.57 3.5 3.5 3.5 2.5 0 4-2.04 4-4.5 0-.5-.08-1-.2-1.5C20.15 12.65 21 15.13 21 17c0 3.31-4.03 6-9 6z"
          fill={`rgba(212, 175, 55, ${intensity})`}
          stroke="none"
        />
      </svg>
      <span className="text-arena-yellow font-bold tabular-nums text-xs">{count}</span>
    </span>
  );
}

// Opponent avatar with typing animation and pulse ring
function OpponentAvatar({ isTyping, progress }: { isTyping: boolean; progress: number }) {
  const eyeX = isTyping ? Math.sin(Date.now() / 500) * 1 : 0;
  return (
    <div className="relative flex items-center gap-2">
      <div className="relative">
        {isTyping && <div className="opponent-ring" />}
        <div className={`w-9 h-9 rounded-full bg-arena-purple/20 border-2 flex items-center justify-center text-arena-purple overflow-hidden transition-all duration-300 ${
          progress > 80 ? "border-arena-red/60 bg-arena-red/10" : isTyping ? "border-arena-purple/60 animate-float" : "border-arena-purple/30"
        }`}>
          {/* Robot face SVG */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            {/* Head */}
            <rect x="4" y="6" width="16" height="14" rx="3" fill="rgba(170,102,255,0.2)" stroke="currentColor" strokeWidth="1.5" />
            {/* Antenna */}
            <line x1="12" y1="6" x2="12" y2="2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="12" cy="2" r="1.5" fill={isTyping ? "#aa66ff" : "rgba(170,102,255,0.4)"} className={isTyping ? "animate-glow-pulse" : ""} />
            {/* Eyes */}
            <circle cx={9 + eyeX} cy="12" r="2" fill={progress > 80 ? "#ff4466" : "#aa66ff"} />
            <circle cx={15 + eyeX} cy="12" r="2" fill={progress > 80 ? "#ff4466" : "#aa66ff"} />
            {/* Mouth */}
            <path d={isTyping ? "M9 17 L11 16 L13 17 L15 16" : "M9 17 L15 17"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      {isTyping && (
        <div className="flex items-center gap-0.5">
          <span className="w-1.5 h-1.5 rounded-full bg-arena-purple" style={{ animation: "opponent-typing 1s ease-in-out infinite", animationDelay: "0ms" }} />
          <span className="w-1.5 h-1.5 rounded-full bg-arena-purple" style={{ animation: "opponent-typing 1s ease-in-out infinite", animationDelay: "200ms" }} />
          <span className="w-1.5 h-1.5 rounded-full bg-arena-purple" style={{ animation: "opponent-typing 1s ease-in-out infinite", animationDelay: "400ms" }} />
        </div>
      )}
    </div>
  );
}

export default function ChallengePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const challenge = getChallenge(id);
  const allChallenges = getChallenges();

  const [languageId, setLanguageId] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("codearena_language") || getDefaultLanguageId();
    }
    return getDefaultLanguageId();
  });
  const [code, setCode] = useState("");
  const [results, setResults] = useState<TestResult[] | null>(null);
  const [timer, setTimer] = useState(0);
  const [running, setRunning] = useState(false);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [opponentProgress, setOpponentProgress] = useState(0);
  const [opponentFinished, setOpponentFinished] = useState(false);
  const [opponentTime, setOpponentTime] = useState(0);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [playerName, setPlayerName] = useState("Player");
  const [mobileTab, setMobileTab] = useState<"problem" | "code" | "results">("code");
  const [streak, setStreak] = useState({ current: 0, best: 0, lastDate: "" });
  const [expandedTest, setExpandedTest] = useState<number | null>(null);
  const [showVictoryOverlay, setShowVictoryOverlay] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [cursorInfo, setCursorInfo] = useState({ line: 1, col: 1 });

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const opponentRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerValueRef = useRef(0);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);

  const currentLang: Language = getLanguage(languageId) || LANGUAGES[0];

  const updateCursorInfo = useCallback(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    const pos = ta.selectionStart;
    const before = ta.value.substring(0, pos);
    const line = (before.match(/\n/g) || []).length + 1;
    const col = pos - before.lastIndexOf("\n");
    setCursorInfo({ line, col });
  }, []);

  // Sync scroll between textarea and highlight overlay
  const handleScroll = useCallback(() => {
    if (textareaRef.current && highlightRef.current) {
      highlightRef.current.scrollTop = textareaRef.current.scrollTop;
      highlightRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  }, []);

  const highlighted = useMemo(() => highlightCode(code, currentLang.keywords, currentLang.commentPrefix), [code, currentLang]);

  const getStarterCode = useCallback((lang: Language) => {
    if (!challenge) return "";
    if (lang.local) return challenge.starterCode;
    return lang.generateStarter(challenge.functionName, challenge.testCases);
  }, [challenge]);

  useEffect(() => {
    if (challenge) {
      setCode(getStarterCode(currentLang));
      const best = getBestForChallenge(challenge.id);
      setBestTime(best ? best.time : null);
    }
    setStreak(getStreak());
  }, [challenge, currentLang, getStarterCode]);

  const handleLanguageChange = useCallback((newLangId: string) => {
    setLanguageId(newLangId);
    try { localStorage.setItem("codearena_language", newLangId); } catch { /* noop */ }
    const lang = getLanguage(newLangId) || LANGUAGES[0];
    if (challenge) {
      setCode(lang.local ? challenge.starterCode : lang.generateStarter(challenge.functionName, challenge.testCases));
    }
    setResults(null);
    setLangDropdownOpen(false);
  }, [challenge]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("codearena_player_name");
      if (saved) setPlayerName(saved);
    } catch {
      /* noop */
    }
  }, []);

  const stopTimers = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (opponentRef.current) clearInterval(opponentRef.current);
  }, []);

  const startChallenge = useCallback(() => {
    setStarted(true);
    setFinished(false);
    setResults(null);
    setTimer(0);
    setOpponentProgress(0);
    setOpponentFinished(false);
    setOpponentTime(0);
    setShowVictoryOverlay(false);

    timerRef.current = setInterval(() => {
      setTimer((t) => {
        timerValueRef.current = t + 1;
        return t + 1;
      });
    }, 1000);

    const diffLevel = challenge ? getDifficultyInfo(challenge.difficulty).level : 7;
    const difficultyMultiplier = 0.4 + (diffLevel / 20) * 1.6;
    const solveTime = (20 + Math.random() * 100) * difficultyMultiplier;
    const stepInterval = 200;
    const steps = solveTime * (1000 / stepInterval);
    let step = 0;
    opponentRef.current = setInterval(() => {
      step++;
      const jitter = Math.random() * 0.3;
      const progress = Math.min(100, (step / steps) * 100 + jitter);
      setOpponentProgress(progress);
      if (progress >= 100) {
        clearInterval(opponentRef.current!);
        setOpponentFinished(true);
        setOpponentTime(Math.round(solveTime));
      }
    }, stepInterval);
  }, [challenge]);

  useEffect(() => {
    return () => stopTimers();
  }, [stopTimers]);

  const handleRun = useCallback(async () => {
    if (!challenge) return;
    if (!started) startChallenge();

    setRunning(true);
    setExpandedTest(null);
    setMobileTab("results");

    let testResults: TestResult[];
    try {
      if (currentLang.local) {
        await new Promise((r) => setTimeout(r, 100));
        testResults = runTests(code, challenge.functionName, challenge.testCases);
      } else {
        testResults = await runTestsRemote(code, challenge.functionName, challenge.testCases, currentLang);
      }
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : String(e);
      testResults = challenge.testCases.map((tc) => ({
        label: tc.label,
        passed: false,
        expected: tc.expected,
        actual: undefined,
        error: `Error: ${errMsg}`,
      }));
    }

    setResults(testResults);
    setRunning(false);

    const firstFail = testResults.findIndex((r) => !r.passed);
    if (firstFail !== -1) setExpandedTest(firstFail);

    const allTestsPassed = testResults.every((r) => r.passed);
    if (allTestsPassed && !finished) {
      const currentTime = timerValueRef.current;
      setFinished(true);
      stopTimers();
      saveEntry({
        challengeId: challenge.id,
        time: currentTime,
        passed: testResults.filter((r) => r.passed).length,
        total: testResults.length,
        date: new Date().toISOString(),
        playerName,
      });
      const best = getBestForChallenge(challenge.id);
      setBestTime(best ? best.time : null);
      setStreak(getStreak());
      setShowVictoryOverlay(true);
      setTimeout(() => setShowVictoryOverlay(false), 4000);
    }
  }, [challenge, code, started, finished, playerName, startChallenge, stopTimers, currentLang]);

  const handleRestart = useCallback(() => {
    stopTimers();
    setStarted(false);
    setFinished(false);
    setResults(null);
    setTimer(0);
    timerValueRef.current = 0;
    setOpponentProgress(0);
    setOpponentFinished(false);
    setOpponentTime(0);
    setExpandedTest(null);
    setShowVictoryOverlay(false);
    setCode(getStarterCode(currentLang));
  }, [currentLang, stopTimers, getStarterCode]);

  const handleResetCode = useCallback(() => {
    setCode(getStarterCode(currentLang));
  }, [currentLang, getStarterCode]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const hasSelection = start !== end;

      // Cmd/Ctrl+Enter → run
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        handleRun();
        return;
      }

      // Cmd/Ctrl+D → duplicate line
      if ((e.metaKey || e.ctrlKey) && e.key === "d") {
        e.preventDefault();
        const lineStart = code.lastIndexOf("\n", start - 1) + 1;
        const lineEnd = code.indexOf("\n", start);
        const line = code.substring(lineStart, lineEnd === -1 ? code.length : lineEnd);
        const insertPos = lineEnd === -1 ? code.length : lineEnd;
        const newCode = code.substring(0, insertPos) + "\n" + line + code.substring(insertPos);
        setCode(newCode);
        setTimeout(() => {
          const newPos = start + line.length + 1;
          target.selectionStart = target.selectionEnd = newPos;
        }, 0);
        return;
      }

      // Cmd/Ctrl+/ → toggle comment
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        const prefix = currentLang.commentPrefix + " ";
        const lineStart = code.lastIndexOf("\n", start - 1) + 1;
        const lineEnd = code.indexOf("\n", start);
        const line = code.substring(lineStart, lineEnd === -1 ? code.length : lineEnd);
        let newCode: string;
        let cursorDelta: number;
        if (line.trimStart().startsWith(currentLang.commentPrefix)) {
          // Uncomment
          const idx = line.indexOf(currentLang.commentPrefix);
          const removeLen = line[idx + currentLang.commentPrefix.length] === " " ? prefix.length : currentLang.commentPrefix.length;
          newCode = code.substring(0, lineStart + idx) + line.substring(idx + removeLen) + code.substring(lineEnd === -1 ? code.length : lineEnd);
          cursorDelta = -removeLen;
        } else {
          // Comment
          const indent = line.match(/^(\s*)/)?.[1] || "";
          newCode = code.substring(0, lineStart) + indent + prefix + line.substring(indent.length) + code.substring(lineEnd === -1 ? code.length : lineEnd);
          cursorDelta = prefix.length;
        }
        setCode(newCode);
        setTimeout(() => {
          target.selectionStart = target.selectionEnd = Math.max(lineStart, start + cursorDelta);
        }, 0);
        return;
      }

      // Tab / Shift+Tab → indent/dedent (supports selection)
      if (e.key === "Tab") {
        e.preventDefault();
        if (hasSelection) {
          // Multi-line indent/dedent
          const lineStart = code.lastIndexOf("\n", start - 1) + 1;
          const selectedText = code.substring(lineStart, end);
          const lines = selectedText.split("\n");
          let modified: string[];
          if (e.shiftKey) {
            modified = lines.map((l) => l.startsWith("  ") ? l.substring(2) : l.startsWith("\t") ? l.substring(1) : l);
          } else {
            modified = lines.map((l) => "  " + l);
          }
          const joined = modified.join("\n");
          const newCode = code.substring(0, lineStart) + joined + code.substring(end);
          setCode(newCode);
          setTimeout(() => {
            target.selectionStart = lineStart;
            target.selectionEnd = lineStart + joined.length;
          }, 0);
        } else if (e.shiftKey) {
          // Dedent current line
          const lineStart = code.lastIndexOf("\n", start - 1) + 1;
          const lineText = code.substring(lineStart);
          if (lineText.startsWith("  ")) {
            const newCode = code.substring(0, lineStart) + lineText.substring(2);
            setCode(newCode);
            setTimeout(() => { target.selectionStart = target.selectionEnd = Math.max(lineStart, start - 2); }, 0);
          }
        } else {
          const newCode = code.substring(0, start) + "  " + code.substring(end);
          setCode(newCode);
          setTimeout(() => { target.selectionStart = target.selectionEnd = start + 2; }, 0);
        }
        return;
      }

      // Enter → auto-indent
      if (e.key === "Enter") {
        e.preventDefault();
        const lineStart = code.lastIndexOf("\n", start - 1) + 1;
        const currentLine = code.substring(lineStart, start);
        const indent = currentLine.match(/^(\s*)/)?.[1] || "";
        const charBefore = code[start - 1];
        const charAfter = code[start];
        const openers: Record<string, string> = { "{": "}", "(": ")", "[": "]" };

        if (charBefore && openers[charBefore] && charAfter === openers[charBefore]) {
          // Cursor between brackets: expand with extra indent
          const newCode = code.substring(0, start) + "\n" + indent + "  " + "\n" + indent + code.substring(end);
          setCode(newCode);
          setTimeout(() => {
            const pos = start + 1 + indent.length + 2;
            target.selectionStart = target.selectionEnd = pos;
          }, 0);
        } else {
          // Extra indent after opener at end of line
          const trimmed = currentLine.trimEnd();
          const lastChar = trimmed[trimmed.length - 1];
          const extraIndent = lastChar && "{([".includes(lastChar) ? "  " : "";
          const newCode = code.substring(0, start) + "\n" + indent + extraIndent + code.substring(end);
          setCode(newCode);
          setTimeout(() => {
            target.selectionStart = target.selectionEnd = start + 1 + indent.length + extraIndent.length;
          }, 0);
        }
        return;
      }

      // Backspace → smart dedent (remove 2 spaces if at indent boundary)
      if (e.key === "Backspace" && !hasSelection) {
        const lineStart = code.lastIndexOf("\n", start - 1) + 1;
        const beforeCursor = code.substring(lineStart, start);
        if (beforeCursor.length >= 2 && beforeCursor.length % 2 === 0 && /^\s+$/.test(beforeCursor)) {
          e.preventDefault();
          const newCode = code.substring(0, start - 2) + code.substring(start);
          setCode(newCode);
          setTimeout(() => { target.selectionStart = target.selectionEnd = start - 2; }, 0);
          return;
        }
        // Skip over closing bracket/quote if it's the auto-inserted pair
        const charBefore = code[start - 1];
        const charAfter = code[start];
        const closers: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };
        if (charBefore && closers[charBefore] === charAfter) {
          e.preventDefault();
          const newCode = code.substring(0, start - 1) + code.substring(start + 1);
          setCode(newCode);
          setTimeout(() => { target.selectionStart = target.selectionEnd = start - 1; }, 0);
          return;
        }
      }

      // Auto-close brackets and quotes
      const pairs: Record<string, string> = { "(": ")", "[": "]", "{": "}", '"': '"', "'": "'", "`": "`" };
      if (pairs[e.key] && !hasSelection) {
        // Skip over closing char if typing the same closer
        if (code[start] === e.key && (e.key === '"' || e.key === "'" || e.key === "`" || e.key === ")" || e.key === "]" || e.key === "}")) {
          e.preventDefault();
          setTimeout(() => { target.selectionStart = target.selectionEnd = start + 1; }, 0);
          return;
        }
        e.preventDefault();
        const newCode = code.substring(0, start) + e.key + pairs[e.key] + code.substring(end);
        setCode(newCode);
        setTimeout(() => { target.selectionStart = target.selectionEnd = start + 1; }, 0);
        return;
      }

      // Skip over closing bracket/quote when typing it
      const closingChars = new Set([")", "]", "}"]);
      if (closingChars.has(e.key) && code[start] === e.key) {
        e.preventDefault();
        setTimeout(() => { target.selectionStart = target.selectionEnd = start + 1; }, 0);
        return;
      }
    },
    [code, handleRun, currentLang]
  );

  if (!challenge) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4 animate-fade-in">
        <p className="text-arena-red text-xl font-bold">Challenge not found</p>
        <p className="text-arena-muted text-sm">The challenge you are looking for does not exist.</p>
        <Link
          href="/"
          className="px-6 py-3 bg-arena-green text-background font-bold rounded-lg hover:bg-arena-green/90 transition-colors"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  const currentIndex = allChallenges.findIndex((c) => c.id === id);
  const nextChallenge = allChallenges[(currentIndex + 1) % allChallenges.length];
  const prevChallenge = allChallenges[(currentIndex - 1 + allChallenges.length) % allChallenges.length];
  const passedCount = results ? results.filter((r) => r.passed).length : 0;
  const allPassed = results ? results.every((r) => r.passed) : false;

  const challengeDiffInfo = getDifficultyInfo(challenge.difficulty);
  const challengeTierColors = TIER_COLORS[challengeDiffInfo.tier];
  const diffColor = challengeTierColors.text;

  const playerWon = finished && (timer < opponentTime || !opponentFinished);
  const playerLost = finished && opponentFinished && timer > opponentTime;
  const tied = finished && opponentFinished && timer === opponentTime;

  // Timer styling based on urgency - reacts to both time elapsed and opponent progress
  const timerClass = (() => {
    if (finished) return "text-arena-green";
    if (!started) return "text-arena-muted";
    // Critical: opponent almost done or very long time elapsed
    if (opponentProgress > 90 && !opponentFinished) return "text-arena-red animate-timer-shake";
    if (timer >= 120) return "text-arena-red animate-timer-critical";
    if (timer >= 90) return "text-arena-red animate-timer-critical";
    // Warning: opponent progressing or moderate time
    if (opponentProgress > 70 && !opponentFinished) return "text-arena-yellow animate-timer-pulse";
    if (timer >= 60) return "text-arena-yellow animate-timer-pulse";
    // Mild urgency
    if (timer >= 30) return "text-arena-yellow";
    return "text-foreground";
  })();

  // Timer size scales up with urgency
  const timerSizeClass = (() => {
    if (opponentProgress > 90 && !opponentFinished && !finished) return "text-3xl";
    if (opponentProgress > 80 && !opponentFinished && !finished) return "text-2xl";
    if (timer >= 90 && !finished) return "text-2xl";
    if (timer >= 60 && !finished) return "text-xl";
    return "text-lg";
  })();

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Victory/Defeat full-screen overlay */}
      {showVictoryOverlay && (
        <div className={`fixed inset-0 z-[100] flex items-center justify-center ${playerWon ? "victory-overlay" : playerLost ? "defeat-overlay" : "victory-overlay"}`}>
          <VictoryParticles />
          <div className={`text-center relative z-30 ${playerWon ? "animate-victory" : playerLost ? "animate-defeat" : "animate-victory"}`}>
            <h2 className={`text-5xl sm:text-7xl font-bold mb-4 ${
              playerWon ? "text-arena-green animate-hero-glow" : playerLost ? "text-arena-red" : "text-arena-yellow"
            }`}>
              {playerWon ? "VICTORY!" : tied ? "TIE!" : "DEFEAT!"}
            </h2>
            <p className="text-xl text-arena-muted mb-2">
              {playerWon
                ? `Solved in ${timer}s -- faster than the opponent!`
                : tied
                ? `Both solved in ${timer}s!`
                : `Solved in ${timer}s -- opponent was faster at ${opponentTime}s`}
            </p>
            {streak.current > 0 && (
              <div className="flex items-center justify-center gap-2 mt-3">
                <StreakFlame count={streak.current} />
                <span className="text-arena-yellow text-sm">day streak!</span>
              </div>
            )}
            <button
              onClick={() => setShowVictoryOverlay(false)}
              className="mt-6 px-6 py-2 border border-arena-border/50 rounded-lg text-sm text-arena-muted hover:text-foreground hover:bg-arena-card/50 transition-all"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* Top Bar */}
      <header className="border-b border-arena-border glass sticky top-0 z-50">
        <div className="max-w-full mx-auto px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 md:gap-4 min-w-0">
            <Link href="/" className="font-display text-arena-green hover:text-arena-green/80 transition-colors font-bold shrink-0" style={{ letterSpacing: "-0.02em" }}>
              CA
            </Link>
            <span className="text-arena-border hidden sm:inline">|</span>
            <span className="font-display font-semibold truncate" style={{ letterSpacing: "-0.02em" }}>{challenge.title}</span>
            <span className={`text-xs font-bold ${diffColor} shrink-0 ${challengeTierColors.glow} px-1.5 py-0.5 rounded border ${challengeTierColors.border} ${challengeTierColors.bg}`}>
              [Lv.{challengeDiffInfo.level} {challengeDiffInfo.tier}]
            </span>
            <span className="text-xs px-2 py-0.5 rounded bg-arena-dark border border-arena-border text-arena-muted hidden md:inline">
              {challenge.category}
            </span>
          </div>
          <div className="flex items-center gap-3 md:gap-6 shrink-0">
            {/* Timer - large and dramatic */}
            <div className="flex items-center gap-2">
              <span className={`font-bold tabular-nums transition-all duration-300 ${timerClass} ${timerSizeClass}`}>
                {formatTime(timer)}
              </span>
            </div>
            {bestTime !== null && (
              <div className="text-xs text-arena-muted hidden sm:block">
                Best: <span className="text-arena-green tabular-nums">{bestTime}s</span>
              </div>
            )}
            {streak.current > 0 && (
              <div className="hidden lg:flex">
                <StreakFlame count={streak.current} />
              </div>
            )}
            <div className="hidden md:flex items-center gap-2">
              <input
                type="text"
                value={playerName}
                onChange={(e) => {
                  setPlayerName(e.target.value);
                  try {
                    localStorage.setItem("codearena_player_name", e.target.value);
                  } catch {
                    /* noop */
                  }
                }}
                className="bg-arena-dark border border-arena-border rounded px-2 py-1 text-xs w-24 focus:outline-none focus:border-arena-green transition-colors"
                placeholder="Name"
              />
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => router.push(`/challenge/${prevChallenge.id}`)}
                className="p-1.5 rounded border border-arena-border hover:bg-arena-card transition-colors text-arena-muted hover:text-foreground"
                title="Previous challenge"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
              </button>
              <button
                onClick={() => router.push(`/challenge/${nextChallenge.id}`)}
                className="p-1.5 rounded border border-arena-border hover:bg-arena-card transition-colors text-arena-muted hover:text-foreground"
                title="Next challenge"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Tab Bar */}
      <div className="lg:hidden flex border-b border-arena-border bg-arena-dark">
        {(["problem", "code", "results"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`mobile-tab flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors ${
              mobileTab === tab ? "active text-arena-green" : "text-arena-muted hover:text-foreground"
            }`}
          >
            {tab}
            {tab === "results" && results && (
              <span className={`ml-1 ${allPassed ? "text-arena-green" : "text-arena-red"}`}>
                ({passedCount}/{results.length})
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row">
        {/* Left Panel: Problem Description */}
        <div
          className={`lg:w-[420px] lg:min-w-[320px] border-r border-arena-border overflow-y-auto bg-arena-dark/40 transition-all duration-300 ${
            mobileTab === "problem" ? "flex-1 p-4 lg:p-6" : "hidden lg:block lg:p-6"
          }`}
        >
          <h2 className="text-xl font-bold mb-4">{challenge.title}</h2>
          <p className="text-sm text-arena-muted leading-relaxed mb-6">
            {challenge.description}
          </p>

          <div className="mb-6">
            <h3 className="text-sm font-bold text-arena-blue mb-2">Examples</h3>
            <div className="space-y-2">
              {challenge.examples.map((ex, i) => (
                <pre
                  key={i}
                  className="text-xs bg-arena-card border border-arena-border rounded-lg p-3 overflow-x-auto text-arena-green"
                >
                  {ex}
                </pre>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-bold text-arena-blue mb-2">Constraints</h3>
            <ul className="space-y-1">
              {challenge.constraints.map((c, i) => (
                <li key={i} className="text-xs text-arena-muted">
                  - {c}
                </li>
              ))}
            </ul>
          </div>

          {/* Opponent section - enhanced */}
          <div className="border-t border-arena-border pt-6">
            <div className="flex items-center gap-3 mb-3">
              <OpponentAvatar isTyping={started && !opponentFinished} progress={opponentProgress} />
              <div>
                <h3 className="text-sm font-bold text-arena-purple">CodeBot_9000</h3>
                <p className="text-xs text-arena-muted">
                  {!started ? "Waiting..." : opponentFinished ? "Solved!" : "Typing..."}
                </p>
              </div>
            </div>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-arena-muted">Progress</span>
                <span className={opponentFinished ? "text-arena-green" : "text-arena-purple"}>
                  {opponentFinished ? "SOLVED!" : `${Math.round(opponentProgress)}%`}
                </span>
              </div>
              <div className="w-full h-2.5 bg-arena-dark rounded-full overflow-visible border border-arena-border relative">
                <div
                  className={`h-full rounded-full transition-all duration-200 relative ${
                    opponentFinished ? "bg-arena-green" : "bg-gradient-to-r from-arena-purple to-arena-blue"
                  } ${opponentProgress > 10 && !opponentFinished ? "fire-trail" : ""}`}
                  style={{ width: `${opponentProgress}%` }}
                />
              </div>
            </div>
            {opponentFinished && (
              <p className="text-xs text-arena-muted animate-slide-in">
                Solved in <span className="text-arena-purple font-bold tabular-nums">{opponentTime}s</span>
              </p>
            )}
            {!started && (
              <p className="text-xs text-arena-muted mt-2 italic">
                Opponent starts when you run your first test...
              </p>
            )}
          </div>
        </div>

        {/* Right Panel: Editor + Results */}
        <div className={`flex-1 flex flex-col overflow-hidden ${mobileTab !== "code" && mobileTab !== "results" ? "hidden lg:flex" : "flex"}`}>
          {/* Code Editor - visible in code tab or desktop */}
          <div className={`flex-1 flex flex-col overflow-hidden min-h-0 ${mobileTab === "results" ? "hidden lg:flex" : "flex"}`}>
            <div className="flex items-center justify-between px-4 py-2 bg-arena-dark border-b border-arena-border">
              <div className="flex items-center gap-3">
                {/* Fake window controls */}
                <div className="hidden sm:flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-arena-red/60" />
                  <span className="w-3 h-3 rounded-full bg-arena-yellow/60" />
                  <span className="w-3 h-3 rounded-full bg-arena-green/60" />
                </div>
                {/* Language selector */}
                <div className="relative">
                  <button
                    onClick={() => setLangDropdownOpen((v) => !v)}
                    className="font-display flex items-center gap-2 px-2.5 py-1 text-xs border border-arena-border hover:bg-arena-card hover:border-gold-dim/30 transition-all"
                    style={{ borderRadius: "2px" }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: currentLang.color }}
                    />
                    <span className="text-arena-muted">solution.{currentLang.extension}</span>
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`text-arena-muted transition-transform ${langDropdownOpen ? "rotate-180" : ""}`}>
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  {langDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-[60]" onClick={() => setLangDropdownOpen(false)} />
                      <div className="absolute top-full left-0 mt-1 z-[70] bg-arena-dark border border-arena-border shadow-xl overflow-hidden min-w-[180px]" style={{ borderRadius: "2px" }}>
                        {LANGUAGES.map((lang) => (
                          <button
                            key={lang.id}
                            onClick={() => handleLanguageChange(lang.id)}
                            className={`w-full flex items-center gap-2.5 px-3 py-2 text-xs text-left transition-colors ${
                              lang.id === languageId
                                ? "bg-arena-card text-arena-green"
                                : "text-arena-muted hover:bg-arena-card hover:text-foreground"
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: lang.color }}
                            />
                            <span className="font-medium">{lang.name}</span>
                            <span className="ml-auto opacity-50">.{lang.extension}</span>
                            {!lang.local && (
                              <span className="text-[10px] px-1 py-0.5 rounded bg-arena-purple/20 text-arena-purple border border-arena-purple/30">API</span>
                            )}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleResetCode}
                  className="font-display px-3 py-1.5 text-xs border border-arena-border text-arena-muted hover:text-foreground hover:border-gold-dim/30 transition-colors uppercase"
                  style={{ borderRadius: "2px", letterSpacing: "0.1em" }}
                  title="Reset to starter code"
                >
                  Reset
                </button>
                {started && !finished && (
                  <button
                    onClick={handleRestart}
                    className="font-display px-3 py-1.5 text-xs border border-arena-red/30 text-arena-red hover:bg-arena-red/10 transition-colors uppercase"
                    style={{ borderRadius: "2px", letterSpacing: "0.1em" }}
                    title="Restart challenge"
                  >
                    Restart
                  </button>
                )}
                <span className="text-xs text-arena-muted hidden sm:inline">
                  {typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl"}+Enter
                </span>
                <button
                  onClick={handleRun}
                  disabled={running}
                  className={`font-display px-5 py-1.5 font-semibold text-xs transition-all uppercase ${
                    running
                      ? "bg-gold-ghost text-arena-green cursor-wait"
                      : "bg-arena-green text-background hover:scale-[1.02]"
                  }`}
                  style={{ borderRadius: "0", letterSpacing: "0.15em" }}
                >
                  {running ? (currentLang.local ? "Running..." : "Executing...") : "Run Code"}
                </button>
              </div>
            </div>
            <div className="flex-1 relative overflow-hidden flex">
              {/* Line numbers gutter */}
              <div className="bg-[#0d0d14] border-r border-arena-border/30 py-4 px-2 text-right select-none pointer-events-none overflow-hidden shrink-0 min-w-[3rem]">
                {code.split("\n").map((_, i) => (
                  <div key={i} className="text-xs leading-6 text-arena-muted/40 tabular-nums hover:text-arena-muted/70">
                    {i + 1}
                  </div>
                ))}
              </div>
              <div className="flex-1 relative overflow-hidden">
                {/* Syntax highlight layer */}
                <pre
                  ref={highlightRef}
                  className="absolute inset-0 w-full h-full bg-[#0d0d14] p-4 font-mono text-sm leading-6 overflow-auto pointer-events-none whitespace-pre-wrap break-words"
                  style={{ tabSize: 2 }}
                  aria-hidden="true"
                  dangerouslySetInnerHTML={{ __html: highlighted + "\n" }}
                />
                {/* Textarea (transparent text, receives input) */}
                <textarea
                  ref={textareaRef}
                  value={code}
                  onChange={(e) => { setCode(e.target.value); setTimeout(updateCursorInfo, 0); }}
                  onKeyDown={handleKeyDown}
                  onKeyUp={updateCursorInfo}
                  onClick={updateCursorInfo}
                  onScroll={handleScroll}
                  spellCheck={false}
                  className="absolute inset-0 w-full h-full bg-transparent text-transparent caret-arena-green p-4 font-mono text-sm leading-6 resize-none focus:outline-none border-none selection:bg-arena-green/20"
                  style={{ tabSize: 2, caretColor: "var(--color-arena-green)" }}
                />
              </div>
            </div>
            {/* Editor status bar */}
            <div className="flex items-center justify-between px-4 py-1 bg-arena-dark border-t border-arena-border/50 text-[0.6rem] text-arena-muted font-display" style={{ letterSpacing: "0.05em" }}>
              <div className="flex items-center gap-3">
                <span>Ln {cursorInfo.line}, Col {cursorInfo.col}</span>
                <span className="opacity-40">|</span>
                <span>{code.split("\n").length} lines</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="hidden sm:inline opacity-50">Tab = 2 spaces</span>
                <span className="hidden sm:inline opacity-40">|</span>
                <span className="hidden sm:inline opacity-50">{navigator?.platform?.includes("Mac") ? "⌘" : "Ctrl"}+/ comment</span>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className={`border-t border-arena-border bg-arena-dark/60 overflow-y-auto ${
            mobileTab === "results" ? "flex-1" : mobileTab === "code" ? "h-[280px] min-h-[200px]" : "hidden lg:block h-[280px] min-h-[200px]"
          }`}>
            <div className="px-4 py-2 border-b border-arena-border flex items-center justify-between bg-arena-dark">
              <span className="text-xs font-bold text-arena-muted">
                TEST RESULTS
              </span>
              {results && (
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold ${allPassed ? "text-arena-green" : "text-arena-red"}`}>
                    {passedCount}/{results.length} passed
                  </span>
                  {results.some((r) => r.executionTime !== undefined) && (
                    <span className="text-xs text-arena-muted tabular-nums">
                      {results.reduce((s, r) => s + (r.executionTime ?? 0), 0).toFixed(1)}ms total
                    </span>
                  )}
                </div>
              )}
            </div>
            <div className="p-4">
              {!results && !running && (
                <p className="text-arena-muted text-sm text-center py-8 animate-fade-in">
                  Click &quot;Run Code&quot; or press {typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl"}+Enter to test your solution
                </p>
              )}
              {running && (
                <div className="text-arena-yellow text-sm text-center py-8 animate-fade-in">
                  <div className="inline-block animate-spin mr-2">&#9881;</div>
                  Running tests...
                </div>
              )}
              {results && (
                <div className="space-y-2">
                  {/* Summary bar - animated segments */}
                  <div className="flex gap-1 mb-3">
                    {results.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => setExpandedTest(expandedTest === i ? null : i)}
                        className={`flex-1 h-2.5 rounded-full transition-all cursor-pointer hover:h-3.5 ${
                          r.passed ? "bg-arena-green" : "bg-arena-red"
                        } ${expandedTest === i ? "ring-2 ring-white/30 h-3.5" : ""}`}
                        style={{
                          opacity: 0,
                          animation: `fade-in 0.3s ease-out ${i * 100}ms forwards`,
                          boxShadow: r.passed
                            ? "0 0 8px rgba(0,255,136,0.3)"
                            : "0 0 8px rgba(255,68,102,0.3)",
                        }}
                        title={`Test ${i + 1}: ${r.label}`}
                      />
                    ))}
                  </div>

                  {results.map((r, i) => (
                    <div
                      key={i}
                      className={`animate-result-pop border rounded-lg overflow-hidden text-xs transition-all cursor-pointer ${
                        r.passed
                          ? "border-arena-green/30 bg-arena-green/5"
                          : "border-arena-red/30 bg-arena-red/5"
                      } ${expandedTest === i ? "ring-1 ring-white/10" : ""}`}
                      style={{ animationDelay: `${i * 120}ms` }}
                      onClick={() => setExpandedTest(expandedTest === i ? null : i)}
                    >
                      <div className="flex items-center gap-2 p-3">
                        {r.passed ? (
                          <AnimatedCheck delay={i * 120 + 200} />
                        ) : (
                          <AnimatedCross delay={i * 120 + 200} />
                        )}
                        <span className={`font-bold ${r.passed ? "text-arena-green" : "text-arena-red"}`}>
                          {r.passed ? "PASS" : "FAIL"}
                        </span>
                        <span className="text-arena-muted flex-1">{r.label}</span>
                        {r.executionTime !== undefined && (
                          <span className="text-arena-muted/60 tabular-nums">
                            {r.executionTime < 1 ? "<1" : r.executionTime.toFixed(0)}ms
                          </span>
                        )}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`text-arena-muted transition-transform ${expandedTest === i ? "rotate-180" : ""}`}
                        >
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      {expandedTest === i && (
                        <div className="px-3 pb-3 border-t border-arena-border/30 pt-2 space-y-1 animate-fade-in">
                          {r.error && (
                            <p className="text-arena-red break-all font-medium">{r.error}</p>
                          )}
                          <p>
                            <span className="text-arena-muted">Expected: </span>
                            <span className="text-arena-green font-medium">
                              {JSON.stringify(r.expected)}
                            </span>
                          </p>
                          {!r.passed && (
                            <p>
                              <span className="text-arena-muted">Actual: &nbsp;&nbsp;</span>
                              <span className="text-arena-red font-medium">
                                {JSON.stringify(r.actual)}
                              </span>
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Victory / Defeat / Tie - inline version */}
                  {finished && (
                    <div
                      className={`mt-4 border rounded-xl p-6 text-center animate-scale-in relative overflow-hidden ${
                        playerWon
                          ? "border-arena-green/40 bg-arena-green/5"
                          : playerLost
                          ? "border-arena-red/40 bg-arena-red/5"
                          : "border-arena-yellow/40 bg-arena-yellow/5"
                      }`}
                    >
                      {/* Glow effect */}
                      <div className={`absolute inset-0 ${
                        playerWon ? "victory-overlay" : playerLost ? "defeat-overlay" : "victory-overlay"
                      }`} />
                      <div className="relative z-10">
                        <h3
                          className={`text-2xl font-bold mb-2 ${
                            playerWon ? "text-arena-green animate-hero-glow" : playerLost ? "text-arena-red" : "text-arena-yellow"
                          }`}
                        >
                          {playerWon ? "YOU WIN!" : tied ? "TIE!" : "OPPONENT WINS!"}
                        </h3>
                        <p className="text-sm text-arena-muted mb-1">
                          Your time: <span className="text-arena-green font-bold tabular-nums">{timer}s</span>
                          {opponentFinished && (
                            <>
                              {" "}| Opponent: <span className="text-arena-purple font-bold tabular-nums">{opponentTime}s</span>
                            </>
                          )}
                        </p>
                        <p className="text-sm text-arena-muted mb-1">
                          All {results.length} tests passed!
                        </p>
                        {streak.current > 0 && (
                          <div className="flex items-center justify-center gap-1 mt-1 mb-3">
                            <StreakFlame count={streak.current} />
                            <span className="text-sm text-arena-yellow">day streak!</span>
                          </div>
                        )}
                        <div className="flex justify-center gap-3 flex-wrap mt-3">
                          <button
                            onClick={handleRestart}
                            className="px-4 py-2 border border-arena-border rounded-lg text-sm hover:bg-arena-card transition-colors"
                          >
                            Try Again
                          </button>
                          <Link
                            href={`/challenge/${nextChallenge.id}`}
                            className="px-4 py-2 bg-arena-green text-background font-bold rounded-lg text-sm hover:bg-arena-green/90 transition-colors neon-border-green"
                          >
                            Next Challenge
                          </Link>
                          <Link
                            href="/leaderboard"
                            className="px-4 py-2 border border-arena-border rounded-lg text-sm hover:bg-arena-card transition-colors"
                          >
                            Leaderboard
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Run Button (fixed) */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50">
        <button
          onClick={handleRun}
          disabled={running}
          className={`w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all ${
            running
              ? "bg-arena-yellow/80 cursor-wait"
              : "bg-arena-green hover:bg-arena-green/90 neon-border-green"
          }`}
        >
          {running ? (
            <div className="animate-spin text-background">&#9881;</div>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-background ml-0.5">
              <polygon points="5 3 19 12 5 21 5 3" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}
