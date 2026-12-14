# Learnings: Next.js, React und Motion

## Inhaltsverzeichnis

- [1. Rendering und Client Components](#1-rendering-und-client-components)
  - [1.1 Server Components, Motion und Hydration](#11-server-components-motion-und-hydration)
  - [1.2 Die Client-Grenze bewusst setzen](#12-die-client-grenze-bewusst-setzen)
  - [1.3 Ordnerstruktur im App Router](#13-ordnerstruktur-im-app-router)
- [2. TypeScript im Root-Layout](#2-typescript-im-root-layout)
  - [2.1 `children` und `ReactNode`](#21-children-und-reactnode)
  - [2.2 `import type` und `Readonly`](#22-import-type-und-readonly)
  - [2.3 Warum `strict: true`?](#23-warum-strict-true)
- [3. Quellen und Projektkontext](#3-quellen-und-projektkontext)

## 1. Rendering und Client Components

### 1.1 Server Components, Motion und Hydration

Meine erste Frage war, ob Motion (früher Framer Motion) anders rendert als der Next.js App Router. Zunächst dachte ich, Motion-Komponenten würden ausschliesslich im Browser gerendert und bräuchten deshalb `use client`.

Die Korrektur: Eine Client Component kann in Next.js zunächst auf dem Server vorgerendert werden. Im Browser lädt React anschliessend den JavaScript-Code und verbindet ihn mit dem bereits dargestellten HTML. Dieser Schritt heisst **Hydration**. Dadurch wird die Komponente interaktiv, zum Beispiel können Motion-Animationen im Browser ablaufen.

> [!INFO] Warum?
> „Client Component“ bedeutet nicht „wird nur im Browser gerendert“. Es kennzeichnet eine Komponente, die Client-Funktionen wie State, Effects, Event-Handler oder browserabhängige Interaktivität verwenden darf. Next.js kann trotzdem HTML dafür auf dem Server erzeugen.

Das Paket in diesem Projekt heisst `motion` und hat Version `^14.14.0`; Next.js ist `16.4.6`, React und React DOM sind `19.3.0`. Motion-Komponenten werden in einer Client Component verwendet. In der derzeitigen `src/app/layout.tsx` ist noch keine Motion-Komponente eingebunden.

### 1.2 Die Client-Grenze bewusst setzen

Mein ursprünglicher Gedanke war, `use client` in `page.tsx` einzutragen. Dabei stellte sich die Frage, ob die ganze Seite dadurch zur Client Component werden müsste. Die Lösung ist, interaktive Teile in eine separate, möglichst kleine Komponente auszulagern und die Client-Grenze dort zu setzen. So bleibt der übrige Seitenaufbau Server Component.

> [!TIP] Best Practice
> Setze `'use client'` möglichst nahe an den interaktiven Teil. Die Direktive markiert die Grenze eines Client-Modul-Unterbaums: Auch die von dort importierten Module gehören zu diesem Client-Bereich. Eine kleine Client Component hält daher mehr UI auf dem Server und begrenzt den benötigten Browser-JavaScript-Code.

Es gibt dabei Trade-offs: Die Aufteilung bringt mehr Struktur und kann zusätzliche Dateien bedeuten. Ausserdem lassen sich Funktionen nicht einfach als Props von einer Server Component an eine Client Component übergeben, weil Funktionen nicht ohne Weiteres serialisierbar sind. Eine Client Component kann eine Server Component auch nicht direkt importieren. Ein gängiges Muster ist, die Server Component von aussen zu erzeugen und als `children` an eine Client Component zu übergeben.

> [!WARNING] Stolperstein
> `use client` nicht vorsorglich auf die ganze Seite oder das Root-Layout setzen. Das vergrössert den Client-Bereich und kann unnötig mehr JavaScript in den Browser bringen. Erst prüfen, welche Komponente tatsächlich Interaktivität braucht.

### 1.3 Ordnerstruktur im App Router

Meine Notiz dazu: Komponenten wollte ich ausserhalb von `app/` ablegen, weil ich zunächst dachte, alles in `app/` werde zu einer URL. Genauer gesagt erzeugen im App Router vor allem Routing-Dateien und spezielle Konventionen wie `page.tsx` und `route.ts` Routen oder Endpunkte. Eine beliebige Komponenten-Datei in `app/` wird nicht automatisch zu einer URL. Komponenten können dort liegen; sie ausserhalb abzulegen, etwa in `src/components/`, ist eine mögliche Organisationsentscheidung.

> [!INFO] Warum?
> Der App Router leitet URLs aus der Ordnerstruktur und den dafür vorgesehenen Dateikonventionen ab. Nicht jeder Ordner und jede Datei ist selbst eine Route.

## 2. TypeScript im Root-Layout

Das Root-Layout in `src/app/layout.tsx` nimmt `children` entgegen und rendert es innerhalb des `<body>`-Elements. Der aktuelle Typ ist `Readonly<{ children: ReactNode }>`.

### 2.1 `children` und `ReactNode`

`children` ist der Inhalt, den die nächsthöhere React-Struktur in das Layout einsetzt. Im Root-Layout ist das typischerweise die aktive Seite beziehungsweise der darunterliegende Layout-Baum. JSX-Ausdruck `{children}` gibt diesen Inhalt an dieser Stelle aus.

`ReactNode` ist der Typ für Werte, die React als Inhalt darstellen kann, etwa JSX-Elemente, Text, Zahlen, `null` und Sammlungen solcher Inhalte. Damit wird `children` passend typisiert, statt unkontrolliert als `any` behandelt zu werden.

> [!INFO] Warum?
> Ein expliziter Typ lässt TypeScript prüfen, ob der übergebene Inhalt zu der erwarteten Form passt. `any` schaltet diese Prüfung für den betreffenden Wert weitgehend aus und kann Fehler verdecken.

Siehe: `src/app/layout.tsx`.

### 2.2 `import type` und `Readonly`

Für `ReactNode` steht oben im Layout `import type { ReactNode } from "react";`.

`import type` kennzeichnet einen Import, der nur für TypeScript-Typprüfungen gebraucht wird. Er wird nicht als Laufzeitwert benötigt. Das macht sichtbar, dass `ReactNode` keine Funktion oder Komponente ist, die der Code zur Laufzeit aufruft.

`Readonly<{ children: ReactNode }>` beschreibt Props, deren Eigenschaften nicht verändert werden sollen. React-Props behandelt man üblicherweise als schreibgeschützte Eingaben: Eine Komponente soll sie lesen und darstellen, nicht mutieren.

### 2.3 Warum `strict: true`?

Ich wollte verstehen, warum man normalerweise `strict: true` statt `false` verwendet. Der strikte Modus schaltet eine Gruppe strengerer TypeScript-Prüfungen ein. So werden mögliche Probleme früher sichtbar, zum Beispiel Werte, die fehlen oder den erwarteten Typ nicht haben. Das kann beim Einstieg zunächst mehr Typfehler zeigen, hilft aber, unsichere Annahmen wie ein untypisiertes `children` zu erkennen.

> [!TIP] Best Practice
> Strenge Typprüfung beibehalten und die Typen an der Ursache korrekt setzen, statt Fehler pauschal mit `any` oder Abschalten von Prüfungen zu umgehen. Die konkrete Compiler-Konfiguration steht in `tsconfig.json`.

## 3. Quellen und Projektkontext

- [Motion for React – Dokumentation](https://motion.dev/docs/react)
- [Next.js – Dokumentation](https://nextjs.org/docs)

Projektversionen laut `package.json`: Next.js `16.4.6`, React `19.3.0`, Motion `^14.14.0`.


---
*Rohnotiz Abschnitt*

eine Komponente ist eine Funktion, die JSX zurückgibt.

export default function Hallo() {
return <h1 className="text-accent">Hallo</h1>;
}

- JSX sieht aus wie HTML, aber class heisst className.
- In { } schreibst du JavaScript, z. B. {name}.
- Eine Komponente benutzt du wie ein HTML-Tag: <Hallo />


Tailwind: jede Klasse ist eine CSS-Eigenschaft.

Merke: Importiere nie aus .../dist/..., das ist der Innenraum einer Library.

Iosevka_Charon_Mono ist keine fertige Schrift, sondern eine Funktion. Wieso?

was macht: h-full antialiased und min-h-full flex flex-col in layout tsx

