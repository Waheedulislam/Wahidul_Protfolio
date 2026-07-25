import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import type { GithubRepo, GithubStats } from "@/types";

// Revalidate GitHub data every hour rather than fetching on every request.
export const revalidate = 3600;

export async function GET() {
  const username = siteConfig.github.username;
  const headers: HeadersInit = { Accept: "application/vnd.github+json" };
  // Optional: set GITHUB_TOKEN in your environment to raise the rate limit
  // (60/hr unauthenticated -> 5,000/hr authenticated).
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers,
        next: { revalidate },
      }),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
        { headers, next: { revalidate } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "GitHub API request failed" },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    const stats: GithubStats = {
      login: user.login,
      name: user.name,
      avatarUrl: user.avatar_url,
      bio: user.bio,
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      htmlUrl: user.html_url,
    };

    const pinnedOrRecent: GithubRepo[] = (repos as any[])
      .filter((r) => !r.fork)
      .map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        htmlUrl: r.html_url,
        language: r.language,
        stargazersCount: r.stargazers_count,
        forksCount: r.forks_count,
        updatedAt: r.updated_at,
      }));

    return NextResponse.json({ stats, repos: pinnedOrRecent });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to reach GitHub" },
      { status: 500 }
    );
  }
}
