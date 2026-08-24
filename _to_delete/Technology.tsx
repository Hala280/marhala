import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { technology } from '../content';

gsap.registerPlugin(ScrollTrigger);

function VideoCard({ src, caption }: { src: string; caption: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const video = videoRef.current;
    if (!wrap || !video) return;

    // only play while the card is actually on screen
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.3 },
    );
    observer.observe(wrap);

    gsap.fromTo(
      wrap,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: { trigger: wrap, start: 'top 80%', once: true },
      },
    );

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={wrapRef} style={{ opacity: 0 }}>
      <div
        style={{
          position: 'relative',
          aspectRatio: '16 / 9',
          overflow: 'hidden',
          background: '#000',
        }}
      >
        <video
          ref={videoRef}
          src={src}
          muted
          loop
          playsInline
          preload="metadata"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.75rem',
          fontWeight: 400,
          color: 'var(--text-secondary)',
          marginTop: '1rem',
          letterSpacing: '0.03em',
        }}
      >
        {caption}
      </p>
    </div>
  );
}

export default function Technology() {
  return (
    <section
      id="pavilions"
      style={{
        background: 'var(--bg-tertiary)',
        padding: '12rem 4vw',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div
        style={{
          marginBottom: '4rem',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.7rem',
          fontWeight: 500,
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          color: 'var(--text-secondary)',
        }}
      >
        {technology.sectionLabel}
      </div>

      <div
        className="technology-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: technology.videos.length > 1 ? 'repeat(2, 1fr)' : '1fr',
          gap: '3rem',
        }}
      >
        {technology.videos.map((video) => (
          <VideoCard
            key={`${video.src}-${video.caption}`}
            src={video.src}
            caption={video.caption}
          />
        ))}
      </div>
    </section>
  );
}
