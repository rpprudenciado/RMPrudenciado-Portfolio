/*
PROGRAM NAME: Home.jsx
DESCRIPTION: Landing route with full-viewport Hero, About card, Focus, and Spotlight.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026     Created Hero, About & Spotlight landing            RMP         
  12/13/2026         Added GitHub contributions card                RMP         
  12/14/2026       Added /skills link in Focus section              RMP         
  12/14/2026    Added school metadata & academic timeline           RMP         
  12/14/2026      Moved uniform Education under portrait            RMP         
  12/14/2026      Placed compact Core Engineering Focus             RMP         
  12/14/2026     Aligned Education & Focus rows in #about           RMP         
  12/14/2026     Aligned bottom of Education & Core Focus           RMP         
  12/14/2026    Filled left column with equal-height cards          RMP         
  12/14/2026     Increased #about scroll-mt-40 clearance            RMP         
  12/14/2026    Adjusted Hero height for main top padding           RMP         
  12/14/2026        Centered About CTA pill button row              RMP         
  12/14/2026     Applied cta-accent-border to About CTAs            RMP         
  12/14/2026      Left-aligned About CTA pill button row            RMP         
  12/14/2026    Updated mobile Hero, About order & Open CV          RMP         
  12/14/2026       Centered mobile Hero, CTAs & spacing             RMP         
  12/14/2026     Left-aligned mobile Hero & stacked CTAs            RMP         
  12/14/2026     Adjusted #about scroll-mt & pill sizing            RMP         
================================================================================
*/
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  Cloud,
  Cpu,
  Database,
  GraduationCap,
  Palette,
  PenTool,
  Wrench,
} from 'lucide-react';
import { GithubIcon, LinkedInIcon } from '../components/BrandIcons';
import GitHubContributions from '../components/GitHubContributions';
import { ACADEMIC_MILESTONES, PROFILE, VERIFIABLE_STATS } from '../data/profile';
import { ENGINEERING_FOCUS } from '../data/skills';

const InlinePill = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-0.5 align-middle text-sm font-semibold text-[var(--ink-primary)] md:text-base">
    <Icon className="h-3.5 w-3.5 text-[var(--accent-text)]" aria-hidden="true" />
    <span>{children}</span>
  </span>
);

const Home = ({ featuredProject, onSelectProject }) => (
  <div className="container pb-8">
    {/* Opening Viewport: Hero Only */}
    <section
      aria-labelledby="hero-heading"
      className="py-6 sm:flex sm:min-h-[calc(100vh-8.5rem)] sm:items-center"
    >
      <div className="mx-auto w-full max-w-5xl text-left sm:text-center">
        <h1
          id="hero-heading"
          className="text-4xl font-extrabold tracking-tight text-[var(--accent-display)] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[5.85rem]"
        >
          {PROFILE.shortName}
        </h1>

        <p className="mt-4 text-lg font-medium text-[var(--ink-primary)] sm:mt-5 sm:text-xl md:text-[1.65rem]">
          {PROFILE.tagline}
        </p>

        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:mx-auto sm:mt-4 sm:text-base md:text-[1.125rem]">
          {PROFILE.subTagline}
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
          <Link
            to="/projects"
            className="cta-neutral inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold no-underline sm:w-auto sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </Link>

          <Link
            to="/labs"
            className="cta-neutral inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold no-underline sm:w-auto sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
          >
            <Cpu className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
            <span>Hardware Labs</span>
          </Link>

          <Link
            to="/contact"
            className="cta-neutral inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold no-underline sm:w-auto sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-base"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
          </Link>
        </div>

        <dl className="mx-auto mt-7 grid max-w-4xl grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:mt-12 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {VERIFIABLE_STATS.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col justify-between px-4 py-4 text-center sm:px-6 sm:py-5"
            >
              <dt className="font-mono-label text-[11px] leading-tight tracking-wider text-[var(--ink-muted)] sm:text-xs">
                {stat.label}
              </dt>
              <dd className="tabular-nums mt-1.5 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl md:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <div className="space-y-12 pt-2 sm:space-y-14 sm:pt-6 md:space-y-16">
      {/* About Card (Scrolled to on "About" click) */}
      <section id="about" className="scroll-mt-24 sm:scroll-mt-36" aria-labelledby="about-heading">
        <div className="grid grid-cols-1 gap-6 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-6 md:grid-cols-[340px_1fr] md:gap-10 md:p-10">
          <div className="contents md:mx-auto md:flex md:h-full md:w-full md:max-w-[340px] md:flex-col">
            <img
              src={PROFILE.portrait}
              alt="Portrait of Rhona-Mae Prudenciado"
              className="portrait-frame order-1 mx-auto aspect-square w-full max-w-[340px] rounded-2xl border border-[var(--border-subtle)] object-cover md:order-none"
            />

            <div
              className="order-3 flex flex-1 flex-col border-t border-[var(--border-subtle)] pt-4 md:order-none md:mt-5"
              aria-labelledby="education-heading"
            >
              <h3
                id="education-heading"
                className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
              >
                Education
              </h3>
              <ol className="mt-3 grid flex-1 gap-3">
                {ACADEMIC_MILESTONES.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-col justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-3"
                  >
                    <p className="text-xs font-bold leading-snug text-[var(--ink-primary)]">
                      {item.institution} &middot;{' '}
                      <span className="font-mono-label font-medium text-[var(--accent-text)]">
                        {item.period}
                      </span>
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">
                      {item.program}
                    </p>
                    <p className="mt-1 text-xs font-medium leading-snug text-[var(--ink-primary)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="contents md:flex md:h-full md:flex-col md:justify-between md:gap-6">
            <div className="contents md:block">
              <div className="order-2 md:order-none">
                <h2
                  id="about-heading"
                  className="font-display-name text-2xl font-bold tracking-tight text-[var(--accent-display)] sm:text-3xl md:text-4xl"
                >
                  {PROFILE.fullName}
                </h2>

                <p className="mt-4 max-w-[72ch] text-base leading-[2.1] text-[var(--ink-muted)] md:mt-5 md:text-lg md:leading-[2.15]">
                  I&apos;m a <InlinePill icon={GraduationCap}>sophomore IT student</InlinePill> at{' '}
                  <InlinePill icon={Building2}>Asia Pacific College</InlinePill> working across{' '}
                  <InlinePill icon={Cloud}>cloud</InlinePill>,{' '}
                  <InlinePill icon={Database}>databases</InlinePill>, and{' '}
                  <InlinePill icon={Palette}>UI/UX</InlinePill>.
                </p>

                <p className="mt-3 max-w-[72ch] text-base leading-[2.1] text-[var(--ink-muted)] md:text-lg md:leading-[2.15]">
                  Right now I&apos;m building{' '}
                  <InlinePill icon={Wrench}>hands-on projects</InlinePill> every term. I love turning{' '}
                  <InlinePill icon={PenTool}>rough ideas</InlinePill> into clean, working systems.
                </p>
              </div>

              <div className="order-4 md:order-none">
                <dl className="grid gap-3 border-t border-[var(--border-subtle)] pt-4 sm:grid-cols-2 md:mt-5">
                  <div>
                    <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Target OJT Roles
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {PROFILE.ojtRoles}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      OJT Availability
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {PROFILE.ojtAvailability}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Languages
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {PROFILE.languages}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {PROFILE.location}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-3">
                  <Link
                    to="/cv"
                    className="cta-neutral cta-accent-border inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold no-underline sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <span>Open CV</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/certificates"
                    className="cta-neutral cta-accent-border inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold no-underline sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <Award className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
                    <span>View Certificates</span>
                  </Link>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-neutral cta-accent-border inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold no-underline sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <GithubIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>GitHub Profile</span>
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cta-neutral cta-accent-border inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-[11px] font-semibold no-underline sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Compact Core Engineering Focus */}
            <div className="order-5 border-t border-[var(--border-subtle)] pt-5 md:order-none" aria-labelledby="focus-heading">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3
                  id="focus-heading"
                  className="font-mono-label text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]"
                >
                  Core Engineering Focus
                </h3>

                <Link
                  to="/skills"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-text)] no-underline hover:underline"
                >
                  <span>View Full Tech Stack</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {ENGINEERING_FOCUS.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <h4 className="text-sm font-bold text-[var(--ink-primary)]">{item.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {item.summary}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {item.tags.map((tag) => (
                        <span
                          key={`${item.id}-${tag}`}
                          className="font-mono-label rounded border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2 py-0.5 text-[11px] text-[var(--ink-primary)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <GitHubContributions />
      </section>

      {/* Featured Case Study Spotlight */}
      {featuredProject ? (
        <section aria-labelledby="spotlight-heading">
          <article className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rmp-accent-pill font-mono-label rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider sm:px-3 sm:text-xs">
                Featured Case Study &middot; {featuredProject.course}
              </span>
              <span className="font-mono-label text-xs text-[var(--ink-muted)]">
                {featuredProject.year}
              </span>
            </div>

            <h2 id="spotlight-heading" className="mt-4 text-2xl font-extrabold tracking-tight md:text-3xl">
              {featuredProject.title}
            </h2>

            <p className="mt-3 max-w-[70ch] text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
              {featuredProject.problem} {featuredProject.architecture}
            </p>

            <div className="mt-5 flex flex-wrap gap-1.5">
              {featuredProject.techStack.map((tech) => (
                <span
                  key={`featured-${tech}`}
                  className="font-mono-label rounded-md border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-1 text-xs text-[var(--ink-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectProject(featuredProject.id)}
                className="cta-neutral cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                Read Full Case Study
              </button>
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-text)] no-underline hover:underline"
              >
                <span>Browse All Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </section>
      ) : null}
    </div>
  </div>
);

export default Home;
