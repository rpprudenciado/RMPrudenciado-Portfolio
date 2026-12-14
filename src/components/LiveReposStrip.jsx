/*
PROGRAM NAME: LiveReposStrip.jsx
DESCRIPTION: Live GitHub API fetcher using async/await, try/catch/finally, and 403 fallback.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026          Curated 6 skill-building repos                RMP         
  12/14/2026    Accentuated & enlarged Live Repos heading           RMP         
  12/14/2026     Restored UTF-8 em-dash in status note                RMP         
================================================================================
*/
import { useEffect, useState } from 'react';
import { ArrowUpRight, RefreshCw } from 'lucide-react';
import { PROFILE } from '../data/profile';

const CURATED_REPO_ORDER = [
  'Structured-Career-Roadmap-Platform-To-Support-IT-Specialization-Decisions',
  'Motorcycle-Maintenance-Tracker-and-Alert-System',
  'Bank-Secure-Banking-System',
  'Tracker-Expense',
  'Arduino-Embedded-Systems-Labs',
  'Throttle-Therapy-Motorbike-Travel-Blog',
];

const CURATED_REPO_INDEX = new Map(CURATED_REPO_ORDER.map((name, idx) => [name, idx]));

const normalizeRepos = (list) =>
  list
    .filter((repo) => !repo.fork && CURATED_REPO_INDEX.has(repo.name))
    .sort((a, b) => CURATED_REPO_INDEX.get(a.name) - CURATED_REPO_INDEX.get(b.name));

const LiveReposStrip = () => {
  const [repos, setRepos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusNote, setStatusNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let active = true;

    const fetchRepositories = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${PROFILE.githubUsername}/repos?sort=updated&per_page=30`,
        );
        if (!response.ok) {
          throw new Error(`GitHub API returned HTTP ${response.status}`);
        }
        const data = await response.json();
        if (!active) return;
        setRepos(normalizeRepos(data));
        setStatusNote('');
        setErrorMessage('');
      } catch (apiError) {
        try {
          const fallbackRes = await fetch(`${import.meta.env.BASE_URL}github-repos.json`);
          if (!fallbackRes.ok) {
            throw new Error(`Fallback returned HTTP ${fallbackRes.status}`);
          }
          const fallbackData = await fallbackRes.json();
          if (!active) return;
          setRepos(normalizeRepos(fallbackData));
          setStatusNote(`Showing cached snapshot (${apiError.message}).`);
          setErrorMessage('');
        } catch {
          if (!active) return;
          setErrorMessage('Unable to load GitHub repository activity right now.');
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    fetchRepositories();
    return () => {
      active = false;
    };
  }, [refreshTick]);

  const handleRefresh = () => {
    setIsLoading(true);
    setErrorMessage('');
    setStatusNote('');
    setRefreshTick((prev) => prev + 1);
  };

  const totalStars = repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0);

  return (
    <section className="mt-10 border-t border-[var(--border-subtle)] pt-8" aria-labelledby="live-repos-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="live-repos-heading"
            className="text-2xl font-extrabold tracking-tight text-[var(--accent-text)] md:text-3xl"
          >
            Live GitHub Repositories
          </h2>
          <p className="mt-1.5 text-sm text-[var(--ink-muted)] md:text-base">
            Curated skill-building repositories from @{PROFILE.githubUsername} ({repos.length}{' '}
            shown &middot; {totalStars} {totalStars === 1 ? 'star' : 'stars'} total)
            {statusNote ? ` — ${statusNote}` : ''}
          </p>
        </div>

        <button
          type="button"
          onClick={handleRefresh}
          disabled={isLoading}
          className="cta-neutral inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold disabled:opacity-50"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`} aria-hidden="true" />
          <span>{isLoading ? 'Syncing...' : 'Refresh'}</span>
        </button>
      </div>

      {isLoading ? (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((slot) => (
            <div
              key={slot}
              className="h-24 animate-pulse rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
            />
          ))}
        </div>
      ) : errorMessage ? (
        <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--ink-muted)]">
          {errorMessage}
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {repos.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="group flex min-w-0 flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 no-underline transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="truncate text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-text)]">
                    {repo.name}
                  </h3>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" aria-hidden="true" />
                </div>
                <p className="mt-1.5 line-clamp-2 text-xs text-[var(--ink-muted)]">
                  {repo.description || 'Public coursework and technical repository.'}
                </p>
              </div>
              <p className="font-mono-label mt-3 text-[11px] text-[var(--accent-text)]">
                {repo.language || 'Documentation'} &middot; {repo.stargazers_count || 0} stars
              </p>
            </a>
          ))}
        </div>
      )}
    </section>
  );
};

export default LiveReposStrip;
