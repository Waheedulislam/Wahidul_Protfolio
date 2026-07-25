"use client";

import * as React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ExternalLink } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { GithubRepo, GithubStats } from "@/types";

export function GithubSection() {
  const [stats, setStats] = React.useState<GithubStats | null>(null);
  const [repos, setRepos] = React.useState<GithubRepo[]>([]);
  const [status, setStatus] = React.useState<"loading" | "ready" | "error">("loading");

  React.useEffect(() => {
    let cancelled = false;
    fetch("/api/github")
      .then((res) => {
        if (!res.ok) throw new Error("request failed");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setStats(data.stats);
        setRepos(data.repos ?? []);
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("error"));
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="github" className="border-b border-border bg-muted/40 py-24">
      <div className="container-px">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="section-eyebrow">GitHub</div>
            <h2 className="text-3xl font-bold tracking-tight">Live from GitHub</h2>
            <p className="mt-3 text-muted-foreground">
              Pulled directly from the GitHub API — updates automatically.
            </p>
          </div>
          <a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">
            <Button variant="outline"><Github size={15} />View Profile</Button>
          </a>
        </div>

        {status === "error" && (
          <p className="rounded-md border border-border bg-card p-4 text-sm text-muted-foreground">
            GitHub data couldn&apos;t be loaded right now. Visit the profile directly using the button above.
          </p>
        )}

        {status !== "error" && (
          <>
            <div className="mb-10 grid gap-4 sm:grid-cols-3">
              {[
                { label: "Public Repos", value: stats?.publicRepos },
                { label: "Followers", value: stats?.followers },
                { label: "Following", value: stats?.following },
              ].map((s) => (
                <Card key={s.label} className="p-5">
                  <p className="font-mono text-2xl font-semibold">
                    {status === "loading" ? "—" : s.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wide text-muted-foreground">{s.label}</p>
                </Card>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {status === "loading" &&
                Array.from({ length: 3 }).map((_, i) => (
                  <Card key={i} className="h-32 animate-pulse p-5" />
                ))}

              {status === "ready" &&
                repos.map((repo, i) => (
                  <motion.div
                    key={repo.id}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.35, delay: i * 0.05 }}
                  >
                    <Card className="flex h-full flex-col p-5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-mono text-sm font-semibold">{repo.name}</h3>
                        <a href={repo.htmlUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${repo.name} on GitHub`}>
                          <ExternalLink size={14} className="text-muted-foreground" />
                        </a>
                      </div>
                      <p className="mt-2 flex-1 text-sm text-muted-foreground">
                        {repo.description ?? "No description provided."}
                      </p>
                      <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                        {repo.language && <span>{repo.language}</span>}
                        <span className="flex items-center gap-1"><Star size={12} />{repo.stargazersCount}</span>
                        <span className="flex items-center gap-1"><GitFork size={12} />{repo.forksCount}</span>
                      </div>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
