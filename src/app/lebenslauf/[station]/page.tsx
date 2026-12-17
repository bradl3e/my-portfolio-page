import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Stepper from "@/components/Stepper";
import Zeitstrahl from "@/components/Zeitstrahl";
import { stationen } from "@/data/lebenslauf";

export const metadata: Metadata = { title: "Lebenslauf" };

// Nur die Stationen aus der Datendatei gibt es als Seite, alles andere ist 404
export const dynamicParams = false;

export function generateStaticParams() {
  return stationen.map((_, index) => ({ station: String(index + 1) }));
}

export default async function StationPage({ params }: PageProps<"/lebenslauf/[station]">) {
  const nummer = Number((await params).station);
  const station = stationen[nummer - 1];
  if (!station) notFound();

  const textPosition = nummer % 2 === 1 ? "right-16 text-right" : "left-16";

  return (
    <main className="relative flex h-dvh min-h-[768px] flex-col items-center justify-between pt-14 pb-16">
      <Zeitstrahl nummer={nummer} anzahl={stationen.length} />

      <header className="text-center">
        <h1 className="text-display">Lebenslauf</h1>
        <p className="text-secondary">Zeitstrahl: Jahre und Stationen (Platzhalter)</p>
      </header>

      {/* Ankerpunkt auf der Linie: Kreis und Text richten sich danach aus */}
      <section className={`absolute left-1/2 w-0 ${nummer === 1 ? "top-[34%]" : "top-[64%]"}`}>
        <div className="size-10 -translate-1/2 rounded-full border-10 border-accent bg-canvas" />
        <div className={`absolute -top-[91px] w-[420px] space-y-2 ${textPosition}`}>
          <p className="text-label tracking-normal text-accent">{station.jahre}</p>
          <h2 className="text-4xl">{station.titel}</h2>
          <p className="text-secondary">{station.beschreibung}</p>
          <ul className="list-inside list-disc space-y-2 text-sm">
            {station.stichpunkte.map((stichpunkt) => (
              <li key={stichpunkt}>{stichpunkt}</li>
            ))}
          </ul>
        </div>
      </section>

      <Stepper nummer={nummer} anzahl={stationen.length} />
    </main>
  );
}
