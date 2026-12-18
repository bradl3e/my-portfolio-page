# Learnings

Hier halte ich fest, was ich beim Bau meiner Portfolio-Seite gelernt habe und warum ich mich wie entschieden habe. Oft war meine erste Annahme falsch oder nur halb richtig. Deshalb schreibe ich auch auf, was ich zuerst dachte.

Die Kapitel folgen ungefähr der Reihenfolge, in der die Seite entstanden ist. Was das Projekt ist und wie man es startet, steht im [README](../README.md), der Ablauf vom ersten Entwurf bis zur fertigen Seite in der [Roadmap](ROADMAP.md).

## Inhalt

**Grundlagen**

1. [Server und Client Components](#1-server-und-client-components)
2. [TypeScript](#2-typescript)
3. [Ordnerstruktur und Layouts](#3-ordnerstruktur-und-layouts)
4. [Komponenten](#4-komponenten)
5. [Tailwind und Design-Tokens](#5-tailwind-und-design-tokens)
6. [Schrift einbinden](#6-schrift-einbinden)
7. [Bilder und statischer Export](#7-bilder-und-statischer-export)
8. [Titel und Beschreibung der Seite](#8-titel-und-beschreibung-der-seite)

**Die Seiten**

9. [Eine Vorlage für alle Projekte](#9-eine-vorlage-für-alle-projekte)
10. [HTML, das auch ohne Design Sinn ergibt](#10-html-das-auch-ohne-design-sinn-ergibt)
11. [Der Lebenslauf als Zeitstrahl](#11-der-lebenslauf-als-zeitstrahl)
12. [Über mich und 404-Seite](#12-über-mich-und-404-seite)

**Responsive und Bewegung**

13. [Responsive: Handy, Tablet, Desktop](#13-responsive-handy-tablet-desktop)
14. [Motion: der Linie folgen](#14-motion-der-linie-folgen)
15. [Das Cover wächst zur Detailseite](#15-das-cover-wächst-zur-detailseite)
16. [Überblenden und Einblenden](#16-überblenden-und-einblenden)

**Veröffentlichung**

17. [Deployment mit GitHub Actions](#17-deployment-mit-github-actions)

**Inhalte und Daten**

18. [Echte Inhalte](#18-echte-inhalte)
19. [Lesbarkeit](#19-lesbarkeit)
20. [Daten von GitHub](#20-daten-von-github)
21. [Der Plattenspieler](#21-der-plattenspieler)

## 1. Server und Client Components

Weil ich mit Motion (früher Framer Motion) arbeiten will, war meine erste Frage: Rendert Motion anders als der App Router von Next.js? Ich dachte, normale Komponenten werden auf dem Server gerendert und Motion-Komponenten nur im Browser.

Das stimmt so nicht. Auch eine Komponente mit `"use client"` wird zuerst auf dem Server zu HTML gerendert. Danach lädt der Browser das JavaScript dazu und macht sie interaktiv. Das nennt man **Hydration**.

Ich dachte auch, es sei vor allem für den Server langsamer, wenn man viele Komponenten auslagert. Entscheidend ist aber, wie viel JavaScript im Browser landet. Schreibe ich `"use client"` in die `page.tsx`, gehört alles, was sie importiert, zum Client-Teil, auch Text, der sich nie bewegt. Darum kommt `"use client"` nur in kleine Komponenten, die es wirklich brauchen.

Das hat auch Nachteile:

- Es gibt mehr Dateien.
- Eine Server Component kann einer Client Component keine normalen Funktionen als Props übergeben.
- Eine Client Component kann keine Server Component importieren. Sie kann sie aber als `children` bekommen.

Im Projekt beginnen darum nur sechs Dateien mit `"use client"`:

- `Navigation` fragt mit `usePathname()` ab, auf welcher Seite man gerade ist.
- `Header` merkt sich mit `useState`, ob das Menü auf dem Handy offen ist.
- `Zeitstrahl` und `ListenLinie` bewegen sich im Lebenslauf, siehe [Kapitel 14](#14-motion-der-linie-folgen).
- `ProjektListe` weiss, wie weit man gescrollt hat, siehe [Kapitel 18](#18-echte-inhalte).
- `Plattenspieler` reagiert auf die Musik, siehe [Kapitel 21](#21-der-plattenspieler).

Alle Seiten und Layouts selbst sind Server Components.

Quellen: [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components), [usePathname](https://nextjs.org/docs/app/api-reference/functions/use-pathname)

## 2. TypeScript

Motion funktioniert mit JavaScript genauso gut wie mit TypeScript. Ich habe trotzdem gewechselt, solange das Projekt noch fast leer war. Dafür musste ich die Dateien nicht kopieren, sondern nur von `.js` in `.tsx` umbenennen.

Meinen ersten richtigen Typfehler hatte ich im Layout bei `children`. Ohne Typ behandelt TypeScript den Wert als `any`, also „alles erlaubt, keine Prüfung“. Gemeldet wird das erst mit `strict: true` in der `tsconfig.json`. Ich hatte mich gefragt, warum man das normalerweise einschaltet. Genau deshalb: Sonst bleiben solche Stellen unbemerkt.

```tsx
import type { ReactNode } from "react";

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
```

- `children` ist der Inhalt, der in das Layout eingesetzt wird, zum Beispiel die aktuelle Seite.
- `ReactNode` ist der Typ für alles, was React anzeigen kann: JSX, Text, Zahlen, `null` oder Listen davon.
- `Readonly` heisst, dass die Props nicht verändert werden dürfen. In React sind Props sowieso nur zum Lesen da.
- `import type` holt nur den Typ. Beim Build fällt die Zeile weg und landet nicht im Browser.

Quellen: [React: TypeScript](https://react.dev/learn/typescript), [TSConfig: strict](https://www.typescriptlang.org/tsconfig/#strict)

## 3. Ordnerstruktur und Layouts

Ich dachte zuerst, alles im Ordner `app/` werde automatisch zu einer URL. Das passiert aber nur, wenn im Ordner eine `page.tsx` oder `route.ts` liegt. Komponenten dürften also auch in `app/` liegen. Ich habe sie trotzdem in `src/components/`, weil Seiten und Bausteine so klar getrennt sind.

Aus demselben Grund liegen auch die Daten und Bilder nicht in `app/`. Next.js schreibt hier nichts vor. Die Doku nennt mehrere Möglichkeiten und empfiehlt nur, bei einer zu bleiben. Hier ist es diese:

| Ordner | Inhalt |
|---|---|
| `src/app/` | nur Seiten und Layouts, also alles, was mit URLs zu tun hat |
| `src/components/` | Bausteine, die mehrere Seiten verwenden können |
| `src/lib/` | Anbindung von GitHub und Spotify |
| `src/data/` | Texte und Inhalte, ohne Aussehen |
| `src/assets/` | Bilder, die importiert werden |

`lib`, `data` und `assets` sind keine besonderen Namen, man könnte sie auch anders nennen. Bei den Projekten zahlt sich die Trennung aus: Die Übersicht und die Detailseiten brauchen dieselben Daten, darum gehören sie zu keiner der beiden Seiten allein.

Importiert wird mit `@/`, zum Beispiel `@/data/projekte`. Das ist eine Abkürzung für den Ordner `src/` und steht unter `paths` in der `tsconfig.json`. Sonst müsste ich je nach Ordner `../../../data/projekte` schreiben, und beim Verschieben einer Datei wäre der Pfad falsch.

Über den Ordner `(main)` bin ich zuerst gestolpert. Die Klammern machen ihn zu einer **Route Group**: Er sortiert nur und kommt in der URL nicht vor. `app/(main)/page.tsx` ist also weiterhin die Startseite `/`. Der Name ist frei wählbar, nur die Klammern haben eine Bedeutung.

Gebraucht wird er wegen der Navigation. Home, Projekte und Über mich haben sie ab Tablet-Grösse unten, die Projekt-Detailseiten und der Lebenslauf in meinem Figma-Prototyp nicht. Deshalb gibt es mehrere Layouts:

- `app/layout.tsx` gilt für alle Seiten und enthält `<html>`, `<body>` und die Schrift.
- `app/(main)/layout.tsx` gilt nur für die Seiten in diesem Ordner und fügt die Navigation hinzu.
- `app/lebenslauf/layout.tsx` hält den Zeitstrahl zusammen. Warum, steht in [Kapitel 14](#14-motion-der-linie-folgen).

Quellen: [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure), [Import-Alias](https://nextjs.org/docs/app/getting-started/installation#set-up-absolute-imports-and-module-path-aliases), [Route Groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups), [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)

## 4. Komponenten

Eine Komponente ist eine Funktion, die JSX zurückgibt. JSX sieht aus wie HTML, aber `class` heisst `className`, und in `{ }` steht JavaScript. Verwendet wird eine Komponente wie ein HTML-Tag:

```tsx
<Button href="/projekte" variant="outline">Projekte</Button>
```

`href` und `variant` sind Props, also die Eingaben der Komponente. Der Text dazwischen kommt als `children` an. So gibt es den Button nur einmal im Code, obwohl er auf der Seite mehrmals vorkommt.

In der Navigation stehen die vier Links in einer Liste, und `map()` macht aus jedem Eintrag einen Button. Jeder braucht dabei einen eindeutigen `key`, damit React die Einträge auseinanderhalten kann.

Eine eigene Komponente lohnt sich, wenn etwas mehrmals vorkommt oder eine Datei sonst unübersichtlich wird. `ProjektCover` gibt es zum Beispiel, weil die Karte und die Detailseite dasselbe zeigen: das Bild oder, falls keines da ist, die Nummer. Die Regel dafür steht so nur einmal im Code.

Der Button sieht aus wie ein Button, ist aber meistens ein Link, denn er führt zu einer anderen Seite. Darum steckt `Link` von Next.js darin. Ein echtes `<button>` wird er nur, wenn er etwas auf der gleichen Seite auslöst, siehe [Kapitel 18](#18-echte-inhalte). `Link` ist ein erweitertes `<a>`: Es lädt die nächste Seite im Voraus und wechselt, ohne alles neu zu laden. Beginnt die Adresse mit `http`, führt sie auf eine fremde Seite. Dann öffnet der Button einen neuen Tab, damit das Portfolio offen bleibt.

Quellen: [Props](https://react.dev/learn/passing-props-to-a-component), [Listen](https://react.dev/learn/rendering-lists), [Bedingtes Anzeigen](https://react.dev/learn/conditional-rendering), [Link](https://nextjs.org/docs/app/api-reference/components/link)

## 5. Tailwind und Design-Tokens

Bei Tailwind steht fast jede Klasse für eine CSS-Eigenschaft. `flex flex-col` ordnet zum Beispiel Elemente untereinander an, und `p-6` ist ein Innenabstand von 24 px. Bei den Abständen gilt: Zahl mal 4 px.

Die Farben und Schriftgrössen aus meinem Figma-Styleguide stehen in `globals.css` im Block `@theme`. Tailwind macht daraus eigene Klassen:

| In `globals.css` | Klasse im Code |
|---|---|
| `--color-accent` | `text-accent`, `bg-accent` |
| `--text-display` | `text-display` |

Ändert sich eine Farbe, muss ich sie so nur an einer Stelle anpassen. Bei den Schriftgrössen hilft das auch für Handy und Tablet, siehe [Kapitel 13](#13-responsive-handy-tablet-desktop).

Zwei Dinge, auf die man achten muss:

- Tailwind sucht im Code nach ganzen Klassennamen. Etwas Zusammengesetztes wie `bg-${farbe}` findet es nicht. Darum stehen die Klassen in `Button.tsx` ausgeschrieben da.
- Eigene Abstände wie `--spacing-md` verändern auch Klassen wie `max-w-md`. Das steht so nicht in der Doku, sondern kam bei einem Test heraus. Die Abstände aus Figma gibt es in Tailwind aber schon, eigene braucht es also nicht.

Damit die Seite auch bei wenig Inhalt das ganze Fenster füllt, hat der `<body>` die Klasse `min-h-dvh`, also mindestens die Fensterhöhe. Mit `flex-1` nimmt der Inhalt den freien Platz ein, und die Navigation rutscht nach unten. Zuerst stand dort `h-dvh`, also genau die Fensterhöhe. Bei kleinen Fenstern lief der Inhalt dann aber in die Navigation. Mit `min-` wird die Seite in diesem Fall einfach länger. Das Bild auf der Startseite füllt ab Tablet-Grösse die restliche Höhe (`grow basis-0`) und wird kleiner, wenn sie knapp ist (`min-h-0`).

Damit aus den Klassen überhaupt CSS wird, muss Tailwind beim Build mitlaufen. Dafür gibt es die Datei `postcss.config.mjs`. PostCSS ist ein Werkzeug, das CSS mit Plugins verarbeitet, und Tailwind ist hier so ein Plugin. Im Projekt war Tailwind zuerst doppelt eingerichtet, zusätzlich über eine `turbopack`-Regel in der `next.config.mjs`. Ein Test hat gezeigt, dass einer der beiden Wege reicht. Geblieben ist PostCSS, weil es die Next.js-Doku so beschreibt. Ohne beide läuft der Build zwar durch, aber die Klassen haben keine Wirkung.

Für Hover-Effekte reicht oft `hover:` vor der Klasse. Auf der Projekte-Seite soll sich aber das Cover und der Titel verändern, wenn man irgendwo auf die Karte zeigt. Dafür bekommt die Karte die Klasse `group`, und die Elemente darin reagieren mit `group-hover:`:

```tsx
<Link className="group …">
  <div className="group-hover:scale-109 …">…</div>
  <span className="group-hover:text-accent …">…</span>
</Link>
```

`scale` vergrössert das Cover nur optisch. Der Platz im Layout bleibt gleich, darum verschieben sich die anderen Karten nicht. Dass sie dunkler werden, geht auch ohne JavaScript: `group-has-[a:hover]/liste:not-hover:opacity-45` heisst „wenn in der Liste ein Link gehovert wird, aber nicht dieses Element, dann 45 % Deckkraft“. `/liste` ist ein Name für die Gruppe, weil es hier zwei ineinander gibt.

Quellen: [Tailwind in Next.js](https://nextjs.org/docs/app/getting-started/css#tailwind-css), [Theme Variables](https://tailwindcss.com/docs/theme), [Klassen erkennen](https://tailwindcss.com/docs/detecting-classes-in-source-files), [Hover und andere Zustände](https://tailwindcss.com/docs/hover-focus-and-other-states), [Höhe](https://tailwindcss.com/docs/height), [Mindesthöhe](https://tailwindcss.com/docs/min-height)

## 6. Schrift einbinden

`Iosevka_Charon_Mono` sieht aus wie eine fertige Schrift, ist aber eine Funktion. Ich sage ihr, welche Stärken, Stile und Zeichen ich brauche. Next.js lädt die Schrift dann beim Build herunter und liefert sie mit der Seite aus.

Am Anfang habe ich drei Fehler gemacht:

- Der Import kam aus `next/dist/...`. Das sind interne Dateien von Next.js. Richtig ist `next/font/google`.
- Ich habe die Funktion direkt in `className` eingesetzt, statt sie zuerst aufzurufen und `iosevka.variable` zu verwenden.
- Im CSS stand der Name der Schrift. Next.js vergibt intern aber einen eigenen Namen, deshalb muss man auf die Variable verweisen:

```css
@theme inline {
  --font-mono: var(--font-iosevka-charon-mono), monospace;
}
```

WebStorm meldet dabei „Cannot resolve custom property“. Das ist kein echter Fehler: Die Variable entsteht erst beim Build, und das kann der Editor nicht wissen.

Quelle: [Fonts](https://nextjs.org/docs/app/getting-started/fonts)

## 7. Bilder und statischer Export

GitHub Pages liefert nur fertige Dateien aus, dort läuft kein Node.js-Server. Mit `output: "export"` in der `next.config.mjs` erzeugt Next.js deshalb beim Build reines HTML, CSS und JavaScript im Ordner `out/`.

Das hat Folgen:

- Next.js kann Bilder nicht mehr auf dem Server verkleinern. Darum steht `images: { unoptimized: true }` in der Konfiguration.
- `cacheComponents` und `partialPrefetching` mussten raus, weil der Build sonst mit `PPR cannot be enabled in export mode` abbricht.

Auch der Ort der Bilder spielt eine Rolle. Zuerst lagen sie in `public/images/` und hatten einen festen Pfad. Auf GitHub Pages liegt die Seite aber unter `/my-portfolio-page/`, und diesen Teil ergänzt Next.js bei festen Bildpfaden nicht. Die Bilder würden also fehlen. Jetzt liegen sie in `src/assets/` und werden importiert, dann stimmt der Pfad automatisch:

```tsx
import szene from "@/assets/homepage-szene.jpeg";

<Image src={szene} alt="…" loading="eager" />
```

`loading="eager"` lädt das Bild sofort, weil man es beim Öffnen der Seite gleich sieht.

Weil Next.js die Bilder nicht mehr verkleinert, müssen sie schon vorher klein genug sein. Die sechs Projekt-Cover waren zusammen 6,3 MB gross, jedes mit 2048 × 2048 px. Auf der Seite ist ein Cover höchstens 640 px breit. Mit 1200 px bleibt es auch auf hochauflösenden Bildschirmen scharf, und zusammen sind es noch 0,5 MB. JPEG passt gut zu Fotos und Illustrationen. Das ist wichtig für die Ladezeit, weil grosse Bilder den LCP verschlechtern, also die Zeit, bis das grösste Element sichtbar ist.

Quellen: [Static Exports](https://nextjs.org/docs/app/guides/static-exports), [Image](https://nextjs.org/docs/app/api-reference/components/image), [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath), [LCP](https://web.dev/articles/lcp), [Bildformate](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types)

## 8. Titel und Beschreibung der Seite

In der `layout.tsx` steht `export const metadata`, und mir war zuerst nicht klar, wer das überhaupt verwendet. Die Antwort: Next.js selbst. Es sucht in Layouts und Seiten nach genau diesem Namen und baut daraus die Tags im `<head>`.

```tsx
export const metadata: Metadata = {
  title: {
    default: "Brad – Portfolio",
    template: "%s – Brad",
  },
  description: "Portfolio von Brad, …",
};
```

`title` ist der Text im Browser-Tab. `default` gilt, wenn eine Seite keinen eigenen Titel hat. Hat sie einen, zum Beispiel „Projekte“, setzt Next.js ihn bei `%s` ein, und im Tab steht „Projekte – Brad“. Die `description` ist die Kurzbeschreibung für Suchmaschinen.

Das funktioniert nur in Server Components, also nicht in einer Datei mit `"use client"`.

Quellen: [Metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images), [generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

## 9. Eine Vorlage für alle Projekte

Die sechs Projektseiten sehen gleich aus, nur der Inhalt ist anders. Es wäre unpraktisch, dafür sechs Dateien zu pflegen. Deshalb gibt es nur eine: `app/projekte/[slug]/page.tsx`. Die eckigen Klammern stehen für einen Platzhalter in der URL. Bei `/projekte/georag` ist `slug` also `georag`.

Die Inhalte liegen getrennt davon in `src/data/projekte.ts`. Will ich einen Text ändern oder ein Projekt hinzufügen, mache ich das nur dort. Die Karten auf der Übersicht und die Detailseiten passen sich an. Der Typ `Projekt` sorgt dafür, dass ich kein Feld vergesse. Nur `cover?` und `link?` haben ein Fragezeichen und dürfen fehlen, weil nicht jedes Projekt ein Bild oder ein öffentliches Repository hat.

Für sechs Projekte braucht es keine Datenbank, und auf GitHub Pages liefe auch keine. Eine JSON-Datei ginge, aber in einer `.ts`-Datei prüft TypeScript die Inhalte, und die Bilder lassen sich direkt importieren.

In der Seite wird zuerst der Platzhalter aus der URL gelesen und dann das passende Projekt gesucht:

```tsx
const { slug } = await params;
const projekt = projekte.find((projekt) => projekt.slug === slug);
if (!projekt) notFound();
```

`params` ist ein Promise, darum braucht es `await` und eine `async`-Funktion. Den Typ dazu liefert `PageProps<"/projekte/[slug]">`. Next.js erzeugt ihn selbst aus den Ordnern, deshalb muss man ihn nicht importieren. Findet sich kein Projekt, zeigt `notFound()` die 404-Seite.

Weil die Seite als fertige Dateien exportiert wird, muss Next.js schon beim Build wissen, welche Projekte es gibt. Das sagt ihm `generateStaticParams()`. Daraus entsteht für jedes Projekt eine eigene HTML-Datei. Mit `dynamicParams = false` sind alle anderen Adressen eine 404-Seite.

Der Titel im Browser-Tab hängt hier vom Projekt ab. Ein festes `metadata` reicht dafür nicht, deshalb gibt es `generateMetadata()`. Diese Funktion liest ebenfalls den `slug` und gibt den passenden Titel zurück.

Übrigens liegt die Übersicht in `app/(main)/projekte/`, die Detailseiten aber in `app/projekte/`. In der URL sieht man davon nichts. Der Grund ist wieder die Navigation, die es nur auf der Übersicht gibt.

Quellen: [Dynamic Routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes), [generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params), [notFound](https://nextjs.org/docs/app/api-reference/functions/not-found), [PageProps](https://nextjs.org/docs/app/api-reference/file-conventions/page#page-props-helper), [generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)

## 10. HTML, das auch ohne Design Sinn ergibt

Man könnte fast alles mit `<div>` bauen und würde im Browser keinen Unterschied sehen. Screenreader und Suchmaschinen sehen aber nicht das Design, sondern die Elemente. Deshalb steht im Code das Element, das zum Inhalt passt:

- Jede Seite hat genau eine `<h1>`. `<main>` enthält den Hauptinhalt, `<nav>` die Navigation.
- Die Projektkarten sind eine Liste (`<ul>`), weil es eine Reihe gleicher Dinge ist.
- Die Kompetenzbereiche sind eine `<dl>`. Das ist eine Liste aus Begriff (`<dt>`) und Beschreibung (`<dd>`), hier zum Beispiel „Konzept“ und der Satz dazu.

Auch beim `alt`-Text kommt es auf den Inhalt an. Die Szene auf der Startseite hat eine Beschreibung, weil sie etwas über mich zeigt. Die Projekt-Cover haben `alt=""`. Der Titel steht schon direkt daneben, und ein Screenreader würde ihn sonst doppelt vorlesen. Weglassen darf man `alt` trotzdem nicht: Leer heisst „nur Dekoration“.

In der Navigation sieht man die aktive Seite an der hellen Füllung. Damit das auch ohne Farbe klar ist, hat der Link zusätzlich `aria-current="page"`. Aktiv ist ein Button, sobald man im selben Bereich ist. `/projekte/georag` gehört zum Beispiel zu „Projekte“. Dafür wird nur der erste Teil der URL verglichen.

Quellen: [`<dl>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl), [`<nav>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav), [`alt` bei Image](https://nextjs.org/docs/app/api-reference/components/image#alt), [aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current)

## 11. Der Lebenslauf als Zeitstrahl

Der Lebenslauf hat fünf Stationen, durch die man mit „Zurück“ und „Weiter“ geht. Man könnte das mit `useState` auf einer einzigen Seite lösen. Hier hat aber jede Station eine eigene Adresse, zum Beispiel `/lebenslauf/3`. Das hat zwei Vorteile:

- Der Zurück-Knopf des Browsers geht zur vorherigen Station.
- Man kann eine bestimmte Station verlinken.

Am Anfang kam der Lebenslauf so auch ganz ohne `"use client"` aus. Seit der Animation ist der Zeitstrahl eine Client Component, die Adressen sind aber geblieben.

Technisch ist es dasselbe wie bei den Projekten: eine Vorlage `[station]`, und `generateStaticParams()` erzeugt die Seiten. Werte aus der URL sind immer Text, deshalb macht `Number()` daraus eine Zahl. Die Nummer steht nicht in `src/data/lebenslauf.ts`, sie ergibt sich aus der Reihenfolge. Füge ich eine Station ein, stimmt die Nummerierung automatisch.

Die Navigation führt direkt zu `/lebenslauf/1`. Wer nur `/lebenslauf` eintippte, sah zuerst die 404-Seite. Eine Weiterleitung in der `next.config.mjs` braucht einen Server und geht beim statischen Export nicht. Darum gibt es dort eine kleine Seite, die mit `redirect()` zur ersten Station weiterleitet. Das passiert erst im Browser, weil GitHub Pages nur fertige Dateien ausliefert.

### Die Linien

Die Linien sind schmale `<div>` mit Hintergrundfarbe. Ein Bild oder SVG aus Figma hätte eine feste Grösse, die Linien müssen aber bei jedem Fenster bis zum Rand reichen. Darum sind sie mit `absolute` und Prozentwerten platziert. Auch der Kreis sitzt auf diesem Punkt, bei 64 % der Höhe, und der Text richtet sich nach dem Kreis. So bleibt alles zusammen. Die Höhe des Textes gegenüber dem Kreis kommt aus Figma.

Im Design wechseln sich zwei Formen ab: Bei ungeraden Stationen steht der Text links, bei geraden rechts. Das prüft `index % 2 === 0`, also ob beim Teilen durch 2 kein Rest bleibt. Der Index zählt ab 0, Station 1 hat also den Index 0. So muss die Seite nicht in den Daten stehen.

Beim Testen liess sich plötzlich kein Button mehr anklicken, obwohl alles richtig aussah. Der unsichtbare Kasten um die Linien lag über der ganzen Seite und fing die Klicks ab. Darum haben Titel und Stepper `z-10` und liegen so über dem Kasten. Umgekehrt ginge es auch, dann könnte man aber den Text der Station nicht mehr markieren.

Auf schmalen Tablets hat die Seite eine Mindesthöhe von 700 px. Der Text braucht dort mehr Zeilen und würde in niedrigen Fenstern sonst in den Stepper laufen. Dann scrollt man lieber ein wenig.

### Der Stepper

Die Schritte sind eine `<ol>`, weil hier die Reihenfolge zählt. Der aktuelle Schritt hat `aria-current="step"`. Das ist der passende Wert für einen Schritt in einem Ablauf, in der Navigation ist es `"page"`. Weil ein Screenreader sonst nur „3“ vorlesen würde, hat jeder Link ein `aria-label` wie „Station 3“.

Am Anfang gibt es kein „Zurück“ und am Ende kein „Weiter“. Die Buttons bleiben trotzdem sichtbar, damit der Stepper nicht springt. Ein Link kennt aber kein `disabled`, das gibt es nur bei Elementen wie `<button>`. Darum ist `href` beim `Button` jetzt freiwillig: Fehlt es, entsteht ein `<span>` mit `role="link"` und `aria-disabled="true"`. Man kann ihn nicht anklicken, und ein Screenreader erkennt ihn als deaktivierten Link.

Quellen: [redirect](https://nextjs.org/docs/app/api-reference/functions/redirect), [Dynamic Routes](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes), [Was beim Export nicht geht](https://nextjs.org/docs/app/guides/static-exports#unsupported-features), [Position](https://tailwindcss.com/docs/position), [z-index](https://tailwindcss.com/docs/z-index), [ARIA-Varianten](https://tailwindcss.com/docs/hover-focus-and-other-states#aria-states), [`<ol>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol), [aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current), [aria-disabled](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-disabled), [aria-hidden](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-hidden), [aria-label](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-label)

## 12. Über mich und 404-Seite

### Über mich

Im Figma-Prototyp gab es eine reine Kontaktseite mit vier grossen Kacheln. Das war viel Platz für vier Links, und über mich stand fast nichts. Deshalb habe ich daraus „Über mich“ gemacht: oben ein Bild und ein Text, darunter die Kontakte in klein.

Zuerst sollte die Seite wie Home und Projekte genau ins Fenster passen, damit man die Kontakte sofort sieht. Darum hat das Bild keine feste Grösse: Ab Tablet-Grösse ist es einen Viertel so breit wie der Inhalt (`tablet:w-1/4`). Der Titel steht neben dem Bild und nicht darüber, das spart Platz. Als der echte Text länger wurde, habe ich die Kontaktkacheln von 96 auf 56 px Höhe verkleinert. Name und Adresse stehen jetzt nebeneinander statt untereinander.

Später kamen unter den Kontakten noch ein Diagramm ([Kapitel 20](#20-daten-von-github)) und ein Plattenspieler ([Kapitel 21](#21-der-plattenspieler)) dazu. Seither muss man scrollen. Das Wichtigste steht aber weiterhin ganz oben.

Die Adresse ist `/ueber-mich` mit „ue“. Umlaute gehen in einer URL zwar, werden beim Kopieren aber oft zu Zeichen wie `%C3%BC`.

„Kontakt“ ist jetzt ein Abschnitt der Seite. Darum ist es ein `<section>` mit einer `<h2>`, denn die `<h1>` ist schon „Über mich“.

Die Seite liegt im Ordner `(main)`, weil sie die Navigation unten braucht. Die vier Kanäle stehen in `src/data/kontakt.ts`, damit Inhalte und Aussehen wie bei den anderen Seiten getrennt sind.

Eine eigene Komponente für die Kacheln gibt es nicht. Sie kommen nur hier vor, und `map()` sorgt schon dafür, dass der Code nur einmal dasteht. Bei der `ProjektKarte` ist das anders: Dort steckt mehr Aufbau drin, und die Seite wäre ohne sie schwerer zu lesen.

Hier steht ein normales `<a>` und nicht `Link` von Next.js. `Link` ist für Wechsel innerhalb der Website da, weil es die nächste Seite vorausladen kann. Bei LinkedIn oder einer E-Mail-Adresse bringt das nichts.

Die Profile öffnen mit `target="_blank"` in einem neuen Tab. Die E-Mail nicht, denn `mailto:` öffnet das Mailprogramm, und übrig bliebe nur ein leerer Tab. Früher musste man bei `_blank` noch `rel="noopener"` dazuschreiben, damit die fremde Seite keinen Zugriff auf meine bekommt. Heute machen das die Browser von selbst.

### 404-Seite

Gibt es eine Adresse nicht, zeigt Next.js eine eigene, englische Fehlerseite. Mit der Datei `app/not-found.tsx` kann man sie ersetzen. Der Name ist vorgegeben, wie bei `page.tsx` und `layout.tsx`. Liegt sie direkt in `app/`, gilt sie für alle unbekannten Adressen und auch dann, wenn eine Seite `notFound()` aufruft.

Beim Export wird daraus die Datei `404.html`. Genau diesen Namen sucht GitHub Pages, darum muss man dort nichts einstellen.

Die Seite hat nur einen Button zur Startseite. Sie liegt ausserhalb von `(main)` und bekommt deshalb unten keine Navigation. Wer sich verirrt hat, braucht vor allem einen klaren Weg zurück.

Quellen: [Grösse mit `size`](https://tailwindcss.com/docs/width), [Zeichen in URLs](https://developer.mozilla.org/en-US/docs/Glossary/Percent-encoding), [`<section>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section), [Link](https://nextjs.org/docs/app/api-reference/components/link), [`<a>` und `target`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#target), [noopener](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/rel/noopener), [not-found](https://nextjs.org/docs/app/api-reference/file-conventions/not-found), [404 beim Export](https://nextjs.org/docs/app/guides/static-exports#deploying), [404 auf GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-custom-404-page-for-your-github-pages-site)

## 13. Responsive: Handy, Tablet, Desktop

### Zuerst das Handy

Gebaut habe ich zuerst den Desktop. Tailwind denkt aber umgekehrt: Eine Klasse ohne Zusatz gilt für alle Grössen, und ein Zusatz wie `sm:` gilt **ab** einer Breite. `gap-4 desktop:gap-8` heisst also „überall 16 px, auf dem Desktop 32 px“. Das nennt sich Mobile First. Beim Umbau wurden die Werte fürs Handy deshalb zur Grundlage, und die vom Desktop bekamen einen Zusatz.

### Warum die Breite allein nicht reicht

Ein quer gehaltenes Handy ist 844 px breit, ein Tablet im Hochformat 768 px. Nach der Breite wäre das Handy also das grössere Gerät. Es ist aber nur 390 px hoch, und eine Navigation unten würde fast keinen Platz mehr lassen. Darum prüfen eigene Varianten in `globals.css` auch die Höhe:

```css
@custom-variant tablet (@media (width >= 48rem) and (height >= 37.5rem));
```

| Variante | Gilt für | Navigation |
|---|---|---|
| ohne Zusatz | Handy hochkant | oben, hinter einem Menü-Button |
| `phone-landscape:` | Handy quer | oben, direkt sichtbar |
| `tablet:` | ab 768 px Breite und 600 px Höhe | unten |
| `desktop:` | ab 1280 px Breite und 768 px Höhe | unten |

Zuerst galt auch `desktop` schon ab 600 px Höhe. Auf kleinen Laptops bleiben im Browser aber oft nur etwa 650 px übrig, und mit den grossen Desktop-Titeln musste man auf „Projekte“ und im Lebenslauf ein kleines Stück scrollen. Jetzt beginnt `desktop` erst ab 768 px Höhe. Niedrige Laptops bekommen die Tablet-Werte, also kleinere Titel und Abstände. Zusätzlich hängt die Breite der Projektliste von der Fensterhöhe ab (`170dvh`), damit die quadratischen Cover nicht zu hoch werden. So passt beides ohne Scrollen ins Fenster.

Für Dinge, die nur vom Format abhängen, gibt es `portrait:` und `landscape:`. Auf der Projekt-Detailseite steht das Bild im Querformat neben dem Text, im Hochformat darüber.

### Schriftgrössen an einer Stelle

Ein Titel ist auf dem Handy 40 px gross, auf dem Tablet 56 und auf dem Desktop 72. Man könnte das bei jedem Titel dazuschreiben. Hier ändert sich stattdessen der Wert hinter der Klasse:

```css
:root {
  @variant desktop {
    --text-display: 72px;
  }
}
```

Im Code steht überall nur `text-display`. Das klappt, weil Tailwind die Grösse als CSS-Variable ausgibt, und die darf man überschreiben.

### Das Menü auf dem Handy

Der `Header` merkt sich mit `useState`, ob das Menü offen ist. Ein Klick auf den Button ändert den Wert, und React zeichnet den Header neu. Das offene Menü füllt mit `fixed` den ganzen Platz unter der Kopfzeile.

Zuerst war beim Öffnen der ganze Header `fixed`. Im Lebenslauf lag dann der Titel über dem X, und man konnte das Menü nicht mehr schliessen. Das hatte zwei Gründe. Ein Element mit `fixed` braucht keinen Platz mehr, darum rutschte die Seite nach oben. Und der Titel hatte wie der Header `z-10`. Bei gleichem Wert liegt das Element oben, das später im HTML steht. Jetzt ist der Header offen `sticky`, so behält er seinen Platz, und mit `z-20` liegt er immer zuoberst.

Der Header steht im Root-Layout und bleibt beim Seitenwechsel bestehen. Das Menü würde also offen bleiben, wenn man auf einen Link tippt. Darum schliesst es der Klick gleich mit. Für Screenreader sagt `aria-expanded`, ob das Menü offen ist, und der Button heisst je nach Zustand „Menü öffnen“ oder „Menü schliessen“.

Die Links selbst kommen aus derselben `Navigation` wie auf dem Desktop. Sie steht zweimal im Code, einmal oben und einmal unten, und CSS blendet jeweils eine aus. Man könnte die Fenstergrösse auch mit JavaScript abfragen. Beim Export weiss Next.js aber noch nicht, welches Gerät die Seite öffnet. CSS passt von Anfang an, ohne dass etwas springt.

### Der Lebenslauf als Liste

Auf dem Handy wäre der Zeitstrahl mit einer Station pro Seite mühsam. Deshalb zeigt `StationenListe` dort alle fünf Stationen untereinander, und der Stepper fällt weg. Der Text einer Station ist in beiden Fällen gleich, darum hat er eine eigene Komponente: `StationText`.

Quellen: [Media Query für die Höhe](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/height), [dvh](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/length), [position](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/position), [z-index und Stapelreihenfolge](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Positioned_layout/Stacking_context), [Responsive Design](https://tailwindcss.com/docs/responsive-design), [Eigene Varianten](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-variants), [Theme-Variablen](https://tailwindcss.com/docs/theme), [Media Queries](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using), [useState](https://react.dev/reference/react/useState), [Layouts](https://nextjs.org/docs/app/getting-started/layouts-and-pages), [aria-expanded](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-expanded)

## 14. Motion: der Linie folgen

### Was sich bewegt

Im Lebenslauf liegen alle Stationen auf einer grossen Karte, wie Stufen einer Treppe: ein Feld nach rechts, eines nach unten, wieder eines nach rechts. Die weisse Linie verbindet sie. Man sieht immer nur ein Feld, und bei „Weiter“ fährt der Ausschnitt der Linie nach. Der orange Kreis bleibt in der Mitte, die Karte schiebt sich unter ihm durch.

Die Bewegung soll etwas erklären, nämlich dass die Stationen zusammenhängen. Springe ich von 1 auf 4, führt der Weg deshalb über 2 und 3 und nicht quer über die Karte.

### Warum ein eigenes Layout

Vorher stand alles in der `page.tsx`. Wechselt man die Seite, wird ihr Inhalt ersetzt, und der neue weiss nicht, wo der alte war. Ein Layout bleibt dagegen bestehen. Darum liegt der Zeitstrahl jetzt in `app/lebenslauf/layout.tsx`.

Es darf nicht im Ordner `[station]` liegen, denn der steht für jede Station einzeln. Nur ein Layout darüber ist allen gemeinsam. Dort fehlt ihm aber die Nummer, weil ein Layout nur die Parameter bis zu seinem eigenen Ordner bekommt. Der Zeitstrahl holt sie mit `useParams()` aus der URL. Dadurch löst auch der Zurück-Knopf des Browsers die Fahrt aus.

In der `page.tsx` bleiben die erlaubten Adressen, der Titel im Browser-Tab und die Liste fürs Handy. Ganz verzichten kann man auf sie nicht, weil erst eine `page.tsx` die Adresse erzeugt.

### Eine Zahl für alles

`weg` sagt, wo auf der Linie wir gerade sind. 1 ist Station 2, 2 ist Station 3, und 1.5 ist genau dazwischen. Ändert sich die Station, zählt `animate()` diese Zahl weich zum Ziel. `useTransform()` rechnet daraus die Position der Felder, des Kreises und der Markierung im Stepper:

```tsx
const kreisHoehe = useTransform(weg, [start, 0], ["34%", "64%"]);
```

Das heisst: Läuft `weg` vom Start bis 0, geht der Kreis von 34 % auf 64 % der Höhe. Danach bleibt er dort. Station 1 liegt bei -0.4, weil der Kreis zuerst die Linie hinunter bis zur Ecke muss, bevor sich die Karte bewegt.

Man könnte auch jedes Teil einzeln mit `animate={{ x: … }}` bewegen. Dann müsste ich mir aber merken, von welcher Station man kommt, und bei schnellem Klicken würde die Karte schräg abkürzen. Mit einer einzigen Zahl geht das nicht: Jeder Wert von `weg` ist ein Punkt auf der Linie.

`weg` ist ein `useMotionValue()` und kein `useState()`. Bei `useState` würde React die Komponente für jedes einzelne Bild der Animation neu rendern. Ein Motion Value ändert direkt das Element auf der Seite.

Die Dauer hängt von der Strecke ab. Ein Schritt braucht etwa eine Sekunde, der Weg von 1 nach 5 rund zwei. Klickt man während der Fahrt, hält `fahrt.stop()` die alte an, und die neue beginnt dort, wo der Kreis gerade ist.

### `style` ist hier kein Inline-Styling

Eigentlich will ich kein `style` im Code. Motion Values übergibt man aber genau so, zum Beispiel `style={{ x, y }}`. Eine Tailwind-Klasse geht nicht, weil sich der Wert laufend ändert. Alles, was fest ist, steht weiterhin in den Klassen. Damit es dabei bleibt, meldet ESLint jedes `style` auf einem normalen HTML-Element als Fehler (Regel `react/forbid-dom-props`). `motion.div` ist davon nicht betroffen.

### Aufteilung

- `Zeitstrahl` hat `"use client"`, kennt den Weg und startet die Fahrt.
- `ZeitstrahlFeld` ist eine Station mit ihrem Stück Linie. Jedes Feld braucht eigene Werte für `x` und `y`, und Hooks darf man nicht in einer Schleife aufrufen. Darum ist es eine eigene Komponente.
- `ListenLinie` ist die Linie auf dem Handy. Nur dieses kleine Stück braucht `"use client"`, die Liste darum herum nicht.

Die Positionen der Felder rechnet der Code aus der Reihenfolge aus. Kommt eine Station dazu, muss ich nur die Daten ergänzen.

### Kleine Dinge

- **Lücken in der Linie:** Hinter Titel und Stepper soll nichts durchlaufen. Vorher bestand die Linie dort aus zwei Stücken, jetzt würden diese Lücken mitfahren. Stattdessen macht `mask-zeitstrahl` in der `globals.css` die Karte an diesen Stellen durchsichtig. Einfach eine Farbe dahinterlegen ging nicht, weil man sonst den Galaxy-Hintergrund nicht mehr sieht.
- **`overflow-clip`:** schneidet ab, was neben dem Ausschnitt liegt. Bei `overflow-hidden` könnte der Browser den Bereich trotzdem noch verschieben.
- **`inert`:** Die anderen Stationen sind nur ausserhalb des Bildes, nicht weg. Ohne `inert` würde ein Screenreader alle fünf vorlesen.
- **Farbe der Zahlen im Stepper:** Dunkel ist immer die Zahl, über der die orange Markierung gerade liegt, und nicht die, zu der sie unterwegs ist. Sonst wäre die Zielzahl kurz dunkel auf dunkel. `useMotionValueEvent()` meldet dafür jede Änderung von `weg`.

### Auf dem Handy

Dort ist der Lebenslauf eine Liste, also gibt es keine Fahrt. Die Linie wächst aber beim Scrollen nach unten. `useScroll()` sagt, wie weit ein Stück Linie schon im Fenster ist, und `scaleY` streckt es entsprechend. Die Spitze liegt bei 85 % der Fensterhöhe. Zuerst waren es 80 %, aber auf hohen Bildschirmen wie dem iPad mini wurde das letzte Stück nie ganz fertig, weil die Seite vorher zu Ende war.

### Weniger Bewegung

Manchen Leuten wird von grossen Bewegungen schwindlig. Sie können im Betriebssystem „Bewegung reduzieren“ einstellen. `useReducedMotion()` liest das aus, und die Dauer ist dann 0: Die Station wechselt sofort. Auf dem Handy ist die Linie mit `motion-reduce:transform-none!` von Anfang an fertig. Das `!` braucht es, weil Motion den Wert direkt ins Element schreibt und eine normale Klasse dagegen verliert.

Quellen: [Layouts](https://nextjs.org/docs/app/api-reference/file-conventions/layout), [useParams](https://nextjs.org/docs/app/api-reference/functions/use-params), [Motion Values](https://motion.dev/docs/react-motion-value), [useTransform](https://motion.dev/docs/react-use-transform), [animate](https://motion.dev/docs/animate), [useScroll](https://motion.dev/docs/react-use-scroll), [useReducedMotion](https://motion.dev/docs/react-use-reduced-motion), [useEffect](https://react.dev/reference/react/useEffect), [Regeln für Hooks](https://react.dev/reference/rules/rules-of-hooks), [mask-image](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mask-image), [Eigene Klassen mit `@utility`](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities), [overflow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/overflow), [inert](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inert), [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion), [Wichtig-Zeichen in Tailwind](https://tailwindcss.com/docs/styling-with-utility-classes#using-the-important-modifier)

## 15. Das Cover wächst zur Detailseite

Klickt man auf eine Projektkarte, wandert das Cover an seinen Platz auf der Detailseite und wird dabei grösser. „Zurück zu den Projekten“ macht dasselbe rückwärts. So sieht man, dass es dasselbe Projekt ist und nicht einfach eine neue Seite.

### Warum nicht mit Motion

Im Lebenslauf bewegt Motion Elemente, die auf der Seite bleiben. Hier verschwindet die Karte aber mit der alten Seite, und auf der neuen steht ein anderes Element. Dafür gibt es `<ViewTransition>` von React. Der Browser macht ein Bild vom alten und vom neuen Zustand und blendet das eine ins andere über. Das braucht kein zusätzliches Paket und keine Client Component, und die Doku von Next.js beschreibt genau diesen Fall.

### So wenig Code wie möglich

```tsx
<ViewTransition name={`cover-${nummer}`} share="cover" default="none">
```

- `name` verbindet die beiden Cover. Er darf auf einer Seite nur einmal vorkommen, darum steckt die Projektnummer drin.
- `share` gibt der Animation eine Klasse, damit ich sie im CSS ansprechen kann.
- `default="none"` schaltet alle anderen Animationen aus. Sonst würden die Cover bei jedem Seitenwechsel mitblenden.

Die Karte und die Detailseite verwenden beide `ProjektCover`. Deshalb steht der Code nur dort, und die beiden Seiten musste ich nicht ändern. Das klappt auch bei Projekten ohne Bild, dann wandert die Kachel mit der Nummer.

Ohne eigenes CSS dauert der Übergang 250 ms. In der `globals.css` sind es 400 ms, so kann man dem Bild mit den Augen folgen. Den Wert schlägt auch Next.js vor. Während der Animation liegt ein Bild über der ganzen Seite und fängt Klicks ab. `pointer-events: none` lässt sie durch.

### Was nicht animiert

Beim Zurück-Knopf des Browsers wechselt die Seite ohne Animation. Das ist kein Fehler von mir: React lässt sie dort absichtlich weg, weil der Browser beim Zurückgehen die alte Scroll-Position sofort wiederherstellen muss. Im Lebenslauf geht es trotzdem, weil dort Motion animiert und nicht der Browser.

Kennt ein Browser die Technik nicht, wechselt die Seite ebenfalls normal. Es geht also nichts kaputt, nur der Effekt fehlt.

### Weniger Bewegung

React schaltet die Animation nicht von selbst ab, wenn jemand „Bewegung reduzieren“ eingestellt hat. Das macht eine Media Query in der `globals.css`. Beim ersten Versuch lief das Cover trotzdem 400 ms. Der Grund: `.cover` ist genauer als `*`, und im CSS gewinnt die genauere Regel, auch wenn sie weiter oben steht. Darum braucht es dort `!important`.

Quellen: [View Transitions in Next.js](https://nextjs.org/docs/app/guides/view-transitions), [`<ViewTransition>`](https://react.dev/reference/react/ViewTransition), [View Transition API](https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API), [::view-transition-group](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Selectors/::view-transition-group), [Spezifität](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity), [pointer-events](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/pointer-events)

## 16. Überblenden und Einblenden

### Seiten überblenden

Beim Wechsel zwischen zwei Seiten blendet die alte kurz aus und die neue ein. Der Galaxy-Hintergrund und die Navigation bleiben dabei ruhig, weil sie nicht zum Inhalt der Seite gehören.

Auch das macht `<ViewTransition>`. Es kann aber nicht im `layout.tsx` stehen: Ein Layout bleibt beim Wechsel bestehen, also kommt und geht dort nichts. Für den Lebenslauf war das genau richtig, hier ist es das Gegenteil. Next.js hat dafür die Datei `template.tsx`. Sie umschliesst die Seite wie ein Layout, entsteht aber bei jedem Wechsel neu.

```tsx
<ViewTransition default="none" enter="auto" exit="auto">
```

`auto` ist das normale Überblenden des Browsers. `default="none"` schaltet den Rest aus, zum Beispiel wenn sich nur etwas auf der Seite ändert.

Die Datei gibt es zweimal. Ein Template entsteht nur neu, wenn sich der Teil der Adresse direkt unter ihm ändert. Das Template in `app/` merkt, wenn ich von „Projekte“ zum Lebenslauf gehe. Von „Projekte“ zu „Über mich“ bleibe ich aber im Ordner `(main)`, und es merkt nichts. Darum gibt es in `(main)` ein zweites. Es besteht nur aus einer Zeile, die das erste weitergibt, so steht der Code trotzdem nur einmal da.

Für den Lebenslauf ist dieses Verhalten praktisch. Zwischen zwei Stationen bleibt man in `lebenslauf/`, das Template reagiert nicht, und die Fahrt auf der Linie wird nicht überblendet.

### Startseite und Handy-Menü

Auf der Startseite erscheinen Titel, Text und Bild kurz nacheinander. So schaut man zuerst auf den Namen. Im Handy-Menü kommen die Links auf die gleiche Art.

Dafür reicht CSS. Die Animation steht als `--animate-erscheinen` bei den Design-Tokens, und Tailwind macht daraus die Klasse `animate-erscheinen`. Mit Motion müsste die Startseite auf JavaScript warten, bis sie etwas zeigt. Und für eine einmalige Bewegung ohne Klick lohnt sich keine Client Component.

In den `@keyframes` steht nur `from`, also unsichtbar und 16 px tiefer. Das Ende muss ich nicht angeben, der Browser nimmt dann das normale Aussehen. `backwards` sorgt dafür, dass Text und Bild schon während der Wartezeit unsichtbar sind. Sonst wären sie kurz da, würden verschwinden und dann einblenden.

Die Wartezeit kommt aus `[animation-delay:150ms]`. Die Tailwind-Klasse `delay-150` sieht passend aus, gilt aber nur für `transition`. Beim ersten Versuch erschien trotzdem alles gleichzeitig: `animation` ist eine Kurzform und setzt auch die Verzögerung, nämlich auf 0. Weil `motion-safe:animate-erscheinen` im fertigen CSS weiter unten stand, gewann die 0. Mit `motion-safe:` vor beiden Klassen stimmt die Reihenfolge.

Im Menü blenden nur die Links ein, nicht der dunkle Hintergrund. Sonst würde man kurz die Seite durch das halb durchsichtige Menü sehen. Die Variante `*:` gibt die Animation an das Element im Menü weiter, darum braucht es kein zusätzliches `<div>`.

`motion-safe:` bedeutet, dass die Klasse nur gilt, wenn niemand „Bewegung reduzieren“ eingestellt hat. Das Überblenden der Seiten schaltet dann die Media Query aus [Kapitel 15](#15-das-cover-wächst-zur-detailseite) ab.

### Was ich weggelassen habe

Bewegte Sterne, Schreibmaschinen-Text und Maus-Effekte. Sie erklären nichts, laufen ständig und lenken vom Inhalt ab.

Quellen: [Variante `*:`](https://tailwindcss.com/docs/hover-focus-and-other-states#styling-direct-children), [template.js](https://nextjs.org/docs/app/api-reference/file-conventions/template), [`<ViewTransition>`](https://react.dev/reference/react/ViewTransition), [Eigene Animationen in Tailwind](https://tailwindcss.com/docs/animation#customizing-your-theme), [transition-delay](https://tailwindcss.com/docs/transition-delay), [motion-safe](https://tailwindcss.com/docs/hover-focus-and-other-states#prefers-reduced-motion), [@keyframes](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@keyframes), [animation-fill-mode](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-fill-mode), [animation-delay](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-delay), [animation](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation)

## 17. Deployment mit GitHub Actions

### Online, aber nicht meine Seite

Nachdem ich GitHub Pages eingeschaltet hatte, war unter der Adresse etwas zu sehen: mein README. Standardmässig veröffentlicht GitHub Pages die Dateien aus dem Branch so, wie sie dort liegen. Die fertige Seite entsteht aber erst beim Build im Ordner `out/`, und der ist nicht im Repository. In den Einstellungen muss deshalb unter „Pages“ bei „Source“ **GitHub Actions** stehen. Dann veröffentlicht GitHub das, was mein Workflow baut.

### Zwei Workflows

| Datei | Wann | Was |
|---|---|---|
| `ci.yml` | bei jedem Pull Request und auf `main` | prüft: Lint, Build, Sicherheitslücken, versehentlich eingecheckte Passwörter |
| `deploy.yml` | nur wenn etwas auf `main` landet | baut die Seite und veröffentlicht sie |

Getrennt sind sie, weil ein Pull Request geprüft, aber noch nicht veröffentlicht werden soll. Zuerst lief die Prüfung bei jedem Push und bei jedem Pull Request. Bei einem offenen Pull Request wäre sie also doppelt gelaufen.

`deploy.yml` hat zwei Jobs. `build` erzeugt die Dateien, `deploy` stellt sie online, und `needs: build` sorgt für die Reihenfolge. Geht der Build schief, bleibt die alte Seite online. Unter `permissions` stehen nur die Rechte, die der Workflow wirklich braucht.

Die Versionen wie `@v7` gehören zu den fertigen Bausteinen von GitHub. Node.js 26 ist die aktuelle LTS-Version, also die mit langer Unterstützung, und dieselbe wie auf meinem Computer.

### Ubuntu, Windows oder Mac?

`runs-on: ubuntu-latest` hat nichts mit meinem Computer zu tun. GitHub startet für jeden Lauf eine frische virtuelle Maschine mit Ubuntu, und dort wird gebaut. Ob jemand im Team Windows, Mac oder Linux benutzt, spielt keine Rolle. Man nimmt fast immer Ubuntu, und die fertige Seite ist auf jedem System gleich.

Genau darum ist ein gemeinsamer Build nützlich. Windows unterscheidet bei Dateinamen normalerweise nicht zwischen Gross- und Kleinschreibung, Linux schon. Ein Import von `@/components/button` statt `Button` kann auf Windows funktionieren und fällt erst hier auf.

Damit alle dasselbe installieren, ist die `package-lock.json` im Repository. `npm ci` installiert genau die Versionen, die dort stehen, und bricht ab, wenn sie nicht zur `package.json` passt. `npm install` könnte die Datei dagegen ändern. Pakete wie Tailwind haben für jedes System eine eigene Version. In der `package-lock.json` stehen alle, und npm nimmt die passende.

Mehrere Systeme testet man nur, wenn das Programm selbst auf ihnen laufen muss, zum Beispiel bei einer Desktop-App.

### Die Seite liegt in einem Unterordner

Meine Adresse ist `bradl3e.github.io/my-portfolio-page/`. Ohne Einstellung sucht Next.js CSS, Bilder und Seiten aber direkt unter `bradl3e.github.io/` und findet nichts. `basePath` setzt den Unterordner vor alle Links und Dateien.

Fest eintragen wollte ich ihn nicht, sonst müsste ich auch lokal immer `localhost:3000/my-portfolio-page` öffnen. `configure-pages` kennt die Adresse und gibt sie als `PAGES_BASE_PATH` an den Build weiter. So macht es auch die offizielle Vorlage von Next.js. Lokal gibt es die Variable nicht, und alles bleibt wie vorher.

`trailingSlash: true` ändert, wie die Dateien heissen. Vorher gab es die Datei `projekte.html` und daneben den Ordner `projekte/` mit den Detailseiten. Ob ein Server bei `/projekte` die Datei oder den Ordner nimmt, ist nicht überall gleich. Jetzt gibt es nur noch den Ordner mit einer `index.html`, und das versteht jeder Webserver.

Quellen: [Quelle für GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Eigene Workflows für Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages), [Workflow-Syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax), [Runner von GitHub](https://docs.github.com/en/actions/reference/runners/github-hosted-runners), [Vorlage von Next.js](https://github.com/nextjs/deploy-github-pages), [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath), [trailingSlash](https://nextjs.org/docs/app/api-reference/config/next-config-js/trailingSlash), [npm ci](https://docs.npmjs.com/cli/commands/npm-ci), [npm audit](https://docs.npmjs.com/cli/commands/npm-audit), [Node.js-Versionen](https://nodejs.org/en/about/previous-releases), [gitleaks](https://github.com/gitleaks/gitleaks-action), [forbid-dom-props](https://github.com/jsx-eslint/eslint-plugin-react/blob/master/docs/rules/forbid-dom-props.md)

## 18. Echte Inhalte

### Sechs Projekte statt vier

Geplant waren vier Projekte nebeneinander, jetzt sind es sechs. Kleinere Karten hätte man kaum noch erkannt, und mit einer zweiten Reihe hätte die Seite nicht mehr ins Fenster gepasst. Darum scrollt man die Liste seitlich.

Zuerst zeigten zwei Punkte, dass es weitergeht. Auf dem Desktop war das aber nicht klar genug, denn mit einer normalen Maus kann man kaum seitlich scrollen, und Punkte sehen nicht aus wie etwas zum Anklicken. Jetzt stehen dort die Zahlen 1 und 2 mit einem Pfeil links und rechts.

Genau so ein Element gab es schon: den `Stepper` im Lebenslauf. Statt ihn zu kopieren, habe ich ihn allgemeiner gemacht. Was er bei einem Klick tun soll, bekommt er mit dem Prop `ziel`. Im Lebenslauf ist das ein Link auf eine andere Seite, bei den Projekten eine Funktion, die die Liste verschiebt. Darum kann auch `Button` jetzt beides sein: Mit `href` wird er zu einem Link, mit `onClick` zu einem echten `<button>`. Ein Link führt irgendwohin, ein Button macht etwas auf der Seite, und Screenreader sagen das auch so an.

Das Scrollen macht der Browser selbst. Mit `grid-flow-col` legt das Grid neue Karten nach rechts statt nach unten, und `snap-x` lässt die Liste an einer Karte einrasten. `useScroll()` von Motion sagt, wie weit gescrollt ist. Daraus entsteht derselbe Wert `weg` wie im Lebenslauf, und die Markierung gleitet beim Scrollen mit.

`ProjektListe` ist eine eigene Komponente, weil nur sie `"use client"` braucht. Die Karten selbst bekommt sie als `children`, sie bleiben also Server Components.

Seitlich gescrollt wird nur im Querformat. Auf dem Handy und auf dem Tablet im Hochformat stehen die Projekte untereinander, weil man dort sowieso nach unten wischt.

### Zurück zur richtigen Karte

Öffnet man Projekt 5 und geht zurück, wäre die Liste wieder ganz am Anfang. Darum hat jede Karte eine `id`, und der Zurück-Button führt zum Beispiel zu `/projekte#buba-workflow`. Der Browser scrollt dann von selbst zu dieser Karte, aber nur so weit wie nötig. Damit blieb die Liste zwischen Seite 1 und 2 stehen. `ProjektListe` springt deshalb beim Öffnen gleich auf die ganze Seite. Das passiert in `useLayoutEffect`, also bevor der Browser etwas zeichnet. Mit `useEffect` würde man kurz die falsche Seite sehen.

### Die Projektbilder

Zuerst hatten nur drei Projekte ein Bild, und jedes sah anders aus, eines war zum Beispiel ein Screenshot. Nebeneinander passte das nicht zusammen. Jetzt sind alle sechs mit Gemini erzeugt, im Pixel-Art-Stil der Startseite und in den Farben der Seite. Damit sie einheitlich werden, habe ich zuerst nur den Stil beschrieben und danach jedes Motiv einzeln. Text im Bild habe ich ausgeschlossen, weil KI-Bilder oft Schreibfehler enthalten. Der leere Rand ist bei allen gleich stark zugeschnitten, so sind die Motive auch auf kleinen Karten erkennbar.

### Private Repositories

Ein Link auf ein privates Repository zeigt allen anderen eine 404-Seite. Darum fehlt `link` bei diesen Projekten, und der Button ist deaktiviert und sagt, warum. Das ging ohne neuen Code, weil `Button` ohne `href` schon vom Stepper her deaktiviert ist.

### Was nicht auf die Seite gehört

Im Lebenslauf für Bewerbungen stehen Telefonnummer, Geburtsdatum und eine Referenz mit Namen. Auf einer öffentlichen Website haben sie nichts verloren, vor allem die Daten anderer Leute nicht. Auch mein Foto musste ich vorbereiten: Es kam im Format HEIC vom iPhone, das die meisten Browser nicht anzeigen. Jetzt ist es ein JPEG mit 900 × 900 px. Dabei habe ich auch die versteckten Angaben entfernt, denn Handyfotos können den Aufnahmeort enthalten.

### Das Next.js-Logo

Das kleine Bild im Browser-Tab war noch das von Next.js. Liegt eine Datei `icon.svg` direkt in `app/`, verwendet Next.js automatisch diese. Ich habe den orangen Kreis aus dem Zeitstrahl genommen. Als SVG bleibt er in jeder Grösse scharf. Das Logo am Rand erscheint nur beim Entwickeln, `devIndicators: false` schaltet es ab.

Quellen: [`<button>` und `<a>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#onclick_events), [scrollTo](https://developer.mozilla.org/en-US/docs/Web/API/Element/scrollTo), [useScroll](https://motion.dev/docs/react-use-scroll), [useMotionValueEvent](https://motion.dev/docs/react-use-motion-value-event), [useLayoutEffect](https://react.dev/reference/react/useLayoutEffect), [grid-auto-flow](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/grid-auto-flow), [Scroll Snap](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll_snap), [scrollbar-width](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/scrollbar-width), [useRef](https://react.dev/reference/react/useRef), [id](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/id), [Server Components als children](https://nextjs.org/docs/app/getting-started/server-and-client-components), [Bildformate](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types), [App Icons](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons), [devIndicators](https://nextjs.org/docs/app/api-reference/config/next-config-js/devIndicators)

## 19. Lesbarkeit

Die langen Texte bei den Projekten, im Lebenslauf und bei „Über mich“ waren anstrengend zu lesen. Mein erster Gedanke war, dass die Schriftfarbe falsch ist. Der Kontrast war aber gut: Grauer Text hatte mindestens 6:1, empfohlen sind 4.5:1. Es lag an drei anderen Dingen.

**Die Sterne.** Sie lagen mitten im Text und sahen aus wie Punkte oder Kommas. Darum liegt hinter längeren Texten jetzt eine dunkle Fläche, die den Hintergrund zu 88 % abdeckt. Der Galaxy-Hintergrund bleibt rundherum sichtbar. Die Fläche heisst `textflaeche` und steht als `@utility` in der `globals.css`, weil mehrere Stellen sie brauchen.

**Die Grösse.** Im Figma-Design waren kleine Texte 13 und 14 px gross, einzelne sogar 12 px. Iosevka ist eine schmale Schrift und wirkt dadurch noch kleiner. Normaler Text ist jetzt 18 px gross, kleiner mindestens 15 px. Weil die Grössen als Tokens an einer Stelle stehen, musste ich dafür kaum Klassen ändern.

**Grau und kursiv.** Das passt zu einem einzelnen Satz, aber nicht zu ganzen Absätzen. Längere Texte sind jetzt hell und gerade. Das gilt auch für den Satz auf der Startseite. Grau bleibt für Nebensachen wie den Untertitel im Lebenslauf.

Grösserer Text braucht mehr Platz. Damit die Seiten trotzdem möglichst ins Fenster passen, sind dafür einige Abstände kleiner geworden.

Zwei Fehler habe ich erst später bemerkt, weil ich nur die üblichen Fenstergrössen angeschaut hatte. Dazwischen lief die E-Mail-Adresse aus ihrer Kachel, und in der letzten Station verschwand eine Zeile hinter der Navigation. Die vier Kontakte stehen jetzt erst ab Desktop nebeneinander, vorher zwei mal zwei. Der Text der Stationen sitzt auf schmalen Fenstern etwas höher. Daraus habe ich gelernt, auch die Grössen dazwischen zu testen und nicht nur typische Geräte.

Quellen: [Kontrast nach WCAG](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Perceivable/Color_contrast), [`@utility`](https://tailwindcss.com/docs/adding-custom-styles#adding-custom-utilities), [`--alpha()`](https://tailwindcss.com/docs/functions-and-directives), [Theme-Variablen](https://tailwindcss.com/docs/theme), [Responsive Design](https://tailwindcss.com/docs/responsive-design)

## 20. Daten von GitHub

Auf „Über mich“ zeigt ein Diagramm, in wie vielen meiner GitHub-Projekte welche Sprache vorkommt. Diese Zahlen schreibe ich nicht selbst auf, sie kommen von der GitHub API.

### Wann die Daten geladen werden

Die Seite wird als fertige Dateien auf GitHub Pages abgelegt. Darum fragt `lib/github.ts` schon beim Build nach und nicht erst im Browser. Das hat drei Vorteile: Besucher müssen nicht auf eine Antwort warten, GitHub bekommt nicht bei jedem Besuch Anfragen, und das Token bleibt geheim. Der Nachteil ist, dass sich die Zahlen erst beim nächsten Deployment ändern. Für so ein Diagramm reicht das.

`"force-cache"` sagt Next.js, dass es Antworten behalten soll. Lokal wird GitHub so nicht bei jedem Neuladen gefragt. Beim Deployment beginnt der Build ohne diesen Speicher und holt alles frisch.

### Das Token

Fast alle meine Repositories sind privat, ohne Anmeldung sieht man sie nicht. Dafür gibt es ein Token, das nur Metadaten lesen darf. Mit ihm könnte also niemand meinen Code öffnen. Es liegt als Secret bei GitHub, und `deploy.yml` gibt es nur an den Build weiter.

Es ist ein Repository secret und kein Environment secret. Das Environment `github-pages` gehört nämlich zum Job `deploy`, die Daten werden aber im Job `build` geladen.

Auch die Namen der privaten Projekte sollen nirgends auftauchen. `ladeProgrammiersprachen()` gibt deshalb nur die gezählten Sprachen zurück. In den fertigen Dateien habe ich nachgesehen, dass weder Namen noch Token drinstehen.

### Seitenweise laden und zusammenzählen

GitHub schickt höchstens 100 Repositories auf einmal. Gibt es mehr, steht im Header `link` die Adresse der nächsten Seite. Die `while`-Schleife folgt ihr, bis keine mehr kommt. Bei mir reicht eine Seite, aber so stimmt das Ergebnis auch später noch.

Danach wird jedes Projekt nach seinen Sprachen gefragt. `Promise.all()` schickt diese Anfragen gleichzeitig los, das geht schneller als eine nach der anderen. Am Schluss zählt `rollups()` aus D3, wie oft jede Sprache vorkommt.

Ich zähle Projekte und nicht die Menge Code. GitHub würde auch die Anzahl Bytes liefern, aber Jupyter Notebooks speichern ihre Ausgaben mit und wären dadurch viel zu gross.

Klappt die Abfrage nicht, gibt die Funktion `null` zurück, und der Abschnitt fehlt einfach. Ein Ausfall bei GitHub soll nicht verhindern, dass ich die Seite veröffentlichen kann.

### Das Diagramm

Es sind Balken und kein Kreis, weil ein Projekt oft mehrere Sprachen enthält. Die Teile ergeben zusammen also kein Ganzes. Der graue Balken dahinter steht für alle Projekte.

D3 könnte das Diagramm auch selbst zeichnen. Dann würden aber D3 und React beide das HTML verändern. Darum rechnet D3 nur: `scaleLinear()` macht aus einer Anzahl eine Breite, `scaleBand()` verteilt die Zeilen. Das SVG schreibt React. Weil beides beim Build passiert, muss der Browser D3 gar nicht laden.

Die Balken wachsen, sobald man zu ihnen scrollt. Das macht `whileInView` von Motion. Mit dem Import aus `motion/react-client` geht das auch in einer Server Component.

### Die Navigation bleibt stehen

„Über mich“ ist jetzt länger als das Fenster, und die Navigation wäre erst ganz unten erschienen. Mit `sticky` bleibt sie am unteren Rand stehen. Eine dunkle Fläche dahinter sorgt dafür, dass zwischen den Buttons kein Text durchscheint.

Quellen: [Daten laden](https://nextjs.org/docs/app/getting-started/fetching-data), [fetch in Next.js](https://nextjs.org/docs/app/api-reference/functions/fetch), [Umgebungsvariablen](https://nextjs.org/docs/app/guides/environment-variables), [Repositories auflisten](https://docs.github.com/en/rest/repos/repos), [Pagination](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api), [Rechte für Tokens](https://docs.github.com/en/rest/authentication/permissions-required-for-fine-grained-personal-access-tokens), [Secrets in Actions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets), [Promise.all](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/all), [D3 mit React](https://d3js.org/getting-started#d3-in-react), [rollups](https://d3js.org/d3-array/group), [scaleLinear](https://d3js.org/d3-scale/linear), [scaleBand](https://d3js.org/d3-scale/band), [Motion in Server Components](https://motion.dev/docs/react-installation#nextjs), [whileInView](https://motion.dev/docs/react-scroll-animations)

## 21. Der Plattenspieler

Auf „Über mich“ kann man hören, was bei mir beim Arbeiten läuft. Daneben liegt eine Schallplatte, die sich nur dreht, wenn wirklich Musik spielt.

### Warum der Player von Spotify

Zuerst wollte ich meine meistgehörten Künstler als Diagramm zeigen. Spotify liefert aber keine Abspielzahlen, und die Regeln für Entwickler verbieten eigene Auswertungen. Auch dauerhaft speichern darf man die Daten nicht, und genau das würde mein Build tun. Der eingebettete Player ist dagegen für fremde Websites gedacht und braucht kein Token.

Spotify bietet ihn auch als einfaches `<iframe>` an. Dann wüsste meine Seite aber nicht, ob gerade Musik läuft. Die iFrame API meldet das mit dem Ereignis `playback_update`. Daraus wird der State `spielt`, und der steuert die Platte.

### Erst nach einem Klick

Beim Laden des Players erfährt Spotify zum Beispiel die IP-Adresse. Das soll nicht einfach beim Öffnen der Seite passieren. Darum wird das Script erst geladen, wenn man auf „Player laden“ klickt. Der Platz ist vorher schon gleich gross, so verschiebt sich beim Laden nichts.

Wird Spotify blockiert, zum Beispiel von einem Werbeblocker, erscheint stattdessen ein Link zur Playlist.

### Fremder Code neben React

Spotify ersetzt ein Element der Seite durch sein eigenes. Wäre es ein Element von React, würde React später etwas suchen, das es nicht mehr gibt. Darum erstelle ich es mit `document.createElement()` selbst. React kennt nur den Kasten darum herum, auf den `useRef` zeigt.

Das Script meldet sich nur ein einziges Mal, wenn es bereit ist. Wechselt man die Seite und kommt zurück, würde man vergeblich darauf warten. `ladeSpotify()` merkt sich das Ergebnis deshalb in einer Variable ausserhalb der Komponente.

### Die Platte

Sie ist ein SVG aus ein paar Kreisen. Auf dem Desktop und dem Handy bleibt sie so gleich scharf. Die Drehung ist eine CSS-Animation. Bei Pause wird sie mit `animation-play-state` angehalten und nicht entfernt, sonst würde die Platte zurück an den Anfang springen. Ist „Bewegung reduzieren“ eingestellt, dreht sie sich nicht.

Quellen: [iFrame API](https://developer.spotify.com/personal/documentation/embeds/tutorials/using-the-iframe-api), [Methoden und Ereignisse](https://developer.spotify.com/personal/documentation/embeds/references/iframe-api), [Regeln für Entwickler](https://developer.spotify.com/policy), [Nutzungsbedingungen](https://developer.spotify.com/terms), [DOM mit Refs](https://react.dev/learn/manipulating-the-dom-with-refs), [animation-play-state](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-play-state), [Promise](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise)
