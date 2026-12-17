import type { Metadata } from "next";
import StationenListe from "@/components/StationenListe";
import { stationen } from "@/data/lebenslauf";

export const metadata: Metadata = { title: "Lebenslauf" };

// Nur die Stationen aus der Datendatei gibt es als Seite, alles andere ist 404
export const dynamicParams = false;

export function generateStaticParams() {
  return stationen.map((_, index) => ({ station: String(index + 1) }));
}

// Handy: alle Stationen als Liste. Ab Tablet übernimmt der Zeitstrahl im Layout
export default function StationPage() {
  return <StationenListe />;
}
