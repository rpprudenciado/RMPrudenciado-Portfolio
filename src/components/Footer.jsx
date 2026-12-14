/*
PROGRAM NAME: Footer.jsx
DESCRIPTION: Site footer displaying copyright, LegacyBadge, and direct links.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GithubIcon, LinkedInIcon } from './BrandIcons';
import LegacyBadge from './LegacyBadge';

const Footer = () => (
  <footer className="no-print mt-10 border-t border-[var(--border-subtle)] py-8">
    <div className="container flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div>
        <p className="font-mono-label text-sm font-semibold text-[var(--ink-primary)]">
          &copy; 2026 Rhona-Mae Prudenciado
        </p>
        <LegacyBadge />
      </div>

      <div className="flex flex-wrap items-center gap-5 text-xs font-medium">
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Email</span>
        </a>
        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <LinkedInIcon className="h-3.5 w-3.5" />
          <span>LinkedIn</span>
        </a>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
        >
          <GithubIcon className="h-3.5 w-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
