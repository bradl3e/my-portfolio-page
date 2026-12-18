# Roadmap

Hier steht, wie das Portfolio entstanden ist: von der ersten Struktur in Figma bis zur veröffentlichten Seite. Allgemeines zum Projekt steht im [README](../README.md), die technischen Entscheidungen in den [Learnings](LEARNINGS.md).

| Phase | Ergebnis | Stand |
|---|---|---|
| [1. Struktur](#1-struktur) | Sitemap | fertig |
| [2. Low-Fidelity](#2-low-fidelity) | Graue Skizzen aller Seiten | fertig |
| [3. Designkonzepte](#3-designkonzepte) | Vier Styleguides im Vergleich | fertig |
| [4. High-Fidelity](#4-high-fidelity) | Fertiges Design für alle Grössen | fertig |
| [5. Umsetzung](#5-umsetzung) | Website auf dem eigenen Computer | fertig |
| [6. Veröffentlichung](#6-veröffentlichung) | Automatische Prüfung und Deployment | fertig |
| [7. Inhalte und Feinschliff](#7-inhalte-und-feinschliff) | Echte Texte, Bilder und Daten | fertig |
| [8. Ausblick](#8-ausblick) | Weiterentwicklung nach der Bewertung | offen |

## 1. Struktur

Am Anfang stand eine Sitemap in Figma mit vier Bereichen: Home, Projekte, Lebenslauf und Kontakt. Unter „Projekte“ lag für jedes Projekt eine Detailseite. Die Idee dahinter war von Anfang an, Projekte wie Musikalben zu zeigen und den Lebenslauf als Zeitstrahl.

## 2. Low-Fidelity

Danach habe ich alle Seiten als graue Skizzen gezeichnet, ohne Farben und Bilder. So ging es zuerst nur darum, was wohin gehört und wie man sich durch die Seite bewegt.

![Low-Fidelity-Skizze der Startseite mit grauem Platzhalter](images/low-fi.jpeg)

## 3. Designkonzepte

Für das Aussehen habe ich vier Styleguides mit eigenen Farben und Schriften erstellt. Jeden habe ich an Startseite, Projekten und Lebenslauf ausprobiert, zum Teil auch mit anderer Anordnung.

![Die Startseite in vier Designs: dunkel mit Bernstein, hellblau, gelb und grün](images/styleguides.jpeg)

*Oben: Nacht & Bernstein, Kobalt Eis. Unten: Sonnengelb & Indigo, Jade.*

Weitergearbeitet habe ich mit **Nacht & Bernstein**, dem dunklen Design mit dem warmen Akzent.

## 4. High-Fidelity

### Erste Version

Zuerst habe ich das gewählte Design auf alle Skizzen übertragen.

![Erste High-Fidelity-Version der Startseite, dunkel mit leerem Platzhalter](images/hi-fi-1.jpeg)

### Restyling

Danach habe ich die Seite nochmals überarbeitet. Dazu kamen der Galaxy-Hintergrund, die Pixel-Art-Szene und die Schrift Iosevka Charon Mono. Aus diesem Stand entstanden die Varianten für Tablet und Handy und ein Styleguide mit allen Farben und Schriftgrössen.

![Überarbeitete High-Fidelity-Version mit Galaxy-Hintergrund und Pixel-Art-Szene](images/hi-fi-2.jpeg)

## 5. Umsetzung

Gebaut und getestet habe ich die Seite zuerst nur auf meinem Computer. Ab der Homepage hatte jeder Schritt einen eigenen Branch und kam über einen Pull Request in den Hauptzweig `main`:

1. Projekt mit Next.js aufsetzen und von JavaScript zu TypeScript wechseln
2. Farben, Schriftgrössen und Schrift aus Figma übernehmen
3. Seiten für den Desktop bauen, noch mit Platzhaltern: Home, Projekte, Lebenslauf, Kontakt
4. Layouts für Tablet und Handy ergänzen
5. Animationen einbauen, vor allem die Fahrt entlang der Linie im Lebenslauf

## 6. Veröffentlichung

Erst als die Seite lokal funktionierte, kam sie auf GitHub Pages. Seither übernehmen zwei Workflows die Arbeit:

- **CI** prüft jeden Pull Request, bevor er auf `main` kommt.
- **CD** baut die Seite und veröffentlicht sie, sobald etwas auf `main` landet.

Mehr dazu steht in den [Learnings, Kapitel 17](LEARNINGS.md#17-deployment-mit-github-actions).

## 7. Inhalte und Feinschliff

Zum Schluss habe ich die Platzhalter durch echte Texte, Projekte und Bilder ersetzt und Daten von GitHub und Spotify eingebunden. Mit den echten Inhalten zeigte sich auch, was im Design noch nicht aufging.

### Warum die Website anders aussieht als das High-Fidelity

Das High-Fidelity war die Vorlage, aber nicht alles davon hat sich im Browser bewährt:

| In Figma | Auf der Website | Warum |
|---|---|---|
| Seite „Kontakt“ mit vier grossen Kacheln | Seite „Über mich“ mit Text und kleinen Kontakten | Viel Platz für vier Links, aber fast nichts über mich |
| Vier Projekte | Sechs Projekte auf zwei Seiten mit Zahlen und Pfeilen | Es kamen Projekte dazu, und die Karten sollten gross genug bleiben |
| Kleine, zum Teil graue und kursive Texte | Grössere, hellere Schrift auf einer dunklen Fläche | Zwischen den Sternen war der Text schlecht lesbar |
| „Zurück zu Alben“ | „Zurück zu den Projekten“ | Die Seite heisst „Projekte“ |
| Nicht vorgesehen | Diagramm der Programmiersprachen und Plattenspieler | Zeigt mehr von mir als Text allein |

## 8. Ausblick

Das Portfolio ist nicht abgeschlossen. Nach der Bewertung in EWEB und WEB DESIGN möchte ich daran weiterarbeiten:

- Rückmeldungen aus beiden Modulen einbauen
- Laufende Projekte nachführen, zum Beispiel Buba Workflow und Sport Management
- Neue Projekte und Stationen ergänzen, damit die Seite für Bewerbungen aktuell bleibt
