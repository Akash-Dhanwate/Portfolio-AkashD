/** The selected projects grid using centralized project data. */
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/projects";

/** Renders the responsive selected-work section and its project cards. */
export default function Projects() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="work-heading"
      className="
        relative
        min-h-screen
        bg-[#121212]
        text-white
        py-20
        sm:py-24
        md:py-28
        px-4
        sm:px-6
        md:px-12
        overflow-hidden
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* =========================================
            SECTION HEADER
        ========================================= */}

        <motion.div
          initial={reduceMotion ? false : {
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="
            mb-10
            sm:mb-14
            md:mb-16
          "
        >
          <p
            className="
              text-[9px]
              sm:text-[10px]
              md:text-xs
              uppercase
              tracking-[0.35em]
              sm:tracking-[0.45em]
              md:tracking-[0.5em]
              text-white/30
              mb-4
              sm:mb-5
              md:mb-6
            "
          >
            02 — Selected Work
          </p>

          <h2
            id="work-heading"
            className="
              text-[3.2rem]
              sm:text-6xl
              md:text-8xl
              font-black
              tracking-[-0.06em]
              leading-[0.85]
            "
          >
            THINGS
            <br />
            <span className="text-white/20">
              I BUILD.
            </span>
          </h2>

          <p
            className="
              mt-5
              sm:mt-7
              md:mt-8
              max-w-xl
              text-sm
              sm:text-base
              md:text-lg
              leading-relaxed
              text-white/40
            "
          >
            A collection of software projects, experiments, and ideas
            turned into working products.
          </p>
        </motion.div>


        {/* =========================================
            PROJECT GRID
        ========================================= */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            gap-4
            sm:gap-5
          "
        >

          {projects.map((project, index) => (
            <motion.article
              key={project.id}

              initial={reduceMotion ? false : {
                opacity: 0,
                y: 30,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              viewport={{
                once: true,
                margin: "-80px",
              }}

              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}

              whileHover={reduceMotion ? undefined : {
                y: -6,
              }}

              className="
                group
                relative
                h-[370px]
                sm:h-[350px]
                md:h-[350px]
                rounded-xl
                border
                border-white/10
                bg-[#161616]
                overflow-hidden
              "
            >

              {project.image ? (
                <Image
                  fill
                  src={project.image}
                  alt=""
                  sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 767px) calc(100vw - 3rem), (max-width: 1375px) calc(50vw - 3.625rem), 630px"
                  className="
                    absolute
                    inset-0
                    w-full
                    h-full
                    object-cover
                    opacity-60
                    transition-transform
                    duration-700
                    ease-out
                    motion-safe:group-hover:scale-105
                  "
                  placeholder="blur"
                  blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=="
                />

              ) : null}


              {/* =========================================
                  GENERAL DARK OVERLAY
              ========================================= */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/25
                "
              />


              {/* =========================================
                  BOTTOM DARK GRADIENT
              ========================================= */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#080808]
                  via-black/45
                  to-transparent
                "
              />


              {/* =========================================
                  GLASS CONTENT AREA
              ========================================= */}

              <div
                className="
                  absolute
                  inset-x-2
                  sm:inset-x-3
                  bottom-2
                  sm:bottom-3
                  top-16
                  sm:top-20
                  rounded-lg
                  bg-black/45
                  border
                  border-white/[0.08]
                  shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]
                  transition-all
                  duration-500
                  group-hover:bg-black/50
                "
              />


              {/* =========================================
                  TOP PROJECT INFORMATION
              ========================================= */}

              <div
                className="
                  relative
                  z-10
                  flex
                  items-center
                  justify-between
                  gap-3
                  p-4
                  sm:p-5
                  md:p-6
                "
              >

                <div
                  className="
                    flex
                    min-w-0
                    items-center
                    gap-2
                    sm:gap-3
                  "
                >

                  {/* PROJECT NUMBER */}

                  <span
                    className="
                      shrink-0
                      text-[10px]
                      sm:text-xs
                      font-mono
                      text-white/50
                    "
                  >
                    {project.number}
                  </span>


                  {/* DIVIDER */}

                  <span
                    className="
                      h-px
                      w-4
                      sm:w-6
                      shrink-0
                      bg-white/30
                    "
                  />


                  {/* CATEGORY */}

                  <span
                    className="
                      min-w-0
                      truncate
                      text-[8px]
                      sm:text-[9px]
                      md:text-[10px]
                      font-mono
                      tracking-[0.12em]
                      sm:tracking-[0.18em]
                      md:tracking-[0.2em]
                      text-white/50
                    "
                  >
                    {project.category}
                  </span>

                </div>


                {/* STATUS */}

                <span
                  className={`shrink-0 text-[8px] sm:text-[9px] md:text-[10px] font-mono uppercase tracking-wider ${
                    project.status === "Live"
                      ? "text-white/80"
                      : "text-white/40"
                  }`}
                >
                  {project.status}
                </span>

              </div>


              {/* =========================================
                  PROJECT CONTENT
              ========================================= */}

              <div
                className="
                  relative
                  z-10
                  flex
                  h-[calc(100%-68px)]
                  sm:h-[calc(100%-76px)]
                  flex-col
                  justify-between
                  p-4
                  sm:p-5
                  md:p-6
                "
              >

                <div>

                  {/* =====================================
                      TITLE
                  ===================================== */}

                  <h3
                    className="
                      text-[1.65rem]
                      sm:text-3xl
                      md:text-4xl
                      font-bold
                      tracking-[-0.04em]
                      leading-tight
                      drop-shadow-lg
                      transition-transform
                      duration-500
                      ease-[cubic-bezier(0.16,1,0.3,1)]
                      motion-safe:group-hover:translate-x-1
                    "
                  >
                    {project.title}
                  </h3>


                  {/* =====================================
                      DESCRIPTION
                  ===================================== */}

                  <p
                    className="
                      mt-3
                      sm:mt-4
                      max-w-md
                      text-[12px]
                      sm:text-sm
                      leading-relaxed
                      text-white/60
                      drop-shadow-md
                    "
                  >
                    {project.description}
                  </p>


                  {/* =====================================
                      TECHNOLOGIES
                  ===================================== */}

                  <div
                    className="
                      flex
                      flex-wrap
                      gap-1.5
                      sm:gap-2
                      mt-4
                      sm:mt-5
                    "
                  >
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="
                          rounded-full
                          border
                          border-white/20
                          bg-black/20
                          px-2
                          sm:px-2.5
                          py-1
                          text-[9px]
                          sm:text-[10px]
                          font-mono
                          text-white/60
                          transition-all
                          duration-300
                          group-hover:border-white/30
                          group-hover:text-white/80
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>


                {/* =========================================
                    BOTTOM AREA
                ========================================= */}

                <div
                  className="
                    flex
                    items-center
                    justify-between
                    gap-3
                  "
                >

                  {/* YEAR */}

                  <span
                    className="
                      text-[10px]
                      sm:text-xs
                      font-mono
                      text-white/40
                    "
                  >
                    {project.year}
                  </span>
                </div>

              </div>


              {/* =========================================
                  BOTTOM HOVER LINE
              ========================================= */}

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  h-[1px]
                  w-0
                  bg-white/60
                  transition-all
                  duration-500
                  group-hover:w-full
                "
              />

            </motion.article>
          ))}

        </div>


        {/* =========================================
            SECTION FOOTER
        ========================================= */}

        <div
          className="
            flex
            items-center
            justify-between
            gap-4
            mt-7
            sm:mt-8
            md:mt-10
          "
        >

          <p
            className="
              text-[8px]
              sm:text-[9px]
              md:text-[10px]
              uppercase
              tracking-[0.25em]
              sm:tracking-[0.35em]
              md:tracking-[0.4em]
              text-white/20
            "
          >
            More experiments coming
          </p>

          <span
            className="
              shrink-0
              text-[10px]
              sm:text-xs
              font-mono
              text-white/20
            "
          >
            {projects.length.toString().padStart(2, "0")} PROJECTS
          </span>

        </div>

      </div>
    </section>
  );
}
