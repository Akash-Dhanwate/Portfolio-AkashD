"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let generation = 0;

    async function sync() {
      const current = ++generation;
      dispose?.();
      dispose = undefined;
      if (preference.matches) return;
      try {
        const { mountMotion } = await import("./runtime");
        await document.fonts.ready;
        if (current === generation) dispose = mountMotion();
      } catch (error) {
        console.warn("Enhanced motion unavailable", error);
      }
    }

    sync();
    preference.addEventListener("change", sync);
    return () => {
      ++generation;
      preference.removeEventListener("change", sync);
      dispose?.();
    };
  }, [pathname]);

  return null;
}
