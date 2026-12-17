import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";

// Gemeinsamer Rahmen für alle Seiten mit Hauptnavigation.
// Auf dem Handy steht die Navigation stattdessen oben im Header.
export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex flex-1 flex-col items-center px-5 sm:px-8 desktop:p-16">
      <main className="flex w-full flex-1 flex-col items-center justify-center py-6 tablet:py-12 desktop:py-6">
        {children}
      </main>
      <div className="hidden pb-12 tablet:block desktop:pb-0">
        <Navigation />
      </div>
    </div>
  );
}
