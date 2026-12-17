import Link from "next/link";
import { motion, useTransform, type MotionValue } from "motion/react";
import Button from "@/components/Button";

type StepperProps = Readonly<{
  nummer: number; // aktuelle Station, beginnt bei 1
  anzahl: number;
  weg: MotionValue<number>; // Ort auf dem Zeitstrahl, verschiebt die Markierung
}>;

// Navigation im Lebenslauf: Home, Zurück, direkte Sprünge und Weiter
export default function Stepper({ nummer, anzahl, weg }: StepperProps) {
  const schritte = Array.from({ length: anzahl }, (_, index) => index + 1);
  const x = useTransform(weg, [0, anzahl - 1], ["0%", `${(anzahl - 1) * 100}%`]);

  return (
    <nav
      aria-label="Stationen im Lebenslauf"
      className="z-10 hidden items-center gap-4 rounded-full bg-raised p-2 tablet:flex"
    >
      <div className="mr-4 flex">
        <Button href="/">Home</Button>
      </div>

      <Button href={nummer > 1 ? `/lebenslauf/${nummer - 1}` : undefined}>← Zurück</Button>

      {/* Markierung und Schritte sind gleich breit, so ist ein Schritt genau 100 % */}
      <ol className="relative flex">
        <motion.li aria-hidden="true" style={{ x }} className="absolute px-0.5">
          <div className="size-12 rounded-full bg-accent" />
        </motion.li>
        {schritte.map((schritt) => (
          <li key={schritt} className="relative px-0.5">
            <Link
              href={`/lebenslauf/${schritt}`}
              aria-label={`Station ${schritt}`}
              aria-current={schritt === nummer ? "step" : undefined}
              className="flex size-12 items-center justify-center rounded-full text-label font-medium text-secondary transition-colors hover:bg-primary hover:text-canvas aria-[current=step]:bg-transparent aria-[current=step]:text-canvas motion-safe:aria-[current=step]:delay-700"
            >
              {schritt}
            </Link>
          </li>
        ))}
      </ol>

      <Button href={nummer < anzahl ? `/lebenslauf/${nummer + 1}` : undefined}>Weiter →</Button>
    </nav>
  );
}
