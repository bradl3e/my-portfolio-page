"use client";

import { usePathname } from "next/navigation";
import Button from "@/components/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/projekte", label: "Projekte" },
  { href: "/lebenslauf/1", label: "Lebenslauf" },
  { href: "/ueber-mich", label: "Über mich" },
];

// Erster Teil der URL: "/projekte/projekt-01" gehört zum Bereich "projekte"
const getBereich = (path: string) => path.split("/")[1];

// Client Component, weil usePathname() die aktuelle URL im Browser liest
export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Hauptnavigation" className="flex flex-col gap-3 sm:flex-row sm:gap-2">
      {links.map(({ href, label }) => {
        const isCurrent = getBereich(pathname) === getBereich(href);

        return (
          <Button
            key={href}
            href={href}
            variant={isCurrent ? "filled" : "outline"}
            current={isCurrent ? "page" : undefined}
          >
            {label}
          </Button>
        );
      })}
    </nav>
  );
}
