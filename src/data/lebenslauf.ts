export type Station = {
  jahre: string;
  titel: string;
  beschreibung: string;
  stichpunkte: string[];
};

// TODO: durch echte Inhalte pro Station ersetzen
const platzhalter = {
  beschreibung: "Beschreibung in 1–2 Sätzen",
  stichpunkte: ["Stichpunkt 1", "Stichpunkt 2", "Stichpunkt 3"],
};

// Die Reihenfolge bestimmt die Nummer: der erste Eintrag ist /lebenslauf/1
export const stationen: Station[] = [
  { ...platzhalter, jahre: "20XX", titel: "Grundschule [Name]" },
  { ...platzhalter, jahre: "20XX", titel: "Abschluss [Schule]" },
  { ...platzhalter, jahre: "20XX–20XX", titel: "Studium [Fach, Hochschule]" },
  { ...platzhalter, jahre: "20XX–20XX", titel: "Praktika [Firma]" },
  { ...platzhalter, jahre: "20XX–heute", titel: "Berufseinstieg [Firma]" },
];
