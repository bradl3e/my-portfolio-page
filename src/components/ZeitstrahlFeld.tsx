import { motion, useTransform, type MotionValue } from "motion/react";
import StationText from "@/components/StationText";
import { stationen, type Station } from "@/data/lebenslauf";

type ZeitstrahlFeldProps = Readonly<{
  station: Station;
  index: number;
  weg: MotionValue<number>;
  isCurrent: boolean;
}>;

// Die Felder liegen wie eine Treppe: abwechselnd eines nach rechts, eines nach unten
const spalte = (index: number) => Math.ceil(index / 2);
const zeile = (index: number) => Math.floor(index / 2);
const halte = stationen.map((_, index) => index);

const senkrecht = "absolute left-1/2 w-0.5 -translate-x-1/2 bg-primary";
const waagrecht = "absolute top-[64%] h-0.5 -translate-y-1/2 bg-primary";

// Eine Station mit ihrem Stück Linie, so gross wie der ganze Ausschnitt
export default function ZeitstrahlFeld({ station, index, weg, isCurrent }: ZeitstrahlFeldProps) {
  const x = useTransform(weg, halte, halte.map((halt) => `${(spalte(index) - spalte(halt)) * 100}%`));
  const y = useTransform(weg, halte, halte.map((halt) => `${(zeile(index) - zeile(halt)) * 100}%`));

  const isFirst = index === 0;
  const isLast = index === stationen.length - 1;
  const isLinks = index % 2 === 0; // Text links: Linie von oben nach rechts, sonst von links nach unten

  return (
    <motion.section inert={!isCurrent} style={{ x, y }} className="absolute inset-0">
      {isLinks ? (
        <>
          <div className={`${senkrecht} bottom-[36%] ${isFirst ? "top-[34%]" : "top-0"}`} />
          {!isLast && <div className={`${waagrecht} right-0 left-1/2`} />}
        </>
      ) : (
        <>
          <div className={`${waagrecht} right-1/2 left-0`} />
          {!isLast && <div className={`${senkrecht} top-[64%] bottom-0`} />}
        </>
      )}
      <div
        className={`absolute w-max max-w-[340px] lg:-mt-[115px] lg:max-w-[468px] ${
          isFirst ? "top-[34%] -mt-[115px]" : "top-[64%] -mt-[165px]"
        } ${
          isLinks ? "right-1/2 mr-8 text-right desktop:mr-10" : "left-1/2 ml-8 desktop:ml-10"
        }`}
      >
        <StationText station={station} />
      </div>
    </motion.section>
  );
}
