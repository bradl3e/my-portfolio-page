export type Station = {
  jahre: string;
  titel: string;
  beschreibung: string;
  stichpunkte: string[];
};

// Die Reihenfolge bestimmt die Nummer: der erste Eintrag ist /lebenslauf/1
export const stationen: Station[] = [
  {
    jahre: "2009–2018",
    titel: "Schulzeit in Brig",
    beschreibung: "Primarschule und danach Orientierungsschule im Oberwallis.",
    stichpunkte: [
      "Primarschule, Brig (2009–2015)",
      "Orientierungsschule, Brig-Glis (2015–2018)",
      "Schnupperlehre als Informatiker (2017)",
    ],
  },
  {
    jahre: "2018–2021",
    titel: "Lehre Kaufmann EFZ",
    beschreibung: "Dreijährige Lehre in einem Treuhandbüro.",
    stichpunkte: ["TRAG Treuhand und Revisions AG, Naters", "Berufsfachschule Oberwallis, Brig"],
  },
  {
    jahre: "2021–2022",
    titel: "Berufsmaturität",
    beschreibung: "Ausrichtung Wirtschaft, als Weg an die Fachhochschule.",
    stichpunkte: ["Berufsfachschule Oberwallis, Brig"],
  },
  {
    jahre: "2022–2023",
    titel: "HES-SO Valais-Wallis",
    beschreibung: "Einstieg ins Studium der Wirtschaftsinformatik im Wallis.",
    stichpunkte: ["Studium der Wirtschaftsinformatik"],
  },
  {
    jahre: "2023–heute",
    titel: "Berner Fachhochschule",
    beschreibung: "Bachelor in Wirtschaftsinformatik in Bern.",
    stichpunkte: ["KI-Anwendungen: ClearBrief und GeoRAG", "Webentwicklung: dieses Portfolio"],
  },
];
