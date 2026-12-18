const rillen = [88, 78, 68, 58, 48];

// Dreht sich, solange Musik läuft. Bei Pause bleibt sie dort stehen, wo sie gerade ist
export default function Schallplatte({ dreht }: Readonly<{ dreht: boolean }>) {
  return (
    <svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={`mx-auto w-full max-w-[220px] motion-safe:animate-spin motion-safe:[animation-duration:4s] ${
        dreht ? "" : "motion-safe:[animation-play-state:paused]"
      }`}
    >
      <circle cx="100" cy="100" r="98" className="fill-canvas stroke-subtle stroke-2" />
      {rillen.map((radius) => (
        <circle key={radius} cx="100" cy="100" r={radius} className="fill-none stroke-subtle" />
      ))}
      {/* Zwei Lichtreflexe, an ihnen sieht man die Drehung */}
      <path d="M100 17a83 83 0 0 1 59 24M100 183a83 83 0 0 1-59-24" className="fill-none stroke-secondary stroke-2" />
      <circle cx="100" cy="100" r="36" className="fill-accent" />
      <text x="100" y="88" textAnchor="middle" className="fill-canvas text-label font-medium">Brad</text>
      <circle cx="100" cy="100" r="5" className="fill-canvas" />
    </svg>
  );
}
