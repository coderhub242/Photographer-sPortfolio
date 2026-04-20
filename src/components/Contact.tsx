import { useRef, useState } from 'react';
import { animate } from 'animejs';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const flashRef = useRef<HTMLDivElement>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    if (flashRef.current) {
      animate(flashRef.current, {
        opacity: [0, 1, 0],
        duration: 500,
      } as any);
    }
    // Frontend-only demo: simulate a short delivery delay, then confirm.
    await new Promise((r) => setTimeout(r, 700));
    setStatus('sent');
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="relative py-24 md:py-32 bg-ink text-cream overflow-hidden">
      <div ref={flashRef} className="pointer-events-none absolute inset-0 bg-white opacity-0 z-10" />

      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: "repeating-linear-gradient(45deg, transparent 0 10px, rgba(244,236,216,0.12) 10px 11px)"
        }} />
      </div>

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-gold">Plate VI · Correspondence</div>
          <h2 className="font-display italic text-5xl md:text-7xl mt-4">Write a Letter</h2>
          <p className="font-serif italic text-lg md:text-xl text-cream/70 mt-6 max-w-xl mx-auto">
            Commissions, sittings, editorial, or the simple pleasure of a slow conversation — every letter is answered by hand.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1fr] gap-12 md:gap-16">
          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Your Name</label>
              <input
                required
                value={form.name}
                onChange={e => setForm(f => ({...f, name: e.target.value}))}
                className="w-full mt-2 bg-transparent border-b border-cream/30 focus:border-gold outline-none py-3 font-serif text-xl"
                placeholder="Eleanor Auden"
              />
            </div>
            <div>
              <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Return Address</label>
              <input
                required
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({...f, email: e.target.value}))}
                className="w-full mt-2 bg-transparent border-b border-cream/30 focus:border-gold outline-none py-3 font-serif text-xl"
                placeholder="you@somewhere.co"
              />
            </div>
            <div>
              <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">The Letter</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm(f => ({...f, message: e.target.value}))}
                className="w-full mt-2 bg-transparent border-b border-cream/30 focus:border-gold outline-none py-3 font-serif text-lg resize-none"
                placeholder="Dear Eleanor,"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'sending'}
              className="group inline-flex items-center gap-3 px-8 py-3 bg-gold text-ink font-mono text-xs tracking-[0.3em] uppercase hover:bg-cream disabled:opacity-60"
            >
              <span>{status === 'sending' ? 'Posting…' : status === 'sent' ? 'Sent with love' : 'Post the Letter'}</span>
              <span className="inline-block group-hover:translate-x-1 transition-transform">→</span>
            </button>
            {status === 'sent' && (
              <div className="font-serif italic text-gold">Your letter has been received. A reply is on its way.</div>
            )}
            {status === 'error' && (
              <div className="font-serif italic text-rust">The post failed. Please try again shortly.</div>
            )}
          </form>

          <div className="space-y-8">
            <div className="border border-cream/20 p-8 relative">
              <div className="absolute top-0 right-0 bg-rust text-cream font-mono text-[10px] tracking-[0.3em] uppercase px-3 py-1">Studio</div>
              <h3 className="font-display italic text-3xl mt-4">The Lighthouse Studio</h3>
              <div className="mt-6 space-y-4 font-serif text-cream/80">
                <div className="flex gap-3 items-start">
                  <MapPin className="w-4 h-4 mt-1 text-gold" strokeWidth={1.2}/>
                  <div>12 Promenade Lane<br/>Brighton BN1 3YX, UK</div>
                </div>
                <div className="flex gap-3 items-center">
                  <Mail className="w-4 h-4 text-gold" strokeWidth={1.2}/>
                  <div>eleanor@audenhale.co</div>
                </div>
                <div className="flex gap-3 items-center">
                  <Phone className="w-4 h-4 text-gold" strokeWidth={1.2}/>
                  <div>+44 (0)1273 555 0129</div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-cream/20 font-mono text-[10px] tracking-[0.3em] uppercase text-cream/60">
                <div>Studio Hours · Tues–Sat · 10h–18h</div>
                <div className="mt-1">Darkroom access by appointment</div>
              </div>
            </div>

            <div className="border border-dashed border-cream/30 p-6 ticket-edge">
              <div className="font-mono text-[10px] tracking-[0.3em] uppercase text-gold">Available For</div>
              <ul className="mt-3 font-serif text-lg space-y-1 text-cream/90">
                <li>— Editorial assignments</li>
                <li>— Private portrait sittings</li>
                <li>— Wedding &amp; intimate ceremonies</li>
                <li>— Fine art prints &amp; limited editions</li>
                <li>— Analog photography workshops</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
