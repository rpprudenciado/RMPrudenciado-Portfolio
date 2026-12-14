/*
PROGRAM NAME: GitHubContributions.jsx
DESCRIPTION: Live GitHub contribution heatmap with year toggles and JSON fallback.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026      Added Last Year / 2026 / 2025 toggles             RMP         
  12/14/2026    Limited year toggles to Last Year and 2026          RMP         
  12/14/2026     Restored UTF-8 em-dash in status note                RMP         
================================================================================
*/
import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, GitCommitHorizontal } from 'lucide-react';
import { PROFILE } from '../data/profile';

const MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const LEVEL_STEPS = [0, 1, 2, 3, 4];
const YEAR_OPTIONS = [
  { id: 'last', label: 'Last Year' },
  { id: '2026', label: '2026' },
];

const formatContributionDate = (isoDate) => {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return `${MONTH_NAMES[parsed.getUTCMonth()]} ${parsed.getUTCDate()}, ${parsed.getUTCFullYear()}`;
};

const buildCalendarWeeks = (entries) => {
  if (!Array.isArray(entries) || entries.length === 0) return [];

  const weeks = [];
  let currentWeek = [];
  const firstDate = new Date(`${entries[0].date}T00:00:00Z`);
  const leadingEmpty = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getUTCDay();

  for (let i = 0; i < leadingEmpty; i += 1) {
    currentWeek.push(null);
  }

  for (const entry of entries) {
    currentWeek.push(entry);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
};

const buildMonthMarkers = (weeks) => {
  let previousMonth = -1;

  return weeks.map((week, weekIndex) => {
    const firstEntry = week.find(Boolean);
    if (!firstEntry) return '';

    const monthIndex = new Date(`${firstEntry.date}T00:00:00Z`).getUTCMonth();
    if (monthIndex === previousMonth) return '';

    previousMonth = monthIndex;
    if (weekIndex === 0 && week.filter(Boolean).length < 4) {
      return '';
    }
    return MONTH_NAMES[monthIndex];
  });
};

const resolveTotalCount = (payload, entries, yearId) => {
  const key = yearId === 'last' ? 'lastYear' : yearId;
  if (typeof payload?.total?.[key] === 'number') {
    return payload.total[key];
  }
  if (typeof payload?.total?.lastYear === 'number' && yearId === 'last') {
    return payload.total.lastYear;
  }
  return entries.reduce((sum, entry) => sum + (entry.count || 0), 0);
};

const GitHubContributions = () => {
  const [selectedYear, setSelectedYear] = useState('last');
  const [entries, setEntries] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [statusNote, setStatusNote] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [hoveredEntry, setHoveredEntry] = useState(null);

  useEffect(() => {
    let active = true;

    const loadContributions = async () => {
      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubUsername}?y=${selectedYear}`,
        );
        if (!response.ok) {
          throw new Error(`Contributions API returned HTTP ${response.status}`);
        }
        const payload = await response.json();
        const list = Array.isArray(payload?.contributions) ? payload.contributions : [];
        if (list.length === 0) {
          throw new Error('Contributions payload was empty');
        }
        if (!active) return;
        setEntries(list);
        setTotalCount(resolveTotalCount(payload, list, selectedYear));
        setStatusNote('');
        setErrorMessage('');
      } catch {
        try {
          const fallbackRes = await fetch(`${import.meta.env.BASE_URL}github-contributions.json`);
          if (!fallbackRes.ok) {
            throw new Error(`Fallback returned HTTP ${fallbackRes.status}`);
          }
          const fallbackPayload = await fallbackRes.json();
          const rawList = Array.isArray(fallbackPayload?.contributions)
            ? fallbackPayload.contributions
            : [];
          const list =
            selectedYear === 'last'
              ? rawList
              : rawList.filter((entry) => entry.date.startsWith(selectedYear));

          if (list.length === 0) {
            throw new Error(`No cached snapshot entries for ${selectedYear}`);
          }
          if (!active) return;
          setEntries(list);
          setTotalCount(resolveTotalCount(fallbackPayload, list, selectedYear));
          setStatusNote('Showing cached snapshot.');
          setErrorMessage('');
        } catch {
          if (!active) return;
          setErrorMessage(`Unable to load ${selectedYear === 'last' ? 'recent' : selectedYear} GitHub activity right now.`);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    };

    loadContributions();
    return () => {
      active = false;
    };
  }, [selectedYear]);

  const handleYearChange = (nextYear) => {
    if (nextYear === selectedYear) return;
    setIsLoading(true);
    setErrorMessage('');
    setStatusNote('');
    setHoveredEntry(null);
    setSelectedYear(nextYear);
  };

  const weeks = useMemo(() => buildCalendarWeeks(entries), [entries]);
  const monthMarkers = useMemo(() => buildMonthMarkers(weeks), [weeks]);

  const activeDetails = hoveredEntry
    ? `${hoveredEntry.count} ${hoveredEntry.count === 1 ? 'contribution' : 'contributions'} on ${formatContributionDate(hoveredEntry.date)}`
    : 'Hover a day cell to inspect daily activity.';

  const periodLabel = selectedYear === 'last' ? 'in the last year' : `in ${selectedYear}`;

  return (
    <div
      className="mt-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-8"
      aria-labelledby="contributions-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <GitCommitHorizontal className="h-4 w-4 text-[var(--accent-text)]" aria-hidden="true" />
            <h3 id="contributions-heading" className="text-lg font-bold tracking-tight text-[var(--ink-primary)] md:text-xl">
              GitHub Activity
            </h3>
          </div>
          <p className="mt-1 text-xs text-[var(--ink-muted)] sm:text-sm">
            {isLoading ? (
              'Loading contribution history...'
            ) : errorMessage ? (
              errorMessage
            ) : (
              <>
                <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                  {totalCount}
                </span>{' '}
                contributions {periodLabel} on{' '}
                <span className="font-mono-label text-[var(--accent-text)]">
                  @{PROFILE.githubUsername}
                </span>
                {statusNote ? ` — ${statusNote}` : ''}
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5" role="group" aria-label="Select contribution year">
            {YEAR_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                data-active={selectedYear === opt.id}
                aria-pressed={selectedYear === opt.id}
                onClick={() => handleYearChange(opt.id)}
                className="cta-neutral cursor-pointer rounded-full px-3 py-1 text-xs font-semibold"
              >
                {opt.label}
              </button>
            ))}
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold no-underline"
          >
            <span>View on GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {isLoading ? (
        <div
          className="mt-5 h-32 animate-pulse rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-linen)]"
          aria-hidden="true"
        />
      ) : errorMessage ? null : (
        <>
          <div
            className="mt-5 overflow-x-auto pb-2"
            role="region"
            aria-label={`GitHub contribution heatmap showing ${totalCount} contributions ${periodLabel}`}
          >
            <div className="min-w-[720px]">
              {/* Month Header Row */}
              <div className="mb-1.5 grid grid-cols-[2rem_1fr] items-center gap-2">
                <span className="sr-only">Months</span>
                <div aria-hidden="true" />
                <div
                  className="grid gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {monthMarkers.map((label, idx) => (
                    <span
                      key={`month-${idx}`}
                      className="font-mono-label whitespace-nowrap text-[10px] leading-none text-[var(--ink-muted)]"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              {/* Weekday Labels + 53-Week Grid */}
              <div className="grid grid-cols-[2rem_1fr] items-start gap-2">
                <div className="grid grid-rows-7 gap-[3px] text-[10px] leading-none text-[var(--ink-muted)]">
                  {WEEKDAY_LABELS.map((day, idx) => (
                    <span
                      key={day}
                      className="font-mono-label flex h-[13px] items-center"
                    >
                      {idx % 2 === 1 ? day : ''}
                    </span>
                  ))}
                </div>

                <div
                  className="grid gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  onMouseLeave={() => setHoveredEntry(null)}
                >
                  {weeks.map((week, weekIdx) => (
                    <div key={`week-${weekIdx}`} className="grid grid-rows-7 gap-[3px]">
                      {week.map((entry, dayIdx) => {
                        if (!entry) {
                          return (
                            <span
                              key={`empty-${weekIdx}-${dayIdx}`}
                              className="aspect-square w-full rounded-[3px]"
                              aria-hidden="true"
                            />
                          );
                        }

                        const level = Math.min(4, Math.max(0, Number(entry.level) || 0));
                        const labelText = `${entry.count} ${entry.count === 1 ? 'contribution' : 'contributions'} on ${formatContributionDate(entry.date)}`;

                        return (
                          <span
                            key={entry.date}
                            title={labelText}
                            onMouseEnter={() => setHoveredEntry(entry)}
                            className="aspect-square w-full rounded-[3px] border border-[var(--contrib-border)] transition-transform duration-100 hover:scale-110"
                            style={{ backgroundColor: `var(--contrib-${level})` }}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
            <p className="m-0 font-mono-label text-[11px]">{activeDetails}</p>

            <div className="flex items-center gap-1.5" aria-label="Contribution intensity legend">
              <span className="font-mono-label text-[11px]">Less</span>
              {LEVEL_STEPS.map((level) => (
                <span
                  key={`legend-${level}`}
                  className="h-3 w-3 rounded-[3px] border border-[var(--contrib-border)]"
                  style={{ backgroundColor: `var(--contrib-${level})` }}
                />
              ))}
              <span className="font-mono-label text-[11px]">More</span>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default GitHubContributions;
