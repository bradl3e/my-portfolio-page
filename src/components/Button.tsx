import type { ReactNode } from "react";
import Link from "next/link";

type ButtonProps = Readonly<{
  href?: string; // führt zu einer Seite
  onClick?: () => void; // löst etwas auf dieser Seite aus. Ohne href und onClick ist der Button deaktiviert
  variant?: keyof typeof variants;
  current?: "page" | "step";
  label?: string; // für Screenreader, wenn der sichtbare Text nicht reicht
  children: ReactNode;
}>;

const base = "rounded-full text-center text-label font-medium transition-colors";
const gross = `${base} border px-6 py-4 uppercase`;

const variants = {
  filled: `${gross} border-transparent bg-primary text-canvas hover:bg-accent`,
  outline: `${gross} border-primary bg-canvas text-primary hover:bg-primary hover:text-canvas`,
  schritt: `${base} flex size-12 items-center justify-center text-primary hover:bg-primary hover:text-canvas`,
  schrittMarkiert: `${base} flex size-12 items-center justify-center text-canvas`,
};

// Link oder Button im gleichen Design. Externe URLs öffnen in einem neuen Tab.
export default function Button({ href, onClick, variant = "outline", current, label, children }: ButtonProps) {
  const props = { className: variants[variant], "aria-current": current, "aria-label": label, children };

  if (href) return <Link href={href} target={href.startsWith("http") ? "_blank" : undefined} {...props} />;
  if (onClick) return <button type="button" onClick={onClick} {...props} className={`${props.className} cursor-pointer`} />;

  return (
    <span
      role="link"
      aria-disabled="true"
      aria-label={label}
      className={`${gross} border-dashed border-subtle bg-canvas text-secondary`}
    >
      {children}
    </span>
  );
}
