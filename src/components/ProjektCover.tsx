import { ViewTransition } from "react";
import Image from "next/image";
import type { Projekt } from "@/data/projekte";

// Zeigt das Cover-Bild oder, falls es keines gibt, die Projektnummer.
// alt="" weil der Projekttitel immer direkt daneben steht.
// Gleicher Name auf Karte und Detailseite: Beim Wechsel wandert das Cover vom einen Ort zum anderen.
export default function ProjektCover({ cover, nummer }: Readonly<Pick<Projekt, "cover" | "nummer">>) {
  return (
    <ViewTransition name={`cover-${nummer}`} share="cover" default="none">
      {cover ? (
        <Image src={cover} alt="" loading="eager" className="size-full object-cover" />
      ) : (
        <div className="flex size-full items-center justify-center bg-raised text-5xl tracking-tight text-secondary tablet:text-7xl desktop:text-8xl">
          {nummer}
        </div>
      )}
    </ViewTransition>
  );
}
