import { useEffect, useRef, useState } from 'react';
import { manifesto } from '../content';

/** Reveals `text` one character at a time through `setter`, resolving when done. */
function typeOut(setter: (v: string) => void, text: string, interval: number) {
  return new Promise<void>((resolve) => {
    setter('');
    let i = 0;
    const id = setInterval(() => {
      if (i < text.length) {
        setter(text.slice(0, i + 1));
        i += 1;
      } else {
        clearInterval(id);
        resolve();
      }
    }, interval);
  });
}

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const started = useRef(false);
  const [heading, setHeading] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    async function run() {
      if (started.current) return;
      started.current = true;
      await typeOut(setHeading, manifesto.headingText, 60);
      await new Promise((r) => setTimeout(r, 400));
      await typeOut(setBody, manifesto.bodyText, 30);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) run();
        });
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        background: 'var(--bg-primary)',
        padding: '6rem 4vw 10rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        className="manifesto-grid"
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) minmax(320px, 44vw)',
          gap: '4rem',
          alignItems: 'center',
        }}
      >
        <div style={{ maxWidth: '65ch' }}>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 600,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              color: 'var(--text-primary)',
              minHeight: '1.2em',
              display: 'block',
            }}
          >
            {heading}
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 'clamp(0.8rem, 1.1vw, 0.95rem)',
              fontWeight: 400,
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              marginTop: '2.5rem',
              minHeight: '3em',
              display: 'block',
            }}
          >
            {body}
          </p>
        </div>

        {/* set manifesto.videoPath to '' in content.ts to run this section as text only */}
        {manifesto.videoPath !== '' && (
          <div style={{ width: '100%', maxWidth: '720px', justifySelf: 'end' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                aspectRatio: '16 / 9',
                overflow: 'hidden',
                background: '#000',
              }}
            >
              {/*
                preload="none" so a phone on mobile data does not spend
                megabytes on a decorative loop before the visitor has even
                scrolled to it. The browser fetches it when it starts playing.
              */}
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="none"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              >
                <source src={manifesto.videoPath} type="video/mp4" />
              </video>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
