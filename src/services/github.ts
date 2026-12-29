import { DHANVANTH_PROFILE, VERIFIED_FALLBACK_REPOS } from "../data/dhanvanth";
import type { GitHubRepo, GitHubUserProfile } from "../types/portfolio";

const GITHUB_API = "https://api.github.com";

export interface GitHubSyncResult {
  user: GitHubUserProfile | null;
  repos: GitHubRepo[];
  source: "live" | "fallback";
  syncedAt: string;
}

export async function fetchGitHubPortfolioData(signal?: AbortSignal): Promise<GitHubSyncResult> {
  const username = DHANVANTH_PROFILE.githubUsername;

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${username}`, {
        signal,
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`${GITHUB_API}/users/${username}/repos?sort=updated&per_page=12`, {
        signal,
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
    }

    const user = (await userRes.json()) as GitHubUserProfile;
    const repos = (await reposRes.json()) as GitHubRepo[];

    return {
      user,
      repos: Array.isArray(repos) && repos.length > 0 ? repos : VERIFIED_FALLBACK_REPOS,
      source: "live",
      syncedAt: new Date().toISOString(),
    };
  } catch {
    return {
      user: {
        login: username,
        name: DHANVANTH_PROFILE.fullName,
        avatar_url: "",
        html_url: DHANVANTH_PROFILE.githubUrl,
        bio: null,
        public_repos: VERIFIED_FALLBACK_REPOS.length,
        followers: 0,
        following: 0,
        created_at: "2026-11-22T13:15:41Z",
        updated_at: "2026-12-29T12:48:00Z",
      },
      repos: VERIFIED_FALLBACK_REPOS,
      source: "fallback",
      syncedAt: new Date().toISOString(),
    };
  }
}

const VERIFIED_FALLBACK_READMES: Record<string, string> = {
  "Dhanvanth-07/smart-lubrication-system":
    "# smart-lubrication-system\nAutomatic lubrication systems supply the required amount of oil or grease to machine components at regular intervals. They reduce friction, wear and tear, and manual maintenance, while improving machine efficiency, reliability, equipment life, and overall productivity.",
};

export async function fetchRepoReadme(fullName: string, signal?: AbortSignal): Promise<string | null> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${fullName}/readme`, {
      signal,
      headers: { Accept: "application/vnd.github.raw+json" },
    });
    if (!res.ok) return VERIFIED_FALLBACK_READMES[fullName] ?? null;
    const text = await res.text();
    return text.trim() || VERIFIED_FALLBACK_READMES[fullName] || null;
  } catch {
    return VERIFIED_FALLBACK_READMES[fullName] ?? null;
  }
}
