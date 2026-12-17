import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StationenListe from "@/components/StationenListe";
import StationText from "@/components/StationText";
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

  const textPosition =
    nummer % 2 === 1 ? "right-12 text-right desktop:right-16" : "left-12 desktop:left-16";

  return (
    <main className="relative flex flex-1 flex-col items-center px-5 py-6 sm:px-8 tablet:min-h-[700px] tablet:justify-between tablet:pt-10 tablet:pb-8 desktop:min-h-[768px] desktop:pt-14 desktop:pb-16">
      <header className="text-center">
        <h1 className="text-display">Lebenslauf</h1>
        <p className="text-secondary">Zeitstrahl: Jahre und Stationen (Platzhalter)</p>
      </header>

      {/* Handy: alle Stationen als Liste */}
      <StationenListe />

      {/* Ab Tablet: eine Station auf dem Zeitstrahl. Kreis und Text richten sich nach dem Ankerpunkt */}
      <Zeitstrahl nummer={nummer} anzahl={stationen.length} />
      <section
        className={`absolute left-1/2 hidden w-0 tablet:block ${nummer === 1 ? "top-[34%]" : "top-[64%]"}`}
      >
        <div className="size-10 -translate-1/2 rounded-full border-10 border-accent bg-canvas" />
        <div className={`absolute -top-[91px] w-[304px] lg:w-[420px] ${textPosition}`}>
          <StationText station={station} />
        </div>
      </section>
      <Stepper nummer={nummer} anzahl={stationen.length} />
    </main>
  );
}
