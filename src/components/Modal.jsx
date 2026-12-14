/*
PROGRAM NAME: Modal.jsx
DESCRIPTION: React Portal modal supporting case studies and wide media/PDF previews.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/13/2026             Added certificate-style PDF preview        RMP         
================================================================================
*/
import { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { buildPaperPreview } from '../data/projects';
import { GithubIcon } from './BrandIcons';

const MediaModalBody = ({ item, onClose }) => (
  <>
    <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-4">
      <div>
        <p className="font-mono-label text-xs text-[var(--accent-text)]">{item.subtitle}</p>
        <h2 id="portfolio-modal-title" className="mt-0.5 text-lg font-bold md:text-xl">
          {item.title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <div className="bg-black/90 p-3 sm:p-5">
      {item.pdfUrl ? (
        <iframe
          src={item.pdfUrl}
          title={`${item.title} paper preview`}
          className="h-[72vh] w-full rounded-lg border-0 bg-white"
        />
      ) : (
        <img
          src={item.image}
          alt={item.title}
          className="mx-auto max-h-[70vh] w-auto max-w-full rounded-lg object-contain"
        />
      )}
    </div>

    {(item.caption || item.externalUrl) && (
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-3.5 text-sm">
        <p className="m-0 max-w-[65ch] text-xs text-[var(--ink-muted)] sm:text-sm">
          {item.caption}
        </p>
        {item.externalUrl ? (
          <a
            href={item.externalUrl}
            target="_blank"
            rel="noreferrer"
            className="cta-neutral inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold no-underline"
          >
            <span>{item.externalLabel || 'Open Source'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}
      </div>
    )}
  </>
);

const CaseStudyModalBody = ({ item, onClose, onPreviewMedia }) => (
  <>
    <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
      <div>
        <p className="font-mono-label text-xs text-[var(--accent-text)]">
          {item.category} &middot; {item.course} &middot; {item.year}
        </p>
        <h2 id="portfolio-modal-title" className="mt-1 text-xl font-bold tracking-tight md:text-2xl">
          {item.title}
        </h2>
      </div>

      <button
        type="button"
        onClick={onClose}
        aria-label="Close case study"
        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>

    <div className="mt-4 space-y-3.5 text-sm leading-relaxed">
      <div>
        <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          Problem
        </h3>
        <p className="mt-1 text-[var(--ink-primary)]">{item.problem}</p>
      </div>

      <div>
        <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          Architecture &amp; Trade-offs
        </h3>
        <p className="mt-1 text-[var(--ink-primary)]">{item.architecture}</p>
      </div>

      <div>
        <h3 className="font-mono-label text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
          Outcome &amp; Artifacts
        </h3>
        <p className="mt-1 text-[var(--ink-primary)]">{item.outcome}</p>
      </div>

      <div className="flex flex-wrap gap-1.5 pt-1">
        {item.techStack.map((tech) => (
          <span
            key={`modal-${item.id}-${tech}`}
            className="font-mono-label rounded-md border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>

    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
      <div className="flex flex-wrap gap-2">
        {item.liveUrl ? (
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-bg)] px-4 py-2 text-xs font-semibold text-[var(--accent-ink)] no-underline hover:opacity-90"
          >
            <span>Open Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        ) : null}

        {item.repoUrl ? (
          <a
            href={item.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold no-underline"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            <span>View Repository</span>
          </a>
        ) : null}

        {item.paperUrl ? (
          <button
            type="button"
            onClick={() => onPreviewMedia(buildPaperPreview(item))}
            className="cta-neutral inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{item.paperLabel || 'Read Paper (PDF)'}</span>
          </button>
        ) : null}
      </div>

      <button
        type="button"
        onClick={onClose}
        className="cursor-pointer rounded-full border-0 bg-transparent px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
      >
        Close
      </button>
    </div>
  </>
);

const Modal = ({ isOpen, onClose, modalItem, onPreviewMedia }) => {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !modalItem) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  const isMedia = modalItem.kind === 'media';
  const item = modalItem.data;

  return ReactDOM.createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-2xl ${
          isMedia ? 'max-w-4xl' : 'max-w-2xl p-5 sm:p-6 md:p-7'
        }`}
      >
        {isMedia ? (
          <MediaModalBody item={item} onClose={onClose} />
        ) : (
          <CaseStudyModalBody
            item={item}
            onClose={onClose}
            onPreviewMedia={onPreviewMedia}
          />
        )}
      </div>
    </div>,
    modalRoot,
  );
};

export default Modal;
