import type { Metadata } from "next";
import ProjektKarte from "@/components/ProjektKarte";
import ProjektListe from "@/components/ProjektListe";
import { projekte } from "@/data/projekte";

export const metadata: Metadata = { title: "Projekte" };

export default function ProjektePage() {
  return (
    <>
      <h1 className="mb-8 text-display">Projekte</h1>
      <ProjektListe anzahl={projekte.length}>
        {projekte.map((projekt) => (
          // Die id ist das Ziel von „Zurück zu den Projekten“, so kommt man wieder bei derselben Karte an
          <li
            key={projekt.slug}
            id={projekt.slug}
            className="nth-[3n+1]:snap-start transition-opacity pointer-fine:group-has-[a:hover]/liste:not-hover:opacity-45"
          >
            <ProjektKarte projekt={projekt} />
          </li>
        ))}
      </ProjektListe>
    </>
  );
}
