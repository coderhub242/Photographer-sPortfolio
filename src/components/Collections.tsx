import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import { collections as items } from '../data/photos';

export default function Collections() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target.querySelectorAll('[data-col]'), {
              opacity: [0, 1],
              translateX: [(_: any, i: number) => (i % 2 === 0 ? -60 : 60), 0],
              delay: stagger(150),
              duration: 1100,
              easing: 'out(3)',
            } as any);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section id="collections" className="relative py-24 md:py-32 bg-ink text-cream overflow-hidden">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent 0 48px, rgba(244,236,216,0.08) 48px 49px), repeating-linear-gradient(90deg, transparent 0 48px, rgba(244,236,216,0.08) 48px 49px)',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-8">
          <div>
            <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-gold">
              Plate II · Series
            </div>
            <h2 className="font-display italic text-5xl md:text-7xl mt-4">Collections</h2>
          </div>
          <p className="font-serif italic text-lg md:text-xl text-cream/70 max-w-md">
            Long-form bodies of work, each spanning years of patient observation. Every frame, a quiet argument.
          </p>
        </div>

        <div ref={ref} className="space-y-24">
          {items.map((c, i) => (
            <article
              data-col
              key={c.id}
              className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${
                i % 2 === 1 ? 'md:[direction:rtl]' : ''
              }`}
            >
              <div className="md:[direction:ltr] relative">
                <div className="aspect-[3/4] overflow-hidden bg-shadow relative group">
                  <img
                    src={c.cover_url}
                    alt={c.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    style={{ filter: 'sepia(0.2) contrast(1.1) brightness(0.95)' }}
                  />
                  <div className="absolute inset-0 border-4 border-cream/10" />
                  <div className="absolute top-4 left-4 font-mono text-[10px] tracking-[0.3em] uppercase text-cream bg-ink/60 px-2 py-1">
                    Series N°{String(i + 1).padStart(2, '0')}
                  </div>
                </div>
              </div>
              <div className="md:[direction:ltr]">
                <div className="font-mono text-[11px] tracking-[0.4em] uppercase text-gold">
                  {c.year} · {c.count} Plates
                </div>
                <h3 className="font-display italic text-4xl md:text-6xl mt-3 leading-[1.05]">
                  {c.title}
                </h3>
                <div className="font-serif italic text-gold text-xl mt-2">{c.subtitle}</div>
                <p className="font-serif text-cream/80 text-lg mt-6 leading-relaxed">
                  {c.description}
                </p>
                <a
                  href="#work"
                  className="inline-block mt-8 font-mono text-xs tracking-[0.3em] uppercase border-b border-cream/50 hover:text-gold hover:border-gold pb-1"
                >
                  View the Series →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
