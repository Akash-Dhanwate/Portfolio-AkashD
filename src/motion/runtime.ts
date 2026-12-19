import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { connectNavigation } from "./navigation";
import { revealSection, rise } from "./reveal";
import { motion } from "./settings";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function mountMotion() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(".portfolio-hero, .portfolio-section"));
  const lenis = new Lenis({
    autoRaf: true,
    lerp: motion.scroll.wheelLerp,
    smoothWheel: matchMedia("(pointer: fine)").matches,
    syncTouch: false,
  });
  const seen = new Set<Element>();
  const entrances = new Map<HTMLElement, gsap.Context>();
  const triggers = gsap.context(() => {});
  const navigation = connectNavigation(lenis, sections, arrive);
  const ticker = document.querySelector<HTMLElement>(".skills-ticker");
  const hero = document.querySelector<HTMLElement>(".portfolio-hero");
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
  });

  function arrive(section: HTMLElement, replayCards = true) {
    if (section === hero && section.querySelector<HTMLInputElement>("#pause-hero")?.checked) return;
    entrances.get(section)?.revert();
    seen.add(section);
    const context = gsap.context(() => {});
    entrances.set(section, context);
    try {
      context.add(() => {
        // ScrollTrigger batches normal scrolling. For explicit navigation,
        // stagger just the cards that will be visible at the landing point.
        const cards = replayCards ? Array.from(section.querySelectorAll(".work-item, .skills-card")) : [];
        const top = section.getBoundingClientRect().top;
        const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        const visible = cards.filter((element) => {
          const y = element.getBoundingClientRect().top - top + padding;
          return y < innerHeight;
        });
        revealSection(section);
        if (visible.length) {
          visible.forEach((card) => seen.add(card));
          gsap.from(visible, { ...rise(), stagger: motion.enter.stagger, delay: motion.enter.start });
        }
      });
    } catch (error) {
      context.revert();
      console.warn("Section animation skipped", error);
    }
  }

  function refresh() {
    lenis.resize();
    ScrollTrigger.refresh();
  }

  function destroy() {
    navigation.destroy();
    observer.disconnect();
    ticker?.removeAttribute("data-offscreen");
    hero?.removeAttribute("data-offscreen");
    document.removeEventListener("toggle", refresh, true);
    triggers.revert();
    entrances.forEach((context) => context.revert());
    lenis.destroy();
  }

  try {
    if (hero) observer.observe(hero);
    if (ticker) observer.observe(ticker);
    document.addEventListener("toggle", refresh, true);
    triggers.add(() => {
      for (const section of sections) {
        if (section === hero) continue;
        const shell = section.querySelector(".portfolio-shell");
        if (!shell) continue;
        const reveal = () => {
          if (!navigation.navigating && !seen.has(section)) arrive(section, false);
        };
        ScrollTrigger.create({
          trigger: shell, start: motion.scroll.start,
          onEnter: reveal, onEnterBack: reveal,
        });
      }

      const revealCards = (items: Element[]) => {
        if (navigation.navigating) return;
        const fresh = items.filter((item) => !seen.has(item));
        if (!fresh.length) return;
        fresh.forEach((item) => seen.add(item));
        triggers.add(() => {
          gsap.from(fresh, { ...rise(), stagger: motion.enter.stagger, clearProps: "transform,opacity" });
        });
      };
      ScrollTrigger.batch(".work-item, .skills-card", {
        start: motion.scroll.start, interval: motion.scroll.batchInterval,
        onEnter: revealCards, onEnterBack: revealCards,
      });

      const props = hero?.querySelector(".hero-tech-props");
      if (props) {
        gsap.to(props, {
          y: -motion.scroll.parallax, ease: "none",
          scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
        });
      }
      for (const paragraph of Array.from(document.querySelectorAll(".about-copy p"))) {
        const split = SplitText.create(paragraph, { type: "words", tag: "span", aria: "none" });
        gsap.from(split.words, {
          opacity: motion.scroll.textOpacity, stagger: motion.scroll.wordStagger, ease: "none",
          scrollTrigger: {
            trigger: paragraph, start: motion.scroll.textStart, end: motion.scroll.textEnd,
            scrub: motion.scroll.scrub,
          },
        });
      }
    });
    return destroy;
  } catch (error) {
    destroy();
    throw error;
  }
}
