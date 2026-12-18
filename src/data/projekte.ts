import type { StaticImageData } from "next/image";
import coverBubaWorkflow from "@/assets/cover-buba-workflow.jpeg";
import coverClearbrief from "@/assets/cover-clearbrief.jpeg";
import coverGeorag from "@/assets/cover-georag.jpeg";
import coverMdConverter from "@/assets/cover-md-converter.jpeg";
import coverPortfolio from "@/assets/cover-portfolio.jpeg";
import coverSportManagement from "@/assets/cover-sport-management.jpeg";

export type Projekt = {
  slug: string; // Teil der URL: /projekte/clearbrief
  nummer: string;
  titel: string;
  rahmen: string;
  cover?: StaticImageData; // ohne Bild wird die Nummer angezeigt
  beschreibung: string[]; // ein Eintrag pro Absatz
  tech: string[];
  link?: string; // fehlt, wenn das Repository privat ist
  kompetenzen: { bereich: string; text: string }[];
};

export const projekte: Projekt[] = [
  {
    slug: "clearbrief",
    nummer: "01",
    titel: "ClearBrief",
    rahmen: "Gruppenprojekt an der BFH, 2026",
    cover: coverClearbrief,
    beschreibung: [
      "ClearBrief hilft beim Delegieren: Man gibt eine Aufgabe ein, ein KI-Coach fragt nach, was fehlt, und schreibt daraus einen klaren Auftrag. Verschickt wird nichts automatisch.",
      "Ich habe an der Oberfläche, an den Prompts und an den automatischen Tests gearbeitet.",
    ],
    tech: ["Python", "Streamlit", "Qwen", "GitHub Actions"],
    kompetenzen: [
      { bereich: "Konzept", text: "Interviews mit möglichen Nutzern als Grundlage für die Funktionen." },
      { bereich: "Umsetzung", text: "Oberfläche mit Streamlit gebaut, Prompts getestet und verglichen." },
      { bereich: "Management", text: "Eigene Aufgaben in Arbeitspakete mit Terminen aufgeteilt." },
      { bereich: "Kommunikation", text: "Den Prototyp in der Abschlusspräsentation vorgeführt." },
    ],
  },
  {
    slug: "portfolio",
    nummer: "02",
    titel: "Portfolio",
    rahmen: "Einzelarbeit an der BFH, 2026",
    cover: coverPortfolio,
    beschreibung: [
      "Diese Website. Zuerst entstand der Prototyp in Figma, danach die Umsetzung für Desktop, Tablet und Handy.",
      "Gelernt habe ich dabei vor allem, wie Next.js und React zusammenarbeiten und wie eine Seite automatisch veröffentlicht wird.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind", "Motion", "Claude Code"],
    link: "https://github.com/bradl3e/my-portfolio-page",
    kompetenzen: [
      { bereich: "Konzept", text: "Design und klickbaren Prototyp in Figma entworfen." },
      { bereich: "Umsetzung", text: "Mit Next.js, Tailwind und Motion gebaut, zusammen mit Claude Code." },
      { bereich: "Management", text: "In Phasen gearbeitet, jede mit eigenem Branch und Pull Request." },
      { bereich: "Kommunikation", text: "Entscheidungen mit Begründung und Quellen festgehalten." },
    ],
  },
  {
    slug: "georag",
    nummer: "03",
    titel: "GeoRAG",
    rahmen: "Gruppenprojekt an der BFH, 2026",
    cover: coverGeorag,
    beschreibung: [
      "Ein Chatbot, der Fragen zur Schweizer Geografie beantwortet. Er sucht passende Stellen aus GeoNames und Wikipedia heraus, und ein lokales Sprachmodell formuliert daraus die Antwort.",
      "In der Dreiergruppe war ich für die Anbindung des Sprachmodells, die Oberfläche und den Bericht zuständig.",
    ],
    tech: ["Python", "Streamlit", "ChromaDB", "Ollama", "Docker"],
    link: "https://github.com/hohldomi/SAI3-2026_group-d",
    kompetenzen: [
      { bereich: "Umsetzung", text: "Sprachmodell angebunden und die App in Docker zum Laufen gebracht." },
      { bereich: "Kommunikation", text: "Den Projektbericht geschrieben." },
    ],
  },
  {
    slug: "md-converter",
    nummer: "04",
    titel: "MD Converter",
    rahmen: "Eigenes Projekt, 2026",
    cover: coverMdConverter,
    beschreibung: [
      "Ein Web-Tool, das PDF-, Word- und PowerPoint-Dateien in Markdown umwandelt und direkt im richtigen Ordner speichert.",
      "Gelernt habe ich, wie Frontend und Backend über eine REST API zusammenarbeiten und was CORS ist.",
    ],
    tech: ["Python", "FastAPI", "MarkItDown", "React", "Vite"],
    kompetenzen: [
      { bereich: "Konzept", text: "Der Dateiname bestimmt, in welchem Ordner die Datei landet." },
      { bereich: "Umsetzung", text: "Backend mit FastAPI, Oberfläche mit React." },
      { bereich: "Kommunikation", text: "Installation und Gelerntes dokumentiert." },
    ],
  },
  {
    slug: "buba-workflow",
    nummer: "05",
    titel: "Buba Workflow",
    rahmen: "Eigenes Projekt, in Arbeit",
    cover: coverBubaWorkflow,
    beschreibung: [
      "Ein Team aus KI-Agenten, das Code schreibt, Texte verfasst und Fragen aus eigenen Dokumenten beantwortet. Ein CEO-Agent zerlegt grosse Aufgaben und verteilt sie.",
      "Ein Dashboard zeigt live, welcher Agent gerade woran arbeitet.",
    ],
    tech: ["Python", "FastAPI", "Next.js", "Supabase", "Claude Code"],
    kompetenzen: [
      { bereich: "Konzept", text: "Rollen für die Agenten und ihre Zusammenarbeit festgelegt." },
      { bereich: "Umsetzung", text: "Backend, Wissensdatenbank und Dashboard verbunden." },
    ],
  },
  {
    slug: "sport-management",
    nummer: "06",
    titel: "Sport Management",
    rahmen: "Eigenes Projekt, in Planung",
    cover: coverSportManagement,
    beschreibung: [
      "Eine App für Amateur-Fussballteams: Trainings und Spiele planen, Daten sammeln und damit Statistiken erstellen sowie die Mannschaftskasse führen.",
      "Das Projekt steht am Anfang. Zuerst kommen Gespräche mit Trainern, danach der erste Code.",
    ],
    tech: ["noch offen"],
    kompetenzen: [
      { bereich: "Konzept", text: "Funktionen der ersten Version beschrieben und priorisiert." },
      { bereich: "Management", text: "Zeitplan aufgestellt und Entscheidungen schriftlich festgehalten." },
    ],
  },
];
