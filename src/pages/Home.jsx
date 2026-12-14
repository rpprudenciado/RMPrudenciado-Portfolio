/*
PROGRAM NAME: Home.jsx
DESCRIPTION: Landing route with full-viewport Hero, About card, Focus, and Spotlight.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/13/2026             Added GitHub contributions card              RMP         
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
import { GithubIcon } from '../components/BrandIcons';
import GitHubContributions from '../components/GitHubContributions';
import { PROFILE, VERIFIABLE_STATS } from '../data/profile';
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
      className="flex min-h-[calc(100vh-7.25rem)] items-center py-6"
    >
      <div className="mx-auto w-full max-w-5xl text-center">
        <h1
          id="hero-heading"
          className="text-4xl font-extrabold tracking-tight text-[var(--accent-display)] sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[5.85rem]"
        >
          {PROFILE.shortName}
        </h1>

        <p className="mt-5 text-xl font-medium text-[var(--ink-primary)] md:text-[1.65rem]">
          {PROFILE.tagline}
        </p>

        <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-[var(--ink-muted)] md:text-[1.125rem]">
          {PROFILE.subTagline}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/projects"
            className="cta-neutral inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold no-underline"
          >
            <span>Explore Projects</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>

          <Link
            to="/labs"
            className="cta-neutral inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold no-underline"
          >
            <Cpu className="h-5 w-5" aria-hidden="true" />
            <span>Hardware Labs</span>
          </Link>

          <Link
            to="/contact"
            className="cta-neutral inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-base font-semibold no-underline"
          >
            <span>Get in Touch</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>

        <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-1 divide-y divide-[var(--border-subtle)] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {VERIFIABLE_STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-5">
              <dt className="font-mono-label text-xs tracking-wider text-[var(--ink-muted)]">
                {stat.label}
              </dt>
              <dd className="tabular-nums mt-1.5 text-3xl font-bold text-[var(--ink-primary)] md:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>

    <div className="space-y-14 pt-6 md:space-y-16">
      {/* About Card (Scrolled to on "About" click) */}
      <section id="about" className="scroll-mt-28" aria-labelledby="about-heading">
        <div className="grid items-center gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:grid-cols-[310px_1fr] md:gap-10 md:p-10">
          <div className="mx-auto w-full max-w-[310px]">
            <img
              src={PROFILE.portrait}
              alt="Portrait of Rhona-Mae Prudenciado"
              className="portrait-frame aspect-square w-full rounded-2xl border border-[var(--border-subtle)] object-cover"
            />
          </div>

          <div>
            <h2
              id="about-heading"
              className="font-display-name text-2xl font-bold tracking-tight text-[var(--accent-display)] sm:text-3xl md:text-4xl"
            >
              {PROFILE.fullName}
            </h2>

            <p className="mt-5 max-w-[72ch] text-base leading-[2.1] text-[var(--ink-muted)] md:text-lg md:leading-[2.15]">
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

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/cv"
                className="cta-neutral inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold no-underline"
              >
                <span>Open Curriculum Vitae</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/certificates"
                className="cta-neutral inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold no-underline"
              >
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>View Certificates</span>
              </Link>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="cta-neutral inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold no-underline"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>

        <GitHubContributions />
      </section>

      {/* Core Engineering Focus */}
      <section aria-labelledby="focus-heading">
        <div>
          <h2 id="focus-heading" className="text-2xl font-bold tracking-tight md:text-3xl">
            Core Engineering Focus
          </h2>
          <p className="mt-2 max-w-[65ch] text-sm text-[var(--ink-muted)] md:text-base">
            Foundations built across coursework, hardware labs, and self-directed software projects.
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {ENGINEERING_FOCUS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6"
            >
              <h3 className="text-lg font-bold text-[var(--ink-primary)]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">{item.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={`${item.id}-${tag}`}
                    className="font-mono-label rounded-md border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-0.5 text-xs text-[var(--ink-primary)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Case Study Spotlight */}
      {featuredProject ? (
        <section aria-labelledby="spotlight-heading">
          <article className="rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rmp-accent-pill font-mono-label rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider">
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
