import Link from "next/link";
import ProjektCover from "@/components/ProjektCover";
import type { Projekt } from "@/data/projekte";

// Karte auf der Projekte-Seite. Beim Hover wächst das Cover in den freien Rand (p-4) hinein.
export default function ProjektKarte({ projekt }: Readonly<{ projekt: Projekt }>) {
  return (
    <Link href={`/projekte/${projekt.slug}`} className="group flex flex-col items-center gap-4">
      <div className="aspect-square w-full p-4">
        <div className="size-full transition-transform group-hover:scale-109">
          <ProjektCover cover={projekt.cover} nummer={projekt.nummer} />
        </div>
      </div>
      <span className="text-center text-label font-medium uppercase transition-colors group-hover:text-accent">
        {projekt.titel}
      </span>
    </Link>
  );
}
