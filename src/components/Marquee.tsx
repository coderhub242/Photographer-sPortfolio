export default function Marquee() {
  const words = ['Portraits', '✦', 'Landscapes', '✦', 'Weddings', '✦', 'Editorial', '✦', 'Fine Art', '✦', 'Street', '✦', 'Analog Film', '✦'];
  const items = Array(3).fill(words).flat();
  return (
    <div className="border-y border-ink/80 bg-ink text-cream py-5 overflow-hidden">
      <div className="marquee-inner flex gap-10 whitespace-nowrap">
        {items.map((w, i) => (
          <span key={i} className="font-display italic text-4xl md:text-5xl">{w}</span>
        ))}
        {items.map((w, i) => (
          <span key={`b-${i}`} className="font-display italic text-4xl md:text-5xl">{w}</span>
        ))}
      </div>
    </div>
  );
}
