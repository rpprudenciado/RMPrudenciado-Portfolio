/*
PROGRAM NAME: ProjectCard.jsx
DESCRIPTION: Reusable project card with destructured props, CSS-in-JS, and status check.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/13/2026             Added optional paper PDF link                RMP         
================================================================================
*/
import { useContext } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, FileText } from 'lucide-react';
import { ThemeContext } from '../context/themeContextValue';
import { buildPaperPreview } from '../data/projects';
import { GithubIcon } from './BrandIcons';

const ProjectCard = ({
  id,
  title,
  course,
  category,
  year,
  summary,
  techStack,
  isCompleted,
  liveUrl,
  repoUrl,
  paperUrl,
  onSelect,
  onPreviewMedia,
}) => {
  const { state } = useContext(ThemeContext);

  // CSS-in-JS object tailored to Light/Dark mode and project completion status
  const cardStyle = {
    border: isCompleted ? '1px solid var(--border-subtle)' : '1px solid var(--accent-bg)',
    borderRadius: '14px',
    padding: '1.25rem',
    backgroundColor: isCompleted ? 'var(--bg-surface)' : 'var(--bg-linen)',
    boxShadow: state.darkMode
      ? '0 8px 24px rgba(0, 0, 0, 0.45)'
      : '0 6px 20px rgba(9, 9, 11, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '0.9rem',
  };

  let statusBadge;
  if (isCompleted) {
    statusBadge = (
      <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ink-primary)]">
        <CheckCircle2 className="h-3 w-3 text-[var(--accent-text)]" aria-hidden="true" />
        Shipped
      </span>
    );
  } else {
    statusBadge = (
      <span className="font-mono-label inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-bg)] bg-[var(--accent-bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-ink)]">
        <Clock className="h-3 w-3" aria-hidden="true" />
        In Progress
      </span>
    );
  }

  return (
    <article style={cardStyle} className="transition-transform duration-200 hover:-translate-y-0.5">
      <div>
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-label text-xs text-[var(--ink-muted)]">
            {category} &middot; {course} &middot; {year}
          </span>
          {statusBadge}
        </div>

        <h3 className="text-lg font-bold tracking-tight text-[var(--ink-primary)]" title={title}>
          {title}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">{summary}</p>

        <ul className="mt-3.5 flex list-none flex-wrap gap-1.5 p-0" aria-label={`Tech stack for ${title}`}>
          {techStack.map((tech) => (
            <li
              key={`${id}-${tech}`}
              className="font-mono-label rounded-md border border-[var(--pill-border)] px-2 py-0.5 text-[11px] text-[var(--ink-muted)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-3">
        <button
          type="button"
          onClick={() => onSelect(id)}
          className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
        >
          View Case Study
        </button>

        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] no-underline hover:text-[var(--accent-text)]"
          >
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}

        {repoUrl ? (
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>Source</span>
          </a>
        ) : null}

        {paperUrl ? (
          <button
            type="button"
            onClick={() =>
              onPreviewMedia(
                buildPaperPreview({
                  title,
                  category,
                  course,
                  year,
                  summary,
                  paperUrl,
                }),
              )
            }
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border-0 bg-transparent px-2.5 py-1.5 text-xs font-medium text-[var(--accent-text)] hover:underline"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Paper</span>
          </button>
        ) : null}
      </div>
    </article>
  );
};

export default ProjectCard;
