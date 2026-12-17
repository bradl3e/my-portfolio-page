import type { ReactNode } from "react";
import Navigation from "@/components/Navigation";

// Gemeinsamer Rahmen für alle Seiten mit Hauptnavigation
export default function MainLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="flex h-dvh flex-col items-center p-16">
      <main className="flex min-h-0 w-full flex-1 flex-col items-center justify-center py-6">
        {children}
      </main>
      <Navigation />
    </div>
  );
}
