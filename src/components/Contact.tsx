import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { contact } from '../content';
import { whatsappHref } from '../lib/whatsapp';

gsap.registerPlugin(ScrollTrigger);

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * Last resort when the form cannot post: hand the visitor a pre-filled email
 * so nothing they typed is lost. Not a substitute for a real endpoint —
 * plenty of people never complete the handoff — but far better than an error.
 */
function mailtoFallback(name: string, email: string, message: string) {
  const body = `${message}\n\n—\n${name}\n${email}`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(
    contact.form.subject,
  )}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot: real people never fill a hidden field, bots fill everything.
    if (data.get('botcheck')) return;

    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const message = String(data.get('message') || '');

    // No key configured yet — hand off to the mail client rather than
    // pretending to send into a void.
    if (!contact.accessKey) {
      window.location.href = mailtoFallback(name, email, message);
      return;
    }

    setStatus('sending');
    setValues({ name, email, message });

    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: contact.accessKey,
          subject: contact.form.subject,
          from_name: 'Marhala website',
          name,
          email,
          message,
        }),
      });

      const json = await res.json().catch(() => null);
      if (res.ok && json?.success) {
        setStatus('sent');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const waHref = whatsappHref(contact.whatsapp.number, contact.whatsapp.prefill);

  return (
    <section
      id="contact"
      style={{
        background: 'var(--bg-primary)',
        padding: '10rem 4vw',
        position: 'relative',
        zIndex: 2,
        borderTop: '1px solid var(--hairline)',
      }}
    >
      <div ref={rootRef} style={{ opacity: 0, maxWidth: '1440px', margin: '0 auto' }}>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            fontWeight: 500,
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--text-secondary)',
          }}
        >
          {contact.sectionLabel}
        </span>

        <div className="contact-grid">
          <div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(2rem, 5vw, 4rem)',
                fontWeight: 400,
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: 'var(--text-primary)',
                marginTop: '2rem',
                maxWidth: '16ch',
                textWrap: 'balance',
              }}
            >
              {contact.heading}
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '1rem',
                lineHeight: 1.9,
                color: 'var(--text-secondary)',
                marginTop: '1.5rem',
                maxWidth: '46ch',
              }}
            >
              {contact.body}
            </p>

            {/* direct routes, for people who will never fill in a form */}
            <div className="contact-direct">
              <a className="cta cta--whatsapp" href={waHref} target="_blank" rel="noreferrer">
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.48-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.14-.14.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.02-.53-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.53.07-.8.37-.28.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.23 5.13 4.53.72.31 1.28.5 1.71.63.72.23 1.37.2 1.89.12.58-.09 1.75-.72 2-1.41.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35z" />
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.91-9.91A9.86 9.86 0 0 0 12.04 2zm5.8 15.71c-.25.69-1.42 1.32-2 1.41-.52.08-1.17.11-1.89-.12-.43-.14-.99-.32-1.71-.63-3.01-1.3-4.98-4.33-5.13-4.53-.15-.2-1.23-1.63-1.23-3.1s.77-2.2 1.05-2.5c.27-.3.6-.37.8-.37h.57c.18.01.43-.07.67.51.25.59.84 2.05.92 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.31.39-.45.53-.15.14-.3.3-.13.6.17.3.77 1.26 1.65 2.05 1.13 1.01 2.08 1.32 2.38 1.47.29.14.47.12.64-.08.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.08.12.08.71-.17 1.4z" />
                </svg>
                {contact.whatsapp.label} · {contact.whatsapp.displayNumber}
              </a>

              <a className="contact-email-link" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </div>
          </div>

          {/* ---------- the form ---------- */}
          <div>
            {status === 'sent' ? (
              <div className="contact-success" role="status">
                <p className="contact-success__heading">{contact.form.successHeading}</p>
                <p className="contact-success__body">{contact.form.successBody}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate={false}>
                {/* honeypot — hidden from people, irresistible to bots */}
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex={-1}
                  autoComplete="off"
                  style={{ display: 'none' }}
                  aria-hidden="true"
                />

                <div className="field">
                  <label className="field__label" htmlFor="contact-name">
                    {contact.form.nameLabel}
                  </label>
                  <input
                    className="field__input"
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder={contact.form.namePlaceholder}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="contact-email">
                    {contact.form.emailLabel}
                  </label>
                  <input
                    className="field__input"
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder={contact.form.emailPlaceholder}
                  />
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="contact-message">
                    {contact.form.messageLabel}
                  </label>
                  <textarea
                    className="field__input field__input--area"
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    placeholder={contact.form.messagePlaceholder}
                  />
                </div>

                <button
                  className="cta cta--solid"
                  type="submit"
                  disabled={status === 'sending'}
                  style={{ marginTop: '0.5rem' }}
                >
                  {status === 'sending' ? contact.form.sendingLabel : contact.form.submitLabel}
                </button>

                {status === 'error' && (
                  <p className="contact-error" role="alert">
                    {contact.form.errorBody}{' '}
                    <a href={mailtoFallback(values.name, values.email, values.message)}>
                      {contact.email}
                    </a>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
