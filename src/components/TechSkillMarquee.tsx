/** A logo-only, continuously looping strip of the technologies used by Akash. */
"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";

const skills = [
  {
    name: "React",
    color: "#61DAFB",
    icon: (
      <g fill="none" stroke="currentColor" strokeWidth="1.6">
        <ellipse cx="12" cy="12" rx="10" ry="4" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </g>
    ),
  },
  {
    name: "Next.js",
    color: "#FFFFFF",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" fill="#111111" />
        <path d="M8 17V7l8 10V7" fill="none" stroke="white" strokeWidth="1.8" />
      </>
    ),
  },
  {
    name: "TypeScript",
    color: "#3178C6",
    icon: (
      <>
        <path d="M3 3h18v18H3z" fill="currentColor" />
        <text x="5" y="16" fill="white" fontSize="8" fontWeight="700">TS</text>
      </>
    ),
  },
  {
    name: "JavaScript",
    color: "#F7DF1E",
    icon: (
      <>
        <path d="M3 3h18v18H3z" fill="currentColor" />
        <text x="5" y="16" fill="#1C1C1C" fontSize="8" fontWeight="700">JS</text>
      </>
    ),
  },
  {
    name: "Python",
    color: "#3776AB",
    icon: (
      <>
        <path d="M12 3c-4.4 0-4.1 1.9-4.1 1.9v3.2h4.2v1H6.2c-2.5 0-3.2 2-3.2 4s.8 3.7 3.2 3.7h2v-2.2c0-2.2 1.8-4 4.1-4h3.4c1.2 0 2.2-1 2.2-2.2V5.3C17.9 3.2 14.9 3 12 3Z" fill="#3776AB" />
        <circle cx="10" cy="5.5" r=".8" fill="white" />
        <path d="M12 21c4.4 0 4.1-1.9 4.1-1.9v-3.2h-4.2v-1h5.9c2.5 0 3.2-2 3.2-4s-.8-3.7-3.2-3.7h-2v2.2c0 2.2-1.8 4-4.1 4H8.3c-1.2 0-2.2 1-2.2 2.2v3.1C6.1 20.8 9.1 21 12 21Z" fill="#FFD43B" />
        <circle cx="14" cy="18.5" r=".8" fill="white" />
      </>
    ),
  },
  {
    name: "Java",
    color: "#E76F00",
    icon: (
      <g fill="none" strokeLinecap="round" strokeWidth="1.7">
        <path d="M12 3c-2 2 2 2.4 0 4.2M8.5 5c-2 2 2 2.4 0 4.2" stroke="#E76F00" />
        <path d="M6 12h12l-1.2 7H7.2L6 12Z" fill="#5382A1" stroke="#5382A1" />
        <path d="M5 10c2 1 12 1 14 0M9 21h8" stroke="#5382A1" />
      </g>
    ),
  },
  {
    name: "Node.js",
    color: "#68A063",
    icon: (
      <>
        <path d="m12 2.5 8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2L12 2.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <text x="6.5" y="14" fill="currentColor" fontSize="6.5" fontWeight="700">JS</text>
      </>
    ),
  },
  {
    name: "Tailwind CSS",
    color: "#38BDF8",
    icon: (
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2">
        <path d="M3 9c1.5-3.3 4-4.2 7.5-2.7 1.4.6 2.3 1.6 3 2.7 1.1 1.7 2.2 2.5 4.2 2.5 1.4 0 2.5-.5 3.3-1.5" />
        <path d="M3 16c1.5-3.3 4-4.2 7.5-2.7 1.4.6 2.3 1.6 3 2.7 1.1 1.7 2.2 2.5 4.2 2.5 1.4 0 2.5-.5 3.3-1.5" />
      </g>
    ),
  },
  {
    name: "HTML5",
    color: "#E34F26",
    icon: (
      <>
        <path d="m4 2 1.4 17L12 22l6.6-3L20 2H4Z" fill="currentColor" />
        <text x="8" y="15" fill="white" fontSize="9" fontWeight="700">5</text>
      </>
    ),
  },
  {
    name: "CSS3",
    color: "#1572B6",
    icon: (
      <>
        <path d="m4 2 1.4 17L12 22l6.6-3L20 2H4Z" fill="currentColor" />
        <text x="8" y="15" fill="white" fontSize="9" fontWeight="700">3</text>
      </>
    ),
  },
  {
    name: "Git",
    color: "#F05032",
    icon: (
      <g fill="none" stroke="white" strokeWidth="1.5">
        <path d="m12 3 9 9-9 9-9-9 9-9Z" fill="currentColor" stroke="currentColor" />
        <path d="M9 9l6 6m0-6-6 6" />
        <circle cx="9" cy="9" r="1.2" fill="white" />
        <circle cx="15" cy="9" r="1.2" fill="white" />
        <circle cx="15" cy="15" r="1.2" fill="white" />
      </g>
    ),
  },
  {
    name: "GitHub",
    color: "#FFFFFF",
    icon: (
      <path
        d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.31-3.76-1.31-.5-1.28-1.25-1.62-1.25-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.72 1.15 1.72 1.15 1 1.7 2.6 1.21 3.23.92.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.23 1.15-3.01-.12-.28-.5-1.43.1-2.97 0 0 .94-.3 3.06 1.16a10.6 10.6 0 0 1 5.58 0c2.12-1.46 3.06-1.16 3.06-1.16.6 1.54.22 2.69.1 2.97.71.78 1.15 1.79 1.15 3.01 0 4.3-2.62 5.24-5.11 5.52.4.35.75 1.06.75 2.14v3.17c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"
        fill="currentColor"
      />
    ),
  },
  {
    name: "Flutter",
    color: "#54C5F8",
    icon: (
      <g fill="currentColor">
        <path d="M14.1 2 3 13.1l3.4 3.4L21 2h-6.9Z" />
        <path d="m14.1 12.2-4.4 4.4 3.4 3.4 4.4-4.4-3.4-3.4Z" opacity=".75" />
        <path d="m9.7 16.6 3.4-3.4 6.8 6.8H13l-3.3-3.4Z" opacity=".55" />
      </g>
    ),
  },
  {
    name: "Android",
    color: "#3DDC84",
    icon: (
      <g fill="currentColor" stroke="currentColor" strokeLinecap="round" strokeWidth="1.4">
        <path d="m6.6 5 1.6 2.2m9.2-2.2L15.8 7" fill="none" />
        <path d="M5 10a7 7 0 0 1 14 0H5Z" />
        <path d="M5 11h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7Z" />
        <path d="M3 12v5m18-5v5M9 20v2m6-2v2" fill="none" />
        <circle cx="9" cy="8.5" r=".7" fill="#121212" stroke="none" />
        <circle cx="15" cy="8.5" r=".7" fill="#121212" stroke="none" />
      </g>
    ),
  },
];

/** Renders brand-colored skill marks in a seamless, hover-paused marquee. */
export default function TechSkillMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const visible = useInView(sectionRef);
  const [paused, setPaused] = useState(false);

  return (
    <section ref={sectionRef} className="tech-marquee" aria-label="Technology skills">
      <button
        type="button"
        aria-controls="tech-skills-track"
        onClick={() => setPaused(!paused)}
        className="tech-marquee__control absolute bottom-2 right-3 z-10 rounded-md border border-white/20 bg-[#181818] px-3 py-2 text-xs text-white"
      >
        {paused ? "Resume skills animation" : "Pause skills animation"}
      </button>
      <div
        id="tech-skills-track"
        className="tech-marquee__track"
        data-playing={visible && !paused ? "" : undefined}
      >
        {[0, 1].map((copy) => (
          <div
            className="tech-marquee__group"
            key={copy}
            aria-hidden={copy === 1}
          >
            {skills.map((skill) => (
              <span
                className="tech-marquee__item"
                key={skill.name}
                role="img"
                aria-label={skill.name}
                style={{ color: skill.color }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="tech-marquee__icon"
                >
                  {skill.icon}
                </svg>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
