import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { photos as allPhotos, type Photo } from '../data/photos';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('All');
  const [selected, setSelected] = useState<Photo | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!headerRef.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            animate(e.target.querySelectorAll('[data-h]'), {
              opacity: [0, 1],
              translateY: [30, 0],
              delay: stagger(100),
              duration: 900,
            } as any);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    io.observe(headerRef.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!gridRef.current) return;
    const items = gridRef.current.querySelectorAll('[data-card]');
    animate(items, {
      opacity: [0, 1],
      translateY: [60, 0],
      rotate: [(_el: any, i: number) => (i % 2 === 0 ? -2 : 2), 0],
      delay: stagger(80),
      duration: 900,
      easing: 'out(3)',
    } as any);
  }, [filter]);

  const cats = ['All', ...Array.from(new Set(allPhotos.map((p) => p.category)))];
  const visible = filter === 'All' ? allPhotos : allPhotos.filter((p) => p.category === filter);

  return (
    <section id="work" className="relative py-24 md:py-32 paper-texture">
      <div className="max-w-7xl mx-auto px-6">
        <div ref={headerRef} className="mb-16 text-center">
          <div data-h className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">
            Plate I · The Archive
          </div>
          <h2 data-h className="font-display italic text-5xl md:text-7xl mt-4 text-ink">
            Selected Works
          </h2>
          <div data-h className="mx-auto mt-6 w-24 h-px bg-sepia" />
          <p data-h className="font-serif italic text-lg md:text-xl text-ink/70 mt-6 max-w-2xl mx-auto">
            A curated selection from the last seven years — each image developed by hand in the darkroom,
            printed on fibre-based silver gelatin paper.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-6 mb-12">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`font-mono text-[10px] tracking-[0.3em] uppercase px-4 py-2 border transition-all ${
                filter === c
                  ? 'bg-ink text-cream border-ink'
                  : 'bg-transparent text-ink/70 border-sepia/40 hover:border-ink hover:text-ink'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {visible.map((p, i) => (
            <button
              data-card
              key={p.id}
              onClick={() => setSelected(p)}
              className={`group text-left block ${i % 3 === 1 ? 'lg:mt-16' : ''} ${i % 3 === 2 ? 'lg:-mt-4' : ''}`}
            >
              <div className="relative bg-cream p-3 pb-16 shadow-[0_8px_30px_-12px_rgba(26,20,16,0.4)] group-hover:shadow-[0_20px_50px_-15px_rgba(26,20,16,0.5)] transition-all duration-500 group-hover:-translate-y-1">
                <div className="aspect-[4/5] overflow-hidden bg-shadow">
                  <img
                    src={p.image_url}
                    alt={p.title}
                    loading="lazy"
                    crossOrigin="anonymous"
                    className="w-full h-full object-cover transition-transform duration-[1400ms] group-hover:scale-105"
                    style={{ filter: 'sepia(0.15) contrast(1.05) saturate(0.9)' }}
                  />
                </div>
                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end font-mono text-[10px] tracking-[0.2em] uppercase">
                  <div>
                    <div className="text-ink font-semibold">{p.title}</div>
                    <div className="text-sepia mt-1">
                      {p.location} · {p.year}
                    </div>
                  </div>
                  <div className="text-rust">N°{String(p.id).padStart(2, '0')}</div>
                </div>
                <div className="absolute top-6 right-6 w-2 h-2 rounded-full bg-rust"></div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 z-[200] bg-ink/95 flex items-center justify-center p-4 md:p-8 cursor-pointer"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-5xl w-full bg-cream p-4 md:p-6 cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-[1fr_300px] gap-6">
              <div className="aspect-[4/5] overflow-hidden bg-shadow">
                <img
                  src={selected.image_url}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                  style={{ filter: 'sepia(0.12) contrast(1.05)' }}
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-rust">
                    Plate N°{String(selected.id).padStart(2, '0')}
                  </div>
                  <h3 className="font-display italic text-3xl md:text-4xl mt-2 text-ink">
                    {selected.title}
                  </h3>
                  <p className="font-serif italic text-ink/70 text-lg mt-4">{selected.caption}</p>
                </div>
                <dl className="mt-8 space-y-2 font-mono text-[11px] tracking-widest uppercase text-ink/80">
                  <div className="flex justify-between border-b border-sepia/30 pb-1">
                    <dt className="text-sepia">Location</dt>
                    <dd>{selected.location}</dd>
                  </div>
                  <div className="flex justify-between border-b border-sepia/30 pb-1">
                    <dt className="text-sepia">Year</dt>
                    <dd>{selected.year}</dd>
                  </div>
                  <div className="flex justify-between border-b border-sepia/30 pb-1">
                    <dt className="text-sepia">Camera</dt>
                    <dd>{selected.camera}</dd>
                  </div>
                  <div className="flex justify-between border-b border-sepia/30 pb-1">
                    <dt className="text-sepia">Film Stock</dt>
                    <dd>{selected.film}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-sepia">Category</dt>
                    <dd>{selected.category}</dd>
                  </div>
                </dl>
                <button
                  onClick={() => setSelected(null)}
                  className="mt-8 font-mono text-xs tracking-[0.3em] uppercase text-ink hover:text-rust self-start"
                >
                  ← Close Archive
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
