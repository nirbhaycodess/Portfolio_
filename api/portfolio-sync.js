// Vercel Serverless Route: /api/portfolio-sync
// Fetches GitHub profile & public repositories for nirbhaycodess with edge caching.
const DEFAULT_GITHUB_USER = "nirbhaycodess";

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "s-maxage=3600, stale-while-revalidate=86400");
  res.setHeader("Content-Type", "application/json");

  const username =
    typeof req.query?.username === "string" && req.query.username.trim()
      ? req.query.username.trim()
      : DEFAULT_GITHUB_USER;

  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "nirbhay-dev-portfolio",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers }),
      fetch(
        `https://api.github.com/users/${encodeURIComponent(
          username
        )}/repos?per_page=100&sort=updated`,
        { headers }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      return res.status(200).json({
        ok: false,
        source: "fallback",
        username,
        error: `GitHub API responded ${profileRes.status}/${reposRes.status}`,
        profile: null,
        repos: [],
        syncedAt: new Date().toISOString(),
      });
    }

    const profile = await profileRes.json();
    const rawRepos = await reposRes.json();

    const repos = Array.isArray(rawRepos)
      ? rawRepos
          .filter((r) => !r.fork)
          .slice(0, 24)
          .map((r) => ({
            name: r.name,
            fullName: r.full_name,
            description: r.description || "",
            htmlUrl: r.html_url,
            homepage: r.homepage || null,
            language: r.language || null,
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            topics: Array.isArray(r.topics) ? r.topics : [],
            updatedAt: r.updated_at,
          }))
      : [];

    return res.status(200).json({
      ok: true,
      source: "live",
      username,
      profile: {
        login: profile.login,
        name: profile.name,
        bio: profile.bio,
        publicRepos: profile.public_repos,
        followers: profile.followers,
        htmlUrl: profile.html_url,
      },
      repos,
      syncedAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(200).json({
      ok: false,
      source: "fallback",
      username,
      error: err?.message || "Failed to fetch GitHub data",
      profile: null,
      repos: [],
      syncedAt: new Date().toISOString(),
    });
  }
};

