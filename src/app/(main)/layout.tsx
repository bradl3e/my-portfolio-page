import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";

// Gemeinsamer Rahmen für alle Seiten mit Hauptnavigation.
// Ist eine Seite länger als das Fenster, bleibt die Navigation unten stehen.
// Auf dem Handy steht die Navigation stattdessen oben im Header.
export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex flex-1 flex-col items-center px-5 sm:px-8 desktop:p-16">
      <main className="flex w-full flex-1 flex-col items-center justify-center py-6">
        {children}
      </main>
      <div className="sticky bottom-12 z-10 mb-12 hidden rounded-full bg-canvas ring-8 ring-canvas tablet:block desktop:bottom-16 desktop:mb-0">
        <Navigation />
      </div>
    </div>
  );
}
