"use client";

import { useState } from "react";
import Link from "next/link";
import Navigation from "@/components/Navigation";

// Kopfzeile fürs Handy. Hochkant öffnet ein Button das Menü, quer sind die Links direkt sichtbar.
// Ab Tablet ist sie ausgeblendet, dort steht die Navigation unten (siehe (main)/layout.tsx).
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`flex items-center justify-between px-5 py-4 sm:px-8 sm:py-2 tablet:hidden ${
        isOpen ? "sticky top-0 z-20 bg-canvas sm:static sm:bg-transparent" : ""
      }`}
    >
      <Link href="/" onClick={closeMenu} className="text-title">
        Brad
      </Link>

      <button
        type="button"
        aria-label={isOpen ? "Menü schliessen" : "Menü öffnen"}
        aria-expanded={isOpen}
        aria-controls="menu"
        onClick={() => setIsOpen(!isOpen)}
        className="flex size-12 items-center justify-center rounded-full border border-primary bg-canvas sm:hidden"
      >
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 stroke-primary stroke-2">
          <path d={isOpen ? "M3 3 17 17M17 3 3 17" : "M0 3h20M0 10h20M0 17h20"} />
        </svg>
      </button>

      {/* Füllt offen den ganzen Platz unter der Kopfzeile. Ein Klick auf einen Link schliesst das Menü */}
      <div
        id="menu"
        onClick={closeMenu}
        className={`fixed inset-x-0 top-20 bottom-0 bg-canvas px-5 pt-10 motion-safe:*:animate-erscheinen sm:static sm:block sm:bg-transparent sm:p-0 sm:*:animate-none ${
          isOpen ? "" : "hidden"
        }`}
      >
        <Navigation />
      </div>
    </header>
  );
}
