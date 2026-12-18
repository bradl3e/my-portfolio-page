import { scaleBand, scaleLinear } from "d3-scale";
import * as motion from "motion/react-client";
import type { Programmiersprachen } from "@/lib/github";

const zeilenhoehe = 48;

// Balkendiagramm als SVG. D3 rechnet die Werte in Positionen um, gezeichnet wird mit React.
// Die Breiten sind Prozentwerte, so passt sich das Diagramm jeder Fenstergrösse an.
export default function SprachenDiagramm({ sprachen, anzahlProjekte }: Readonly<Programmiersprachen>) {
  const hoehe = sprachen.length * zeilenhoehe;
  const breite = scaleLinear([0, anzahlProjekte], [0, 100]);
  const y = scaleBand(sprachen.map(([name]) => name), [0, hoehe]);

  return (
    <svg
      role="img"
      aria-label={sprachen.map(([name, anzahl]) => `${name}: ${anzahl} von ${anzahlProjekte}`).join(", ")}
      width="100%"
      height={hoehe}
      className="fill-primary text-small"
    >
      {sprachen.map(([name, anzahl], index) => (
        <g key={name} transform={`translate(0 ${y(name)})`}>
          <text y="18">{name}</text>
          <text x="100%" y="18" textAnchor="end">{anzahl}</text>
          <rect y="28" width="100%" height="8" rx="4" className="fill-subtle" />
          <motion.rect
            y="28"
            width={`${breite(anzahl)}%`}
            height="8"
            rx="4"
            style={{ originX: 0 }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
            className="fill-accent motion-reduce:transform-none!"
          />
        </g>
      ))}
    </svg>
  );
}
