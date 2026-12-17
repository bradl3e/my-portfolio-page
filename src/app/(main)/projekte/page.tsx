import type { Metadata } from "next";
import ProjektKarte from "@/components/ProjektKarte";
import { projekte } from "@/data/projekte";

export const metadata: Metadata = { title: "Projekte" };

export default function ProjektePage() {
  return (
    <>
      <h1 className="mb-8 text-display tablet:mb-12 desktop:mb-16">Projekte</h1>
      {/* Zeigt die Maus auf eine Karte, werden die anderen abgedunkelt */}
      <ul className="group/liste grid w-full max-w-[1600px] gap-4 sm:grid-cols-4 sm:portrait:grid-cols-2 tablet:gap-6 desktop:gap-8">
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
