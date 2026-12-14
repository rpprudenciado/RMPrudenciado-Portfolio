/*
PROGRAM NAME: Contact.jsx
DESCRIPTION: Contact route with FAQ accordion and lazy-loaded ContactForm.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026        Created Contact & Guestbook route               RMP         
  12/14/2026      Added OJT quick-answers FAQ accordion             RMP         
  12/14/2026     Updated FAQ title & shared FaqAccordion            RMP         
  12/14/2026   Added BackToHomeLink & single-screen layout          RMP         
  12/14/2026    Centered Contact layout & fixed navbar gap          RMP         
================================================================================
*/
import { Suspense, lazy } from 'react';
import BackToHomeLink from '../components/BackToHomeLink';
import { FaqAccordion } from '../components/FaqWidget';
import { PROFILE } from '../data/profile';

const ContactForm = lazy(() => import('../components/ContactForm'));

const Contact = () => (
  <section
    className="container flex flex-1 flex-col justify-center py-2 md:py-2"
    aria-labelledby="contact-route-heading"
  >
    <div className="w-full">
      <div className="mb-3 max-w-2xl">
        <BackToHomeLink />
        <h1 id="contact-route-heading" className="mt-2.5 text-2xl font-extrabold tracking-tight md:text-3xl">
          Contact &amp; Guestbook
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-muted)] md:text-sm">
          For OJT opportunities, collaborations, and portfolio feedback, reach me directly at{' '}
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-semibold text-[var(--accent-text)] no-underline hover:underline"
          >
            {PROFILE.email}
          </a>{' '}
          or send a note below.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.9fr] lg:items-stretch">
        <Suspense
          fallback={
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-sm text-[var(--ink-muted)]">
              Loading Contact &amp; Guestbook Form...
            </div>
          }
        >
          <ContactForm />
        </Suspense>

        <aside
          className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5"
          aria-labelledby="faq-heading"
        >
          <div>
            <h2 id="faq-heading" className="text-base font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg">
              Frequently Asked Questions (FAQ)
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
              Quick answers for OJT recruiters, collaborators, and technical reviewers.
            </p>

            <div className="mt-3">
              <FaqAccordion idPrefix="contact" compact />
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
);

export default Contact;
