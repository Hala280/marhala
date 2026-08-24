import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { hero, nav } from '../content';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    if (navRef.current) {
      tl.fromTo(
        navRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      );
    }

    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' },
        '-=0.3',
      );
    }

    if (subtitleRef.current) {
      tl.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.5',
      );
    }

    if (ctaRef.current) {
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.4',
      );
    }

    return () => {
      tl.kill();
    };
  }, []);

  return (
    <section
      className="hero"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        zIndex: 1,
      }}
    >
      <nav
        ref={navRef}
        className="hero-nav"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '2rem 4vw',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.75rem',
          fontWeight: 500,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'var(--text-inverse)',
          opacity: 0,
        }}
      >
        <span className="hero-brand">{nav.brandName}</span>
        <div className="nav-links" style={{ display: 'flex', gap: '2.5rem' }}>
          {nav.links.map((link) => (
            <a
              key={`${link.label}-${link.href}`}
              href={link.href}
              style={{ color: 'inherit', textDecoration: 'none' }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <div className="hero-copy" style={{ padding: '0 4vw 13vh', textAlign: 'center' }}>
        {hero.titleLines.length > 0 && (
          <h1
            ref={titleRef}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(3rem, 10vw, 9rem)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              color: 'var(--text-inverse)',
              margin: 0,
              opacity: 0,
              textWrap: 'balance',
            }}
          >
            {hero.titleLines.map((line, i) => (
              <span key={`${line}-${i}`}>
                {line}
                {i < hero.titleLines.length - 1 && <br />}
              </span>
            ))}
          </h1>
        )}

        <p
          ref={subtitleRef}
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: 'clamp(0.7rem, 1.2vw, 0.85rem)',
            fontWeight: 400,
            letterSpacing: '0.35em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.5)',
            marginTop: '1.5rem',
            opacity: 0,
          }}
        >
          {hero.subtitle}
        </p>

        <div ref={ctaRef} style={{ marginTop: '2.5rem', opacity: 0 }}>
          <a className="cta cta--solid" href={hero.ctaHref}>
            {hero.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
