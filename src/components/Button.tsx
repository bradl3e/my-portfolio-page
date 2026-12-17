import type { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = Readonly<{
  href?: string; // ohne href ist der Button deaktiviert
  variant?: "filled" | "outline";
  isCurrent?: boolean;
  children: ReactNode;
}>;

const base = "rounded-full border px-6 py-4 text-center text-label font-medium uppercase transition-colors";

const variants = {
  filled: "border-transparent bg-primary text-canvas hover:bg-accent",
  outline: "border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas",
};

// Link im Button-Design. Externe URLs öffnen in einem neuen Tab.
export default function Button({ href, variant = "outline", isCurrent, children }: ButtonProps) {
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        className={`${base} border-dashed border-subtle bg-canvas text-secondary`}
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      aria-current={isCurrent ? "page" : undefined}
      className={`${base} ${variants[variant]}`}
    >
      {children}
    </Link>
  );
}
