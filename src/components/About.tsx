/**
 * The About section introduces Akash and presents a responsive biography
 * in normal document flow, with headings that reveal once as they enter view.
 */
"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Renders the responsive biography and one-time heading reveals. */
export default function About() {
  const reduceMotion = useReducedMotion();

  const headingClass =
    "max-w-full text-balance text-[clamp(2rem,9.5vw,7rem)] font-black leading-[0.9] tracking-[-0.065em] [overflow-wrap:anywhere]";

  return (
    <section
      aria-labelledby="about-heading"
      className="relative w-full overflow-x-clip bg-[#121212] px-[clamp(1rem,4vw,3rem)] py-24 text-white sm:py-28 md:py-36"
    >
      <div className="mx-auto w-full max-w-7xl">
        <p className="mb-8 text-[clamp(0.65rem,0.8vw,0.75rem)] uppercase tracking-[0.35em] text-white/40 sm:mb-10">
          01 — About Me
        </p>

        <div className="space-y-1">
          <motion.h2
            id="about-heading"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={headingClass}
          >
            AI &amp; DATA
          </motion.h2>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={headingClass}
          >
            SCIENCE
          </motion.h2>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className={`${headingClass} text-accent`}
          >
            STUDENT.
          </motion.h2>
        </div>

        <div className="mt-16 space-y-1 sm:mt-20 md:mt-28">
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={headingClass}
          >
            TURNING IDEAS
          </motion.h2>
          <motion.h2
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.45, delay: 0.04, ease: [0.16, 1, 0.3, 1] }}
            className={`${headingClass} bg-gradient-to-r from-neutral-400 via-white to-neutral-500 bg-clip-text text-transparent`}
          >
            INTO REAL SOFTWARE.
          </motion.h2>
        </div>

        <div className="mt-12 w-full max-w-2xl space-y-5 font-mono text-[clamp(0.95rem,1.5vw,1.25rem)] leading-[1.75] text-white/60 sm:mt-16">
          <p>
            I’m Akash Suresh Dhanwate, a B.Tech student in Artificial
            Intelligence and Data Science. I enjoy turning ideas into useful
            software and learning how the systems behind it work.
          </p>
          <p>
            I’m exploring AI, software engineering, and data through hands-on
            projects. I like breaking problems down, experimenting with new
            tools, and building digital experiences that solve real needs.
          </p>
          <p>
            Every idea is an opportunity to build, every bug is a lesson, and
            every project is a chance to improve.
          </p>
        </div>

        <div className="mt-16 border-t border-white/10 pt-7 sm:mt-20 sm:pt-8 md:mt-28">
          <p className="text-[0.65rem] uppercase tracking-[0.3em] text-white/35">
            My mindset
          </p>
          <p className="mt-4 text-[clamp(1.5rem,3.5vw,3rem)] font-bold leading-tight tracking-tight">
            Learn.<span className="text-white/35"> Build.</span>
            <span className="text-white/25"> Break.</span>
            <span className="text-white/15"> Improve.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
