import { gsap } from "gsap";
import type Lenis from "lenis";
import { motion } from "./settings";

const { navigation, exit, scroll } = motion;

/** Run a single interruptible transition per local section jump. */
export function connectNavigation(
  lenis: Lenis,
  sections: HTMLElement[],
  arrive: (section: HTMLElement) => void,
) {
  let pending: HTMLElement | undefined;
  let exitTimeline: gsap.core.Timeline | undefined;
  let restoreFrame = 0;
  const links = document.querySelectorAll(".portfolio-nav__links a");

  function cancel() {
    cancelAnimationFrame(restoreFrame);
    if (pending) {
      pending = undefined;
      lenis.reset();
    }
    exitTimeline?.revert();
    exitTimeline = undefined;
  }

  function goTo(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.target || link.hasAttribute("download")) return;
    const destination = sections.find((section) => "#" + section.id === link.hash);
    if (!destination) return;

    event.preventDefault();
    cancel();
    const from = document.elementFromPoint(innerWidth / 2, innerHeight / 2)
      ?.closest("section[id], footer[id]");
    const outgoing = from?.querySelector(".portfolio-shell");
    const distance = destination.getBoundingClientRect().top;
    const duration = gsap.utils.clamp(scroll.minDuration, scroll.maxDuration,
      scroll.minDuration + Math.abs(distance) / innerHeight * 0.1);

    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
    pending = destination;
    exitTimeline = gsap.timeline();
    if (outgoing && from !== destination) {
      exitTimeline.to(outgoing, {
        y: -Math.sign(distance) * exit.offset, opacity: exit.opacity,
        duration: exit.duration, ease: motion.ease,
      }, 0);
    }
    exitTimeline.from(links, {
      y: 4, opacity: 0.6, duration: navigation.duration,
      ease: navigation.ease, stagger: navigation.stagger,
    }, 0);

    // Start while the new background is coming into view. A same-position
    // jump may complete before the timeline reaches this callback.
    let started = false;
    const enter = () => {
      if (started || pending !== destination) return;
      started = true;
      arrive(destination);
    };
    exitTimeline.call(enter, [], duration * navigation.entryProgress);

    // Lenis reads scroll-padding-top from the root and clamps the last section.
    lenis.scrollTo(destination, {
      duration,
      easing: gsap.parseEase(scroll.ease),
      onComplete: () => {
        if (pending !== destination) return;
        enter();
        pending = undefined;
        exitTimeline?.revert();
        exitTimeline = undefined;
        destination.focus({ preventScroll: true });
      },
    });
  }

  function restore() {
    cancel();
    // Let the browser restore its saved position before measuring the destination.
    restoreFrame = requestAnimationFrame(() => {
      lenis.reset();
      lenis.resize();
      const section = sections.find((item) => item.id === (location.hash.slice(1) || "home"));
      if (section && section.getBoundingClientRect().top < innerHeight &&
          section.getBoundingClientRect().bottom > 0) {
        section.focus({ preventScroll: true });
        arrive(section);
      }
    });
  }

  function interrupt(event: Event) {
    if (!pending) return;
    if (event instanceof KeyboardEvent &&
        !["Tab", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", " "].includes(event.key)) return;
    cancel();
  }

  const events = ["wheel", "touchstart", "pointerdown", "keydown"];
  events.forEach((name) => window.addEventListener(name, interrupt, { capture: true, passive: true }));
  document.addEventListener("click", goTo);
  window.addEventListener("popstate", restore);
  return {
    get navigating() { return !!pending; },
    destroy() {
      cancel();
      events.forEach((name) => window.removeEventListener(name, interrupt, true));
      document.removeEventListener("click", goTo);
      window.removeEventListener("popstate", restore);
    },
  };
}
