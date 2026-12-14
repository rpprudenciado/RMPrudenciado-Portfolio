/*
PROGRAM NAME: CvPage.jsx
DESCRIPTION: Monochrome single-page printable Curriculum Vitae route.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { Printer } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { TECHNICAL_STACK_GROUPS } from '../data/skills';

const CV_PROJECTS = [
  {
    title: 'Navig8.tech — IT Specialization & Roadmap Platform',
    year: '2026',
    bullets: [
      'Built an interactive career-track assessment and roadmap SPA in React, Vite, and Tailwind CSS.',
      'Structured specialization data into modular arrays with localStorage persistence and SVG badge generation.',
    ],
  },
  {
    title: 'MotoPulse — Motorcycle Maintenance & Alert System',
    year: '2026',
    bullets: [
      'Built a Python scheduling engine using Min-Heaps for urgent service ranking, Hash Maps for O(1) lookups, and Stacks.',
    ],
  },
  {
    title: 'Arduino Embedded Systems Lab Compendium',
    year: '2026',
    bullets: [
      'Implemented 6 Arduino Uno C/C++ experiments covering PWM dimming, LDR sensing, I2C LCD telemetry, and L293D motor control.',
    ],
  },
  {
    title: 'Bank Secure — OOP Desktop Banking Simulation',
    year: '2026',
    bullets: [
      'Developed a Java 11+ Swing desktop simulation enforcing encapsulated account models and transaction validation.',
    ],
  },
];

const CV_CERTIFICATIONS = [
  'Cloud & Networking: Introduction to Linux (LFS101); Exploring & Getting Started with Cisco Packet Tracer',
  'Software & Data: Programming Foundations: Databases; Java Foundations; Python Data Structures',
  'Web & Collaboration: React Essential Training; Learning Git and GitHub; Agentblazer & Tech Brgy Summit',
];

const CvPage = () => (
  <section className="container py-8 md:py-12" aria-labelledby="cv-heading">
    <div className="no-print mx-auto mb-5 flex max-w-[820px] flex-wrap items-center justify-between gap-3">
      <div>
        <h1 id="cv-heading" className="text-2xl font-extrabold tracking-tight">
          Curriculum Vitae
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-muted)]">
          Single-page monochrome print layout for clean PDF export.
        </p>
      </div>

      <button
        type="button"
        onClick={() => window.print()}
        className="cta-neutral inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
      >
        <Printer className="h-4 w-4" aria-hidden="true" />
        <span>Print / Save as PDF</span>
      </button>
    </div>

    <article className="cv-sheet mx-auto max-w-[820px] rounded-lg border border-zinc-300 bg-white px-6 py-7 text-[#111111] shadow-sm md:px-10 md:py-9">
      <header className="border-b-2 border-[#111111] pb-4 text-center">
        <h2 className="font-mono-label text-xl font-bold uppercase tracking-[0.14em] text-[#111111] sm:text-2xl">
          {PROFILE.fullName}
        </h2>
        <p className="mt-1 text-xs font-medium uppercase tracking-[0.06em] text-zinc-700">
          {PROFILE.degree} &bull; {PROFILE.institution}
        </p>
        <p className="mt-1.5 text-[11px] text-zinc-700">
          Taguig City, Metro Manila, Philippines &bull; {PROFILE.email} &bull; github.com/rpprudenciado &bull; linkedin.com/in/rpprudenciado
        </p>
      </header>

      <div className="mt-5 space-y-4 text-[12.5px] leading-snug text-[#111111]">
        <section>
          <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.1em]">
            Summary
          </h3>
          <p className="mt-2 text-zinc-800">
            2nd-year {PROFILE.degree} student at {PROFILE.institution} working across cloud infrastructure foundations, relational databases, and UI/UX engineering. Experienced in shipping modular web, Python, Java, and Arduino hardware projects with clean Git Pull Request workflows.
          </p>
        </section>

        <section>
          <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.1em]">
            Technical Capabilities
          </h3>
          <div className="mt-2 space-y-1">
            {TECHNICAL_STACK_GROUPS.map((group) => (
              <div key={`cv-${group.domain}`} className="grid gap-1 sm:grid-cols-[155px_1fr] sm:gap-3">
                <span className="font-semibold text-[#111111]">{group.domain}:</span>
                <span className="text-zinc-800">{group.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.1em]">
            Key Projects
          </h3>
          <div className="mt-2 space-y-2.5">
            {CV_PROJECTS.map((proj) => (
              <div key={`cv-${proj.title}`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h4 className="font-bold text-[#111111]">{proj.title}</h4>
                  <span className="shrink-0 text-[11px] text-zinc-600">{proj.year}</span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-zinc-800">
                  {proj.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.1em]">
            Selected Certifications (30+ Completed)
          </h3>
          <ul className="mt-2 list-disc space-y-0.5 pl-4 text-zinc-800">
            {CV_CERTIFICATIONS.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="border-b border-zinc-300 pb-1 text-[11px] font-bold uppercase tracking-[0.1em]">
            Education
          </h3>
          <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-zinc-900">
              <span className="font-bold">{PROFILE.degree}</span> &mdash;{' '}
              <span className="italic">{PROFILE.institution}</span>
            </p>
            <span className="text-[11px] text-zinc-600">2025 &ndash; Present</span>
          </div>
        </section>
      </div>
    </article>
  </section>
);

export default CvPage;
