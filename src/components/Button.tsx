import type { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = Readonly<{
  href: string;
  variant?: "filled" | "outline";
  isCurrent?: boolean;
  children: ReactNode;
}>;

const variants = {
  filled: "border-transparent bg-primary text-canvas hover:bg-accent",
  outline: "border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas",
};

// Link im Button-Design, für interne Seiten und externe URLs
export default function Button({ href, variant = "outline", isCurrent, children }: ButtonProps) {
  return (
    <Link
      href={href}
      aria-current={isCurrent ? "page" : undefined}
      className={`rounded-full border px-6 py-4 text-label font-medium uppercase transition-colors ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
