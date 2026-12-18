import type { ReactNode } from "react";
import Zeitstrahl from "@/components/Zeitstrahl";

// Bleibt beim Wechsel der Station bestehen, nur so kann der Zeitstrahl weiterfahren
export default function LebenslaufLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <main className="relative flex flex-1 flex-col items-center px-5 py-6 sm:px-8 tablet:justify-between tablet:pt-6 tablet:max-lg:min-h-[700px] tablet:pb-8 desktop:pt-14 desktop:pb-16">
      <header className="z-10 text-center">
        <h1 className="text-display">Lebenslauf</h1>
        <p className="text-secondary">Von der Lehre als Kaufmann zur Wirtschaftsinformatik</p>
      </header>

      {children}
      <Zeitstrahl />
    </main>
  );
}
