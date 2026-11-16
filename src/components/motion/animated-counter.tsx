"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

/**
 * Compteur qui s'anime de `from` à la valeur cible quand il entre à l'écran.
 * Les valeurs non numériques sont affichées telles quelles.
 */
export function AnimatedCounter({
  value,
  from = 0,
  duration = 1.6,
  className,
}: {
  value: string;
  from?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const target = Number(value);
  const isNumeric = Number.isFinite(target);
  const [display, setDisplay] = useState(isNumeric ? String(from) : value);

  useEffect(() => {
    if (!inView || !isNumeric) return;
    const controls = animate(from, target, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(String(Math.round(v))),
    });
    return () => controls.stop();
  }, [inView, isNumeric, from, target, duration]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
