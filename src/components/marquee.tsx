const PHRASES = [
  "STATION ROAD PYAAZ KACHORI",
  "MI ROAD KULHAD LASSI",
  "JOHARI BAZAAR GHEWAR",
  "CHAURA RASTA JALEBI",
  "C-SCHEME COFFEE ROASTERS",
  "GOPALJI KA RASTA ALOO TIKKI",
];

/** Decorative. The list is repeated so the loop has no visible seam, even on wide screens. */
export function Marquee() {
  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-outline-variant bg-surface-low py-4">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...PHRASES, ...PHRASES, ...PHRASES, ...PHRASES].map((phrase, index) => (
          <span key={index} className="flex items-center gap-8 pr-8 font-mono text-mono-sm whitespace-nowrap">
            {phrase} <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
