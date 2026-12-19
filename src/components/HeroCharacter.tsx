"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";

type Expression = "idle" | "happy" | "sad";

export default function HeroCharacter() {
  const [expression, setExpression] = useState<Expression>("idle");
  const [announcement, setAnnouncement] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(reset.current), []);

  function greet(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    clearTimeout(reset.current);
    setExpression("happy");
  }

  function sayGoodbye(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    clearTimeout(reset.current);
    setExpression("sad");
    reset.current = setTimeout(() => setExpression("idle"), 1150);
  }

  function changeExpression() {
    clearTimeout(reset.current);
    const next = expression === "happy" ? "sad" : "happy";
    setExpression(next);
    setAnnouncement(next === "happy" ? "The character grins." : "The character pouts.");
  }

  return (
    <div className="hero-character-wrap">
      <button
        type="button"
        className="hero-character"
        data-expression={expression}
        onPointerEnter={greet}
        onPointerLeave={sayGoodbye}
        onClick={changeExpression}
      >
        <svg className="hero-character__art" viewBox="0 0 220 220" aria-hidden="true" focusable="false">
          <circle cx="110" cy="111" r="88" fill="var(--violet)" stroke="var(--accent)" strokeWidth="2" />
          <path d="M33 127c20-21 125-36 156-11m-148 40c32-19 109-30 145-19" stroke="var(--accent)" strokeWidth="1.5" opacity=".28" fill="none" />
          <path d="M37 194c6-25 30-34 54-39h38c25 5 47 14 54 39-20 17-43 24-73 24s-53-7-73-24Z" fill="var(--red)" stroke="var(--ink)" strokeWidth="4" />
          <path d="M91 155h38l-4 13q-15 20-30 0z" fill="#efb491" stroke="var(--ink)" strokeWidth="3" />
          <path d="M82 164q8 23 29 23t28-23" fill="none" stroke="var(--cream)" strokeWidth="3" strokeLinecap="round" />
          <path d="M90 181v16m40-16v16" fill="none" stroke="var(--cream)" strokeWidth="2" strokeLinecap="round" />

          <g className="hero-character__head">
            <path d="M57 101c-18-7-21 12-11 23 4 5 10 8 16 5m101-28c18-7 21 12 11 23-4 5-10 8-16 5" fill="#efac87" stroke="var(--ink)" strokeWidth="4" />
            <path d="M58 87c0-31 22-49 52-49s53 18 53 49v25c0 26-23 50-53 50s-52-24-52-50Z" fill="#ffd2aa" stroke="var(--ink)" strokeWidth="4" />
            <path d="M60 119c8 22 25 42 50 42 23 0 42-14 50-35-10 13-29 26-50 26-21 0-40-13-50-33Z" fill="#efad91" opacity=".62" />
            <path d="M45 101 37 85l10-1-8-18 13-2-2-22 18 4 7-20 13 14c8-15 19-25 33-29l-7 22c13-9 35-9 50-16l-7 19 23 3-8 13 16 13-12 4 8 19-13-3-8 17-12-25-14 8-12-27-7 23-15-13-14 20-5-14-18 25-7-11Z" fill="#14121c" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
            <path d="M62 64c16-13 30-20 50-25m14 14c11-7 22-10 33-8" fill="none" stroke="#535067" strokeWidth="3" strokeLinecap="round" />
            <path d="M60 94h43v6h14v-6h43v16h-5v6h-6v6h-24v-6h-6v-9h-18v9h-6v6H71v-6h-6v-6h-5z" fill="#15121f" stroke="var(--ink)" strokeWidth="4" strokeLinejoin="round" />
            <path d="m72 109 7-7m0 9 9-9m40 7 7-7m0 9 9-9" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="square" />
            <path d="M106 124q4 3 8 0" fill="none" stroke="#a45743" strokeWidth="2.5" strokeLinecap="round" />
            <path className="hero-character__cheeks" d="M74 128h8m56 0h8" stroke="#d77664" strokeWidth="3" strokeLinecap="round" />

            <path className="hero-character__idle" d="M98 137q12 7 23-2" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
            <path className="hero-character__happy" d="M92 132q17 7 36-1-3 17-18 18-13 0-18-17Z" fill="var(--cream)" stroke="var(--ink)" strokeWidth="3.5" strokeLinejoin="round" />
            <path className="hero-character__sad" d="M99 144q11-13 24-2" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
          </g>

          <g className="hero-character__happy" fill="none" stroke="var(--lavender)" strokeWidth="2.5" strokeLinecap="round">
            <path d="M27 47v14m-7-7h14m165 20v16m-8-8h16" />
          </g>
          <path className="hero-character__sad" d="M174 130q7 9 7 13a7 7 0 0 1-14 0q0-4 7-13Z" fill="#b5daed" />
        </svg>
        <span className="hero-character__label">Change expression</span>
      </button>
      <span className="sr-only" role="status">{announcement}</span>
    </div>
  );
}
