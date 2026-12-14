/*
PROGRAM NAME: Footer.jsx
DESCRIPTION: Site footer displaying copyright, LegacyBadge, and direct links.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026       Created site Footer and social links             RMP         
  12/14/2026        Added direct OJT reach-out prompt               RMP         
  12/14/2026    Added Ask FAQ trigger & Back-to-Top button          RMP         
  12/14/2026    Removed FAQ and Top controls to sticky bar          RMP         
================================================================================
*/
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { GithubIcon, LinkedInIcon } from './BrandIcons';
import LegacyBadge from './LegacyBadge';

const Footer = () => (
  <footer className="no-print mt-2 border-t border-[var(--border-subtle)] py-5">
    <div className="container flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
      <div>
        <p className="font-mono-label text-sm font-semibold text-[var(--ink-primary)]">
          &copy; 2026 Rhona-Mae Prudenciado
        </p>
        <LegacyBadge />
      </div>

      <div className="flex flex-col items-start gap-2 md:items-end">
        <p className="text-xs text-[var(--ink-muted)]">
          For OJT opportunities, collaborations, and technical inquiries:
        </p>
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
    </div>
  </footer>
);

export default Footer;
