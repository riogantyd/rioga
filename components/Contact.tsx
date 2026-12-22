'use client';

import { useState } from 'react';
import { contact, profile } from '@/data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const empty = (reason: string) => ({ name: '', email: '', company: '', reason, message: '', website: '' });

const label = 'block text-label uppercase text-ink';

export function Contact() {
  const [form, setForm] = useState(empty(contact.reasons[0]));
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const [errors, setErrors] = useState<Partial<Record<'name' | 'email' | 'message', string>>>({});

  // Writes straight to Firestore from the browser — see lib/firebase.ts and FIREBASE.md.
  const send = async () => {
    if (status === 'sending') return;

    // Say what is wrong next to the field instead of disabling the button.
    const errs: typeof errors = {};
    if (form.name.trim() === '') errs.name = 'Enter your name.';
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) errs.email = 'Enter a valid email address, for example name@company.com.';
    if (form.message.trim() === '') errs.message = 'Write a short message.';
    setErrors(errs);
    const first = (['name', 'email', 'message'] as const).find((k) => errs[k]);
    if (first) {
      document.getElementById(`c-${first}`)?.focus();
      return;
    }

    // Honeypot: real people never fill this in, bots usually do.
    if (form.website !== '') {
      setStatus('sent');
      return;
    }

    setStatus('sending');
    setError('');

    try {
      const [{ getDb, MESSAGES_COLLECTION }, { addDoc, collection, serverTimestamp }] = await Promise.all([
        import('@/lib/firebase'),
        import('firebase/firestore'),
      ]);

      await addDoc(collection(getDb(), MESSAGES_COLLECTION), {
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        reason: form.reason,
        message: form.message.trim(),
        createdAt: serverTimestamp(),
        page: typeof window === 'undefined' ? '' : window.location.pathname,
        userAgent: typeof navigator === 'undefined' ? '' : navigator.userAgent.slice(0, 500),
      });

      setForm(empty(contact.reasons[0]));
      setStatus('sent');
    } catch (e) {
      console.error('Contact form failed:', e);
      setError(e instanceof Error ? e.message : 'Something went wrong.');
      setStatus('error');
    }
  };

  const details = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'WhatsApp', value: profile.phoneDisplay, href: `https://wa.me/${profile.whatsapp}` },
    { label: 'LinkedIn', value: 'in/rioganatayudha', href: profile.linkedin },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="pb-section pt-section lg:pb-section-lg lg:pt-section-lg">
      <div className="container-page">
      <div className="grid gap-xxl border-t-2 border-ink pt-xl md:pt-xxl lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] lg:gap-section">
        <div>
          <h2 id="contact-title" className="text-h2 text-ink">
            {contact.heading}
          </h2>
          <p className="mt-sm max-w-[30rem] text-md text-slate">{contact.subtext}</p>

          <dl className="mt-xxl space-y-md">
            {details.map((d) => (
              <div key={d.label}>
                <dt className="label-upper">{d.label}</dt>
                <dd className="mt-xxs text-md">
                  <a href={d.href} target={d.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="text-link inline-flex min-h-[44px] items-center md:min-h-0">
                    {d.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <form
          noValidate
          className="flex flex-col gap-lg"
          onSubmit={(e) => {
            e.preventDefault();
            void send();
          }}
        >
          <div className="grid gap-lg sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className={label}>
                Name (required)
              </label>
              <input
                id="c-name"
                className="text-input mt-xs"
                name="name"
                autoComplete="name"
                required
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? 'c-name-err' : undefined}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && (
                <p id="c-name-err" className="mt-xxs flex items-start gap-xs text-sm text-error">
                  <svg viewBox="0 0 20 20" className="mt-[2px] h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
                  <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.5H9.1V6Zm0 7.2h1.8V15H9.1v-1.8Z" />
                </svg>
                  <span>{errors.name}</span>
                </p>
              )}
            </div>
            <div>
              <label htmlFor="c-email" className={label}>
                Email (required)
              </label>
              <input
                id="c-email"
                className="text-input mt-xs"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? 'c-email-err' : undefined}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p id="c-email-err" className="mt-xxs flex items-start gap-xs text-sm text-error">
                  <svg viewBox="0 0 20 20" className="mt-[2px] h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
                  <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.5H9.1V6Zm0 7.2h1.8V15H9.1v-1.8Z" />
                </svg>
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>
          <div className="grid gap-lg sm:grid-cols-2">
            <div>
              <label htmlFor="c-company" className={label}>
                Company or organization
              </label>
              <input
                id="c-company"
                className="text-input mt-xs"
                name="company"
                autoComplete="organization"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="c-reason" className={label}>
                Reason
              </label>
              <select
                id="c-reason"
                className="text-input mt-xs cursor-pointer"
                name="reason"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
              >
                {contact.reasons.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
          <div>
            <label htmlFor="c-message" className={label}>
              Message (required)
            </label>
            <textarea
              id="c-message"
              className="text-input mt-xs h-auto min-h-[140px] resize-y"
              rows={5}
              name="message"
              required
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? 'c-message-err' : undefined}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && (
              <p id="c-message-err" className="mt-xxs flex items-start gap-xs text-sm text-error">
                <svg viewBox="0 0 20 20" className="mt-[2px] h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
                <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.5H9.1V6Zm0 7.2h1.8V15H9.1v-1.8Z" />
              </svg>
                <span>{errors.message}</span>
              </p>
            )}
          </div>

          {/* Honeypot — hidden from people, catnip for bots. */}
          <input
            className="hidden"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />

          <div className="flex flex-col gap-md sm:flex-row sm:items-center">
            <button type="submit" disabled={status === 'sending'} className="btn-primary disabled:cursor-not-allowed disabled:bg-steel">
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <div aria-live="polite" className="text-sm text-steel">
              {status === 'sent' ? (
                <p className="font-medium text-ink">Thank you, your message is in. I usually reply within a day.</p>
              ) : status === 'error' ? (
                <p className="flex items-start gap-xs text-error">
                  <svg viewBox="0 0 20 20" className="mt-[2px] h-4 w-4 shrink-0" fill="currentColor" aria-hidden>
                    <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-.9 4.5h1.8v5.5H9.1V6Zm0 7.2h1.8V15H9.1v-1.8Z" />
                  </svg>
                  <span>
                    Your message didn&apos;t go through{error ? `: ${error}` : '.'} Please email me at {profile.email}.
                  </span>
                </p>
              ) : (
                <p>Stored privately and sent straight to me. I never share your details.</p>
              )}
            </div>
          </div>
        </form>
      </div>
      </div>
    </section>
  );
}
