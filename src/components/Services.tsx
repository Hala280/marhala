import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { services } from '../content';

gsap.registerPlugin(ScrollTrigger);

function ServiceCard({
  number,
  title,
  body,
  index,
}: {
  number: string;
  title: string;
  body: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tween = gsap.fromTo(
      el,
      { opacity: 0, y: 24 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        delay: (index % 2) * 0.08,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      },
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [index]);

  return (
    <div ref={ref} className="service-card" style={{ opacity: 0 }}>
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          letterSpacing: '0.1em',
          color: 'var(--brand-accent)',
        }}
      >
        {number}
      </span>

      <h3
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)',
          fontWeight: 400,
          lineHeight: 1.15,
          color: 'var(--text-primary)',
          marginTop: '1.5rem',
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.92rem',
          lineHeight: 1.85,
          color: 'var(--text-secondary)',
          marginTop: '1rem',
          maxWidth: '46ch',
        }}
      >
        {body}
      </p>
    </div>
  );
}

export default function Services() {
  return (
    <section
      id="services"
      style={{
        background: 'var(--bg-secondary)',
        padding: '10rem 4vw',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '3rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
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
          {services.sectionLabel}
        </span>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(1.6rem, 3vw, 2.6rem)',
            fontWeight: 400,
            letterSpacing: '-0.01em',
            color: 'var(--text-primary)',
          }}
        >
          {services.heading}
        </h2>
      </div>

      <div className="services-grid">
        {services.items.map((item, i) => (
          <ServiceCard
            key={item.number}
            number={item.number}
            title={item.title}
            body={item.body}
            index={i}
          />
        ))}
      </div>

      {services.stack.length > 0 && (
        <div style={{ marginTop: '4rem' }}>
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.7rem',
              fontWeight: 500,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
              marginBottom: '1.25rem',
            }}
          >
            {services.stackLabel}
          </p>
          <div className="stack-list">
            {services.stack.map((tool) => (
              <span key={tool} className="stack-item">
                {tool}
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
