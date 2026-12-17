"use client";

import { useRef } from "react";
import { motion, useScroll } from "motion/react";

// Linie zwischen zwei Stationen auf dem Handy. Sie wächst beim Scrollen mit, die Spitze liegt bei 85 % der Fensterhöhe
export default function ListenLinie() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 85%"] });

  return (
    <div ref={ref} className="w-0.5 flex-1 group-last:hidden">
      <motion.div
        style={{ scaleY: scrollYProgress }}
        className="h-full origin-top bg-primary motion-reduce:transform-none!"
      />
    </div>
  );
}
