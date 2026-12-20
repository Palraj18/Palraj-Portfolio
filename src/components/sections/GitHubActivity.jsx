import React, { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  ExternalLink,
  FolderGit2,
  GitFork,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react';
import { profile } from '../../data/profile';
import { fetchGitHubProfileData } from '../../services/github';
import { SectionHeading } from '../ui/SectionHeading';
import { AuroraCard } from '../ui/AuroraCard';
import { GitHubIcon } from '../ui/BrandIcons';
import { AnimatedCounter, RevealBlock } from '../motion/MotionPrimitives';

export function GitHubActivity() {
  const [state, setState] = useState({
    loading: true,
    error: null,
    data: null,
  });

  const loadGitHub = useCallback(async (forceRefresh = false) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchGitHubProfileData(profile.githubUsername, { forceRefresh });
      setState({ loading: false, error: null, data });
    } catch (err) {
      const message =
        err?.name === 'AbortError'
          ? 'GitHub request timed out. You can still view the profile directly on GitHub.'
          : err?.message || 'Unable to load GitHub data right now.';
      setState({ loading: false, error: message, data: null });
    }
  }, []);

  useEffect(() => {
    loadGitHub(false);
  }, [loadGitHub]);

  const data = state.data;

  return (
    <section id="github" className="relative overflow-x-clip py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[10%] bottom-16 h-80 w-80 rounded-full blur-[140px]"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1), transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            index="06"
            eyebrow="Open Source"
            title="GitHub Activity"
            description={`Live public repository and language data fetched from github.com/${profile.githubUsername}.`}
            accentColor="#22D3EE"
            className="mb-0 md:mb-0"
          />

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => loadGitHub(true)}
              disabled={state.loading}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#111827]/75 px-4 py-2.5 text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#22D3EE]/45 hover:text-[#F8FAFC] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${state.loading ? 'animate-spin text-[#22D3EE]' : ''}`}
                aria-hidden="true"
              />
              <span>{state.loading ? 'Syncing...' : 'Refresh'}</span>
            </button>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/40 bg-[#22D3EE]/12 px-4 py-2.5 text-xs font-semibold text-[#F8FAFC] shadow-[0_0_24px_-8px_rgba(34,211,238,0.45)] transition-all hover:bg-[#22D3EE]/20"
            >
              <GitHubIcon className="h-4 w-4 text-[#22D3EE]" />
              <span>GitHub Profile</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Loading State */}
        {state.loading && (
          <div className="mt-12 grid gap-6 md:grid-cols-3" aria-live="polite" aria-busy="true">
            {[1, 2, 3].map((item) => (
              <AuroraCard key={item} interactive={false} beam={false} className="h-40 animate-pulse p-7">
                <div className="h-4 w-28 rounded bg-slate-400/15" />
                <div className="mt-5 h-10 w-20 rounded bg-slate-400/15" />
                <div className="mt-4 h-3 w-44 rounded bg-slate-400/10" />
              </AuroraCard>
            ))}
          </div>
        )}

        {/* Graceful Fallback State */}
        {!state.loading && state.error && (
          <RevealBlock className="mt-12">
            <AuroraCard accent="amber" className="p-7 sm:p-9" role="status">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3.5">
                  <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-400" aria-hidden="true" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Live GitHub API Unavailable
                    </h3>
                    <p className="mt-1 text-sm text-[#94A3B8]">{state.error}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => loadGitHub(true)}
                    className="rounded-xl border border-white/15 bg-[#090C15] px-4 py-2.5 text-xs font-medium text-[#F8FAFC] hover:border-[#22D3EE]/50"
                  >
                    Retry
                  </button>
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#22D3EE] px-4 py-2.5 text-xs font-semibold text-[#05060C] hover:bg-[#38BDF8]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>Open github.com/{profile.githubUsername}</span>
                  </a>
                </div>
              </div>
            </AuroraCard>
          </RevealBlock>
        )}

        {/* Live Data State */}
        {!state.loading && data && (
          <div className="mt-12 space-y-7">
            {/* Animated Statistic Cards */}
            <div className="grid gap-6 sm:grid-cols-3">
              <RevealBlock>
                <AuroraCard accent="cyan" className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
                      Public Repositories
                    </span>
                    <FolderGit2 className="h-5 w-5 text-[#22D3EE]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
                    <AnimatedCounter value={data.profile.publicRepos} />
                  </p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    {data.stats.originalRepoCount} original non-fork repositories fetched
                  </p>
                </AuroraCard>
              </RevealBlock>

              <RevealBlock delay={0.06}>
                <AuroraCard accent="violet" className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
                      Followers
                    </span>
                    <Users className="h-5 w-5 text-[#C4B5FD]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
                    <AnimatedCounter value={data.profile.followers} />
                  </p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    @{data.profile.login} public GitHub profile
                  </p>
                </AuroraCard>
              </RevealBlock>

              <RevealBlock delay={0.12}>
                <AuroraCard accent="blue" className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#94A3B8]">
                      Repository Stars
                    </span>
                    <Star className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-4xl font-bold text-[#F8FAFC] sm:text-5xl">
                    <AnimatedCounter value={data.stats.totalStars} />
                  </p>
                  <p className="mt-2 text-xs text-[#94A3B8]">
                    Summed across {data.stats.fetchedRepoCount} fetched public repositories
                  </p>
                </AuroraCard>
              </RevealBlock>
            </div>

            {/* Languages & Direct Contribution Link */}
            <div className="grid gap-6 lg:grid-cols-12">
              <RevealBlock className="lg:col-span-7">
                <AuroraCard accent="cyan" className="h-full p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Repository Languages
                    </h3>
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      Primary language across fetched non-fork repos
                    </span>
                  </div>

                  {data.stats.languages.length > 0 ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      {data.stats.languages.map((lang) => (
                        <div
                          key={lang.name}
                          className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-[#05060C]/75 px-3.5 py-2 text-sm text-[#F8FAFC]"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                          <span className="font-medium">{lang.name}</span>
                          <span className="font-mono text-xs text-[#94A3B8]">({lang.count})</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-5 text-sm text-[#94A3B8]">
                      No primary language metadata reported across fetched repositories.
                    </p>
                  )}
                </AuroraCard>
              </RevealBlock>

              <RevealBlock delay={0.06} className="lg:col-span-5">
                <AuroraCard
                  accent="violet"
                  className="flex h-full flex-col justify-between p-7"
                  contentClassName="flex h-full flex-col justify-between"
                >
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#F8FAFC]">
                      Contribution Profile
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                      Full commit activity and contribution graph are hosted directly on GitHub rather than approximated locally.
                    </p>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="font-mono text-[11px] text-[#94A3B8]">
                      {data.fromCache ? 'Session cached' : 'Live API response'}
                    </span>
                    <a
                      href={`${profile.githubUrl}?tab=overview`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#22D3EE] hover:underline"
                    >
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </AuroraCard>
              </RevealBlock>
            </div>

            {/* Public Repositories Grid */}
            {data.repositories.length > 0 && (
              <div>
                <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
                  Recent &amp; Notable Public Repositories
                </h3>
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {data.repositories.map((repo, idx) => (
                    <AuroraCard
                      key={repo.id}
                      as="a"
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      accent={idx % 2 === 0 ? 'blue' : 'cyan'}
                      intensity="subtle"
                      className="group flex flex-col justify-between p-6"
                      contentClassName="flex h-full flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-display text-lg font-bold text-[#F8FAFC] transition-colors group-hover:text-[#22D3EE]">
                            {repo.name}
                          </h4>
                          <ExternalLink
                            className="h-4 w-4 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#22D3EE]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
                          {repo.description || 'Public repository on GitHub.'}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 font-mono text-xs text-[#94A3B8]">
                        <div className="flex items-center gap-3">
                          {repo.language && (
                            <span className="inline-flex items-center gap-1.5 text-[#F8FAFC]">
                              <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                              {repo.language}
                            </span>
                          )}
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5" aria-hidden="true" />
                            {repo.stars}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                            {repo.forks}
                          </span>
                        </div>
                        <span>
                          {new Date(repo.updatedAt).toLocaleDateString(undefined, {
                            month: 'short',
                            year: 'numeric',
                          })}
                        </span>
                      </div>
                    </AuroraCard>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
