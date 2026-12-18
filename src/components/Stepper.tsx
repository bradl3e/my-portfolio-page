import { useState, type ReactNode } from "react";
import { motion, useMotionValueEvent, useTransform, type MotionValue } from "motion/react";
import Button from "@/components/Button";

type StepperProps = Readonly<{
  label: string; // Name der Navigation für Screenreader
  schrittName: string; // zum Beispiel "Station", ergibt „Station 3“
  nummer: number; // aktueller Schritt, beginnt bei 1
  anzahl: number;
  weg: MotionValue<number>; // verschiebt die Markierung, 0 = erster Schritt
  ziel: (schritt: number) => { href: string } | { onClick: () => void };
  nurPfeile?: boolean;
  className: string; // ab welcher Grösse der Stepper sichtbar ist
  children?: ReactNode; // zusätzlicher Button ganz links
}>;

// Navigation mit Pfeilen und Zahlen, für den Lebenslauf und die Projekte
export default function Stepper({
  label, schrittName, nummer, anzahl, weg, ziel, nurPfeile, className, children,
}: StepperProps) {
  const schritte = Array.from({ length: anzahl }, (_, index) => index + 1);
  const x = useTransform(weg, [0, anzahl - 1], ["0%", `${(anzahl - 1) * 100}%`]);

  // Die Zahl unter der Markierung wird dunkel, auch während sie noch unterwegs ist
  const [markiert, setMarkiert] = useState(nummer);
  useMotionValueEvent(weg, "change", (wert) => setMarkiert(Math.round(wert) + 1));

  return (
    <nav aria-label={label} className={`z-10 items-center gap-4 rounded-full bg-raised p-2 ${className}`}>
      {children}

      <Button label="Zurück" {...(nummer > 1 && ziel(nummer - 1))}>
        {nurPfeile ? "←" : "← Zurück"}
      </Button>

      {/* Markierung und Schritte sind gleich breit, so ist ein Schritt genau 100 % */}
      <ol className="relative flex">
        <motion.li aria-hidden="true" style={{ x }} className="absolute px-0.5">
          <div className="size-12 rounded-full bg-accent" />
        </motion.li>
        {schritte.map((schritt) => (
          <li key={schritt} className="relative px-0.5">
            <Button
              variant={schritt === markiert ? "schrittMarkiert" : "schritt"}
              label={`${schrittName} ${schritt}`}
              current={schritt === nummer ? "step" : undefined}
              {...ziel(schritt)}
            >
              {schritt}
            </Button>
          </li>
        ))}
      </ol>

      <Button label="Weiter" {...(nummer < anzahl && ziel(nummer + 1))}>
        {nurPfeile ? "→" : "Weiter →"}
      </Button>
    </nav>
  );
}
