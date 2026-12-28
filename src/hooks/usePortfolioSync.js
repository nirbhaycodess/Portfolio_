import { useEffect, useState } from "react";

const GITHUB_USERNAME = "nirbhaycodess";
const LEETCODE_USERNAME = "nirbhaycodeess";

export function usePortfolioSync() {
  const [github, setGithub] = useState({
    status: "fallback", // "loading" | "synced" | "fallback"
    profile: null,
    repos: [],
    syncedAt: null,
  });

  const [leetcode, setLeetcode] = useState({
    status: "fallback", // "loading" | "synced" | "fallback"
    totalSolved: null,
    difficulty: null,
    latestSolved: null,
    syncedAt: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function safeJsonFetch(url) {
      const res = await fetch(url, { signal });
      const contentType = res.headers.get("content-type") || "";
      if (!res.ok || !contentType.includes("application/json")) {
        return null;
      }
      return res.json();
    }

    async function syncAll() {
      // GitHub sync via Vercel Serverless route
      try {
        const ghData = await safeJsonFetch(
          `/api/portfolio-sync?username=${encodeURIComponent(GITHUB_USERNAME)}`
        );
        if (!signal.aborted && ghData?.ok && ghData?.source === "live") {
          setGithub({
            status: "synced",
            profile: ghData.profile || null,
            repos: Array.isArray(ghData.repos) ? ghData.repos : [],
            syncedAt: ghData.syncedAt || null,
          });
        }
      } catch {
        // Keep clean fallback state on abort/offline/local dev
      }

      // LeetCode sync via Vercel Serverless proxy route
      try {
        const lcData = await safeJsonFetch(
          `/api/leetcode?username=${encodeURIComponent(LEETCODE_USERNAME)}`
        );
        if (!signal.aborted && lcData?.ok && lcData?.source === "live") {
          setLeetcode({
            status: "synced",
            totalSolved: lcData.totalSolved,
            difficulty: lcData.difficulty || null,
            latestSolved: lcData.latestSolved || null,
            syncedAt: lcData.syncedAt || null,
          });
        }
      } catch {
        // Keep clean fallback state on abort/offline/local dev
      }
    }

    syncAll();
    return () => controller.abort();
  }, []);

  return { github, leetcode };
}

