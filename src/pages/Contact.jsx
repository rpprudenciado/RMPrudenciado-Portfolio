/*
PROGRAM NAME: Contact.jsx
DESCRIPTION: Contact and Guestbook route lazy-loading ContactForm via Suspense.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
================================================================================
*/
import { Suspense, lazy } from 'react';

const ContactForm = lazy(() => import('../components/ContactForm'));

const Contact = () => (
  <section className="container py-8 md:py-12" aria-labelledby="contact-route-heading">
    <div className="mb-6 max-w-2xl">
      <h1 id="contact-route-heading" className="text-3xl font-extrabold tracking-tight md:text-4xl">
        Contact &amp; Guestbook
      </h1>
      <p className="mt-2 text-sm text-[var(--ink-muted)] md:text-base">
        Open to OJT / internship opportunities, technical collaborations, and portfolio feedback.
      </p>
    </div>

    <Suspense
      fallback={
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm text-[var(--ink-muted)]">
          Loading Contact &amp; Guestbook Form...
        </div>
      }
    >
      <ContactForm />
    </Suspense>
  </section>
);

export default Contact;
