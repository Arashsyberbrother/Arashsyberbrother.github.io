"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  Star,
  GitFork,
  ExternalLink,
  Code2,
  Check,
  Terminal,
  BookOpen,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import SectionWrapper from "../ui/section-wrapper";
import { SectionHeader } from "./section-header";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { config } from "@/data/config";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type GitHubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  updated_at: string;
  topics?: string[];
};

const FALLBACK_USER: GitHubUser = {
  login: "Arashsyberbrother",
  name: "Arash Mohammadrezaei",
  bio: "Computational Nuclear Engineering · Reactor Physics · Scientific Computing",
  avatar_url: "https://avatars.githubusercontent.com/u/91020952?v=4",
  html_url: "https://github.com/Arashsyberbrother",
  public_repos: 9,
  followers: 0,
  following: 0,
};

const FALLBACK_REPOS: GitHubRepo[] = [
  {
    id: 1361148959,
    name: "reactor-point-kinetics-transient-analysis",
    description:
      "A research-quality Python implementation of the 7-ODE Point Reactor Kinetics Equations with 6 delayed-neutron groups and stiff implicit solvers.",
    html_url:
      "https://github.com/Arashsyberbrother/reactor-point-kinetics-transient-analysis",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: "2026-12-01T22:00:00Z",
  },
  {
    id: 2,
    name: "neutron-diffusion-reactor-simulator",
    description:
      "A modular computational nuclear engineering framework solving the 1D neutron diffusion eigenvalue problem for homogeneous and heterogeneous reflected cores with verification and sensitivity analysis.",
    html_url:
      "https://github.com/Arashsyberbrother/neutron-diffusion-reactor-simulator",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: "2026-11-25T18:00:00Z",
  },
  {
    id: 3,
    name: "physics-informed-neural-network-lab",
    description:
      "Physics-Informed Neural Network Lab: Solving and Validating the 1D Heat Equation against Analytical and Finite Difference Benchmarks.",
    html_url:
      "https://github.com/Arashsyberbrother/physics-informed-neural-network-lab",
    language: "Python",
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: "2026-11-18T14:00:00Z",
  },
  {
    id: 4,
    name: "smart-license-plate-recognition",
    description: "Smart License Plate Recognition System for Iranian Plates",
    html_url:
      "https://github.com/Arashsyberbrother/smart-license-plate-recognition",
    language: "Python",
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: "2026-04-04T14:30:51Z",
  },
  {
    id: 5,
    name: "yolo11-persian-license-plate-recognition",
    description: "Persian LicensePlate Recognition System using YOLO11 and OpenCV",
    html_url:
      "https://github.com/Arashsyberbrother/yolo11-persian-license-plate-recognition",
    language: "Jupyter Notebook",
    stargazers_count: 2,
    forks_count: 0,
    fork: true,
    updated_at: "2026-04-02T12:00:00Z",
  },
  {
    id: 6,
    name: "Khak",
    description: "اپ خاک شهدا",
    html_url: "https://github.com/Arashsyberbrother/Khak",
    language: null,
    stargazers_count: 0,
    forks_count: 0,
    fork: false,
    updated_at: "2026-03-20T10:00:00Z",
  },
  {
    id: 7,
    name: "Arashsyberbrother",
    description: "Config files and research profile README for GitHub.",
    html_url: "https://github.com/Arashsyberbrother/Arashsyberbrother",
    language: null,
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: "2026-12-01T22:22:01Z",
    topics: ["config", "github-config"],
  },
  {
    id: 8,
    name: "plate",
    description: "License plate processing experiments and utilities.",
    html_url: "https://github.com/Arashsyberbrother/plate",
    language: null,
    stargazers_count: 1,
    forks_count: 0,
    fork: false,
    updated_at: "2026-03-10T10:00:00Z",
  },
  {
    id: 9,
    name: "downloader",
    description: "Web file downloader & browser utility.",
    html_url: "https://github.com/Arashsyberbrother/downloader",
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
    fork: true,
    updated_at: "2026-02-15T10:00:00Z",
  },
];

const LANG_COLORS: Record<string, string> = {
  Python: "#3572A5",
  "Jupyter Notebook": "#DA5B0B",
  HTML: "#e34c26",
  TypeScript: "#3178c6",
  Other: "#8b949e",
};

export default function GithubShowcaseSection() {
  const { reducedMotion } = usePerfProfile();
  const [user, setUser] = useState<GitHubUser>(FALLBACK_USER);
  const [repos, setRepos] = useState<GitHubRepo[]>(FALLBACK_REPOS);
  const [selectedLang, setSelectedLang] = useState<string>("All");
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);
  const [liveSynced, setLiveSynced] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetch(`https://api.github.com/users/${config.githubUsername}`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(
        `https://api.github.com/users/${config.githubUsername}/repos?per_page=100&sort=updated`
      ).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([u, r]) => {
        if (!active) return;
        if (u && u.login) setUser(u);
        if (Array.isArray(r) && r.length > 0) {
          setRepos(r);
          setLiveSynced(true);
        }
      })
      .catch(() => {
        // Keep verified fallback snapshot on offline/rate limit
      });
    return () => {
      active = false;
    };
  }, []);

  const totalStars = useMemo(
    () => repos.reduce((acc, r) => acc + (r.stargazers_count ?? 0), 0),
    [repos]
  );

  const languageCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of repos) {
      const lang = r.language ?? "Other";
      counts[lang] = (counts[lang] ?? 0) + 1;
    }
    return Object.entries(counts).sort((a, b) => b[1] - a[1]);
  }, [repos]);

  const filterTabs = useMemo(
    () => ["All", ...languageCounts.map(([lang]) => lang)],
    [languageCounts]
  );

  const filteredRepos = useMemo(() => {
    if (selectedLang === "All") return repos;
    return repos.filter((r) => (r.language ?? "Other") === selectedLang);
  }, [repos, selectedLang]);

  const copyClone = async (repoName: string) => {
    const cmd = `git clone https://github.com/${config.githubUsername}/${repoName}.git`;
    try {
      await navigator.clipboard.writeText(cmd);
    } catch {
      /* ignore */
    }
    setCopiedCmd(repoName);
    setTimeout(() => setCopiedCmd(null), 2000);
  };

  return (
    <SectionWrapper id="github" className="max-w-7xl mx-auto py-14 md:py-24 px-4">
      <SectionHeader
        id="github"
        title="GitHub Showcase"
        desc="Live repositories, scientific solvers, and open-source engineering"
        className="static mb-8 md:mb-12"
      />

      {/* Profile Summary Banner */}
      <Card className="mb-10 overflow-hidden border-border/70 bg-card/90 md:bg-card/70 md:backdrop-blur-md">
        <div className="relative h-32 md:h-44 w-full overflow-hidden border-b border-border/60 bg-slate-950">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/projects-screenshots/github/banner.png"
            alt="Arash Mohammadrezaei GitHub banner"
            className="h-full w-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
          <div className="absolute top-3 right-3">
            <Badge
              variant="secondary"
              className="gap-1.5 font-mono text-[11px] bg-secondary/90 md:backdrop-blur-md"
            >
              <span
                className={`size-2 rounded-full ${
                  liveSynced ? "bg-emerald-500 animate-pulse" : "bg-sky-400"
                }`}
              />
              {liveSynced ? "Live GitHub Sync" : "GitHub Snapshot"}
            </Badge>
          </div>
        </div>

        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.avatar_url}
                alt={user.name ?? user.login}
                width={72}
                height={72}
                className="size-16 md:size-[72px] rounded-full border-2 border-primary/40 object-cover shadow-md"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-xl md:text-2xl font-bold">
                    {user.name ?? config.author}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    @{user.login}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground max-w-2xl">
                  {user.bio}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-4 rounded-xl border border-border/60 bg-secondary/30 px-4 py-2 font-mono text-xs">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="size-3.5 text-sky-400" />
                  <strong>{user.public_repos}</strong> repos
                </span>
                <span className="flex items-center gap-1.5">
                  <Star className="size-3.5 text-yellow-400" />
                  <strong>{totalStars}</strong> stars
                </span>
              </div>
              <Link
                href={user.html_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="gap-2">
                  <SiGithub size={16} />
                  Follow on GitHub
                  <ExternalLink className="size-3.5" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Language distribution bar */}
          <div className="mt-6 space-y-2">
            <div className="flex h-2 w-full overflow-hidden rounded-full bg-secondary">
              {languageCounts.map(([lang, count]) => (
                <div
                  key={lang}
                  style={{
                    width: `${(count / repos.length) * 100}%`,
                    backgroundColor: LANG_COLORS[lang] ?? LANG_COLORS.Other,
                  }}
                  title={`${lang}: ${count} repositories`}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground font-mono">
              {languageCounts.map(([lang, count]) => (
                <span key={lang} className="flex items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-full"
                    style={{
                      backgroundColor: LANG_COLORS[lang] ?? LANG_COLORS.Other,
                    }}
                  />
                  {lang} ({count})
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {filterTabs.map((tab) => (
          <Button
            key={tab}
            type="button"
            size="sm"
            variant={selectedLang === tab ? "default" : "outline"}
            onClick={() => setSelectedLang(tab)}
            className="font-mono text-xs"
          >
            {tab}
          </Button>
        ))}
      </div>

      {/* Repository Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredRepos.map((repo, idx) => {
          const lang = repo.language ?? "Other";
          const color = LANG_COLORS[lang] ?? LANG_COLORS.Other;
          return (
            <motion.div
              key={repo.id}
              className="min-w-0"
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : Math.min((idx % 3) * 0.05, 0.2),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileTap={reducedMotion ? undefined : { scale: 0.985 }}
            >
              <Card className="h-full overflow-hidden flex flex-col justify-between border-border/70 bg-card/90 md:bg-card/70 md:backdrop-blur-sm hover:border-primary/40 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 min-w-0"
                    >
                      <Code2 className="size-4 shrink-0 text-primary" />
                      <CardTitle className="text-base font-mono truncate group-hover:underline">
                        {repo.name}
                      </CardTitle>
                    </Link>
                    {repo.fork && (
                      <Badge variant="outline" className="text-[10px] shrink-0">
                        Fork
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col flex-1 justify-between gap-4">
                  <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                    {repo.description || "Open-source engineering repository."}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50 text-xs font-mono text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1.5">
                        <span
                          className="size-2.5 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        {lang}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="size-3.5 text-yellow-400" />
                        {repo.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="size-3.5" />
                        {repo.forks_count}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => copyClone(repo.name)}
                        title="Copy git clone command"
                        aria-label={`Copy git clone command for ${repo.name}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 hover:bg-secondary text-foreground/85 transition-colors"
                      >
                        {copiedCmd === repo.name ? (
                          <Check className="size-3.5 text-emerald-500" />
                        ) : (
                          <Terminal className="size-3.5" />
                        )}
                        <span>{copiedCmd === repo.name ? "Copied" : "Clone"}</span>
                      </button>
                      <Link
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md p-2 hover:bg-secondary text-foreground/85 transition-colors"
                      >
                        <ExternalLink className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
