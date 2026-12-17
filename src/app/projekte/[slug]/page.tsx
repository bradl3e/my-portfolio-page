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
    <main className="flex min-h-dvh items-center justify-center gap-24 px-16 py-6">
      <div className="aspect-square w-full max-w-[640px]">
        <ProjektCover cover={projekt.cover} nummer={projekt.nummer} />
      </div>

      <div className="flex w-full max-w-[560px] flex-col gap-6">
        <h1 className="text-display">{projekt.titel}</h1>

        <div className="mb-8 space-y-8 text-lead text-secondary italic">
          {projekt.beschreibung.map((absatz) => (
            <p key={absatz}>{absatz}</p>
          ))}
        </div>

        <p className="text-label tracking-normal">{`<Tech: ${projekt.tech.join(", ")}>`}</p>

        <div className="flex gap-2">
          <Button href="/projekte">Zurück zu Alben</Button>
          <Button href={projekt.link} variant="filled">
            Live-Projekt öffnen
          </Button>
        </div>

        <section>
          <h2 className="mb-4 text-xs font-medium tracking-wide text-accent uppercase">
            Kompetenzbereiche
          </h2>
          <dl>
            {projekt.kompetenzen.map(({ bereich, text }) => (
              <div key={bereich} className="flex gap-4 border-t border-subtle py-3.5">
                <dt className="w-[150px] text-xs/5 font-medium tracking-wide uppercase">{bereich}</dt>
                <dd className="flex-1 text-sm text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
    </main>
  );
}
