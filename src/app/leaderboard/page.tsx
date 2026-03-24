"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { getTopEntries, getPlayerScore, getStreak, type LeaderboardEntry } from "@/lib/leaderboard";
import { getChallenges, getDifficultyInfo, TIER_COLORS, getAllCategories, type TierName } from "@/lib/challenges";

// Medal SVG component
function Medal({ rank }: { rank: 1 | 2 | 3 }) {
  const colors = {
    1: { cls: "medal-gold", text: "#000", label: "1st" },
    2: { cls: "medal-silver", text: "#333", label: "2nd" },
    3: { cls: "medal-bronze", text: "#fff", label: "3rd" },
  };
  const { cls, text, label } = colors[rank];
  return (
    <div
      className={`w-10 h-10 ${cls} flex items-center justify-center font-black text-sm animate-medal-bounce`}
      style={{ animationDelay: `${(rank - 1) * 200 + 400}ms`, color: text, borderRadius: "2px" }}
    >
      {label}
    </div>
  );
}

// Streak flame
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
      <span className="text-arena-yellow font-display font-semibold tabular-nums text-xs">{count}</span>
    </span>
  );
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [score, setScore] = useState(0);
  const [filter, setFilter] = useState<string>("all");
  const [mounted, setMounted] = useState(false);
  const [streak, setStreak] = useState({ current: 0, best: 0, lastDate: "" });
  const challenges = getChallenges();

  useEffect(() => {
    setMounted(true);
    setEntries(getTopEntries(100));
    setScore(getPlayerScore());
    setStreak(getStreak());
  }, []);

  const handleClearHistory = useCallback(() => {
    if (confirm("Clear all leaderboard data? This cannot be undone.")) {
      try {
        localStorage.removeItem("codearena_leaderboard");
        setEntries([]);
        setScore(0);
      } catch {
        /* noop */
      }
    }
  }, []);

  const filtered =
    filter === "all"
      ? entries
      : entries.filter((e) => e.challengeId === filter);

  const challengeTitle = (id: string) => {
    const c = challenges.find((ch) => ch.id === id);
    return c ? c.title : id;
  };

  const challengeDifficulty = (id: string) => {
    const c = challenges.find((ch) => ch.id === id);
    return c ? c.difficulty : "easy";
  };

  const diffColor = (d: string) => {
    const info = getDifficultyInfo(d);
    return TIER_COLORS[info.tier].text;
  };

  // Top 3 entries for podium (only fully solved entries)
  const podiumEntries = useMemo(() => {
    const solved = filtered.filter((e) => e.passed === e.total);
    // Deduplicate by challenge -- take best time per challenge
    const bestMap = new Map<string, LeaderboardEntry>();
    for (const e of solved) {
      const existing = bestMap.get(e.challengeId);
      if (!existing || e.time < existing.time) {
        bestMap.set(e.challengeId, e);
      }
    }
    const bests = Array.from(bestMap.values());
    bests.sort((a, b) => a.time - b.time);
    return bests.slice(0, 3);
  }, [filtered]);

  const restEntries = useMemo(() => {
    if (podiumEntries.length === 0) return filtered;
    const podiumKeys = new Set(
      podiumEntries.map((e) => `${e.challengeId}-${e.time}-${e.date}`)
    );
    return filtered.filter(
      (e) => !podiumKeys.has(`${e.challengeId}-${e.time}-${e.date}`)
    );
  }, [filtered, podiumEntries]);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b border-arena-border glass sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="font-display text-arena-green hover:text-arena-green/80 transition-colors font-semibold" style={{ letterSpacing: "-0.02em" }}>
              CodeArena
            </Link>
            <span className="text-arena-border hidden sm:inline">|</span>
            <span className="font-display font-semibold hidden sm:inline" style={{ letterSpacing: "-0.02em" }}>Leaderboard</span>
          </div>
          <div className="flex items-center gap-4">
            {mounted && (
              <div className="flex items-center gap-3">
                <div className="text-sm text-arena-muted">
                  Score: <span className="text-arena-green font-display font-semibold text-lg tabular-nums">{score}</span>
                </div>
                {streak.current > 0 && (
                  <StreakFlame count={streak.current} />
                )}
              </div>
            )}
            {entries.length > 0 && (
              <button
                onClick={handleClearHistory}
                className="font-display text-xs px-3 py-1.5 border border-arena-red/30 text-arena-red hover:bg-arena-red/10 hover:border-arena-red/50 transition-colors uppercase"
                style={{ borderRadius: "2px", letterSpacing: "0.2em" }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto w-full px-4 sm:px-6 py-8 flex-1">
        {/* Score Card */}
        {mounted && (
          <div className="border border-arena-green/20 p-8 bg-gold-ghost mb-8 text-center animate-slide-in" style={{ borderRadius: "2px" }}>
            <p className="font-display text-arena-muted text-[0.65rem] mb-2 uppercase" style={{ letterSpacing: "0.2em" }}>Your Arena Score</p>
            <p className="font-display text-5xl font-semibold text-arena-green mb-2 animate-hero-glow" style={{ letterSpacing: "-0.03em" }}>{score}</p>
            <p className="text-xs text-arena-muted mb-2">
              Score = 100 pts per solved challenge + time bonus (max 300 - solve_time)
            </p>
            {streak.current > 0 && (
              <div className="flex items-center justify-center gap-2 mt-2">
                <StreakFlame count={streak.current} />
                <span className="text-xs text-arena-yellow">day streak (best: {streak.best})</span>
              </div>
            )}
          </div>
        )}

        {/* Podium -- Top 3 */}
        {mounted && podiumEntries.length > 0 && (
          <div className="mb-10 animate-slide-in" style={{ animationDelay: "100ms" }}>
            <h2 className="text-center text-sm font-display font-semibold text-arena-muted uppercase tracking-widest mb-6" style={{ letterSpacing: "0.2em" }}>
              Top Performances
            </h2>
            <div className="flex items-end justify-center gap-3 sm:gap-6 max-w-lg mx-auto px-4">
              {/* 2nd place */}
              <div className="flex flex-col items-center flex-1 max-w-[140px]">
                {podiumEntries[1] ? (
                  <>
                    <Medal rank={2} />
                    <p className="text-xs font-display font-semibold mt-2 truncate w-full text-center">{podiumEntries[1].playerName}</p>
                    <p className="text-xs text-arena-muted truncate w-full text-center">{challengeTitle(podiumEntries[1].challengeId)}</p>
                    <p className="text-sm font-display font-semibold text-arena-blue tabular-nums">{podiumEntries[1].time}s</p>
                    <div className="w-full podium-bar-2 bg-gradient-to-t from-arena-card to-arena-border/30 border border-arena-border/50 border-b-0 mt-2 podium-2 flex items-end justify-center" style={{ borderRadius: "2px 2px 0 0" }}>
                      <span className="text-2xl font-black text-arena-muted/20 pb-3">2</span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-32 bg-arena-card/30 border border-arena-border/20 border-b-0 mt-auto flex items-center justify-center" style={{ borderRadius: "2px 2px 0 0" }}>
                    <span className="text-arena-muted/30 text-sm">--</span>
                  </div>
                )}
              </div>

              {/* 1st place */}
              <div className="flex flex-col items-center flex-1 max-w-[160px]">
                {podiumEntries[0] ? (
                  <>
                    <Medal rank={1} />
                    <p className="text-sm font-display font-semibold mt-2 truncate w-full text-center text-arena-yellow">{podiumEntries[0].playerName}</p>
                    <p className="text-xs text-arena-muted truncate w-full text-center">{challengeTitle(podiumEntries[0].challengeId)}</p>
                    <p className="text-lg font-display font-semibold text-arena-green tabular-nums">{podiumEntries[0].time}s</p>
                    <div className="w-full podium-bar-1 bg-gradient-to-t from-arena-card to-arena-green/5 border border-arena-green/20 border-b-0 mt-2 podium-1 flex items-end justify-center" style={{ borderRadius: "2px 2px 0 0" }}>
                      <span className="text-3xl font-black text-arena-green/20 pb-4">1</span>
                    </div>
                  </>
                ) : null}
              </div>

              {/* 3rd place */}
              <div className="flex flex-col items-center flex-1 max-w-[140px]">
                {podiumEntries[2] ? (
                  <>
                    <Medal rank={3} />
                    <p className="text-xs font-display font-semibold mt-2 truncate w-full text-center">{podiumEntries[2].playerName}</p>
                    <p className="text-xs text-arena-muted truncate w-full text-center">{challengeTitle(podiumEntries[2].challengeId)}</p>
                    <p className="text-sm font-display font-semibold text-arena-yellow tabular-nums">{podiumEntries[2].time}s</p>
                    <div className="w-full podium-bar-3 bg-gradient-to-t from-arena-card to-arena-border/20 border border-arena-border/40 border-b-0 mt-2 podium-3 flex items-end justify-center" style={{ borderRadius: "2px 2px 0 0" }}>
                      <span className="text-xl font-black text-arena-muted/20 pb-2">3</span>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-24 bg-arena-card/30 border border-arena-border/20 border-b-0 mt-auto flex items-center justify-center" style={{ borderRadius: "2px 2px 0 0" }}>
                    <span className="text-arena-muted/30 text-sm">--</span>
                  </div>
                )}
              </div>
            </div>
            {/* Podium base */}
            <div className="max-w-lg mx-auto px-4">
              <div className="h-[1px] bg-gradient-to-r from-transparent via-arena-border to-transparent" />
            </div>
          </div>
        )}

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          <button
            onClick={() => setFilter("all")}
            className={`font-display px-3 py-1.5 text-xs font-semibold border transition-all uppercase ${
              filter === "all"
                ? "bg-arena-card border-arena-green/50 text-arena-green"
                : "border-arena-border text-arena-muted hover:text-foreground hover:border-arena-green/30 hover:bg-arena-card"
            }`}
            style={{ borderRadius: "2px", letterSpacing: "0.2em" }}
          >
            All ({entries.length})
          </button>
          {challenges.map((c) => {
            const count = entries.filter((e) => e.challengeId === c.id).length;
            return (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`font-display px-3 py-1.5 text-xs font-semibold border transition-all uppercase ${
                  filter === c.id
                    ? "bg-arena-card border-arena-green/50 text-arena-green"
                    : "border-arena-border text-arena-muted hover:text-foreground hover:border-arena-green/30 hover:bg-arena-card"
                } ${count === 0 ? "opacity-50" : ""}`}
                style={{ borderRadius: "2px", letterSpacing: "0.1em" }}
              >
                {c.title}
                {count > 0 && <span className="ml-1 opacity-60">({count})</span>}
              </button>
            );
          })}
        </div>

        {/* Table */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 animate-slide-in">
            <p className="text-arena-muted font-display font-semibold text-lg mb-2" style={{ letterSpacing: "-0.02em" }}>No entries yet</p>
            <p className="text-arena-muted text-sm mb-6">Complete challenges to see your results here.</p>
            <Link
              href="/"
              className="inline-block px-6 py-3 bg-arena-green text-background font-display font-semibold uppercase tracking-widest hover:bg-arena-green/90 transition-colors"
              style={{ borderRadius: "2px", letterSpacing: "0.2em" }}
            >
              Start Solving
            </Link>
          </div>
        ) : (
          <div className="border border-arena-border overflow-hidden" style={{ borderRadius: "2px" }}>
            {/* Desktop table */}
            <table className="w-full text-sm hidden sm:table">
              <thead>
                <tr className="bg-arena-dark border-b border-arena-border">
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>#</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Player</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Challenge</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Diff</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Result</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Time</th>
                  <th className="px-4 py-3 text-left text-[0.65rem] text-arena-muted font-display font-semibold uppercase" style={{ letterSpacing: "0.2em" }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {(podiumEntries.length > 0 ? restEntries : filtered).map((e, i) => {
                  const diff = challengeDifficulty(e.challengeId);
                  const displayIndex = podiumEntries.length > 0 ? i + podiumEntries.length + 1 : i + 1;
                  return (
                    <tr
                      key={i}
                      className="border-b border-arena-border/50 hover:bg-arena-card/50 transition-colors animate-slide-in"
                      style={{ animationDelay: `${i * 30}ms` }}
                    >
                      <td className="px-4 py-3 text-arena-muted tabular-nums">{displayIndex}</td>
                      <td className="px-4 py-3 font-display font-semibold">{e.playerName}</td>
                      <td className="px-4 py-3">
                        <Link
                          href={`/challenge/${e.challengeId}`}
                          className="hover:text-arena-green transition-colors"
                        >
                          {challengeTitle(e.challengeId)}
                        </Link>
                      </td>
                      <td className={`px-4 py-3 text-xs font-display font-semibold ${diffColor(diff)}`}>
                        Lv.{getDifficultyInfo(diff).level}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-display font-semibold ${
                            e.passed === e.total ? "text-arena-green" : "text-arena-red"
                          }`}
                        >
                          {e.passed}/{e.total}
                        </span>
                      </td>
                      <td className="px-4 py-3 tabular-nums">{e.time}s</td>
                      <td className="px-4 py-3 text-arena-muted text-xs">
                        {new Date(e.date).toLocaleDateString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {/* Mobile cards */}
            <div className="sm:hidden divide-y divide-arena-border/50">
              {(podiumEntries.length > 0 ? restEntries : filtered).map((e, i) => {
                const diff = challengeDifficulty(e.challengeId);
                return (
                  <div key={i} className="p-4 animate-slide-in" style={{ animationDelay: `${i * 30}ms` }}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-display font-semibold">{e.playerName}</span>
                      <span className={`text-xs font-display font-semibold ${diffColor(diff)}`}>
                        Lv.{getDifficultyInfo(diff).level}
                      </span>
                    </div>
                    <Link
                      href={`/challenge/${e.challengeId}`}
                      className="text-sm hover:text-arena-green transition-colors block mb-2"
                    >
                      {challengeTitle(e.challengeId)}
                    </Link>
                    <div className="flex items-center gap-4 text-xs text-arena-muted">
                      <span className={`font-display font-semibold ${e.passed === e.total ? "text-arena-green" : "text-arena-red"}`}>
                        {e.passed}/{e.total}
                      </span>
                      <span className="tabular-nums">{e.time}s</span>
                      <span>{new Date(e.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-arena-border py-4 text-center text-xs text-arena-muted">
        <span className="text-arena-green">&lt;</span>CodeArena<span className="text-arena-green">/&gt;</span> -- Built for competitive coders
      </footer>
    </div>
  );
}
