import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { Aperture, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const logoRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (logoRef.current) {
      animate(logoRef.current, {
        opacity: [0, 1],
        translateY: [-20, 0],
        duration: 1000,
        easing: 'out(3)',
      } as any);
    }
    if (linksRef.current) {
      const items = linksRef.current.querySelectorAll('li');
      animate(items, {
        opacity: [0, 1],
        translateY: [-20, 0],
        delay: stagger(80, { start: 400 }),
        duration: 800,
      } as any);
    }
  }, []);

  const links = [
    { label: 'Work', href: '#work' },
    { label: 'Drying', href: '#drying' },
    { label: 'Collections', href: '#collections' },
    { label: 'Studio', href: '#studio' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/80 backdrop-blur-md border-b border-sepia/30">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div ref={logoRef} className="flex items-center gap-3">
          <Aperture className="w-6 h-6 text-rust" strokeWidth={1.2} />
          <div className="leading-none">
            <div className="font-display text-xl tracking-wide text-ink">Auden & Hale</div>
            <div className="font-mono text-[9px] tracking-[0.4em] text-sepia uppercase">Est. 1967 · Photograph</div>
          </div>
        </div>

        <ul ref={linksRef} className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} className="link-underline font-mono text-xs tracking-[0.3em] uppercase text-ink/80 hover:text-rust">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a href="#contact" className="stamp text-xs text-rust hover:rotate-0 transition-transform">
            Book a Sitting
          </a>
        </div>

        <button className="md:hidden text-ink" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-sepia/30 bg-cream">
          <ul className="px-6 py-4 space-y-3">
            {links.map(l => (
              <li key={l.label}>
                <a href={l.href} onClick={() => setOpen(false)} className="block font-mono text-xs tracking-[0.3em] uppercase text-ink/80">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
