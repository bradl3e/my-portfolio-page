import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Button from "@/components/Button";
import ProjektCover from "@/components/ProjektCover";
import { projekte } from "@/data/projekte";

// Nur die Projekte aus der Datendatei gibt es als Seite, alles andere ist 404
export const dynamicParams = false;

export function generateStaticParams() {
  return projekte.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projekte/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: projekte.find((projekt) => projekt.slug === slug)?.titel };
}

export default async function ProjektPage({ params }: PageProps<"/projekte/[slug]">) {
  const { slug } = await params;
  const projekt = projekte.find((projekt) => projekt.slug === slug);
  if (!projekt) notFound();

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 px-5 py-6 sm:px-8 landscape:flex-row landscape:items-start tablet:gap-12 tablet:py-12 desktop:items-center desktop:gap-24 desktop:px-16 desktop:py-6">
      <div className="aspect-square w-full max-w-[480px] landscape:w-2/5 desktop:max-w-[640px]">
        <ProjektCover cover={projekt.cover} nummer={projekt.nummer} />
      </div>

      <div className="flex w-full flex-col gap-6 landscape:flex-1 desktop:max-w-[560px]">
        <div className="space-y-2">
          <p className="text-label tracking-normal text-accent">{projekt.rahmen}</p>
          <h1 className="text-display hyphens-auto">{projekt.titel}</h1>
        </div>

        <div className="mb-8 space-y-8 text-lead text-secondary italic">
          {projekt.beschreibung.map((absatz) => (
            <p key={absatz}>{absatz}</p>
          ))}
        </div>

        <p className="text-label tracking-normal">{`<Tech: ${projekt.tech.join(", ")}>`}</p>

        <div className="flex flex-col gap-3 tablet:flex-row tablet:gap-2">
          <Button href={`/projekte#${projekt.slug}`}>Zurück zu Alben</Button>
          <Button href={projekt.link} variant="filled">
            {projekt.link ? "Auf GitHub ansehen" : "Repository ist privat"}
          </Button>
        </div>

        <section>
          <h2 className="mb-4 text-xs font-medium tracking-wide text-accent uppercase">
            Kompetenzbereiche
          </h2>
          <dl>
            {projekt.kompetenzen.map(({ bereich, text }) => (
              <div key={bereich} className="flex flex-col gap-1 border-t border-subtle py-3 tablet:flex-row tablet:gap-4 tablet:py-3.5">
                <dt className="text-xs/5 font-medium tracking-wide uppercase tablet:w-[150px]">{bereich}</dt>
                <dd className="flex-1 text-small text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
