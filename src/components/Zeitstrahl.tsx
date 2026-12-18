"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import Button from "@/components/Button";
import Stepper from "@/components/Stepper";
import ZeitstrahlFeld from "@/components/ZeitstrahlFeld";
import { stationen } from "@/data/lebenslauf";

// Station 1 liegt vor der ersten Ecke: Der Kreis rutscht zuerst die Linie hinunter
const start = -0.4;

// Zeitstrahl ab Tablet. `weg` sagt, wo auf der Linie wir gerade sind
// (0 = erste Ecke, 1 = Station 2, 2 = Station 3 …), alles Bewegte leitet sich davon ab.
export default function Zeitstrahl() {
  const nummer = Number(useParams<{ station: string }>().station);
  const ziel = nummer === 1 ? start : nummer - 1;

  const weg = useMotionValue(ziel);
  const kreisHoehe = useTransform(weg, [start, 0], ["34%", "64%"]);
  const reduzierteBewegung = useReducedMotion();

  useEffect(() => {
    const strecke = Math.abs(ziel - weg.get());
    const fahrt = animate(weg, ziel, {
      duration: reduzierteBewegung ? 0 : 0.7 + strecke * 0.3,
      ease: "easeInOut",
    });
    return () => fahrt.stop();
  }, [weg, ziel, reduzierteBewegung]);

  return (
    <>
      <div className="mask-zeitstrahl absolute inset-0 hidden overflow-clip tablet:block">
        {stationen.map((station, index) => (
          <ZeitstrahlFeld
            key={station.titel}
            station={station}
            index={index}
            weg={weg}
            isCurrent={index === nummer - 1}
          />
        ))}
        <motion.div
          aria-hidden="true"
          style={{ top: kreisHoehe }}
          className="absolute left-1/2 size-10 -translate-1/2 rounded-full border-10 border-accent bg-canvas"
        />
      </div>
      <Stepper
        label="Stationen im Lebenslauf"
        schrittName="Station"
        nummer={nummer}
        anzahl={stationen.length}
        weg={weg}
        ziel={(station) => ({ href: `/lebenslauf/${station}` })}
        className="hidden tablet:flex"
      >
        <div className="mr-4 flex">
          <Button href="/">Home</Button>
        </div>
      </Stepper>
    </>
  );
}
