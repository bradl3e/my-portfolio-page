Da ich mit der library motion (früher frame-motion) arbeiten werde, ergab sich die Frage: rendert motion anders
als der App Router von Next.js? Ich habe herausgefunden, dass Komponenten zum einen server seitig sind und zum anderen
(vorallem motion) vom browser aus gerendert werden. Es wird ein `use client` benötigt. Dieser sollte nicht page.tsx
eingebaut werden, sondern sep. kleine komponente daraus gemacht werden. 
Korrektur: komponente von motion werden natürlich auch vom server aus gerendert, danach lädt der Browser diese
komponente und macht sie interaktiv, man nennt das *Hydration*. Das eigentliche Problem mit `use client` im page.tsx...

Die Trade-Offs sind: mehr struktur und mehr files, Server comps übergeben keine funktionen and client comp, ein client
comp kann keine server comp importieren (deshalb `children`)

Next js ordner struktur: components ausserhalb von app/ da alles was in app ist + page.tsx wird zu einer URL

Genau das wollten wir mit strict sichtbar machen. Bisher hatte children keinen Typ, also behandelte TS es als any, und any heisst „alles erlaubt, keine Prüfung“. Next.js schreibt diese Stelle üblicherweise so:

export default function RootLayout({
children,
}: Readonly<{ children: React.ReactNode }>) {

- React.ReactNode ist der Typ für alles, was React darstellen kann: JSX, Text, Zahlen, null, Arrays davon.
- Readonly<...> sagt, dass Props nicht verändert werden dürfen. Das ist in React sowieso eine Grundregel: Props sind nur zum Lesen da.
- Damit React. funktioniert, brauchst du oben import type React from "react";. Alternativ importierst du nur import type { ReactNode } from "react"; und schreibst dann ReactNode.
  Warum import type und nicht nur import?

- import type holt nur Typinformation. Die existiert nur für TypeScript beim Prüfen und wird beim Build komplett entfernt.
- Im Browser-Code landet dadurch nichts von dieser Zeile.
- Ausserdem siehst du sofort: Hier wird nur ein Typ importiert, kein Code, der etwas tut.

wieso tut man strict true und nicht false normalerweise. was genau sagt der child code in layout tsx jetzt?


doks:
- https://motion.dev/docs/react
- https://nextjs.org/docs