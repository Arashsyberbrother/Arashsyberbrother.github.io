import { config } from "@/data/config";

export async function getGithubStars(): Promise<number> {
  const res = await fetch(
    `https://api.github.com/users/${config.githubUsername}/repos?per_page=100`,
    { headers: { Accept: "application/vnd.github+json" } }
  );
  if (!res.ok) {
    throw new Error(`GitHub API responded with ${res.status}`);
  }

  const repos = await res.json();
  if (!Array.isArray(repos)) {
    throw new Error("Unexpected GitHub API response shape");
  }
  const totalStars = repos.reduce(
    (sum: number, repo: { stargazers_count?: number }) =>
      sum +
      (typeof repo.stargazers_count === "number" ? repo.stargazers_count : 0),
    0
  );
  return Math.max(totalStars, 1);
}
