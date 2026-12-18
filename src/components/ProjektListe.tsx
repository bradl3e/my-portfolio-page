"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import Stepper from "@/components/Stepper";

const proSeite = 4;

type ProjektListeProps = Readonly<{ anzahl: number; children: ReactNode }>;

// Im Querformat stehen vier Projekte nebeneinander, zu den übrigen scrollt man seitlich oder mit dem Stepper.
// Im Hochformat stehen die Projekte untereinander.
export default function ProjektListe({ anzahl, children }: ProjektListeProps) {
  const ref = useRef<HTMLUListElement>(null);
  const [nummer, setNummer] = useState(1);
  const reduzierteBewegung = useReducedMotion();
  const seiten = Math.ceil(anzahl / proSeite);

  const { scrollXProgress } = useScroll({ container: ref });
  const weg = useTransform(scrollXProgress, (anteil) => anteil * (seiten - 1));
  useMotionValueEvent(weg, "change", (wert) => setNummer(Math.round(wert) + 1));

  // Von einem Projekt zurück (/projekte#slug): gleich die Seite zeigen, auf der seine Karte liegt
  useLayoutEffect(() => {
    const liste = ref.current!;
    const index = [...liste.children].findIndex((karte) => `#${karte.id}` === location.hash);
    if (index >= proSeite) liste.scrollLeft = Math.floor(index / proSeite) * liste.clientWidth;
  }, []);

  function zeigeSeite(seite: number) {
    ref.current!.scrollTo({
      left: (seite - 1) * ref.current!.clientWidth,
      behavior: reduzierteBewegung ? "auto" : "smooth",
    });
  }

  return (
    <>
      {/* Zeigt die Maus auf eine Karte, werden die anderen abgedunkelt */}
      <ul
        ref={ref}
        className="group/liste grid w-full max-w-[1600px] tablet:landscape:max-w-[min(1600px,170dvh)] gap-(--luecke) [--luecke:16px] sm:portrait:grid-cols-2 sm:landscape:snap-x sm:landscape:auto-cols-[calc((100%-3*var(--luecke))/4)] sm:landscape:grid-flow-col sm:landscape:overflow-x-auto sm:landscape:[scrollbar-width:none] tablet:[--luecke:24px] desktop:[--luecke:32px]"
      >
        {children}
      </ul>
      <Stepper
        label="Seiten der Projektliste"
        schrittName="Seite"
        nummer={nummer}
        anzahl={seiten}
        weg={weg}
        ziel={(seite) => ({ onClick: () => zeigeSeite(seite) })}
        nurPfeile
        className="mt-4 hidden sm:landscape:flex"
      />
    </>
  );
}
