import { useEffect, useRef } from 'react';
import { animate, stagger } from 'animejs';
import ThreeScene from './ThreeScene';

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Split title into chars for anime
    if (titleRef.current) {
      const text = titleRef.current.textContent || '';
      titleRef.current.innerHTML = text
        .split('')
        .map(c => c === ' ' ? '<span class="inline-block" style="width:0.3em">&nbsp;</span>' : `<span class="inline-block" style="transform-origin:bottom">${c}</span>`)
        .join('');
      const spans = titleRef.current.querySelectorAll('span');
      animate(spans, {
        opacity: [0, 1],
        translateY: [80, 0],
        rotate: [() => (Math.random() - 0.5) * 30, 0],
        delay: stagger(35, { start: 300 }),
        duration: 1200,
        easing: 'out(4)',
      } as any);
    }

    if (subRef.current) {
      animate(subRef.current.querySelectorAll('[data-fade]'), {
        opacity: [0, 1],
        translateY: [24, 0],
        delay: stagger(150, { start: 1500 }),
        duration: 1000,
      } as any);
    }

    if (sideRef.current) {
      animate(sideRef.current.querySelectorAll('[data-side]'), {
        opacity: [0, 1],
        translateX: [-30, 0],
        delay: stagger(120, { start: 1800 }),
        duration: 1000,
      } as any);
    }
  }, []);

  return (
    <section className="relative min-h-screen pt-20 overflow-hidden">
      {/* 3D scene */}
      <div className="absolute inset-0 z-0">
        <ThreeScene />
      </div>

      {/* Top decorative bar */}
      <div className="absolute top-20 left-0 right-0 z-10 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center font-mono text-[10px] tracking-[0.4em] uppercase text-sepia">
          <span>Vol. VII · No. 23</span>
          <span className="hidden md:inline">Archival Silver Gelatin</span>
          <span>Issue Winter MMXXV</span>
        </div>
      </div>

      {/* Left vertical text */}
      <div ref={sideRef} className="hidden lg:flex absolute left-8 top-1/2 -translate-y-1/2 z-10 flex-col gap-8 text-ink">
        <div data-side className="rotate-180" style={{ writingMode: 'vertical-rl' }}>
          <span className="font-mono text-[10px] tracking-[0.5em] uppercase text-sepia">35mm · Kodak Portra 400</span>
        </div>
        <div data-side className="w-px h-32 bg-sepia/40 mx-auto" />
        <div data-side className="font-mono text-[10px] tracking-[0.3em] text-sepia writing-mode-vertical" style={{ writingMode: 'vertical-rl' }}>
          ƒ/2.8 — 1/125s — ISO 400
        </div>
      </div>

      {/* Right frame numbers */}
      <div className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 z-10">
        <div className="font-mono text-[10px] tracking-[0.3em] text-sepia space-y-4 text-right">
          <div>N° 01</div>
          <div className="w-8 h-px bg-sepia/40 ml-auto" />
          <div>N° 02</div>
          <div className="w-8 h-px bg-sepia/40 ml-auto" />
          <div className="text-rust">▸ N° 03</div>
          <div className="w-8 h-px bg-sepia/40 ml-auto" />
          <div>N° 04</div>
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-20">
        <div className="text-center">
          <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust mb-6">
            ⎯⎯⎯⎯⎯  A Portfolio of Photographs  ⎯⎯⎯⎯⎯
          </div>
          <h1
            ref={titleRef}
            className="font-display italic text-[clamp(3rem,11vw,9rem)] leading-[0.95] text-ink tracking-tight"
          >
            Silver &amp; Light
          </h1>
          <div ref={subRef} className="mt-8 max-w-2xl mx-auto">
            <p data-fade className="font-serif text-xl md:text-2xl text-ink/80 italic leading-relaxed">
              Portraits, landscapes, and fleeting hours — captured on analog film by
              <span className="text-rust"> Eleanor Auden </span>
              from a small darkroom in the coastal town of Brighton.
            </p>
            <div data-fade className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <a href="#work" className="group inline-flex items-center gap-3 px-8 py-3 bg-ink text-cream font-mono text-xs tracking-[0.3em] uppercase hover:bg-rust transition-colors">
                <span>Enter the Archive</span>
                <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="#about" className="link-underline font-mono text-xs tracking-[0.3em] uppercase text-ink/70">
                The Photographer
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom corner dates */}
      <div className="absolute bottom-6 left-0 right-0 z-10 px-6">
        <div className="max-w-7xl mx-auto flex justify-between font-mono text-[10px] tracking-[0.3em] uppercase text-sepia">
          <span>◉ Scroll to Develop</span>
          <span className="hidden md:inline">Brighton, UK · 50.8°N 0.1°W</span>
          <span>2025 ⎯ Portfolio</span>
        </div>
      </div>
    </section>
  );
}
