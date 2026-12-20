const CACHE_KEY_PREFIX = 'palraj_gh_cache_v1_';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes
const REQUEST_TIMEOUT_MS = 8000;

async function fetchWithTimeout(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: 'application/vnd.github+json',
      },
    });
    return response;
  } finally {
    clearTimeout(timerId);
  }
}

function readCache(username) {
  try {
    const raw = sessionStorage.getItem(`${CACHE_KEY_PREFIX}${username}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.timestamp !== 'number') return null;
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      sessionStorage.removeItem(`${CACHE_KEY_PREFIX}${username}`);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(username, data) {
  try {
    sessionStorage.setItem(
      `${CACHE_KEY_PREFIX}${username}`,
      JSON.stringify({ timestamp: Date.now(), data })
    );
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

/**
 * Fetches public GitHub profile & repositories without an authentication token.
 * Handles timeouts, rate-limits, session caching, and graceful error states.
 */
export async function fetchGitHubProfileData(username, { forceRefresh = false } = {}) {
  if (!forceRefresh) {
    const cached = readCache(username);
    if (cached) {
      return { ...cached, fromCache: true };
    }
  }

  const userUrl = `https://api.github.com/users/${encodeURIComponent(username)}`;
  const reposUrl = `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`;

  const [userRes, reposRes] = await Promise.all([
    fetchWithTimeout(userUrl),
    fetchWithTimeout(reposUrl),
  ]);

  if (userRes.status === 403 || userRes.status === 429 || reposRes.status === 403 || reposRes.status === 429) {
    const resetHeader = userRes.headers.get('X-RateLimit-Reset') || reposRes.headers.get('X-RateLimit-Reset');
    const resetTime = resetHeader ? new Date(Number(resetHeader) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : null;
    const err = new Error(
      resetTime
        ? `GitHub public API rate limit reached. Try again after ${resetTime}.`
        : 'GitHub public API rate limit reached. Please use the direct GitHub link below.'
    );
    err.code = 'RATE_LIMIT';
    throw err;
  }

  if (!userRes.ok) {
    throw new Error(`Unable to fetch GitHub profile (HTTP ${userRes.status}).`);
  }
  if (!reposRes.ok) {
    throw new Error(`Unable to fetch public repositories (HTTP ${reposRes.status}).`);
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  const nonForkRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];
  const allPublicRepos = Array.isArray(repos) ? repos : [];

  // Aggregate primary languages across fetched public non-fork repositories
  const languageCounts = {};
  for (const repo of nonForkRepos) {
    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  }

  const languages = Object.entries(languageCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const totalStars = allPublicRepos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);

  const featuredRepos = [...allPublicRepos]
    .sort((a, b) => {
      if ((b.stargazers_count || 0) !== (a.stargazers_count || 0)) {
        return (b.stargazers_count || 0) - (a.stargazers_count || 0);
      }
      return new Date(b.pushed_at || b.updated_at) - new Date(a.pushed_at || a.updated_at);
    })
    .slice(0, 6)
    .map((repo) => ({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      htmlUrl: repo.html_url,
      homepage: repo.homepage,
      language: repo.language,
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      isFork: Boolean(repo.fork),
      updatedAt: repo.pushed_at || repo.updated_at,
    }));

  const payload = {
    profile: {
      login: user.login,
      name: user.name || user.login,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      htmlUrl: user.html_url,
      publicRepos: user.public_repos ?? allPublicRepos.length,
      followers: user.followers ?? 0,
      following: user.following ?? 0,
      updatedAt: user.updated_at,
    },
    stats: {
      fetchedRepoCount: allPublicRepos.length,
      originalRepoCount: nonForkRepos.length,
      totalStars,
      languages,
    },
    repositories: featuredRepos,
    fetchedAt: new Date().toISOString(),
  };

  writeCache(username, payload);
  return { ...payload, fromCache: false };
}
