import type { Metadata } from "next";
import { kanaele } from "@/data/kontakt";

export const metadata: Metadata = { title: "Kontakt" };

export default function KontaktPage() {
  return (
    <>
      <h1 className="mb-16 text-display">Kontakt</h1>
      <ul className="grid w-full max-w-[1600px] grid-cols-4 gap-8">
        {kanaele.map(({ name, detail, href }) => (
          <li key={name}>
            {/* <a> statt Link, weil alle Ziele ausserhalb der Website liegen */}
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              className="group flex h-70 flex-col items-center justify-center gap-2 bg-raised transition-colors hover:bg-primary hover:text-canvas"
            >
              <span className="text-4xl">{name}</span>
              <span className="text-label tracking-normal text-secondary transition-colors group-hover:text-canvas">
                {detail}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
