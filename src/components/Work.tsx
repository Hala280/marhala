import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { displayUrl, work, type WorkItem } from '../content';

const CARD_W = 440;
const CARD_H = 360;
const FOLLOW_EASE = 0.15;
const MAX_TILT = 15;

/**
 * Replaces the element's text with per-character spans, grouped into
 * overflow-hidden word wrappers so characters can rotate out of view.
 * Returns the character spans in order.
 */
function splitChars(el: HTMLElement): HTMLSpanElement[] {
  const text = el.textContent || '';
  el.innerHTML = '';

  const chars: HTMLSpanElement[] = [];
  const words = text.split(' ');

  words.forEach((word, wordIndex) => {
    const wrap = document.createElement('span');
    wrap.className = 'word-wrap';

    for (let i = 0; i < word.length; i++) {
      const char = document.createElement('span');
      char.className = 'char';
      char.textContent = word[i];
      wrap.appendChild(char);
      chars.push(char);
    }

    el.appendChild(wrap);

    if (wordIndex < words.length - 1) {
      const space = document.createElement('span');
      space.innerHTML = '&nbsp;';
      space.style.display = 'inline-block';
      el.appendChild(space);
    }
  });

  return chars;
}

type RowProps = {
  item: WorkItem;
  onSelect: (slug: string) => void;
};

function WorkRow({ item, onSelect }: RowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLDivElement>(null);
  const overRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);

  const baseChars = useRef<HTMLSpanElement[]>([]);
  const overChars = useRef<HTMLSpanElement[]>([]);

  const raf = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0, rotation: 0 });
  const bounds = useRef<DOMRect | null>(null);
  const velocity = useRef({ x: 0 });
  const lastX = useRef({ x: 0 });

  const textTl = useRef<gsap.core.Timeline | null>(null);
  const revealTl = useRef<gsap.core.Timeline | null>(null);
  const split = useRef(false);

  // split both title copies once, and park the overlay copy above the mask
  useEffect(() => {
    if (split.current) return;
    split.current = true;

    const base = baseRef.current;
    const over = overRef.current;
    if (!base || !over) return;

    base.textContent = item.title;
    over.textContent = item.title;

    baseChars.current = splitChars(base);
    overChars.current = splitChars(over);

    overChars.current.forEach((char) => {
      gsap.set(char, { y: '-100%', rotationX: 90, opacity: 0 });
    });
  }, [item.title]);

  const handleEnter = useCallback(() => {
    const root = rootRef.current;
    if (!root) return;

    bounds.current = root.getBoundingClientRect();

    // swap the base characters out and the overlay characters in
    textTl.current?.kill();
    const tl = gsap.timeline();
    tl.to(
      baseChars.current,
      { y: '100%', rotationX: -90, opacity: 0, stagger: 0.02, duration: 0.5, ease: 'power2.out' },
      0,
    );
    overChars.current.forEach((char) => {
      gsap.set(char, { y: '-100%', rotationX: 90, opacity: 0 });
    });
    tl.to(
      overChars.current,
      { y: '0%', rotationX: 0, opacity: 1, stagger: 0.02, duration: 0.5, ease: 'power2.out' },
      0.05,
    );
    textTl.current = tl;

    const reveal = revealRef.current;
    if (!reveal) return;

    const inner = reveal.querySelector<HTMLElement>('.hover-reveal__inner');
    const img = reveal.querySelector<HTMLElement>('.hover-reveal__img');
    if (!inner || !img) return;

    revealTl.current?.kill();
    gsap.set(reveal, { opacity: 1 });

    const rtl = gsap.timeline();
    rtl.fromTo(
      inner,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.2, ease: 'expo.out' },
      0,
    );
    rtl.fromTo(img, { scaleX: 2 }, { scaleX: 1, duration: 1.2, ease: 'expo.out' }, 0);
    revealTl.current = rtl;

    // follow the pointer with eased lag; tilt proportional to horizontal speed
    const follow = () => {
      const delta = pointer.current.x - lastX.current.x;
      velocity.current.x = delta;
      lastX.current.x = pointer.current.x;

      const rect = bounds.current;
      if (rect) {
        const localX = pointer.current.x - rect.left;
        const localY = pointer.current.y - rect.top;
        const tilt = Math.max(-MAX_TILT, Math.min(MAX_TILT, velocity.current.x * 0.5));

        current.current.x += (localX - current.current.x) * FOLLOW_EASE;
        current.current.y += (localY - current.current.y) * FOLLOW_EASE;
        current.current.rotation += (tilt - current.current.rotation) * FOLLOW_EASE;

        gsap.set(reveal, {
          x: current.current.x - CARD_W / 2,
          y: current.current.y - CARD_H / 2,
          rotation: current.current.rotation,
        });
      }

      raf.current = requestAnimationFrame(follow);
    };
    raf.current = requestAnimationFrame(follow);
  }, []);

  const handleMove = useCallback((e: React.MouseEvent) => {
    pointer.current.x = e.clientX;
    pointer.current.y = e.clientY;
  }, []);

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(raf.current);

    textTl.current?.kill();
    const tl = gsap.timeline();
    tl.to(
      overChars.current,
      { y: '-100%', rotationX: 90, opacity: 0, stagger: 0.02, duration: 0.5, ease: 'power2.out' },
      0,
    );
    tl.to(
      baseChars.current,
      { y: '0%', rotationX: 0, opacity: 1, stagger: 0.02, duration: 0.5, ease: 'power2.out' },
      0.05,
    );
    textTl.current = tl;

    const reveal = revealRef.current;
    if (!reveal) return;

    const inner = reveal.querySelector<HTMLElement>('.hover-reveal__inner');
    const img = reveal.querySelector<HTMLElement>('.hover-reveal__img');
    if (!inner || !img) return;

    // throw the card off in the direction it was last moving
    const direction = velocity.current.x > 0 ? 1 : -1;

    revealTl.current?.kill();
    const rtl = gsap.timeline({
      onComplete: () => {
        gsap.set(reveal, { opacity: 0 });
      },
    });
    rtl.to(inner, { opacity: 0, duration: 0.4 }, 0);
    rtl.to(img, { scaleX: 1.5, duration: 0.6, ease: 'power2.in' }, 0);
    rtl.to(reveal, { y: '+=150', rotation: direction * 5, duration: 0.6, ease: 'power2.in' }, 0);
    revealTl.current = rtl;
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  return (
    <div
      ref={rootRef}
      className="work-item"
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(item.slug)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item.slug);
        }
      }}
    >
      <div className="work-item-head" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          onClick={() => onSelect(item.slug)}
          aria-label={`Open ${item.title}`}
          style={{
            position: 'relative',
            overflow: 'hidden',
            border: 'none',
            padding: 0,
            margin: 0,
            textAlign: 'left',
            color: 'inherit',
          }}
        >
          <div ref={baseRef} className="work-item-text" />
          <div
            ref={overRef}
            className="work-item-text"
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          />
        </button>

        <span
          className="work-item-meta"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            letterSpacing: '0.1em',
            flexShrink: 0,
            marginLeft: '2rem',
          }}
        >
          {item.tag} — {item.year}
        </span>
      </div>

      {/*
        Preview card. Screenshot rather than a live iframe on purpose: most
        sites refuse to be framed (X-Frame-Options / frame-ancestors), and an
        iframe inside a transformed, cursor-following element wrecks the
        frame rate. Regenerate the images with `npm run shots`.
      */}
      <div ref={revealRef} className="hover-reveal" aria-hidden="true">
        <div className="hover-reveal__inner">
          <div className="preview-chrome">
            <span className="preview-dot" />
            <span className="preview-dot" />
            <span className="preview-dot" />
            <span className="preview-url">{displayUrl(item.url)}</span>
          </div>

          <div className="hover-reveal__img" style={{ backgroundImage: `url(${item.image})` }} />

          <p className="preview-blurb">{item.blurb}</p>
        </div>
      </div>

      {/* hover does not exist on touch, so the same information goes inline there */}
      <p className="work-item-blurb">{item.blurb}</p>
    </div>
  );
}

export default function Work({ onSelect }: { onSelect: (slug: string) => void }) {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              header,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
            );
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 },
    );

    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="work"
      style={{
        background: 'var(--bg-primary)',
        padding: '6rem 4vw 8rem',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        ref={headerRef}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '3rem',
          opacity: 0,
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
          {work.sectionLabel}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            fontWeight: 400,
            color: 'var(--text-secondary)',
            letterSpacing: '0.05em',
          }}
        >
          {work.countLabel}
        </span>
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          borderTop: '1px solid var(--hairline)',
        }}
      >
        {work.items.map((item) => (
          <WorkRow key={item.slug} item={item} onSelect={onSelect} />
        ))}
      </div>
    </section>
  );
}
