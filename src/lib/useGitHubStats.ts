import { useEffect, useState } from 'react';
import { GITHUB_FALLBACK, OPEN_SOURCE } from '../data/openSource';

/**
 * Live GitHub numbers (stars, forks, repo count) from the public REST API.
 *
 * - One unauthenticated request per visitor at most every 6h (cached in localStorage),
 *   well inside GitHub's 60 requests/hour/IP limit.
 * - The UI renders the fallback numbers immediately and swaps in live values when they arrive,
 *   so a slow or failed request never shows an empty state.
 */

type RepoStat = { stars: number; forks: number };
export type GitHubStats = {
  repos: Record<string, RepoStat>;
  totalStars: number;
  publicRepos: number;
  live: boolean;
};

const USER = 'BenGJ10';
const CACHE_KEY = 'gh-stats-v1';
const TTL_MS = 6 * 60 * 60 * 1000;

const FALLBACK: GitHubStats = {
  repos: Object.fromEntries(OPEN_SOURCE.map((r) => [r.repo, { stars: r.fallbackStars, forks: r.fallbackForks }])),
  totalStars: GITHUB_FALLBACK.totalStars,
  publicRepos: GITHUB_FALLBACK.publicRepos,
  live: false,
};

function readCache(): GitHubStats | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { at, data } = JSON.parse(raw) as { at: number; data: GitHubStats };
    return Date.now() - at < TTL_MS ? data : null;
  } catch {
    return null;
  }
}

let inflight: Promise<GitHubStats | null> | null = null;

async function fetchStats(): Promise<GitHubStats | null> {
  const res = await fetch(`https://api.github.com/users/${USER}/repos?per_page=100&type=owner`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) return null;
  const list = (await res.json()) as { name: string; stargazers_count: number; forks_count: number; fork: boolean }[];
  const owned = list.filter((r) => !r.fork);
  const data: GitHubStats = {
    repos: Object.fromEntries(owned.map((r) => [r.name, { stars: r.stargazers_count, forks: r.forks_count }])),
    totalStars: owned.reduce((sum, r) => sum + r.stargazers_count, 0),
    publicRepos: owned.length,
    live: true,
  };
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    /* storage full or disabled: ignore */
  }
  return data;
}

export function useGitHubStats(): GitHubStats {
  const [stats, setStats] = useState<GitHubStats>(() => readCache() ?? FALLBACK);

  useEffect(() => {
    if (stats.live) return;
    let cancelled = false;
    inflight ??= fetchStats().catch(() => null);
    inflight.then((data) => {
      if (!cancelled && data) setStats(data);
    });
    return () => {
      cancelled = true;
    };
  }, [stats.live]);

  return stats;
}

export const repoStat = (stats: GitHubStats, repo: string): RepoStat =>
  stats.repos[repo] ?? FALLBACK.repos[repo] ?? { stars: 0, forks: 0 };
