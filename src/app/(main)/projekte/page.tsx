import type { Metadata } from "next";
import ProjektKarte from "@/components/ProjektKarte";
import { projekte } from "@/data/projekte";

export const metadata: Metadata = { title: "Projekte" };

export default function ProjektePage() {
  return (
    <>
      <h1 className="mb-16 text-display">Projekte</h1>
      {/* Zeigt die Maus auf eine Karte, werden die anderen abgedunkelt */}
      <ul className="group/liste grid w-full max-w-[1600px] grid-cols-4 gap-8">
        {projekte.map((projekt) => (
          <li
            key={projekt.slug}
            className="transition-opacity group-has-[a:hover]/liste:not-hover:opacity-45"
          >
            <ProjektKarte projekt={projekt} />
          </li>
        ))}
      </ul>
    </>
  );
}
