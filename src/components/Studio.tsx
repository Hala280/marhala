import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { brandNote, studio } from '../content';

gsap.registerPlugin(ScrollTrigger);

export default function Studio() {
  const rootRef = useRef<HTMLDivElement>(null);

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

  return (
    <section
      id="studio"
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
          {studio.sectionLabel}
        </span>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4.5vw, 3.6rem)',
            fontWeight: 400,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
            marginTop: '2rem',
            maxWidth: '20ch',
            textWrap: 'balance',
          }}
        >
          {studio.heading}
        </h2>

        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '1rem',
            lineHeight: 1.9,
            color: 'var(--text-secondary)',
            marginTop: '2rem',
            maxWidth: '62ch',
          }}
        >
          {studio.body}
        </p>

        {/* the name, explained — small, quiet, and the reason the brand holds together */}
        <div
          style={{
            marginTop: '3.5rem',
            paddingLeft: '1.5rem',
            borderLeft: '1px solid var(--brand-accent)',
            maxWidth: '58ch',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.5rem',
              color: 'var(--brand-accent)',
              lineHeight: 1.4,
            }}
          >
            {brandNote.script}
          </p>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              lineHeight: 1.9,
              color: 'var(--text-secondary)',
              marginTop: '0.75rem',
            }}
          >
            {brandNote.meaning}
          </p>
        </div>

        <div className="studio-people" style={{ marginTop: '5rem' }}>
          {studio.people.map((person) => (
            <div
              key={person.name}
              style={{ borderTop: '1px solid var(--hairline)', paddingTop: '2rem' }}
            >
              <h3
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.3rem, 2vw, 1.7rem)',
                  fontWeight: 400,
                  color: 'var(--text-primary)',
                }}
              >
                {person.name}
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.7rem',
                  fontWeight: 500,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--brand-accent)',
                  marginTop: '0.6rem',
                }}
              >
                {person.role}
              </p>

              <p
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.92rem',
                  lineHeight: 1.85,
                  color: 'var(--text-secondary)',
                  marginTop: '1.25rem',
                  maxWidth: '46ch',
                }}
              >
                {person.bio}
              </p>

              <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1.5rem' }}>
                {person.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.75rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      color: 'var(--text-primary)',
                      borderBottom: '1px solid var(--hairline)',
                      paddingBottom: '0.25rem',
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
