# Learnings

Hier halte ich fest, was ich beim Bau meiner Portfolio-Seite über Next.js, React, TypeScript und Tailwind gelernt habe. Oft war meine erste Annahme falsch oder nur halb richtig. Deshalb schreibe ich auch auf, was ich zuerst dachte.

1. [Server und Client Components](#1-server-und-client-components)
2. [TypeScript](#2-typescript)
3. [Ordnerstruktur und Layouts](#3-ordnerstruktur-und-layouts)
4. [Komponenten](#4-komponenten)
5. [Tailwind und Design-Tokens](#5-tailwind-und-design-tokens)
6. [Schrift einbinden](#6-schrift-einbinden)
7. [Bilder und statischer Export](#7-bilder-und-statischer-export)
8. [Titel und Beschreibung der Seite](#8-titel-und-beschreibung-der-seite)

## 1. Server und Client Components

Weil ich mit Motion (früher Framer Motion) arbeiten will, war meine erste Frage: Rendert Motion anders als der App Router von Next.js? Ich dachte, normale Komponenten werden auf dem Server gerendert und Motion-Komponenten nur im Browser.

Das stimmt so nicht. Auch eine Komponente mit `"use client"` wird zuerst auf dem Server zu HTML gerendert. Danach lädt der Browser das JavaScript dazu und macht sie interaktiv. Das nennt man **Hydration**.

Ich dachte auch, es sei vor allem für den Server langsamer, wenn man viele Komponenten auslagert. Entscheidend ist aber, wie viel JavaScript im Browser landet. Schreibe ich `"use client"` in die `page.tsx`, gehört alles, was sie importiert, zum Client-Teil, auch Text, der sich nie bewegt. Darum kommt `"use client"` nur in kleine Komponenten, die es wirklich brauchen.

Das hat auch Nachteile:

- Es gibt mehr Dateien.
- Eine Server Component kann einer Client Component keine normalen Funktionen als Props übergeben.
- Eine Client Component kann keine Server Component importieren. Sie kann sie aber als `children` bekommen.

Im Projekt ist bisher nur `Navigation.tsx` eine Client Component. Sie fragt mit `usePathname()` ab, auf welcher Seite man gerade ist, und das geht nur mit `"use client"`.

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

Über den Ordner `(main)` bin ich zuerst gestolpert. Die Klammern machen ihn zu einer **Route Group**: Er sortiert nur und kommt in der URL nicht vor. `app/(main)/page.tsx` ist also weiterhin die Startseite `/`. Der Name ist frei wählbar, nur die Klammern haben eine Bedeutung.

Gebraucht wird er wegen der Navigation. Home, Projekte und Kontakt haben sie unten, die Projekt-Detailseiten und der Lebenslauf in meinem Figma-Prototyp nicht. Deshalb gibt es zwei Layouts:

- `app/layout.tsx` gilt für alle Seiten und enthält `<html>`, `<body>` und die Schrift.
- `app/(main)/layout.tsx` gilt nur für die Seiten in diesem Ordner und fügt die Navigation hinzu.

Quellen: [Project Structure](https://nextjs.org/docs/app/getting-started/project-structure), [Route Groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups), [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages)

## 4. Komponenten

Eine Komponente ist eine Funktion, die JSX zurückgibt. JSX sieht aus wie HTML, aber `class` heisst `className`, und in `{ }` steht JavaScript. Verwendet wird eine Komponente wie ein HTML-Tag:

```tsx
<Button href="/projekte" variant="outline">Projekte</Button>
```

`href` und `variant` sind Props, also die Eingaben der Komponente. Der Text dazwischen kommt als `children` an. So gibt es den Button nur einmal im Code, obwohl er auf der Seite mehrmals vorkommt.

In der Navigation stehen die vier Links in einer Liste, und `map()` macht aus jedem Eintrag einen Button. Jeder braucht dabei einen eindeutigen `key`, damit React die Einträge auseinanderhalten kann.

Quellen: [Props](https://react.dev/learn/passing-props-to-a-component), [Listen](https://react.dev/learn/rendering-lists)

## 5. Tailwind und Design-Tokens

Bei Tailwind steht fast jede Klasse für eine CSS-Eigenschaft. `flex flex-col` ordnet zum Beispiel Elemente untereinander an, und `p-6` ist ein Innenabstand von 24 px. Bei den Abständen gilt: Zahl mal 4 px.

Die Farben und Schriftgrössen aus meinem Figma-Styleguide stehen in `globals.css` im Block `@theme`. Tailwind macht daraus eigene Klassen:

| In `globals.css` | Klasse im Code |
|---|---|
| `--color-accent` | `text-accent`, `bg-accent` |
| `--text-display` | `text-display` |

Ändert sich eine Farbe, muss ich sie so nur an einer Stelle anpassen.

Zwei Dinge, auf die man achten muss:

- Tailwind sucht im Code nach ganzen Klassennamen. Etwas Zusammengesetztes wie `bg-${farbe}` findet es nicht. Darum stehen die Klassen in `Button.tsx` ausgeschrieben da.
- Eigene Abstände wie `--spacing-md` verändern auch Klassen wie `max-w-md`. Das steht so nicht in der Doku, sondern kam bei einem Test heraus. Die Abstände aus Figma gibt es in Tailwind aber schon, eigene braucht es also nicht.

Quellen: [Theme Variables](https://tailwindcss.com/docs/theme), [Klassen erkennen](https://tailwindcss.com/docs/detecting-classes-in-source-files)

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

Quellen: [Static Exports](https://nextjs.org/docs/app/guides/static-exports), [Image](https://nextjs.org/docs/app/api-reference/components/image), [basePath](https://nextjs.org/docs/app/api-reference/config/next-config-js/basePath)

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
