/*
PROGRAM NAME: FaqWidget.jsx
DESCRIPTION: Reusable FAQ accordion, sticky floating Ask FAQ + Back-to-Top controls, and Portal dialog.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 14, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/14/2026                     INITIAL                            RMP         
  12/14/2026    Converted to non-overlay Portal FAQ dialog          RMP         
  12/14/2026     Added sticky Ask FAQ and Back-to-Top bar           RMP         
================================================================================
*/
import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUp, ChevronDown, HelpCircle, X } from 'lucide-react';
import { RECRUITER_FAQS } from '../data/profile';

export const FaqAccordion = ({ idPrefix = 'faq', compact = false }) => {
  const [openFaqId, setOpenFaqId] = useState(RECRUITER_FAQS[0].id);

  const handleToggleFaq = (faqId) => {
    setOpenFaqId((prev) => (prev === faqId ? '' : faqId));
  };

  return (
    <div className="divide-y divide-[var(--border-subtle)]">
      {RECRUITER_FAQS.map((faq) => {
        const isOpen = openFaqId === faq.id;
        const panelId = `${idPrefix}-panel-${faq.id}`;
        return (
          <div key={faq.id} className="py-3 first:pt-1 last:pb-1">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => handleToggleFaq(faq.id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-3 border-0 bg-transparent p-0 text-left font-semibold text-[var(--ink-primary)] hover:text-[var(--accent-text)] ${
                compact ? 'text-xs sm:text-sm' : 'text-sm'
              }`}
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {isOpen ? (
              <p
                id={panelId}
                className={`mt-2 leading-relaxed text-[var(--ink-muted)] ${
                  compact ? 'text-xs' : 'text-xs sm:text-sm'
                }`}
              >
                {faq.answer}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};

const FaqWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();
  const isContactRoute = location.pathname === '/contact';

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 200);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const modalRoot = typeof document !== 'undefined' ? document.getElementById('modal-root') : null;
  const hasVisibleAction = !isContactRoute || showBackToTop;

  return (
    <>
      {hasVisibleAction ? (
        <div className="no-print pointer-events-none sticky bottom-5 z-40 mx-auto mt-2 flex w-full max-w-[1480px] justify-end px-4 sm:px-8">
          <div className="pointer-events-auto flex items-center gap-2.5">
            {!isContactRoute ? (
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-expanded={isOpen}
                aria-label="Open FAQ"
                className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] shadow-lg transition-colors hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]"
              >
                <HelpCircle
                  className="h-[18px] w-[18px] text-[var(--accent-text)] group-hover:text-[var(--accent-ink)]"
                  aria-hidden="true"
                />
                <span>Ask FAQ</span>
              </button>
            ) : null}

            {showBackToTop ? (
              <button
                type="button"
                onClick={handleBackToTop}
                aria-label="Back to top"
                title="Back to top"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] shadow-lg transition-colors hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]"
              >
                <ArrowUp className="h-5 w-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      {isOpen && modalRoot
        ? ReactDOM.createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="faq-modal-heading"
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            >
              <section
                onClick={(event) => event.stopPropagation()}
                className="max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 text-[var(--ink-primary)] shadow-2xl sm:p-6"
              >
                <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                  <div>
                    <h2
                      id="faq-modal-heading"
                      className="text-base font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg"
                    >
                      Frequently Asked Questions (FAQ)
                    </h2>
                    <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                      Quick answers on how I work, what I am learning, and how to collaborate.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    aria-label="Close FAQ dialog"
                    className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-subtle)] bg-transparent text-[var(--ink-primary)] hover:border-[var(--accent-bg)] hover:bg-[var(--accent-bg)] hover:text-[var(--accent-ink)]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-3">
                  <FaqAccordion idPrefix="dialog" />
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3">
                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
                  >
                    Open Contact &amp; Guestbook &rarr;
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="cursor-pointer rounded-full border-0 bg-transparent px-3 py-1 text-xs font-medium text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                  >
                    Close
                  </button>
                </div>
              </section>
            </div>,
            modalRoot,
          )
        : null}
    </>
  );
};

export default FaqWidget;
