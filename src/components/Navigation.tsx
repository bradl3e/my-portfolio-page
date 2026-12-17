"use client";

import { usePathname } from "next/navigation";
import Button from "@/components/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/projekte", label: "Projekte" },
  { href: "/lebenslauf/1", label: "Lebenslauf" },
  { href: "/ueber-mich", label: "Über mich" },
];

// Client Component, weil usePathname() die aktuelle URL im Browser liest
export default function Navigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Hauptnavigation" className="flex gap-2">
      {links.map(({ href, label }) => {
        const isCurrent = pathname === href;

        return (
          <Button
            key={href}
            href={href}
            variant={isCurrent ? "filled" : "outline"}
            isCurrent={isCurrent}
          >
            {label}
          </Button>
        );
      })}
    </nav>
  );
}
