import ListenLinie from "@/components/ListenLinie";
import StationText from "@/components/StationText";
import { stationen } from "@/data/lebenslauf";

// Lebenslauf auf dem Handy: alle Stationen untereinander statt einzeln mit Stepper
export default function StationenListe() {
  return (
    <ol className="mt-8 w-full max-w-[600px] tablet:hidden">
      {stationen.map((station) => (
        <li key={station.titel} className="group flex gap-4">
          <div aria-hidden="true" className="flex flex-col items-center">
            <div className="size-10 rounded-full border-10 border-accent bg-canvas" />
            <ListenLinie />
          </div>
          <div className="min-w-0 flex-1 pb-8 group-last:pb-0">
            <StationText station={station} />
          </div>
        </li>
      ))}
    </ol>
  );
}
