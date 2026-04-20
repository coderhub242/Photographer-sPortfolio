import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import FilmReel3D from './FilmReel3D';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animate(e.target.querySelectorAll('[data-a]'), {
            opacity: [0, 1],
            translateY: [40, 0],
            delay: stagger(120),
            duration: 1000,
          } as any);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const stats = [
    { k: 'Years Behind the Lens', v: '24' },
    { k: 'Rolls of Film Exposed', v: '3,812' },
    { k: 'Prints in the Archive', v: '687' },
    { k: 'Editions Published', v: '4' },
  ];

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32 paper-texture">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-[1.1fr_1fr] gap-12 md:gap-20 items-center">
          <div>
            <div data-a className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">Plate III · The Photographer</div>
            <h2 data-a className="font-display italic text-5xl md:text-7xl mt-4 text-ink leading-none">
              Eleanor<br/>Auden
            </h2>
            <div data-a className="mt-6 w-24 h-px bg-sepia" />
            <p data-a className="font-serif text-xl md:text-2xl text-ink/80 mt-8 italic leading-relaxed">
              “A photograph is a quiet argument with time. I've always preferred to lose.”
            </p>
            <div data-a className="font-serif text-ink/75 text-lg mt-8 leading-relaxed space-y-4">
              <p>
                Eleanor is a fine art and editorial photographer working exclusively on medium and large format film. Her work has appeared in <em>Aperture</em>, <em>The New Yorker</em>, and <em>Monocle</em>, and hangs in the permanent collections of the Tate and the V&amp;A.
              </p>
              <p>
                She lives in a converted lighthouse on the south coast of England, where she maintains a darkroom built from salvaged teak.
              </p>
            </div>
            <div data-a className="mt-10 grid grid-cols-2 gap-6">
              {stats.map(s => (
                <div key={s.k} className="border-l-2 border-rust pl-4">
                  <div className="font-display italic text-4xl text-ink">{s.v}</div>
                  <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-sepia mt-1">{s.k}</div>
                </div>
              ))}
            </div>
          </div>

          <div data-a className="relative">
            <div className="relative aspect-square max-w-md mx-auto">
              <div className="absolute inset-0">
                <FilmReel3D />
              </div>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 stamp text-sepia bg-cream">
                Developed · 2025
              </div>
            </div>
            <div className="mt-16 font-mono text-[10px] tracking-[0.3em] uppercase text-sepia text-center space-y-1">
              <div>Hasselblad 500 C/M · Mamiya 7 · Leica M6</div>
              <div>Ilford HP5 · Kodak Tri-X · Portra 400</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
