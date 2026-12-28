// Vercel Serverless Route: /api/leetcode?username=<handle>
// Proxies LeetCode GraphQL for total solved, difficulty breakdown, and latest accepted submission.
const DEFAULT_LEETCODE_USER = "nirbhaycodeess";

const LEETCODE_QUERY = `
  query getUserPortfolioStats($username: String!) {
    matchedUser(username: $username) {
      username
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
        }
      }
    }
    recentAcSubmissionList(username: $username, limit: 1) {
      id
      title
      titleSlug
      timestamp
    }
  }
`;

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  res.setHeader("Content-Type", "application/json");

  const username =
    typeof req.query?.username === "string" && req.query.username.trim()
      ? req.query.username.trim()
      : DEFAULT_LEETCODE_USER;

  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: `https://leetcode.com/u/${encodeURIComponent(username)}/`,
        "User-Agent": "nirbhay-dev-portfolio",
      },
      body: JSON.stringify({
        query: LEETCODE_QUERY,
        variables: { username },
      }),
    });

    if (!response.ok) {
      return res.status(200).json({
        ok: false,
        source: "fallback",
        username,
        error: `LeetCode responded ${response.status}`,
      });
    }

    const payload = await response.json();
    const user = payload?.data?.matchedUser;
    const acStats = user?.submitStats?.acSubmissionNum;

    if (!user || !Array.isArray(acStats)) {
      return res.status(200).json({
        ok: false,
        source: "fallback",
        username,
        error: "Profile stats unavailable",
      });
    }

    const byDifficulty = acStats.reduce((acc, item) => {
      acc[item.difficulty.toLowerCase()] = item.count;
      return acc;
    }, {});

    const recent = payload?.data?.recentAcSubmissionList?.[0] || null;

    return res.status(200).json({
      ok: true,
      source: "live",
      username: user.username,
      totalSolved: byDifficulty.all ?? null,
      difficulty: {
        easy: byDifficulty.easy ?? 0,
        medium: byDifficulty.medium ?? 0,
        hard: byDifficulty.hard ?? 0,
      },
      latestSolved: recent
        ? {
            id: recent.id,
            title: recent.title,
            titleSlug: recent.titleSlug,
            url: `https://leetcode.com/problems/${recent.titleSlug}/`,
            timestamp: recent.timestamp,
          }
        : null,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      source: "fallback",
      username,
      error: err?.message || "Failed to fetch LeetCode stats",
    });
  }
};

