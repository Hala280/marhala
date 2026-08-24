import { useEffect, useRef } from 'react';

const IDLE_SIZE = 12;
const HOVER_SIZE = 48;
const EASE = 0.15;

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const hovering = useRef(false);
  const raf = useRef(0);

  useEffect(() => {
    const dot = dotRef.current;
    if (!dot) return;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement;
      hovering.current =
        el.tagName === 'A' ||
        el.tagName === 'BUTTON' ||
        el.tagName === 'VIDEO' ||
        !!el.closest('a') ||
        !!el.closest('button') ||
        !!el.closest('[data-cursor-hover]') ||
        !!el.closest('.exhibition-item');
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);

    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * EASE;
      pos.current.y += (target.current.y - pos.current.y) * EASE;

      const size = hovering.current ? HOVER_SIZE : IDLE_SIZE;
      const opacity = hovering.current ? 0.6 : 1;

      dot.style.transform = `translate(${pos.current.x - size / 2}px, ${pos.current.y - size / 2}px)`;
      dot.style.width = `${size}px`;
      dot.style.height = `${size}px`;
      dot.style.opacity = String(opacity);

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return <div ref={dotRef} className="cursor-dot" aria-hidden="true" />;
}
