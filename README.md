# Portfolio von Brad

Meine persönliche Website mit Projekten, Lebenslauf und ein paar Dingen über mich.

#### **[Website ansehen](https://bradl3e.github.io/my-portfolio-page/)** 

#### **[Roadmap](docs/ROADMAP.md)** 

#### **[Learnings](docs/LEARNINGS.md)**

## Hintergrund

Das Portfolio soll zeigen, woran ich arbeite und was ich kann, vor allem für zukünftige Bewerbungen.

Entstanden ist es an der Berner Fachhochschule in zwei Modulen gleichzeitig: in **EWEB** und im BFH-diagonal-Modul **WEB DESIGN**. In beiden war ein eigenes Portfolio als Projekt vorgesehen, darum habe ich sie kombiniert. Das Design stammt aus Figma, gebaut habe ich die Seite mit Next.js.

Der aktuelle Stand ist nicht der endgültige. Nach der Bewertung in beiden Modulen baue ich weiter daran, da sich die berufliche Situation jederzeit ändern könnte.

## Was es zu sehen gibt

| Seite | Inhalt |
|---|---|
| **Home** | Kurze Vorstellung |
| **Projekte** | Sechs Projekte, jedes mit eigener Detailseite |
| **Lebenslauf** | Zeitstrahl mit fünf Stationen, auf dem Handy als Liste |
| **Über mich** | Text und Kontakt, ein Diagramm meiner Programmiersprachen und ein Plattenspieler mit meiner Spotify-Playlist |

Die Seite passt sich an Handy, Tablet und Desktop an. Wer im Betriebssystem „Bewegung reduzieren“ eingestellt hat, sieht sie ohne grosse Animationen.

## Technik

| Bereich | Verwendet |
|---|---|
| Grundlage | Next.js (App Router, statischer Export), React, TypeScript |
| Gestaltung | Tailwind CSS |
| Animationen | Motion, View Transitions |
| Daten | GitHub API und D3.js für das Diagramm, Spotify iFrame API für den Plattenspieler |
| Veröffentlichung | GitHub Actions und GitHub Pages |

Was ich dabei erlernt habe, steht in den [Learnings](docs/LEARNINGS.md).

## Aufbau

```text
src/
├── app/          Seiten und Layouts
├── components/   Bausteine, die mehrere Seiten verwenden können
├── lib/          Anbindung von GitHub und Spotify
├── data/         Texte zu Projekten, Lebenslauf und Kontakt
└── assets/       Bilder
docs/             Roadmap und Learnings
.github/          Prüfung und Veröffentlichung
```

## Lokal starten

Gebraucht wird Node.js 26.

```bash
git clone https://github.com/bradl3e/my-portfolio-page.git
cd my-portfolio-page
npm ci
npm run dev
```

Danach läuft die Seite unter http://localhost:3000.

### Token für das Diagramm (optional)

Das Diagramm auf „Über mich“ liest die Programmiersprachen aus meinen GitHub-Projekten. Dafür braucht es ein Fine-grained Token mit der Berechtigung „Metadata: Read-only“.

- **Lokal** steht es in der Datei `.env.local`:
  ```text
  PORTFOLIO_TOKEN=…
  ```
- **Auf GitHub** liegt es als Repository secret mit demselben Namen.

Ohne Token fehlt nur dieser Abschnitt, der Rest funktioniert.

## Veröffentlichung

Jeder Pull Request wird automatisch geprüft: Lint, Build, bekannte Sicherheitslücken und versehentlich eingecheckte Passwörter. Landet die Änderung auf `main`, baut GitHub Actions die Seite und veröffentlicht sie auf GitHub Pages.

## Dokumentation

- **[Roadmap](docs/ROADMAP.md):** der Weg von der ersten Skizze bis zur fertigen Seite und was noch kommt
- **[Learnings](docs/LEARNINGS.md):** Entscheidungen, Fehler und Begründungen mit Quellen

## Einsatz von KI

- Claude Code habe ich beim Programmieren eingesetzt. Es hat mir geholfen, erste von mir verfasste Codeblöcke zu verbessern und zu ergänzen sowie bei der Struktur und der Dokumentation unterstützt.

- Gemini habe ich genutzt, um die Bilder auf der Homepage sowie die Cover-Bilder der Projektseite zu erstellen.

- Inhalte und Entscheidungen stammen von mir.