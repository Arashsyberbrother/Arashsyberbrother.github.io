"use client";

import { useEffect, useState } from "react";
import { config } from "@/data/config";
import { GitHubStarsButton } from "../ui/shadcn-io/github-stars-button";

export default function GitHubStars({ className }: { className?: string }) {
  const [stars, setStars] = useState<number>(7);

  useEffect(() => {
    let active = true;
    fetch(
      `https://api.github.com/users/${config.githubUsername}/repos?per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } }
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!active || !Array.isArray(repos)) return;
        const total = repos.reduce(
          (sum: number, repo: { stargazers_count?: number }) =>
            sum +
            (typeof repo.stargazers_count === "number"
              ? repo.stargazers_count
              : 0),
          0
        );
        if (total > 0) setStars(total);
      })
      .catch(() => {
        // Keep initial star count on offline/rate limit
      });
    return () => {
      active = false;
    };
  }, []);

  if (!config.githubUsername || !config.githubRepo) return null;

  return (
    <GitHubStarsButton
      username={config.githubUsername}
      repo={config.githubRepo}
      stars={stars}
      className={className}
    />
  );
}
