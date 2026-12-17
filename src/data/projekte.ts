import type { StaticImageData } from "next/image";
import cover01 from "@/assets/projekt-01.jpeg";
import cover02 from "@/assets/projekt-02.jpeg";

export type Projekt = {
  slug: string; // Teil der URL: /projekte/projekt-01
  nummer: string;
  titel: string;
  cover?: StaticImageData; // ohne Bild wird die Nummer angezeigt
  beschreibung: string[]; // ein Eintrag pro Absatz
  tech: string[];
  link: string;
  kompetenzen: { bereich: string; text: string }[];
};

// TODO: durch echte Inhalte pro Projekt ersetzen
const platzhalter = {
  beschreibung: [
    "Beschreibung in 2–3 Zeilen: Was war das Projekt, was habe ich gelernt.",
    "Design Ideen > 10, Vergleichen. Eigenes Design. + Mobile Ansicht.",
  ],
  tech: ["Next.js", "Tailwind", "Framer Motion"],
  link: "https://github.com/bradl3e/portfolio-page",
  kompetenzen: [
    { bereich: "Konzept", text: "Anforderungen erhoben und Lösungsidee skizziert." },
    { bereich: "Umsetzung", text: "Gestaltung bzw. Code umgesetzt und getestet." },
    { bereich: "Management", text: "Aufgaben und Zeitplan koordiniert." },
    { bereich: "Kommunikation", text: "Ergebnisse präsentiert und Feedback eingeholt." },
  ],
};

export const projekte: Projekt[] = [
  { ...platzhalter, slug: "projekt-01", nummer: "01", titel: "Projekt 01 – Titel", cover: cover01 },
  { ...platzhalter, slug: "projekt-02", nummer: "02", titel: "Projekt 02 – Titel", cover: cover02 },
  { ...platzhalter, slug: "projekt-03", nummer: "03", titel: "Projekt 03 – Titel" },
  { ...platzhalter, slug: "projekt-04", nummer: "04", titel: "Projekt 04 – Titel" },
];
