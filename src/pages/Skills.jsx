/*
PROGRAM NAME: Skills.jsx
DESCRIPTION: Clean grouped technical stack directory modeled without numeric ratings.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 14, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/14/2026      Created Technical Stack & Tools route             RMP         
  12/14/2026    Redesigned clean stack grid without % bars          RMP         
  12/14/2026      Swapped inline link for BackToHomeLink            RMP         
  12/14/2026          Styled Preferred Stacks header                RMP         
  12/14/2026   Added accent color to Skills domain headings         RMP         
================================================================================
*/
import BackToHomeLink from '../components/BackToHomeLink';
import { PREFERRED_STACKS, SKILL_CATEGORIES } from '../data/skills';

const Skills = () => (
  <section className="container py-4 sm:py-8 md:py-12" aria-labelledby="skills-page-heading">
    <div className="border-b border-[var(--border-subtle)] pb-6">
      <BackToHomeLink />

      <div className="mt-5 max-w-3xl">
        <h1 id="skills-page-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
          Technical Stack &amp; Tools
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
          Languages, frontend frameworks, relational data tools, cloud environments, and embedded hardware platforms grouped by domain.
        </p>
      </div>
    </div>

    <div className="mt-8 space-y-10">
      {SKILL_CATEGORIES.map((group) => (
        <section key={group.id} aria-labelledby={`group-${group.id}`}>
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <h2
              id={`group-${group.id}`}
              className="text-lg font-bold tracking-tight text-[var(--accent-text)]"
            >
              {group.domain}
            </h2>
            <p className="text-xs text-[var(--ink-muted)] sm:text-sm">{group.summary}</p>
          </div>

          <ul className="grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((skill) => (
              <li
                key={`${group.id}-${skill.name}`}
                className="flex flex-col justify-between gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <span className="text-base font-bold text-[var(--ink-primary)]">{skill.name}</span>
                <span className="font-mono-label text-xs text-[var(--ink-muted)]">{skill.role}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>

    <section
      className="mt-12 border-t border-[var(--border-subtle)] pt-8"
      aria-labelledby="preferred-stacks-heading"
    >
      <div className="mb-5">
        <h2
          id="preferred-stacks-heading"
          className="text-2xl font-extrabold tracking-tight text-[var(--accent-text)] md:text-3xl"
        >
          Preferred Tech Stacks
        </h2>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)] md:text-base">
          Primary combinations used across live web deployments and structured academic builds.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {PREFERRED_STACKS.map((stack) => (
          <article
            key={stack.id}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-bold text-[var(--ink-primary)]">{stack.title}</h3>
              <span className="font-mono-label rounded-full border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-text)]">
                {stack.badge}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-1.5">
              {stack.tools.map((tool, index) => (
                <span key={`${stack.id}-${tool}`} className="inline-flex items-center gap-1.5">
                  <span className="font-mono-label rounded-md border border-[var(--pill-border)] bg-[var(--bg-linen)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)]">
                    {tool}
                  </span>
                  {index < stack.tools.length - 1 ? (
                    <span className="font-mono-label text-xs text-[var(--ink-muted)]" aria-hidden="true">
                      +
                    </span>
                  ) : null}
                </span>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[var(--ink-muted)] md:text-sm">
              {stack.summary}
            </p>
          </article>
        ))}
      </div>
    </section>
  </section>
);

export default Skills;
