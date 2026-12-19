// GSAP and Lenis durations are in seconds. CSS-only controls live in motion.css.
export const motion = {
  ease: "power1.out",
  hero: { stagger: 0.015 },
  headline: { duration: 0.5, stagger: 0.02, lineDelay: 0.085, start: 0.1 },
  enter: { duration: 0.6, stagger: 0.075, offset: 22, start: 0.2 },
  navigation: { entryProgress: 0.58, duration: 0.3, ease: "power1.inOut", stagger: 0.035 },
  exit: { duration: 0.18, opacity: 0.76, offset: 10 },
  scroll: {
    start: "top 88%",
    batchInterval: 0.06,
    textStart: "top 90%",
    textEnd: "bottom 72%",
    wordStagger: 0.05,
    wheelLerp: 0.105,
    minDuration: 0.38,
    maxDuration: 0.78,
    ease: "power2.inOut",
    scrub: 0.4,
    parallax: 12,
    textOpacity: 0.77,
  },
} as const;
