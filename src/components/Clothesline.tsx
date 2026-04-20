import { useEffect, useRef } from 'react';
import { photos as allPhotos } from '../data/photos';

// Drying-photos clothesline.
// Performance rewrite:
// - rAF-throttled scroll handler (no setState per scroll frame)
// - Writes transforms directly to DOM refs (avoids React re-render storms)
// - Each photo has its OWN dedicated scroll chunk so scrolling can't "skip"
// - Taller sticky container so the user genuinely sees every photo develop

const photos = allPhotos.slice(0, 6);
const NUM_PHOTOS = photos.length;

export default function Clothesline() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const clipRefs = useRef<(SVGSVGElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([]);
  const shineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const captionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  // Scroll handler — runs ONCE, reads refs directly, no setState in rAF loop.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let ticking = false;
    let lastProgress = -1;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const progress = total > 0 ? scrolled / total : 0;
      if (Math.abs(progress - lastProgress) < 0.0005) return;
      lastProgress = progress;

      const count = NUM_PHOTOS;
      // Reserve 10% of scroll for the intro/outro, 90% for photos.
      const intro = 0.05;
      const outro = 0.05;
      const photoRange = 1 - intro - outro;
      const perPhoto = photoRange / count;

      for (let i = 0; i < count; i++) {
        const start = intro + i * perPhoto;
        const end = start + perPhoto;
        // 1/3 of a photo slot = develop, 2/3 = stay visible → next one starts
        const local = Math.min(1, Math.max(0, (progress - start) / (perPhoto * 0.6)));

        // Easing (easeOutCubic) for nicer feel
        const eased = 1 - Math.pow(1 - local, 3);

        const scale = 0.12 + eased * 0.88;
        const curl = (1 - eased) * 28;
        const yOffset = (1 - eased) * -26;
        const rotate = (i % 2 === 0 ? -1 : 1) * (1.5 + (1 - eased) * 12);
        const opacity = 0.1 + eased * 0.9;
        const captionOpacity = Math.max(0, (eased - 0.55) / 0.45);

        const card = photoRefs.current[i];
        if (card) {
          card.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${scale}) rotate(${rotate}deg) perspective(700px) rotateX(${curl}deg)`;
          card.style.opacity = String(opacity);
        }

        const clip = clipRefs.current[i];
        if (clip) {
          clip.style.transform = `rotate(${rotate * 0.4}deg) translateY(${yOffset * 0.15}px)`;
        }

        const img = imgRefs.current[i];
        if (img) {
          img.style.filter = `sepia(${0.35 - eased * 0.25}) contrast(${0.75 + eased * 0.3}) saturate(${0.35 + eased * 0.55}) brightness(${0.65 + eased * 0.35})`;
        }

        const overlay = overlayRefs.current[i];
        if (overlay) {
          overlay.style.background = `rgba(26,20,16,${Math.max(0, 0.6 - eased * 0.6)})`;
        }

        const shine = shineRefs.current[i];
        if (shine) {
          shine.style.opacity = String(1 - eased);
        }

        const cap = captionRefs.current[i];
        if (cap) {
          cap.style.opacity = String(captionOpacity);
        }

        const lab = labelRefs.current[i];
        if (lab) {
          lab.style.opacity = String(captionOpacity);
          lab.style.transform = `translateY(${(1 - eased) * 8}px)`;
        }
      }

      // Progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${progress * 100}%`;
      }
      if (progressTextRef.current) {
        progressTextRef.current.textContent = `${Math.round(progress * 100)}% developed`;
      }
      if (counterRef.current) {
        const adjusted = Math.max(0, Math.min(count, (progress - intro) / photoRange * count));
        const current = Math.min(count, Math.ceil(adjusted) || 1);
        counterRef.current.textContent = `${current} of ${count}`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  // Sag values pre-computed (wire is a parabola). Used for positioning only.
  const wireSag = 26;

  return (
    <section
      ref={sectionRef}
      id="drying"
      className="relative bg-cream"
      // Give every photo ~80vh of scroll + intro/outro ⇒ ~550vh total.
      style={{ height: `${100 + NUM_PHOTOS * 75}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden paper-texture">
        {/* Header */}
        <div className="relative z-20 max-w-7xl mx-auto px-6 pt-10 md:pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">
                Plate II·b · The Drying Line
              </div>
              <h2 className="font-display italic text-4xl md:text-6xl mt-3 text-ink leading-none">
                Wet Prints,&nbsp;
                <span className="text-rust">Drying Slowly.</span>
              </h2>
            </div>
            <p className="font-serif italic text-base md:text-lg text-ink/70 max-w-md">
              After fixing and washing, every print lives on this wire for at least twelve hours. Scroll to watch them emerge, one at a time.
            </p>
          </div>
        </div>

        {/* The clothesline */}
        <div className="absolute inset-x-0 top-[46%] -translate-y-1/2 h-[70%]">
          {/* Wire (SVG parabolic sag) */}
          <svg
            className="absolute inset-x-0 top-6 w-full h-14 pointer-events-none z-0"
            viewBox="0 0 1000 50"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="wireG" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#8b6f47" />
                <stop offset="0.5" stopColor="#2b1f15" />
                <stop offset="1" stopColor="#8b6f47" />
              </linearGradient>
            </defs>
            <path
              d={`M 0 6 Q 500 ${6 + wireSag} 1000 6`}
              stroke="url(#wireG)"
              strokeWidth="1.5"
              fill="none"
            />
            <circle cx="5" cy="6" r="5" fill="#2b1f15" />
            <circle cx="995" cy="6" r="5" fill="#2b1f15" />
          </svg>

          {/* Photos */}
          <div className="relative max-w-7xl mx-auto px-6 md:px-8 pt-8 h-full">
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-6 items-start">
              {photos.map((p, i) => {
                const xNorm = (i + 0.5) / NUM_PHOTOS;
                const sag = Math.sin(xNorm * Math.PI) * wireSag * 0.85;
                return (
                  <div
                    key={p.id}
                    className="relative flex flex-col items-center"
                    style={{ transform: `translateY(${sag}px)`, willChange: 'transform' }}
                  >
                    {/* Paperclip */}
                    <svg
                      ref={(el) => { clipRefs.current[i] = el; }}
                      width="24"
                      height="30"
                      viewBox="0 0 26 34"
                      className="relative -mb-1 z-20"
                      style={{ willChange: 'transform' }}
                    >
                      <path
                        d="M 6 2 Q 13 2 13 9 L 13 22 Q 13 28 19 28 Q 25 28 25 22 L 25 10"
                        stroke="#8b6f47"
                        strokeWidth="1.6"
                        fill="none"
                        strokeLinecap="round"
                      />
                      <path d="M 6 2 L 6 28" stroke="#8b6f47" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>

                    {/* Polaroid card */}
                    <div
                      ref={(el) => { photoRefs.current[i] = el; }}
                      className="relative bg-cream p-2 pb-8 shadow-[0_14px_30px_-10px_rgba(26,20,16,0.45)] origin-top"
                      style={{
                        willChange: 'transform, opacity',
                        transformStyle: 'preserve-3d',
                        opacity: 0.1,
                      }}
                    >
                      <div className="aspect-[3/4] w-20 sm:w-24 md:w-32 lg:w-36 overflow-hidden bg-shadow">
                        {p.image_url && (
                          <img
                            ref={(el) => { imgRefs.current[i] = el; }}
                            src={p.image_url}
                            alt={p.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                            style={{ filter: 'sepia(0.35) contrast(0.75) saturate(0.35) brightness(0.65)' }}
                          />
                        )}
                      </div>

                      {/* Developing overlay */}
                      <div
                        ref={(el) => { overlayRefs.current[i] = el; }}
                        className="absolute inset-2 bottom-8 pointer-events-none"
                        style={{
                          background: 'rgba(26,20,16,0.6)',
                          mixBlendMode: 'multiply',
                        }}
                      />

                      {/* Wet shine sweep */}
                      <div
                        ref={(el) => { shineRefs.current[i] = el; }}
                        className="absolute inset-2 bottom-8 pointer-events-none"
                        style={{
                          background: 'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.28) 50%, transparent 70%)',
                          opacity: 1,
                        }}
                      />

                      {/* Caption */}
                      <div
                        ref={(el) => { captionRefs.current[i] = el; }}
                        className="absolute bottom-1 left-2 right-2 font-mono text-[8px] tracking-[0.15em] uppercase text-ink flex justify-between"
                        style={{ opacity: 0 }}
                      >
                        <span className="truncate">{p.title}</span>
                        <span className="text-rust">{p.year}</span>
                      </div>
                    </div>

                    {/* Under-photo label */}
                    <div
                      ref={(el) => { labelRefs.current[i] = el; }}
                      className="mt-3 font-mono text-[9px] tracking-[0.3em] uppercase text-sepia"
                      style={{ opacity: 0 }}
                    >
                      N°{String(p.id).padStart(2, '0')} · {p.location?.split(',')[0]}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Progress footer */}
        <div className="absolute bottom-6 left-0 right-0 z-20 px-6">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div ref={progressTextRef} className="font-mono text-[10px] tracking-[0.4em] uppercase text-sepia">
                0% developed
              </div>
              <div className="hidden md:block w-px h-4 bg-sepia/30" />
              <div ref={counterRef} className="hidden md:block font-mono text-[10px] tracking-[0.4em] uppercase text-ink">
                1 of {NUM_PHOTOS}
              </div>
            </div>
            <div className="flex-1 h-[2px] bg-sepia/25 relative max-w-md rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="absolute left-0 top-0 h-full bg-rust"
                style={{ width: '0%' }}
              />
            </div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-rust">
              ↓ Keep scrolling
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
