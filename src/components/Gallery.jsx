/*
PROGRAM NAME: Gallery.jsx
DESCRIPTION: Reusable responsive gallery with photo zoom and repo-only lab cards.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026   Grouped photo cards and repo-only lab cards          RMP         
  12/14/2026      Restored UTF-8 middle dots in subtitles             RMP         
================================================================================
*/
import { ArrowUpRight, Cpu, Maximize2 } from 'lucide-react';
import { GithubIcon } from './BrandIcons';

const Gallery = ({ items, onPreview }) => {
  const photoItems = items.filter((item) => Boolean(item.image));
  const repoOnlyItems = items.filter((item) => !item.image);

  return (
    <div className="space-y-6">
      <div className="grid gap-5 md:grid-cols-2">
        {photoItems.map((item) => (
          <article
            key={item.id}
            className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
          >
            <button
              type="button"
              onClick={() =>
                onPreview({
                  kind: 'media',
                  data: {
                    title: item.title,
                    subtitle: `${item.code} · ${item.pins}`,
                    image: item.image,
                    caption: item.summary,
                    externalUrl: item.branchUrl,
                    externalLabel: 'Inspect Branch Sketch',
                  },
                })
              }
              aria-label={`Enlarge ${item.title} photo`}
              className="group relative block w-full cursor-pointer border-0 bg-transparent p-0 text-left"
            >
              <img
                src={item.image}
                alt={`${item.title} circuit setup`}
                className="h-52 w-full object-cover transition-transform duration-200 group-hover:scale-[1.02] sm:h-56"
              />
              <span className="font-mono-label absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-3 py-1 text-[11px] font-medium text-white">
                <Maximize2 className="h-3 w-3" aria-hidden="true" />
                <span>Preview</span>
              </span>
            </button>

            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-label inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)]">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{item.code}</span>
                </span>
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">{item.pins}</span>
              </div>

              <h2 className="mt-2 text-lg font-bold text-[var(--ink-primary)]">{item.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onPreview({
                      kind: 'media',
                      data: {
                        title: item.title,
                        subtitle: `${item.code} · ${item.pins}`,
                        image: item.image,
                        caption: item.summary,
                        externalUrl: item.branchUrl,
                        externalLabel: 'Inspect Branch Sketch',
                      },
                    })
                  }
                  className="cta-neutral cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold"
                >
                  Enlarge Photo
                </button>

                <a
                  href={item.branchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--ink-primary)] no-underline hover:text-[var(--accent-text)]"
                >
                  <span>Inspect Branch Sketch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {repoOnlyItems.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2">
          {repoOnlyItems.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-label inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)]">
                    <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.code}</span>
                  </span>
                  <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                    {item.pins}
                  </span>
                </div>

                <h2 className="mt-2 text-lg font-bold text-[var(--ink-primary)]">{item.title}</h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.summary}
                </p>
              </div>

              <div className="mt-4">
                <a
                  href={item.branchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cta-neutral inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Inspect Branch Sketch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default Gallery;
