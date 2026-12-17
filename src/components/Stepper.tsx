import Link from "next/link";
import Button from "@/components/Button";

type StepperProps = Readonly<{
  nummer: number; // aktuelle Station, beginnt bei 1
  anzahl: number;
}>;

// Navigation im Lebenslauf: Home, Zurück, direkte Sprünge und Weiter
export default function Stepper({ nummer, anzahl }: StepperProps) {
  const schritte = Array.from({ length: anzahl }, (_, index) => index + 1);

  return (
    <nav
      aria-label="Stationen im Lebenslauf"
      className="hidden items-center gap-4 rounded-full bg-raised p-2 tablet:flex"
    >
      <div className="mr-4 flex">
        <Button href="/">Home</Button>
      </div>

      <Button href={nummer > 1 ? `/lebenslauf/${nummer - 1}` : undefined}>← Zurück</Button>

      <ol className="flex gap-1">
        {schritte.map((schritt) => (
          <li key={schritt}>
            <Link
              href={`/lebenslauf/${schritt}`}
              aria-label={`Station ${schritt}`}
              aria-current={schritt === nummer ? "step" : undefined}
              className="flex size-12 items-center justify-center rounded-full text-label font-medium text-secondary transition-colors hover:bg-primary hover:text-canvas aria-[current=step]:bg-accent aria-[current=step]:text-canvas"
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
