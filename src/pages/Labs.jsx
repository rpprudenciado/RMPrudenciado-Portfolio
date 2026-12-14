/*
PROGRAM NAME: Labs.jsx
DESCRIPTION: Hardware Labs gallery page powered by reusable Gallery component.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026      Added BackToHomeLink navigation header            RMP         
  12/14/2026   Added accent styling to Open Repository CTA          RMP         
================================================================================
*/
import BackToHomeLink from '../components/BackToHomeLink';
import { GithubIcon } from '../components/BrandIcons';
import Gallery from '../components/Gallery';
import { HARDWARE_LABS } from '../data/labs';

const Labs = ({ onPreviewMedia }) => (
  <section className="container py-4 sm:py-8 md:py-12" aria-labelledby="labs-page-heading">
    <BackToHomeLink />
    <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        <h1 id="labs-page-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Arduino Embedded Systems Labs
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
          Physical Arduino Uno hardware experiments organized on isolated feature branches with pinout tables and circuit captures.
        </p>
      </div>

      <a
        href="https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs"
        target="_blank"
        rel="noreferrer"
        className="cta-neutral cta-accent inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold no-underline"
      >
        <GithubIcon className="h-4 w-4" />
        <span>Open Repository</span>
      </a>
    </div>

    <div className="mt-6">
      <Gallery items={HARDWARE_LABS} onPreview={onPreviewMedia} />
    </div>
  </section>
);

export default Labs;
