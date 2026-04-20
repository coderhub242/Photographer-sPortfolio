export default function Journal() {
  const entries = [
    {
      date: '14 · Nov · 2025',
      title: 'Notes on the slow frame',
      excerpt: 'A roll of Tri-X lived in my coat pocket for eleven months before I finished it. The photographs inside felt like letters from a person I was slowly becoming.',
      tag: 'Essay',
    },
    {
      date: '02 · Oct · 2025',
      title: 'On printing by lantern',
      excerpt: 'For three weeks the power was out. I made prints by oil lantern and found the grey scale more generous than I had ever known it.',
      tag: 'Darkroom',
    },
    {
      date: '19 · Aug · 2025',
      title: 'Letter from a fishing village',
      excerpt: 'A correspondence from the Orkney Islands, where the light at four in the morning teaches you things the middle of the day never will.',
      tag: 'Letter',
    },
  ];

  return (
    <section id="journal" className="py-24 md:py-32 paper-texture">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-16">
          <div>
            <div className="font-mono text-[10px] tracking-[0.5em] uppercase text-rust">Plate V · Journal</div>
            <h2 className="font-display italic text-5xl md:text-7xl mt-4 text-ink">Field Notes</h2>
          </div>
          <a href="#contact" className="link-underline font-mono text-xs tracking-[0.3em] uppercase text-ink/70">
            Read the Archive →
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {entries.map((e, i) => (
            <article key={i} className="relative group cursor-pointer">
              <div className="bg-cream border border-sepia/30 p-8 h-full transition-all duration-500 group-hover:border-ink group-hover:shadow-[0_20px_40px_-20px_rgba(26,20,16,0.4)] group-hover:-translate-y-1">
                <div className="flex justify-between items-start mb-6">
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-sepia">{e.date}</span>
                  <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-rust border border-rust px-2 py-0.5">{e.tag}</span>
                </div>
                <h3 className="font-display italic text-3xl text-ink leading-tight group-hover:text-rust transition-colors">
                  {e.title}
                </h3>
                <p className="font-serif text-ink/70 text-lg mt-4 leading-relaxed">
                  {e.excerpt}
                </p>
                <div className="mt-6 pt-6 border-t border-sepia/30 flex items-center justify-between font-mono text-[10px] tracking-[0.3em] uppercase">
                  <span className="text-sepia">N°{String(i + 1).padStart(3, '0')}</span>
                  <span className="text-ink group-hover:text-rust transition-colors">Continue reading ↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
