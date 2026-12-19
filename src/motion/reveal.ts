import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";
import { motion } from "./settings";

const { enter, headline } = motion;

export function rise() {
  return { y: enter.offset, opacity: 0.32, duration: enter.duration, ease: motion.ease };
}

/** Split only for the reveal, then restore the original responsive markup. */
export function revealSection(section: HTMLElement) {
  const timeline = gsap.timeline({ defaults: { ease: motion.ease } });
  const heading = section.querySelector<HTMLElement>(".portfolio-section-title");
  const label = section.querySelector(".portfolio-kicker");
  const support = section.querySelectorAll(
    ".work-heading .portfolio-button, .about-copy, #contact p:not(.portfolio-kicker), #contact li"
  );

  if (label) timeline.from(label, rise(), 0);
  if (heading) {
    const split = SplitText.create(heading, {
      type: "lines,words,chars",
      tag: "span",
      mask: "lines",
      aria: "auto",
      linesClass: "motion-line",
    });
    timeline.from(split.lines, {
      yPercent: 65,
      duration: headline.duration,
      stagger: headline.lineDelay,
    }, headline.start);
    timeline.from(split.chars, {
      yPercent: 25,
      opacity: 0.2,
      duration: headline.duration,
      stagger: headline.stagger,
    }, headline.start);
    timeline.call(() => split.revert());
  } else {
    // The hero already has accessible, server-rendered letters for its hover effect.
    const letters = section.querySelectorAll(".hero-title-letter");
    if (letters.length) {
      timeline.from(letters, {
        yPercent: 85, opacity: 0.35, duration: enter.duration, stagger: motion.hero.stagger,
      }, headline.start);
    }
    const heroContent = section.querySelectorAll(".hero-tech-stage, .hero-summary, .hero-actions a");
    if (heroContent.length) timeline.from(heroContent, { ...rise(), stagger: enter.stagger }, enter.start);
  }
  if (support.length) timeline.from(support, { ...rise(), stagger: enter.stagger }, enter.start);
  return timeline;
}
