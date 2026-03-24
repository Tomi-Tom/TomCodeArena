"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { getChallenge, getChallenges, getDifficultyInfo, TIER_COLORS } from "@/lib/challenges";
import { runTests, runTestsRemote, type TestResult } from "@/lib/runner";
import { saveEntry, getBestForChallenge, getStreak } from "@/lib/leaderboard";
import { LANGUAGES, getLanguage, getDefaultLanguageId, type Language } from "@/lib/languages";
import { getStartRemark, getIdleRemark, getTimeRemark, getCodeRemark, getTestRemark, resetRemarks, type BotRemark } from "@/lib/codebot";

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

// Inline diff: highlights character-level differences between expected and actual strings
function InlineDiff({ expected, actual }: { expected: string; actual: string }) {
  const chunks: { text: string; type: "same" | "added" | "removed" }[] = [];
  const maxLen = Math.max(expected.length, actual.length);
  let i = 0;

  // Simple character-level diff
  while (i < maxLen) {
    if (i < expected.length && i < actual.length && expected[i] === actual[i]) {
      let j = i;
      while (j < expected.length && j < actual.length && expected[j] === actual[j]) j++;
      chunks.push({ text: expected.slice(i, j), type: "same" });
      i = j;
    } else {
      // Find where they converge again
      let bestExpEnd = i + 1;
      let bestActEnd = i + 1;
      let found = false;
      for (let window = 1; window < 60 && !found; window++) {
        for (let ei = i; ei <= Math.min(i + window, expected.length); ei++) {
          for (let ai = i; ai <= Math.min(i + window, actual.length); ai++) {
            if (ei < expected.length && ai < actual.length && expected[ei] === actual[ai]) {
              bestExpEnd = ei;
              bestActEnd = ai;
              found = true;
              break;
            }
          }
          if (found) break;
        }
      }
      if (!found) {
        bestExpEnd = expected.length;
        bestActEnd = actual.length;
      }
      if (bestExpEnd > i) {
        chunks.push({ text: expected.slice(i, bestExpEnd), type: "removed" });
      }
      if (bestActEnd > i) {
        chunks.push({ text: actual.slice(i, bestActEnd), type: "added" });
      }
      i = found ? Math.max(bestExpEnd, bestActEnd) : maxLen;
    }
  }

  return (
    <div className="font-mono text-xs mt-1 p-2 bg-black/40 border border-arena-border/30 overflow-x-auto" style={{ borderRadius: "2px" }}>
      <div className="flex items-center gap-2 mb-1.5">
        <span className="inline-block w-2 h-2 bg-[#00ff88]/70" style={{ borderRadius: "1px" }} />
        <span className="text-arena-muted text-[10px] font-display uppercase" style={{ letterSpacing: "0.08em" }}>expected</span>
        <span className="inline-block w-2 h-2 bg-[#ff4466]/70 ml-2" style={{ borderRadius: "1px" }} />
        <span className="text-arena-muted text-[10px] font-display uppercase" style={{ letterSpacing: "0.08em" }}>actual</span>
      </div>
      <code className="whitespace-pre-wrap break-all leading-5">
        {chunks.map((chunk, idx) => {
          if (chunk.type === "same") {
            return <span key={idx} className="text-arena-muted/60">{chunk.text}</span>;
          }
          if (chunk.type === "removed") {
            return (
              <span key={idx} className="bg-[#00ff88]/15 text-[#00ff88] border-b border-[#00ff88]/40">{chunk.text}</span>
            );
          }
          return (
            <span key={idx} className="bg-[#ff4466]/15 text-[#ff4466] border-b border-[#ff4466]/40">{chunk.text}</span>
          );
        })}
      </code>
    </div>
  );
}

// Execution time colored bar
function ExecutionTimeBar({ time }: { time: number }) {
  const color = time < 10 ? "#00ff88" : time < 100 ? "#d4af37" : "#ff4466";
  const maxWidth = Math.min(100, Math.max(8, (time / 200) * 100));
  return (
    <div className="flex items-center gap-2">
      <div className="w-16 h-1.5 bg-arena-border/30 overflow-hidden" style={{ borderRadius: "1px" }}>
        <div
          className="h-full transition-all duration-500"
          style={{
            width: `${maxWidth}%`,
            backgroundColor: color,
            boxShadow: `0 0 6px ${color}40`,
          }}
        />
      </div>
      <span className="tabular-nums text-[10px] font-display" style={{ color, letterSpacing: "0.04em" }}>
        {time < 1 ? "<1" : time.toFixed(0)}ms
      </span>
    </div>
  );
}

// Small confetti particles for the results panel when all tests pass
function ResultsConfetti() {
  const particles = useMemo(() => {
    const colors = ["#d4af37", "#b8962e", "#f0d78c", "#00ff88", "#8a6d3b"];
    return Array.from({ length: 24 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      top: `${5 + Math.random() * 90}%`,
      color: colors[Math.floor(Math.random() * colors.length)],
      delay: `${Math.random() * 2}s`,
      duration: `${1.5 + Math.random() * 2}s`,
      x: `${(Math.random() - 0.5) * 80}px`,
      y: `${-40 - Math.random() * 80}px`,
      size: 2 + Math.random() * 3,
    }));
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle-burst"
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
          } as React.CSSProperties}
        />
      ))}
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
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [botRemarks, setBotRemarks] = useState<(BotRemark & { id: number })[]>([]);
  const [playerName, setPlayerName] = useState("Player");
  const [mobileTab, setMobileTab] = useState<"problem" | "code" | "results">("code");
  const [streak, setStreak] = useState({ current: 0, best: 0, lastDate: "" });
  const [expandedTest, setExpandedTest] = useState<number | null>(null);
  const [allTestsExpanded, setAllTestsExpanded] = useState(false);
  const [copiedErrorIdx, setCopiedErrorIdx] = useState<number | null>(null);
  const [showVictoryOverlay, setShowVictoryOverlay] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [cursorInfo, setCursorInfo] = useState({ line: 1, col: 1 });
  const [swipeStart, setSwipeStart] = useState<{ x: number; y: number } | null>(null);
  const [resultsPanelHeight, setResultsPanelHeight] = useState(280);
  const [isDragging, setIsDragging] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dragRef = useRef<{ startY: number; startH: number } | null>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const botIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerValueRef = useRef(0);
  const remarkIdRef = useRef(0);
  const prevCodeRef = useRef("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLPreElement>(null);

  const currentLang: Language = getLanguage(languageId) || LANGUAGES[0];

  const copyErrorToClipboard = useCallback((error: string, idx: number) => {
    navigator.clipboard.writeText(error).then(() => {
      setCopiedErrorIdx(idx);
      setTimeout(() => setCopiedErrorIdx(null), 1500);
    }).catch(() => { /* noop */ });
  }, []);

  const toggleAllTests = useCallback(() => {
    setAllTestsExpanded((prev) => {
      const next = !prev;
      setExpandedTest(next ? -1 : null); // -1 signals "all expanded"
      return next;
    });
  }, []);

  const addBotRemark = useCallback((remark: BotRemark) => {
    remarkIdRef.current++;
    const id = remarkIdRef.current;
    setBotRemarks((prev) => [...prev.slice(-8), { ...remark, id }]);
  }, []);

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

  // Resizable panel drag
  const handleDragStart = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragRef.current = { startY: e.clientY, startH: resultsPanelHeight };
    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      const delta = dragRef.current.startY - ev.clientY;
      const panel = rightPanelRef.current;
      const maxH = panel ? panel.clientHeight - 120 : 600;
      setResultsPanelHeight(Math.max(80, Math.min(maxH, dragRef.current.startH + delta)));
    };
    const onUp = () => {
      setIsDragging(false);
      dragRef.current = null;
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  }, [resultsPanelHeight]);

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

  // Auto-start challenge on mount
  useEffect(() => {
    if (challenge && !started && !finished) {
      startChallenge();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challenge]);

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
    if (botIntervalRef.current) clearInterval(botIntervalRef.current);
  }, []);

  const startChallenge = useCallback(() => {
    setStarted(true);
    setFinished(false);
    setResults(null);
    setTimer(0);
    setShowVictoryOverlay(false);
    resetRemarks();
    setBotRemarks([]);

    // Start remark
    addBotRemark(getStartRemark(languageId));

    timerRef.current = setInterval(() => {
      setTimer((t) => {
        timerValueRef.current = t + 1;
        return t + 1;
      });
    }, 1000);

    // Bot remarks interval — check for time-based and idle remarks
    botIntervalRef.current = setInterval(() => {
      const t = timerValueRef.current;
      const timeRemark = getTimeRemark(t);
      if (timeRemark) {
        addBotRemark(timeRemark);
        return;
      }
      const idle = getIdleRemark();
      if (idle) addBotRemark(idle);
    }, 8000);
  }, [languageId, addBotRemark]);

  useEffect(() => {
    return () => stopTimers();
  }, [stopTimers]);

  // Watch code changes for bot remarks
  useEffect(() => {
    if (!started || finished) return;
    const prev = prevCodeRef.current;
    prevCodeRef.current = code;
    if (prev === code || prev === "") return;
    const remark = getCodeRemark(code, prev, languageId);
    if (remark) addBotRemark(remark);
  }, [code, started, finished, addBotRemark]);

  // Global keyboard shortcut for shortcuts modal (Cmd+? or Cmd+K)
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === "?" || e.key === "k")) {
        e.preventDefault();
        setShowShortcuts((v) => !v);
      }
      if (e.key === "Escape" && showShortcuts) {
        setShowShortcuts(false);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [showShortcuts]);

  const handleRun = useCallback(async () => {
    if (!challenge) return;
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

    // Bot reacts to test results
    const passedCount = testResults.filter((r) => r.passed).length;
    addBotRemark(getTestRemark(passedCount, testResults.length));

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
    setBotRemarks([]);
    resetRemarks();
    prevCodeRef.current = "";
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

  const isVictory = finished && results?.every((r) => r.passed);

  const timerClass = (() => {
    if (finished) return "text-arena-green";
    if (!started) return "text-arena-muted";
    if (timer >= 120) return "text-arena-red animate-timer-critical";
    if (timer >= 90) return "text-arena-red";
    if (timer >= 60) return "text-arena-yellow animate-timer-pulse";
    if (timer >= 30) return "text-arena-yellow";
    return "text-foreground";
  })();

  const timerSizeClass = (() => {
    if (timer >= 90 && !finished) return "text-2xl";
    if (timer >= 60 && !finished) return "text-xl";
    return "text-lg";
  })();

  const latestBotRemark = botRemarks.length > 0 ? botRemarks[botRemarks.length - 1] : null;

  const mobileTabOrder: ("problem" | "code" | "results")[] = ["problem", "code", "results"];

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0];
    setSwipeStart({ x: touch.clientX, y: touch.clientY });
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!swipeStart) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStart.x;
    const dy = touch.clientY - swipeStart.y;
    setSwipeStart(null);
    // Only trigger if horizontal swipe is dominant and long enough
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const currentIdx = mobileTabOrder.indexOf(mobileTab);
    if (dx < 0 && currentIdx < mobileTabOrder.length - 1) {
      setMobileTab(mobileTabOrder[currentIdx + 1]);
    } else if (dx > 0 && currentIdx > 0) {
      setMobileTab(mobileTabOrder[currentIdx - 1]);
    }
  }, [swipeStart, mobileTab]);

  return (
    <div className="flex flex-col min-h-screen relative">
      {/* Victory/Defeat full-screen overlay */}
      {showVictoryOverlay && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.12) 0%, rgba(0,0,0,0.95) 70%)" }}>
          <VictoryParticles />
          {/* Radial gold rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] rounded-full border border-arena-green/10 animate-scale-in" style={{ animationDelay: "0.2s", animationDuration: "1.5s" }} />
            <div className="absolute w-[450px] h-[450px] sm:w-[700px] sm:h-[700px] rounded-full border border-arena-green/5 animate-scale-in" style={{ animationDelay: "0.5s", animationDuration: "2s" }} />
          </div>
          <div className="text-center relative z-30 animate-victory">
            {/* Trophy icon */}
            <div className="mx-auto mb-6 animate-medal-bounce">
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" className="mx-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">
                <path d="M12 15c3.31 0 6-2.69 6-6V3H6v6c0 3.31 2.69 6 6 6z" fill="rgba(212,175,55,0.2)" stroke="#d4af37" strokeWidth="1.5" />
                <path d="M6 3H3v3c0 1.66 1.34 3 3 3V3z" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M18 3h3v3c0 1.66-1.34 3-3 3V3z" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M9 21h6M12 15v6" stroke="#d4af37" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <h2 className="font-display text-5xl sm:text-8xl font-bold mb-2 shimmer-text" style={{ letterSpacing: "-0.04em", lineHeight: "0.9" }}>
              SOLVED
            </h2>
            <p className="font-display text-lg sm:text-xl text-arena-muted mt-4 mb-1" style={{ letterSpacing: "0.1em" }}>
              Completed in
            </p>
            <p className="font-display text-4xl sm:text-5xl font-bold text-arena-green animate-hero-glow tabular-nums" style={{ letterSpacing: "-0.02em" }}>
              {timer}s
            </p>
            {bestTime !== null && timer <= bestTime && (
              <p className="font-display text-sm text-arena-green mt-2 uppercase animate-fade-in" style={{ letterSpacing: "0.15em", animationDelay: "0.8s" }}>
                {timer < bestTime ? "New personal best!" : "Matched your best!"}
              </p>
            )}
            {streak.current > 0 && (
              <div className="flex items-center justify-center gap-2 mt-4 animate-fade-in" style={{ animationDelay: "1s" }}>
                <StreakFlame count={streak.current} />
                <span className="text-arena-yellow text-sm">day streak!</span>
              </div>
            )}
            <div className="flex justify-center gap-3 mt-8 animate-fade-in" style={{ animationDelay: "1.2s" }}>
              <button
                onClick={() => setShowVictoryOverlay(false)}
                className="font-display px-6 py-2 border border-arena-border/50 text-sm text-arena-muted hover:text-foreground hover:border-gold-dim transition-all uppercase"
                style={{ borderRadius: "2px", letterSpacing: "0.12em" }}
              >
                Continue
              </button>
              <Link
                href={`/challenge/${nextChallenge.id}`}
                className="font-display px-6 py-2 bg-arena-green text-background text-sm font-semibold hover:scale-[1.02] transition-all uppercase"
                style={{ borderRadius: "0", letterSpacing: "0.12em" }}
              >
                Next Challenge
              </Link>
            </div>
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
      <div className="lg:hidden flex border-b border-arena-border bg-arena-dark relative">
        {(["problem", "code", "results"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setMobileTab(tab)}
            className={`mobile-tab flex-1 py-3 text-xs font-bold uppercase tracking-wider transition-colors flex flex-col items-center gap-1 ${
              mobileTab === tab ? "active text-arena-green" : "text-arena-muted hover:text-foreground"
            }`}
          >
            <span>
              {tab}
              {tab === "results" && results && (
                <span className={`ml-1 ${allPassed ? "text-arena-green" : "text-arena-red"}`}>
                  ({passedCount}/{results.length})
                </span>
              )}
            </span>
            {/* Active dot indicator */}
            <span
              className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                mobileTab === tab ? "bg-arena-green shadow-[0_0_6px_rgba(0,255,136,0.5)]" : "bg-transparent"
              }`}
            />
          </button>
        ))}
        {/* Swipe hint bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-arena-border/20">
          <div
            className="h-full bg-arena-green/40 transition-all duration-300"
            style={{
              width: `${100 / 3}%`,
              marginLeft: `${(mobileTabOrder.indexOf(mobileTab)) * (100 / 3)}%`,
            }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden flex-col lg:flex-row" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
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

          {/* CodeBot_9000 — chat */}
          <div className="border-t border-arena-border pt-4">
            <div className="flex items-center gap-3 mb-3">
              <OpponentAvatar isTyping={started && !finished} progress={0} />
              <div>
                <h3 className="font-display text-sm font-bold text-arena-purple" style={{ letterSpacing: "-0.02em" }}>CodeBot_9000</h3>
                <p className="text-xs text-arena-muted">
                  {!started ? "Waiting for you..." : finished ? "GG!" : "Watching your code..."}
                </p>
              </div>
            </div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {botRemarks.length === 0 && !started && (
                <p className="text-xs text-arena-muted italic">
                  CodeBot will comment on your code as you write...
                </p>
              )}
              {botRemarks.map((r) => (
                <div
                  key={r.id}
                  className={`text-xs px-3 py-2 border-l-2 animate-slide-in ${
                    r.mood === "impressed" ? "border-arena-green bg-arena-green/5 text-arena-green" :
                    r.mood === "worried" ? "border-arena-red bg-arena-red/5 text-arena-red" :
                    r.mood === "excited" ? "border-arena-green bg-gold-ghost text-foreground" :
                    r.mood === "snarky" ? "border-arena-purple bg-arena-purple/5 text-arena-purple" :
                    r.mood === "roast" ? "border-arena-red bg-arena-red/5 text-arena-muted" :
                    "border-arena-border text-arena-muted"
                  }`}
                >
                  {r.text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: Editor + Results */}
        <div ref={rightPanelRef} className={`flex-1 flex flex-col overflow-hidden ${mobileTab !== "code" && mobileTab !== "results" ? "hidden lg:flex" : "flex"}`}>
          {/* Compact bot remark on mobile code tab */}
          {mobileTab === "code" && latestBotRemark && (
            <div className={`lg:hidden px-3 py-2 border-b border-arena-border/50 flex items-center gap-2 text-xs animate-slide-in ${
              latestBotRemark.mood === "impressed" ? "bg-arena-green/5 text-arena-green" :
              latestBotRemark.mood === "worried" ? "bg-arena-red/5 text-arena-red" :
              latestBotRemark.mood === "excited" ? "bg-gold-ghost text-foreground" :
              latestBotRemark.mood === "snarky" ? "bg-arena-purple/5 text-arena-purple" :
              latestBotRemark.mood === "roast" ? "bg-arena-red/5 text-arena-muted" :
              "bg-arena-dark text-arena-muted"
            }`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0 opacity-60">
                <rect x="4" y="6" width="16" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
                <circle cx="9" cy="12" r="1.5" fill="currentColor" />
                <circle cx="15" cy="12" r="1.5" fill="currentColor" />
              </svg>
              <span className="truncate">{latestBotRemark.text}</span>
            </div>
          )}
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
                  onClick={() => setShowShortcuts((v) => !v)}
                  className="font-display w-7 h-7 flex items-center justify-center text-xs border border-arena-border text-arena-muted hover:text-foreground hover:border-gold-dim/30 transition-colors"
                  style={{ borderRadius: "2px" }}
                  title="Keyboard shortcuts (Cmd+K)"
                >
                  ?
                </button>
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
            <div className={`flex-1 relative overflow-hidden flex transition-shadow duration-300 ${isTyping ? "shadow-[inset_0_0_30px_rgba(212,175,55,0.03)]" : ""}`}>
              {/* Line numbers gutter */}
              <div className={`bg-[#0d0d14] border-r py-4 px-2 text-right select-none pointer-events-none overflow-hidden shrink-0 min-w-[3rem] transition-colors duration-300 ${isTyping ? "border-arena-green/20" : "border-arena-border/30"}`}>
                {code.split("\n").map((_, i) => (
                  <div key={i} className={`text-xs leading-6 tabular-nums transition-colors duration-150 ${cursorInfo.line === i + 1 ? "text-arena-green/70" : "text-arena-muted/40"}`}>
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
                  onChange={(e) => {
                    setCode(e.target.value);
                    setTimeout(updateCursorInfo, 0);
                    setIsTyping(true);
                    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
                    typingTimeoutRef.current = setTimeout(() => setIsTyping(false), 600);
                  }}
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

          {/* Resize Handle */}
          <div
            className={`hidden lg:flex items-center justify-center h-2 cursor-row-resize group transition-colors ${isDragging ? "bg-arena-green/20" : "hover:bg-gold-ghost"}`}
            onMouseDown={handleDragStart}
          >
            <div className={`w-12 h-0.5 rounded-full transition-colors ${isDragging ? "bg-arena-green" : "bg-arena-border group-hover:bg-gold-dim"}`} />
          </div>

          {/* Results Panel */}
          <div
            className={`border-t border-arena-border bg-arena-dark/60 overflow-y-auto ${
              mobileTab === "results" ? "flex-1" : mobileTab === "code" ? "" : "hidden lg:block"
            }`}
            style={mobileTab !== "results" ? { height: `${resultsPanelHeight}px`, minHeight: "80px" } : undefined}
          >
            <div className="px-4 py-2 border-b border-arena-border flex items-center justify-between bg-arena-dark">
              <span className="text-xs font-bold text-arena-muted font-display" style={{ letterSpacing: "0.08em" }}>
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
                  <button
                    onClick={(e) => { e.stopPropagation(); toggleAllTests(); }}
                    className="font-display text-[10px] px-2 py-0.5 border border-arena-border text-arena-muted hover:text-foreground hover:border-gold-dim/30 transition-colors uppercase"
                    style={{ borderRadius: "2px", letterSpacing: "0.08em" }}
                    title={allTestsExpanded ? "Collapse all tests" : "Expand all tests"}
                  >
                    {allTestsExpanded ? "Collapse all" : "Expand all"}
                  </button>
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
                <div className="space-y-2 relative">
                  {/* Confetti particles when all tests pass */}
                  {allPassed && <ResultsConfetti />}

                  {/* Summary bar - animated segments */}
                  <div className="flex gap-1 mb-3">
                    {results.map((r, i) => (
                      <button
                        key={i}
                        onClick={() => { setExpandedTest(expandedTest === i ? null : i); setAllTestsExpanded(false); }}
                        className={`flex-1 h-2.5 rounded-full transition-all cursor-pointer hover:h-3.5 ${
                          r.passed ? "bg-arena-green" : "bg-arena-red"
                        } ${(expandedTest === i || expandedTest === -1) ? "ring-2 ring-white/30 h-3.5" : ""}`}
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

                  {results.map((r, i) => {
                    const isExpanded = expandedTest === i || expandedTest === -1;
                    const expectedStr = JSON.stringify(r.expected);
                    const actualStr = JSON.stringify(r.actual);
                    const isCompilationError = r.error != null && r.error.length > 120;

                    return (
                    <div
                      key={i}
                      className={`animate-result-pop border overflow-hidden text-xs transition-all cursor-pointer ${
                        r.passed
                          ? "border-arena-green/30 bg-arena-green/5"
                          : "border-arena-red/30 bg-arena-red/5"
                      } ${isExpanded ? "ring-1 ring-white/10" : ""}`}
                      style={{ animationDelay: `${i * 120}ms`, borderRadius: "2px" }}
                      onClick={() => { setExpandedTest(isExpanded && expandedTest !== -1 ? null : i); setAllTestsExpanded(false); }}
                    >
                      <div className="flex items-center gap-2 p-3">
                        {r.passed ? (
                          <AnimatedCheck delay={i * 120 + 200} />
                        ) : (
                          <AnimatedCross delay={i * 120 + 200} />
                        )}
                        <span className={`font-bold font-display ${r.passed ? "text-arena-green" : "text-arena-red"}`} style={{ letterSpacing: "0.04em" }}>
                          {r.passed ? "PASS" : "FAIL"}
                        </span>
                        <span className="text-arena-muted flex-1">{r.label}</span>
                        {r.executionTime !== undefined && (
                          <ExecutionTimeBar time={r.executionTime} />
                        )}
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className={`text-arena-muted transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        >
                          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                      {isExpanded && (
                        <div className="px-3 pb-3 border-t border-arena-border/30 pt-2 space-y-2 animate-fade-in" onClick={(e) => e.stopPropagation()}>
                          {r.error && (
                            <div className="relative group">
                              <div
                                className={`text-arena-red font-medium font-mono ${isCompilationError ? "overflow-y-auto whitespace-pre-wrap break-words" : "break-all"}`}
                                style={isCompilationError ? { maxHeight: "160px", borderRadius: "2px", padding: "8px", background: "rgba(192,57,43,0.06)", border: "1px solid rgba(192,57,43,0.15)", lineHeight: "1.5" } : undefined}
                              >
                                {r.error}
                              </div>
                              <button
                                onClick={(e) => { e.stopPropagation(); copyErrorToClipboard(r.error!, i); }}
                                className="absolute top-1 right-1 p-1 border border-arena-border/40 bg-arena-dark/80 text-arena-muted hover:text-foreground hover:border-gold-dim/40 transition-all opacity-0 group-hover:opacity-100"
                                style={{ borderRadius: "2px" }}
                                title="Copy error"
                              >
                                {copiedErrorIdx === i ? (
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="20 6 9 17 4 12" />
                                  </svg>
                                ) : (
                                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                  </svg>
                                )}
                              </button>
                            </div>
                          )}
                          <p>
                            <span className="text-arena-muted font-display" style={{ letterSpacing: "0.04em" }}>Expected: </span>
                            <span className="text-arena-green font-medium font-mono">
                              {expectedStr}
                            </span>
                          </p>
                          {!r.passed && (
                            <>
                              <p>
                                <span className="text-arena-muted font-display" style={{ letterSpacing: "0.04em" }}>Actual: &nbsp;&nbsp;</span>
                                <span className="text-arena-red font-medium font-mono">
                                  {actualStr}
                                </span>
                              </p>
                              {r.actual !== undefined && expectedStr !== actualStr && (
                                <InlineDiff expected={expectedStr} actual={actualStr} />
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                    );
                  })}

                  {/* Victory - inline version */}
                  {isVictory && (
                    <div
                      className="mt-4 border border-arena-green/40 bg-arena-green/5 p-6 text-center animate-scale-in relative overflow-hidden"
                      style={{ borderRadius: "2px" }}
                    >
                      <div className="absolute inset-0 victory-overlay" />
                      <div className="relative z-10">
                        <h3 className="font-display text-2xl font-bold mb-2 text-arena-green animate-hero-glow" style={{ letterSpacing: "-0.02em" }}>
                          SOLVED!
                        </h3>
                        <p className="text-sm text-arena-muted mb-1">
                          Time: <span className="text-arena-green font-bold tabular-nums">{timer}s</span>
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

      {/* Keyboard Shortcuts Modal */}
      {showShortcuts && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.9)" }}
          onClick={() => setShowShortcuts(false)}
        >
          <div
            className="bg-arena-card border border-arena-border relative w-full max-w-md mx-4 p-6"
            style={{ borderRadius: "2px" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowShortcuts(false)}
              className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center text-arena-muted hover:text-foreground transition-colors"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <h2
              className="font-display text-sm font-bold mb-6 text-center"
              style={{ letterSpacing: "0.2em", textTransform: "uppercase" }}
            >
              Keyboard Shortcuts
            </h2>
            <div className="space-y-3">
              {[
                { keys: [typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl", "Enter"], desc: "Run tests" },
                { keys: [typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl", "/"], desc: "Toggle comment" },
                { keys: [typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl", "D"], desc: "Duplicate line" },
                { keys: ["Tab"], desc: "Indent" },
                { keys: ["Shift", "Tab"], desc: "Dedent" },
                { keys: [typeof navigator !== "undefined" && navigator.platform?.includes("Mac") ? "Cmd" : "Ctrl", "K"], desc: "Show shortcuts" },
                { keys: ["Enter"], desc: "Auto-indent" },
              ].map((shortcut, i) => (
                <div key={i} className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {shortcut.keys.map((key, j) => (
                      <span key={j}>
                        {j > 0 && <span className="text-arena-muted text-xs mx-0.5">+</span>}
                        <kbd
                          className="inline-block px-2 py-0.5 text-xs font-mono bg-arena-dark border border-arena-border text-arena-muted"
                          style={{ borderRadius: "2px" }}
                        >
                          {key}
                        </kbd>
                      </span>
                    ))}
                  </div>
                  <span className="text-sm text-arena-muted">{shortcut.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Run Button (fixed) with timer */}
      <div className="lg:hidden fixed bottom-4 right-4 z-50 flex flex-col items-center gap-1.5">
        {started && !finished && (
          <div
            className={`font-display text-[10px] font-bold tabular-nums px-2 py-0.5 border border-arena-border/50 shadow-lg ${timerClass}`}
            style={{ borderRadius: "2px", background: "rgba(13,13,20,0.9)", backdropFilter: "blur(8px)" }}
          >
            {formatTime(timer)}
          </div>
        )}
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
