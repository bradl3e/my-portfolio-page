"use client";

import { useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

const proSeite = 4;

type ProjektListeProps = Readonly<{ anzahl: number; children: ReactNode }>;

// Im Querformat stehen vier Projekte nebeneinander, die übrigen erreicht man durch seitliches Scrollen.
// Die Punkte zeigen, wo man ist. Im Hochformat stehen die Projekte untereinander.
export default function ProjektListe({ anzahl, children }: ProjektListeProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [aktiv, setAktiv] = useState(0);
  const reduzierteBewegung = useReducedMotion();
  const seiten = Math.ceil(anzahl / proSeite);

  function handleScroll() {
    const { scrollLeft, scrollWidth, clientWidth } = ref.current!;
    setAktiv(Math.round((scrollLeft / (scrollWidth - clientWidth)) * (seiten - 1)));
  }

  function scrollToSeite(seite: number) {
    ref.current!.scrollTo({
      left: seite * ref.current!.clientWidth,
      behavior: reduzierteBewegung ? "auto" : "smooth",
    });
  }

  return (
    <>
      {/* Zeigt die Maus auf eine Karte, werden die anderen abgedunkelt */}
      <ul
        ref={ref}
        onScroll={handleScroll}
        className="group/liste grid w-full max-w-[1600px] gap-(--luecke) [--luecke:16px] sm:portrait:grid-cols-2 sm:landscape:snap-x sm:landscape:auto-cols-[calc((100%-3*var(--luecke))/4)] sm:landscape:grid-flow-col sm:landscape:overflow-x-auto sm:landscape:[scrollbar-width:none] tablet:[--luecke:24px] desktop:[--luecke:32px]"
      >
        {children}
      </ul>
      <div className="mt-6 hidden gap-1 sm:landscape:flex">
        {Array.from({ length: seiten }, (_, seite) => (
          <button
            key={seite}
            type="button"
            aria-label={`Projekte ab Nummer ${seite * proSeite + 1} zeigen`}
            aria-current={seite === aktiv}
            onClick={() => scrollToSeite(seite)}
            className="group/punkt cursor-pointer p-2"
          >
            <span className="block size-3 rounded-full border border-primary transition-colors group-hover/punkt:bg-accent group-aria-[current=true]/punkt:bg-primary" />
          </button>
        ))}
      </div>
    </>
  );
}
