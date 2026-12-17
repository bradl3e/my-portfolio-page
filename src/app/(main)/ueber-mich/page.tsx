import type { Metadata } from "next";
import { kanaele } from "@/data/kontakt";

export const metadata: Metadata = { title: "Über mich" };

export default function UeberMichPage() {
  return (
    <div className="flex w-full max-w-[1200px] flex-col gap-8 tablet:gap-6">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8 desktop:gap-16">
        {/* TODO: durch echtes Foto ersetzen (Image mit alt-Text) */}
        <div className="flex aspect-square w-full shrink-0 items-center justify-center bg-raised text-secondary sm:w-1/3 tablet:max-w-[40dvh]">
          [Foto von mir]
        </div>

        <div className="space-y-4">
          <h1 className="text-display">Über mich</h1>
          {/* TODO: durch echten Text ersetzen, zusammen etwa 60 bis 80 Wörter */}
          <p>[Absatz 1: Wer ich bin und was mich interessiert]</p>
          <p>[Absatz 2: Was ich neben dem Studium mache]</p>
        </div>
      </div>

      <section className="space-y-2">
        <h2 className="text-label font-medium text-secondary uppercase">Kontakt</h2>
        <ul className="grid gap-4 sm:grid-cols-2 tablet:landscape:grid-cols-4">
          {kanaele.map(({ name, detail, href }) => (
            <li key={name}>
              {/* <a> statt Link, weil alle Ziele ausserhalb der Website liegen */}
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                className="group flex h-24 flex-col items-center justify-center gap-1 bg-raised transition-colors hover:bg-primary hover:text-canvas"
              >
                <span className="text-xl">{name}</span>
                <span className="text-label tracking-normal text-secondary transition-colors group-hover:text-canvas">
                  {detail}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
