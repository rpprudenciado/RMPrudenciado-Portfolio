/*
PROGRAM NAME: Certificates.jsx
DESCRIPTION: Filterable verified certificates page with thumbnail previews and modal zoom.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { Award, Maximize2 } from 'lucide-react';
import { CERTIFICATE_CATEGORIES } from '../data/certificates';

const Certificates = ({
  certificates,
  activeCategory,
  onCategoryChange,
  isPending,
  onPreviewMedia,
}) => (
  <section className="container py-8 md:py-12" aria-labelledby="certs-page-heading">
    <div className="max-w-2xl">
      <h1 id="certs-page-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
        Verified Certificates
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
        Selected credentials from 30+ completed foundational trainings across Cloud, Networking, Software, and Web Engineering.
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
      {certificates.map((cert) => (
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
  </section>
);

export default Certificates;
