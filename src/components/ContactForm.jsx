/*
PROGRAM NAME: ContactForm.jsx
DESCRIPTION: Controlled 16px Guestbook and Inquiry form using forwardRef and useRef.
AUTHOR: Prudenciado, Rhona-Mae
DATE COMPILED: Dec. 13, 2026

================================================================================
     DATE                      DESCRIPTION                    PROGRAMMER NAME   
================================================================================
  12/13/2026                     INITIAL                            RMP         
  12/14/2026     Removed blocking window.alert on submit            RMP         
  12/14/2026   Tightened form spacing for single-screen fit         RMP         
  12/14/2026   Removed Focus button; focus name on invalid          RMP         
================================================================================
*/
import { forwardRef, useRef, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/profile';

export const CustomInput = forwardRef(({ label, id, error, ...rest }, ref) => (
  <div className="flex flex-col gap-1">
    <label
      htmlFor={id}
      className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]"
    >
      {label}
    </label>
    <input
      id={id}
      ref={ref}
      {...rest}
      className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-bg)] focus:outline-none md:text-sm"
    />
    {error ? <p className="text-xs text-[#dc2626] dark:text-[#fca5a5]">{error}</p> : null}
  </div>
));

CustomInput.displayName = 'CustomInput';

const INITIAL_FORM = {
  name: '',
  email: '',
  inquiryType: 'Guestbook / Portfolio Feedback',
  contactMethod: 'Email',
  message: '',
  attachCvNote: true,
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters in your message.';
    }
    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage('');
      if (validationErrors.name) nameInputRef.current?.focus();
      return;
    }

    const summary = `Thank you, ${formData.name.trim()}! Your ${formData.inquiryType} entry was received (Preferred reply: ${formData.contactMethod}${formData.attachCvNote ? ', CV copy requested' : ''}). Note: No data is saved on this static demo.`;
    setStatusMessage(summary);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Copy manually: ${PROFILE.email}`);
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
      <div className="mb-3.5">
        <h2 className="text-base font-bold tracking-tight text-[var(--ink-primary)] sm:text-lg">
          Guestbook, Feedback &amp; Inquiries
        </h2>
        <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
          Client-side validated form with instant preview (no data is stored).
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div className="grid gap-3 md:grid-cols-2">
          <CustomInput
            ref={nameInputRef}
            id="contact-name"
            label="Your Name"
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
            required
          />

          <CustomInput
            id="contact-email"
            label="Email Address"
            type="email"
            name="email"
            placeholder="email@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
            required
          />
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="contact-type"
              className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]"
            >
              Purpose
            </label>
            <select
              id="contact-type"
              name="inquiryType"
              value={formData.inquiryType}
              onChange={handleChange}
              className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] focus:border-[var(--accent-bg)] focus:outline-none md:text-sm"
            >
              <option value="Guestbook / Portfolio Feedback">Guestbook / Portfolio Feedback</option>
              <option value="OJT / Internship Opportunity">OJT / Internship Opportunity</option>
              <option value="APC Academic / Org Collaboration">APC Academic / Org Collaboration</option>
              <option value="Web or Systems Project">Web or Systems Project</option>
            </select>
          </div>

          <fieldset className="m-0 flex flex-col justify-center gap-1.5 border-0 p-0">
            <legend className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]">
              Preferred Reply
            </legend>
            <div className="flex flex-wrap items-center gap-5 pt-0.5 text-sm text-[var(--ink-primary)]">
              {['Email', 'LinkedIn'].map((method) => (
                <label key={method} className="inline-flex cursor-pointer items-center gap-2">
                  <input
                    type="radio"
                    name="contactMethod"
                    value={method}
                    checked={formData.contactMethod === method}
                    onChange={handleChange}
                    className="h-4 w-4 accent-[#4c0827]"
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="contact-message"
            className="font-mono-label text-[11px] font-medium uppercase tracking-wider text-[var(--ink-muted)]"
          >
            Message / Guestbook Comment
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={2}
            placeholder="Share portfolio feedback, role details, or collaboration notes..."
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-base text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70 focus:border-[var(--accent-bg)] focus:outline-none md:text-sm"
          />
          {errors.message ? (
            <p className="text-xs text-[#dc2626] dark:text-[#fca5a5]">{errors.message}</p>
          ) : null}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-[var(--ink-muted)]">
          <input
            type="checkbox"
            name="attachCvNote"
            checked={formData.attachCvNote}
            onChange={handleChange}
            className="h-4 w-4 accent-[#4c0827]"
          />
          <span>Request a PDF copy of my Curriculum Vitae</span>
        </label>

        {statusMessage ? (
          <div
            role="status"
            className="rounded-lg border border-[var(--accent-bg)] bg-[var(--bg-linen)] px-4 py-3 text-xs text-[var(--ink-primary)]"
          >
            {statusMessage}
          </div>
        ) : null}

        <div className="flex flex-col items-stretch gap-2.5 pt-0.5 sm:flex-row sm:flex-wrap sm:items-center">
          <button
            type="submit"
            className="cta-neutral inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
          >
            <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Submit Entry</span>
          </button>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="cta-neutral inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Copied {PROFILE.email}</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Copy {PROFILE.email}</span>
              </>
            )}
          </button>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center justify-center gap-1.5 px-2 py-2 text-xs font-medium text-[var(--ink-muted)] no-underline hover:text-[var(--ink-primary)]"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Direct Email</span>
          </a>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
