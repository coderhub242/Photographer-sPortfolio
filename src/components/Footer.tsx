import { Aperture, Instagram, Github, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-cream border-t-2 border-ink py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Aperture className="w-5 h-5 text-rust" strokeWidth={1.2} />
              <span className="font-display text-xl text-ink">Auden &amp; Hale</span>
            </div>
            <p className="font-serif italic text-ink/70">A small studio for the patient photograph. Analog since 1997.</p>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-sepia mb-4">Navigate</div>
            <ul className="space-y-2 font-serif text-ink/80">
              <li><a href="#work" className="link-underline">The Archive</a></li>
              <li><a href="#collections" className="link-underline">Collections</a></li>
              <li><a href="#about" className="link-underline">Photographer</a></li>
              <li><a href="#journal" className="link-underline">Field Notes</a></li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-sepia mb-4">Studio</div>
            <ul className="space-y-2 font-serif text-ink/80">
              <li>12 Promenade Lane</li>
              <li>Brighton BN1 3YX</li>
              <li>United Kingdom</li>
              <li className="pt-2 text-rust">eleanor@audenhale.co</li>
            </ul>
          </div>
          <div>
            <div className="font-mono text-[10px] tracking-[0.4em] uppercase text-sepia mb-4">Elsewhere</div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-sepia/40 hover:border-rust hover:text-rust flex items-center justify-center transition-colors"><Instagram className="w-4 h-4" strokeWidth={1.2} /></a>
              <a href="#" className="w-10 h-10 border border-sepia/40 hover:border-rust hover:text-rust flex items-center justify-center transition-colors"><Mail className="w-4 h-4" strokeWidth={1.2} /></a>
              <a href="#" className="w-10 h-10 border border-sepia/40 hover:border-rust hover:text-rust flex items-center justify-center transition-colors"><Github className="w-4 h-4" strokeWidth={1.2} /></a>
            </div>
            <div className="mt-6 stamp text-[10px] text-sepia">Archival · No. 2025</div>
          </div>
        </div>

        <div className="pt-8 border-t border-sepia/30 flex flex-wrap justify-between gap-4 font-mono text-[10px] tracking-[0.3em] uppercase text-sepia">
          <span>© MMXXV Auden &amp; Hale — All rights reserved</span>
          <span>Silver Gelatin · Archival Pigment · Platinum</span>
          <span>Hand printed · Brighton, UK</span>
        </div>
      </div>
    </footer>
  );
}
