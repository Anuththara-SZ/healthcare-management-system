import { useEffect, useRef, useState } from 'react';

/**
 * A small vertical rail fixed to the right edge of the screen. As the page scrolls,
 * a dot travels down it and a label automatically updates to whichever section
 * (by id) is currently closest to the center of the viewport. Hidden on small
 * screens and disabled for users who prefer reduced motion.
 */
export default function ScrollRail({ sections }) {
  const railRef = useRef(null);
  const [top, setTop] = useState(0);
  const [label, setLabel] = useState(sections[0]?.label || '');
  const [visible, setVisible] = useState(false);
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reduced) return undefined;
    let pending = false;

    const frame = () => {
      pending = false;
      const rail = railRef.current;
      if (!rail) return;
      const vh = window.innerHeight;
      const railH = rail.clientHeight;
      const maxScroll = document.documentElement.scrollHeight - vh;
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setTop(progress * railH);

      const center = vh / 2;
      let best = Infinity;
      let current = sections[0]?.label || '';
      sections.forEach(({ id, label: l }) => {
        const el = document.getElementById(id);
        if (!el) return;
        const r = el.getBoundingClientRect();
        const dist = Math.abs(r.top + r.height / 2 - center);
        if (dist < best) { best = dist; current = l; }
      });
      setLabel(current);
      setVisible(window.scrollY > 40 && progress < 0.985);
    };

    const onScroll = () => { if (!pending) { pending = true; requestAnimationFrame(frame); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [sections, reduced]);

  if (reduced) return null;

  return (
    <div
      ref={railRef}
      className={`pointer-events-none fixed right-6 top-24 bottom-24 z-30 hidden w-0.5 xl:block transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div className="absolute inset-0 rounded-full bg-slate-200" />
      <div className="absolute left-0 top-0 w-full rounded-full bg-brand-500 transition-[height] duration-150" style={{ height: top }} />
      <div
        className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-500 shadow-[0_0_0_4px_var(--color-brand-100)] transition-[top] duration-300 ease-out"
        style={{ top }}
      />
      <div
        className="absolute right-4 -translate-y-1/2 whitespace-nowrap rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-700 shadow transition-[top] duration-300 ease-out"
        style={{ top }}
      >
        {label}
      </div>
    </div>
  );
}
