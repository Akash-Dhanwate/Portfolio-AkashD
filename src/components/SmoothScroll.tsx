
/** Provides the app-wide Lenis smooth scrolling behavior. */
"use client";

import { ReactLenis } from "@studio-freight/react-lenis";
import { ReactNode } from "react";

/** Wraps page content in the shared root-scrolling Lenis instance. */
export default function SmoothScroll({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.15,
        smoothWheel: true,
      }}
    >
      {children}
    </ReactLenis>
  );
}
