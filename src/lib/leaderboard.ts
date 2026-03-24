export interface LeaderboardEntry {
  challengeId: string;
  time: number; // seconds
  passed: number;
  total: number;
  date: string;
  playerName: string;
}

export interface StreakData {
  current: number;
  best: number;
  lastDate: string; // ISO date string (date only, no time)
}

const STORAGE_KEY = "codearena_leaderboard";
const STREAK_KEY = "codearena_streak";

export function getLeaderboard(): LeaderboardEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveEntry(entry: LeaderboardEntry): void {
  const lb = getLeaderboard();
  lb.push(entry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lb));

  // Update streak when a challenge is fully solved
  if (entry.passed === entry.total) {
    updateStreak();
  }
}

export function getBestForChallenge(challengeId: string): LeaderboardEntry | null {
  const entries = getLeaderboard().filter(
    (e) => e.challengeId === challengeId && e.passed === e.total
  );
  if (entries.length === 0) return null;
  entries.sort((a, b) => a.time - b.time);
  return entries[0];
}

export function getTopEntries(limit = 50): LeaderboardEntry[] {
  const entries = getLeaderboard();
  entries.sort((a, b) => {
    const aRatio = a.total > 0 ? a.passed / a.total : 0;
    const bRatio = b.total > 0 ? b.passed / b.total : 0;
    if (bRatio !== aRatio) return bRatio - aRatio;
    return a.time - b.time;
  });
  return entries.slice(0, limit);
}

export function getPlayerScore(): number {
  const entries = getLeaderboard();
  let score = 0;
  const bestPerChallenge = new Map<string, LeaderboardEntry>();
  for (const e of entries) {
    if (e.passed !== e.total) continue;
    const existing = bestPerChallenge.get(e.challengeId);
    if (!existing || e.time < existing.time) {
      bestPerChallenge.set(e.challengeId, e);
    }
  }
  for (const e of bestPerChallenge.values()) {
    const timeBonus = Math.max(0, 300 - e.time);
    score += 100 + timeBonus;
  }
  return score;
}

function todayStr(): string {
  return new Date().toISOString().split("T")[0];
}

export function getStreak(): StreakData {
  if (typeof window === "undefined") return { current: 0, best: 0, lastDate: "" };
  try {
    const raw = localStorage.getItem(STREAK_KEY);
    if (!raw) return { current: 0, best: 0, lastDate: "" };
    const data = JSON.parse(raw) as StreakData;
    // If last solve was more than 1 day ago, streak is broken
    const today = todayStr();
    const last = data.lastDate;
    if (last && last !== today) {
      const diff = Math.floor(
        (new Date(today).getTime() - new Date(last).getTime()) / (1000 * 60 * 60 * 24)
      );
      if (diff > 1) {
        // Streak broken, keep best but reset current
        return { current: 0, best: data.best, lastDate: data.lastDate };
      }
    }
    return data;
  } catch {
    return { current: 0, best: 0, lastDate: "" };
  }
}

function updateStreak(): void {
  const streak = getStreak();
  const today = todayStr();
  if (streak.lastDate === today) return; // Already solved today

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  let newCurrent: number;
  if (streak.lastDate === yesterdayStr || streak.lastDate === "") {
    newCurrent = streak.current + 1;
  } else {
    newCurrent = 1;
  }
  const newBest = Math.max(streak.best, newCurrent);
  const newStreak: StreakData = { current: newCurrent, best: newBest, lastDate: today };
  localStorage.setItem(STREAK_KEY, JSON.stringify(newStreak));
}

export function getSolvedChallengeIds(): Set<string> {
  const entries = getLeaderboard();
  const solved = new Set<string>();
  for (const e of entries) {
    if (e.passed === e.total) solved.add(e.challengeId);
  }
  return solved;
}
