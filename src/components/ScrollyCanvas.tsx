"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { getFramePath, mountScrollSequence } from "./scrollSequence";

/** Displays a poster immediately and draws the sequence while the hero is visible. */
export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const scale = useTransform(scrollYProgress, [0.65, 0.82], [1, 0.58]);
  const borderRadius = useTransform(scrollYProgress, [0.65, 0.82], [0, 28]);
  const borderOpacity = useTransform(scrollYProgress, [0.65, 0.82], [0, 1]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    return mountScrollSequence(container, canvas, scrollYProgress);
  }, [scrollYProgress]);

  return (
    <div ref={containerRef} className="scroll-hero bg-[#121212]">
      <div className="scroll-hero__viewport sticky top-0 overflow-hidden">
        <motion.div
          style={{ scale, borderRadius }}
          className="scroll-hero__artwork relative h-full w-full overflow-hidden"
        >
          <Image
            src={getFramePath(0)}
            alt="Portfolio hero artwork"
            fill
            priority
            unoptimized
            className="object-cover"
          />
          <canvas
            ref={canvasRef}
            width={1}
            height={1}
            aria-hidden="true"
            className="scroll-hero__canvas absolute inset-0 block h-full w-full"
          />
          <motion.div
            aria-hidden="true"
            style={{ opacity: borderOpacity, borderRadius }}
            className="scroll-hero__border pointer-events-none absolute inset-0 border border-white/20"
          />
        </motion.div>
      </div>
    </div>
  );
}
