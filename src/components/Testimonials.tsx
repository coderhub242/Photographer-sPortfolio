import { useEffect, useRef, useState } from 'react';
import { animate } from 'animejs';
import { testimonials as items } from '../data/photos';

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (items.length === 0) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % items.length), 6000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (!quoteRef.current) return;
    animate(quoteRef.current, {
      opacity: [0, 1],
      translateY: [30, 0],
      duration: 900,
      easing: 'out(3)',
    } as any);
  }, [idx]);

  if (items.length === 0) return null;
  const t = items[idx];

  return (
    <section className="py-24 md:py-32 bg-cream border-y border-sepia/30">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">
          Plate IV · Correspondences
        </div>
        <div className="font-display text-7xl text-rust/30 leading-none mt-6">“</div>
        <div ref={quoteRef} className="-mt-8">
          <p className="font-display italic text-3xl md:text-5xl leading-tight text-ink">
            {t.quote}
          </p>
          <div className="mt-10">
            <div className="w-16 h-px bg-sepia mx-auto" />
            <div className="font-serif italic text-xl text-ink mt-4">— {t.name}</div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-sepia mt-2">
              {t.role} · {t.publication}
            </div>
          </div>
        </div>

        <div className="mt-12 flex justify-center gap-3">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setIdx(i)}
              className={`h-2 transition-all ${i === idx ? 'w-10 bg-rust' : 'w-2 bg-sepia/40'}`}
              aria-label={`Quote ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
