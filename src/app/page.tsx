"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import { getChallenges, getNextRecommended, getDifficultyInfo, TIER_COLORS, type Challenge, type TierName } from "@/lib/challenges";
import { getBestForChallenge, getPlayerScore, getStreak, getSolvedChallengeIds } from "@/lib/leaderboard";

const TIERS: TierName[] = ["Beginner", "Intermediate", "Advanced", "Expert", "Master"];

const LANGUAGE_CATEGORIES = new Set([
  "C Language", "C++ & OOP", "JavaScript", "Python", "React", "Rust",
  "DevOps & Systems", "Networking",
]);

function StreakFlame({ count }: { count: number }) {
  const size = Math.min(16 + count * 3, 36);
  const intensity = Math.min(0.4 + count * 0.1, 1);
  return (
    <span className="streak-flame" title={`${count} day streak`}>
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
      <span className="text-arena-yellow font-bold ml-1 tabular-nums">{count}</span>
    </span>
  );
}

export default function Home() {
  const [challenges] = useState<Challenge[]>(getChallenges());
  const [score, setScore] = useState(0);
  const [tierFilter, setTierFilter] = useState<"all" | TierName>("all");
  const [bests, setBests] = useState<Record<string, number | null>>({});
  const [mounted, setMounted] = useState(false);
  const [streak, setStreak] = useState({ current: 0, best: 0, lastDate: "" });
  const [recommendedId, setRecommendedId] = useState<string>("fizzbuzz");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    setMounted(true);
    setScore(getPlayerScore());
    const b: Record<string, number | null> = {};
    for (const c of challenges) {
      const entry = getBestForChallenge(c.id);
      b[c.id] = entry ? entry.time : null;
    }
    setBests(b);
    setStreak(getStreak());
    const solved = getSolvedChallengeIds();
    const next = getNextRecommended(solved);
    if (next) setRecommendedId(next.id);
  }, [challenges]);

  // Track which category section is visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.getAttribute("data-category"));
          }
        }
      },
      { rootMargin: "-80px 0px -60% 0px", threshold: 0 }
    );
    const refs = sectionRefs.current;
    for (const el of Object.values(refs)) {
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [tierFilter]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    const angle = Math.atan2(y - centerY, x - centerX) * (180 / Math.PI) + 180;
    card.style.setProperty("--holo-rx", `${rotateX}deg`);
    card.style.setProperty("--holo-ry", `${rotateY}deg`);
    card.style.setProperty("--holo-rotate", `${angle}deg`);
  }, []);

  const handleMouseLeave = useCallback((_e: React.MouseEvent<HTMLAnchorElement>, index: number) => {
    const card = cardRefs.current[index];
    if (!card) return;
    card.style.setProperty("--holo-rx", "0deg");
    card.style.setProperty("--holo-ry", "0deg");
  }, []);

  const scrollToCategory = useCallback((category: string) => {
    const el = sectionRefs.current[category];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const filtered = useMemo(() => {
    let result = challenges;
    if (tierFilter !== "all") {
      result = result.filter((c) => getDifficultyInfo(c.difficulty).tier === tierFilter);
    }
    result = [...result].sort((a, b) => getDifficultyInfo(a.difficulty).level - getDifficultyInfo(b.difficulty).level);
    return result;
  }, [challenges, tierFilter]);

  const groupedByCategory = useMemo(() => {
    const groups: Record<string, Challenge[]> = {};
    for (const c of filtered) {
      if (!groups[c.category]) groups[c.category] = [];
      groups[c.category].push(c);
    }
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filtered]);

  const themeCategories = useMemo(() => groupedByCategory.filter(([cat]) => !LANGUAGE_CATEGORIES.has(cat)), [groupedByCategory]);
  const languageCategories = useMemo(() => groupedByCategory.filter(([cat]) => LANGUAGE_CATEGORIES.has(cat)), [groupedByCategory]);

  const solved = Object.values(bests).filter((v) => v !== null).length;

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <header className="border-b border-arena-border glass sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-xl sm:text-2xl font-display font-bold tracking-tight" style={{ letterSpacing: "-0.03em" }}>
              <span className="text-arena-green">Code</span><span className="text-foreground">Arena</span>
            </div>
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            {mounted && (
              <>
                <div className="text-xs sm:text-sm text-arena-muted">
                  Score: <span className="text-arena-green font-bold tabular-nums">{score}</span>
                </div>
                <div className="text-xs sm:text-sm text-arena-muted hidden sm:block">
                  Solved: <span className="text-arena-blue font-bold tabular-nums">{solved}/{challenges.length}</span>
                </div>
                {streak.current > 0 && (
                  <div className="hidden md:flex items-center">
                    <StreakFlame count={streak.current} />
                  </div>
                )}
              </>
            )}
            <Link
              href="/leaderboard"
              className="font-display text-xs sm:text-sm font-medium px-3 sm:px-4 py-2 border border-arena-border hover:border-gold-dim hover:text-foreground text-arena-muted transition-all uppercase tracking-widest"
              style={{ letterSpacing: "0.15em", borderRadius: "2px" }}
            >
              Leaderboard
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="flex flex-col items-center justify-center py-16 sm:py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.04)_0%,transparent_60%)] pointer-events-none" />

        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-center mb-5 animate-slide-in relative z-10" style={{ letterSpacing: "-0.03em", lineHeight: "0.95" }}>
          Compete. Code. <span className="shimmer-text">Conquer.</span>
        </h1>
        <p className="text-arena-muted text-center max-w-md mb-10 text-sm sm:text-base animate-slide-in relative z-10 font-light" style={{ animationDelay: "100ms", lineHeight: "1.7", letterSpacing: "0.02em" }}>
          Solve coding challenges head-to-head against an AI opponent.
          Race the clock. Climb the leaderboard.
        </p>
        <div className="flex items-center gap-4 animate-slide-in relative z-10" style={{ animationDelay: "200ms" }}>
          <Link
            href={`/challenge/${recommendedId}`}
            className="font-display px-8 sm:px-10 py-3 bg-arena-green text-background font-semibold text-xs sm:text-sm hover:scale-[1.02] transition-all uppercase tracking-widest"
            style={{ letterSpacing: "0.18em", borderRadius: "0", outline: "1px solid transparent", outlineOffset: "3px" }}
            onMouseEnter={(e) => e.currentTarget.style.outlineColor = "rgba(212, 175, 55, 0.45)"}
            onMouseLeave={(e) => e.currentTarget.style.outlineColor = "transparent"}
          >
            {mounted && solved > 0 ? "Next Challenge" : "Enter Arena"}
          </Link>
        </div>

        {/* Stats bar */}
        {mounted && (
          <div className="flex items-center gap-4 sm:gap-6 mt-8 text-sm text-arena-muted animate-slide-in relative z-10" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center gap-2">
              <span className="text-arena-green font-bold text-lg tabular-nums">{challenges.length}</span> challenges
            </div>
            <div className="w-px h-4 bg-arena-border" />
            <div className="flex items-center gap-2">
              <span className="text-arena-blue font-bold text-lg tabular-nums">{solved}</span> solved
            </div>
            <div className="w-px h-4 bg-arena-border" />
            <div className="flex items-center gap-2">
              {streak.current > 0 ? (
                <StreakFlame count={streak.current} />
              ) : (
                <>
                  <span className="text-arena-yellow font-bold text-lg tabular-nums">0</span> streak
                </>
              )}
            </div>
            {streak.best > 0 && (
              <>
                <div className="w-px h-4 bg-arena-border hidden sm:block" />
                <div className="hidden sm:flex items-center gap-2">
                  <span className="text-arena-purple font-bold text-lg tabular-nums">{streak.best}</span> best
                </div>
              </>
            )}
          </div>
        )}

        {/* Tier progression */}
        {mounted && solved > 0 && (
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 animate-slide-in relative z-10" style={{ animationDelay: "400ms" }}>
            {TIERS.map((tier) => {
              const colors = TIER_COLORS[tier];
              const total = challenges.filter((c) => getDifficultyInfo(c.difficulty).tier === tier).length;
              const done = challenges.filter(
                (c) => getDifficultyInfo(c.difficulty).tier === tier && bests[c.id] !== null && bests[c.id] !== undefined
              ).length;
              const pct = total > 0 ? Math.round((done / total) * 100) : 0;
              return (
                <div key={tier} className="flex flex-col items-center gap-1">
                  <span className={`font-display text-[0.6rem] font-semibold uppercase ${colors.text}`} style={{ letterSpacing: "0.15em" }}>
                    {tier}
                  </span>
                  <div className="w-16 sm:w-20 h-1 bg-arena-dark overflow-hidden border border-arena-border">
                    <div
                      className={`h-full transition-all duration-700 ${colors.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className="text-xs text-arena-muted tabular-nums">{done}/{total}</span>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Filters */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 mb-6 space-y-3">
        <div>
          <div className="font-display text-[0.65rem] text-arena-muted mb-2 font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Difficulty Tier</div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              onClick={() => setTierFilter("all")}
              className={`font-display px-4 py-2 text-xs font-medium transition-all border whitespace-nowrap uppercase tracking-wider ${
                tierFilter === "all"
                  ? "bg-arena-card border-gold-dim text-arena-green"
                  : "border-arena-border text-arena-muted hover:text-foreground hover:border-gold-dim/50"
              }`}
              style={{ borderRadius: "2px", letterSpacing: "0.12em" }}
            >
              All
            </button>
            {TIERS.map((tier) => {
              const colors = TIER_COLORS[tier];
              const count = challenges.filter((c) => getDifficultyInfo(c.difficulty).tier === tier).length;
              return (
                <button
                  key={tier}
                  onClick={() => setTierFilter(tier)}
                  className={`font-display px-4 py-2 text-xs font-medium transition-all border whitespace-nowrap uppercase tracking-wider ${
                    tierFilter === tier
                      ? `bg-arena-card ${colors.border} ${colors.text}`
                      : "border-arena-border text-arena-muted hover:text-foreground hover:border-gold-dim/50"
                  }`}
                  style={{ borderRadius: "2px", letterSpacing: "0.12em" }}
                >
                  {tier}
                  <span className="ml-1 opacity-60">({count})</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-xs text-arena-muted">
          {filtered.length} challenges in {groupedByCategory.length} categories
        </div>
      </div>

      {/* Main layout: sidebar + grid */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pb-8 flex-1 flex gap-6">
        {/* Category sidebar — desktop */}
        <nav className="hidden lg:block w-48 shrink-0">
          <div className="sticky top-20 space-y-5 max-h-[calc(100vh-120px)] overflow-y-auto pr-1">
            {themeCategories.length > 0 && (
              <div>
                <div className="font-display text-[0.6rem] text-arena-muted mb-2 font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Themes</div>
                <div className="space-y-0.5">
                  {themeCategories.map(([category, cats]) => {
                    const isActive = activeCategory === category;
                    const solvedCount = mounted ? cats.filter((ch) => bests[ch.id] !== null && bests[ch.id] !== undefined).length : 0;
                    return (
                      <button
                        key={category}
                        onClick={() => scrollToCategory(category)}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-all flex items-center justify-between gap-2 ${
                          isActive
                            ? "text-arena-green border-l border-arena-green bg-gold-ghost"
                            : "text-arena-muted hover:text-foreground border-l border-transparent hover:border-arena-border"
                        }`}
                      >
                        <span className="truncate">{category}</span>
                        <span className="tabular-nums shrink-0 opacity-50">{solvedCount > 0 ? `${solvedCount}/` : ""}{cats.length}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
            {languageCategories.length > 0 && (
              <div>
                <div className="font-display text-[0.6rem] text-arena-muted mb-2 font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Languages</div>
                <div className="space-y-0.5">
                  {languageCategories.map(([category, cats]) => {
                    const isActive = activeCategory === category;
                    const solvedCount = mounted ? cats.filter((ch) => bests[ch.id] !== null && bests[ch.id] !== undefined).length : 0;
                    return (
                      <button
                        key={category}
                        onClick={() => scrollToCategory(category)}
                        className={`w-full text-left px-3 py-1.5 text-xs transition-all flex items-center justify-between gap-2 ${
                          isActive
                            ? "text-arena-green border-l border-arena-green bg-gold-ghost"
                            : "text-arena-muted hover:text-foreground border-l border-transparent hover:border-arena-border"
                        }`}
                      >
                        <span className="truncate">{category}</span>
                        <span className="tabular-nums shrink-0 opacity-50">{solvedCount > 0 ? `${solvedCount}/` : ""}{cats.length}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Category nav — mobile (horizontal scroll) */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-arena-border glass">
          <div className="flex overflow-x-auto py-2 px-3 gap-1">
            {themeCategories.length > 0 && (
              <>
                <span className="font-display shrink-0 px-2 py-1.5 text-[0.55rem] text-arena-muted uppercase" style={{ letterSpacing: "0.1em" }}>Themes</span>
                {themeCategories.map(([category]) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => scrollToCategory(category)}
                      className={`font-display shrink-0 px-3 py-1.5 text-[0.6rem] uppercase transition-all whitespace-nowrap ${
                        isActive
                          ? "text-arena-green border-b border-arena-green"
                          : "text-arena-muted border-b border-transparent"
                      }`}
                      style={{ letterSpacing: "0.1em" }}
                    >
                      {category}
                    </button>
                  );
                })}
              </>
            )}
            {languageCategories.length > 0 && (
              <>
                <span className="shrink-0 w-px h-5 bg-arena-border self-center mx-1" />
                <span className="font-display shrink-0 px-2 py-1.5 text-[0.55rem] text-arena-muted uppercase" style={{ letterSpacing: "0.1em" }}>Lang</span>
                {languageCategories.map(([category]) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      onClick={() => scrollToCategory(category)}
                      className={`font-display shrink-0 px-3 py-1.5 text-[0.6rem] uppercase transition-all whitespace-nowrap ${
                        isActive
                          ? "text-arena-green border-b border-arena-green"
                          : "text-arena-muted border-b border-transparent"
                      }`}
                      style={{ letterSpacing: "0.1em" }}
                    >
                      {category}
                    </button>
                  );
                })}
              </>
            )}
          </div>
        </div>

        {/* Challenge Grid */}
        <div className="flex-1 min-w-0 space-y-10 lg:pb-0 pb-14">
          {groupedByCategory.map(([category, categoryChallenges]) => {
            const solvedCount = mounted ? categoryChallenges.filter((ch) => bests[ch.id] !== null && bests[ch.id] !== undefined).length : 0;
            return (
              <section
                key={category}
                data-category={category}
                ref={(el) => { sectionRefs.current[category] = el; }}
                style={{ scrollMarginTop: "80px" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="font-display text-base font-semibold text-foreground" style={{ letterSpacing: "-0.02em" }}>{category}</h2>
                  <span className="font-display text-[0.6rem] text-arena-muted px-2 py-0.5 bg-gold-ghost border border-arena-border" style={{ borderRadius: "2px" }}>
                    {categoryChallenges.length}
                  </span>
                  {mounted && solvedCount > 0 && (
                    <span className="text-xs text-arena-green">{solvedCount}/{categoryChallenges.length} solved</span>
                  )}
                  <div className="flex-1 h-px bg-arena-border" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {categoryChallenges.map((c, i) => {
                    const isSolved = mounted && bests[c.id] !== null && bests[c.id] !== undefined;
                    const info = getDifficultyInfo(c.difficulty);
                    const colors = TIER_COLORS[info.tier];
                    const cardIndex = filtered.indexOf(c);
                    return (
                      <Link
                        key={c.id}
                        ref={(el) => { cardRefs.current[cardIndex] = el; }}
                        href={`/challenge/${c.id}`}
                        onMouseMove={(e) => handleMouseMove(e, cardIndex)}
                        onMouseLeave={(e) => handleMouseLeave(e, cardIndex)}
                        className={`animate-slide-in holo-card group block border p-5 transition-all duration-200 ${
                          isSolved
                            ? "border-gold-dim/20 bg-arena-card"
                            : "border-arena-border bg-arena-card"
                        }`}
                        style={{ borderRadius: "2px", animationDelay: `${i * 50}ms` }}
                      >
                        <div className="flex items-start justify-between mb-3 relative z-10">
                          <div className="flex items-center gap-2 min-w-0">
                            {isSolved && (
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-arena-green shrink-0 animate-glow-pulse"><polyline points="20 6 9 17 4 12"/></svg>
                            )}
                            <h3 className="font-display font-semibold text-base group-hover:text-arena-green transition-colors truncate" style={{ letterSpacing: "-0.02em" }}>
                              {c.title}
                            </h3>
                          </div>
                          <span
                            className={`font-display text-[0.65rem] font-bold px-2 py-0.5 border shrink-0 ml-2 ${colors.bg} ${colors.border} ${colors.text}`}
                            style={{ borderRadius: "2px" }}
                          >
                            Lv.{info.level}
                          </span>
                        </div>
                        <p className="text-sm text-arena-muted mb-3 line-clamp-2 relative z-10">
                          {c.description}
                        </p>
                        <div className="flex items-center gap-2 mb-3 relative z-10">
                          <span className={`text-xs ${colors.text}`}>{info.tier}</span>
                        </div>
                        <div className="flex items-center justify-between text-xs text-arena-muted relative z-10">
                          <span>{c.testCases.length} test cases</span>
                          {isSolved ? (
                            <span className="text-arena-green flex items-center gap-1">
                              Best: {bests[c.id]}s
                            </span>
                          ) : (
                            <span className="text-arena-muted/50 group-hover:text-arena-green/50 transition-colors">
                              Not solved
                            </span>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}
          {filtered.length === 0 && (
            <div className="text-center py-16 text-arena-muted">
              <p className="text-lg mb-2">No challenges match this filter</p>
              <button
                onClick={() => setTierFilter("all")}
                className="text-arena-green hover:underline text-sm"
              >
                Show all challenges
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-arena-border py-6 text-center">
        <span className="font-display text-[0.6rem] text-arena-muted uppercase" style={{ letterSpacing: "0.2em" }}>
          <span className="text-arena-green">Code</span>Arena -- Built for competitive coders
        </span>
      </footer>
    </div>
  );
}
