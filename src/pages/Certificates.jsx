/*
PROGRAM NAME: Certificates.jsx
DESCRIPTION: Filterable verified certificates page with 6-card preview and View All.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026   Show 6 initial cards + View All Certificates         RMP         
  12/14/2026      Added BackToHomeLink navigation header            RMP         
  12/14/2026       Tightened mobile section top padding             RMP         
  12/14/2026      Restored UTF-8 middle dots in subtitles             RMP         
================================================================================
*/
import { useState } from 'react';
import { ArrowUpRight, Award, Maximize2 } from 'lucide-react';
import BackToHomeLink from '../components/BackToHomeLink';
import { CERTIFICATE_CATEGORIES } from '../data/certificates';
import { PROFILE } from '../data/profile';

const INITIAL_VISIBLE_COUNT = 6;

const Certificates = ({
  certificates,
  activeCategory,
  onCategoryChange,
  isPending,
  onPreviewMedia,
}) => {
  const [showAll, setShowAll] = useState(false);

  const canExpand = activeCategory === 'All' && certificates.length > INITIAL_VISIBLE_COUNT;
  const visibleCertificates =
    canExpand && !showAll ? certificates.slice(0, INITIAL_VISIBLE_COUNT) : certificates;

  return (
    <section className="container py-4 sm:py-8 md:py-12" aria-labelledby="certs-page-heading">
      <div className="max-w-2xl">
        <BackToHomeLink />
        <h1 id="certs-page-heading" className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
          Verified Certificates
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
          Curated credentials that built hands-on technical skills across Cloud, Networking, Software, Data, and Web Engineering.
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2" role="group" aria-label="Filter certificates">
        {CERTIFICATE_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            data-active={activeCategory === category}
            onClick={() => onCategoryChange(category)}
            className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
          >
            {category}
          </button>
        ))}
        {isPending ? (
          <span className="font-mono-label text-xs text-[var(--accent-text)]">Updating...</span>
        ) : null}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCertificates.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <button
              type="button"
              onClick={() =>
                onPreviewMedia({
                  kind: 'media',
                  data: {
                    title: cert.title,
                    subtitle: `${cert.category} · ${cert.issuer} · ${cert.year}`,
                    image: cert.image,
                    caption: `Verified completion certificate issued by ${cert.issuer} (${cert.year}).`,
                  },
                })
              }
              aria-label={`Preview ${cert.title} certificate`}
              className="group relative block w-full cursor-pointer border-0 bg-black/5 p-0 text-left dark:bg-black/40"
            >
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                className="aspect-[16/10] w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
              />
              <span className="font-mono-label absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>View</span>
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-[11px] text-[var(--accent-text)]">
                    {cert.category}
                  </span>
                  <Award className="h-3.5 w-3.5 text-[var(--ink-muted)]" aria-hidden="true" />
                </div>
                <h2 className="mt-1.5 text-sm font-bold text-[var(--ink-primary)]">{cert.title}</h2>
              </div>

              <p className="font-mono-label mt-3 text-[11px] text-[var(--ink-muted)]">
                {cert.issuer} &middot; {cert.year}
              </p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {canExpand ? (
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="cta-neutral cursor-pointer rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm"
          >
            {showAll
              ? `Show Featured (${INITIAL_VISIBLE_COUNT})`
              : `View All Certificates (${certificates.length})`}
          </button>
        ) : null}

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="cta-neutral inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold no-underline sm:text-sm"
        >
          <span>View 30+ Credentials on LinkedIn</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Certificates;
