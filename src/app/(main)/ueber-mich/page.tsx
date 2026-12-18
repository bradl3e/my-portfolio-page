import type { Metadata } from "next";
import Image from "next/image";
import foto from "@/assets/brad.jpeg";
import Plattenspieler from "@/components/Plattenspieler";
import SprachenDiagramm from "@/components/SprachenDiagramm";
import { kanaele } from "@/data/kontakt";
import { ladeProgrammiersprachen } from "@/lib/github";

export const metadata: Metadata = { title: "Über mich" };

export default async function UeberMichPage() {
  const programmiersprachen = await ladeProgrammiersprachen();

  return (
    <div className="flex w-full max-w-[1200px] flex-col gap-8 tablet:gap-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8 desktop:gap-10">
        <Image
          src={foto}
          alt="Porträt von Brad mit Brille, weissem Shirt und schwarzem Blazer"
          loading="eager"
          className="w-full shrink-0 sm:w-1/3 tablet:w-1/4"
        />

        <div className="textflaeche space-y-4">
          <h1 className="text-display">Über mich</h1>
          <p>
            Ich heisse Brad, bin 24 Jahre alt, wohne im Kanton Wallis und studiere zurzeit in Bern. Meine
            Muttersprache ist Spanisch. Deutsch und Englisch beherrsche ich auch sehr gut, und ich kann ein
            bisschen Französisch.
          </p>
          <p>
            Ich finde es spannend, Neues zu lernen und zu entdecken. Dank meines Studiums ist mein
            Interessenbereich breiter geworden: Neben Sport und Zahlen interessiere ich mich auch für
            verschiedene Coding-Projekte. Auch das Bauen von ML- und KI-Anwendungen liegt mir, ebenso das
            Management von Projekten.
          </p>
          <p>
            Neben dem Studium mache ich sehr viel Sport. Ich spiele Fussball in einer Amateurmannschaft im
            Oberwallis, nebenbei etwas Basketball, gehe gern wandern und oft ins Fitnessstudio.
          </p>
        </div>
      </div>

      <section className="space-y-2">
        <h2 className="text-label font-medium text-secondary uppercase">Kontakt</h2>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kanaele.map(({ name, detail, href }) => (
            <li key={name}>
              {/* <a> statt Link, weil alle Ziele ausserhalb der Website liegen */}
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                className="group flex h-14 items-center justify-between gap-3 bg-raised px-4 transition-colors hover:bg-primary hover:text-canvas"
              >
                <span>{name}</span>
                <span className="text-label tracking-normal text-secondary transition-colors group-hover:text-canvas">
                  {detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {programmiersprachen && (
        <section className="textflaeche grid gap-6 landscape:grid-cols-[1fr_2fr] landscape:gap-10">
          <div className="space-y-2">
            <h2 className="text-title">Womit ich programmiere</h2>
            <p>
              So viele meiner {programmiersprachen.anzahlProjekte} GitHub-Projekte enthalten die Sprache.
            </p>
          </div>
          <SprachenDiagramm {...programmiersprachen} />
        </section>
      )}

      <Plattenspieler />
    </div>
  );
}
