import type { Metadata } from "next";
import Button from "@/components/Button";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

// Erscheint bei jeder Adresse, die es nicht gibt. Beim Export entsteht daraus 404.html.
export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 p-16 text-center">
      <h1 className="text-display">404</h1>
      <p className="text-lead text-secondary">Diese Seite gibt es nicht.</p>
      <Button href="/">Zur Startseite</Button>
    </main>
  );
}
