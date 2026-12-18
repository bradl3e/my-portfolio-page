import type { Station } from "@/data/lebenslauf";

// Text einer Station, gleich für den Zeitstrahl ab Tablet und die Liste auf dem Handy
export default function StationText({ station }: Readonly<{ station: Station }>) {
  return (
    <div className="textflaeche space-y-2">
      <p className="text-label tracking-normal text-accent">{station.jahre}</p>
      <h2 className="text-title hyphens-auto">{station.titel}</h2>
      <p>{station.beschreibung}</p>
      <ul className="list-inside list-disc space-y-1 text-small">
        {station.stichpunkte.map((stichpunkt) => (
          <li key={stichpunkt}>{stichpunkt}</li>
        ))}
      </ul>
    </div>
  );
}
