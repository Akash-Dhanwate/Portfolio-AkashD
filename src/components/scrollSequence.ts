import type { MotionValue } from "framer-motion";

const FRAME_COUNT = 105;
const MAX_PENDING = 3;
const MAX_CANVAS_PIXELS = 1_500_000;

export function getFramePath(index: number) {
  return `/sequence/frame_${index.toString().padStart(3, "0")}_delay-0.067s.webp`;
}

export function mountScrollSequence(
  container: HTMLElement,
  canvas: HTMLCanvasElement,
  progress: MotionValue<number>
) {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compactViewport = window.matchMedia("(max-width: 767px)");
  const context = canvas.getContext("2d", { alpha: false });

  if (!context) {
    container.dataset.static = "";
    return () => delete container.dataset.static;
  }
  const ctx = context;

  const pending = new Map<number, HTMLImageElement>();
  const decoded = new Map<number, HTMLImageElement>();
  const failed = new Set<number>();
  let wanted: number[] = [];
  let target = 0;
  let direction = 1;
  let displayed = 0;
  let displayedImage: HTMLImageElement | undefined;
  let visible = false;
  let contextLost = false;
  let needsResize = true;
  let animationFrame: number | undefined;

  function frameAt(value: number) {
    return Math.round(Math.max(0, Math.min(1, value)) * (FRAME_COUNT - 1));
  }

  function schedulePaint() {
    if (animationFrame === undefined) {
      animationFrame = requestAnimationFrame(paint);
    }
  }

  function loadFrames() {
    for (const index of wanted) {
      if (pending.size >= MAX_PENDING) break;
      if (decoded.has(index) || pending.has(index) || failed.has(index)) continue;

      const image = new Image();
      pending.set(index, image);
      image.decoding = "async";
      image.fetchPriority = index === target ? "auto" : "low";
      image.src = getFramePath(index);

      const finish = (loaded: boolean) => {
        if (pending.get(index) !== image) return;
        pending.delete(index);

        if (wanted.includes(index)) {
          if (loaded) {
            decoded.set(index, image);
            schedulePaint();
          } else {
            failed.add(index);
          }
        }

        loadFrames();
      };

      image.decode().then(
        () => finish(true),
        () => finish(false)
      );
    }
  }

  function updateTarget(next: number) {
    const jump = Math.abs(next - target);
    if (next !== target) direction = Math.sign(next - target);
    target = next;

    // Prioritize the exact frame, then warm more frames in the scroll direction.
    const offsets = [0, 1, 2, -1, 3, 4, -2, 5, 6, 7];
    wanted = offsets
      .map((offset) => target + offset * direction)
      .filter((index) => index > 0 && index < FRAME_COUNT);

    decoded.forEach((_, index) => {
      if (!wanted.includes(index)) decoded.delete(index);
    });
    failed.forEach((index) => {
      if (!wanted.includes(index)) failed.delete(index);
    });
    if (jump >= offsets.length) {
      pending.forEach((image, index) => {
        if (wanted.includes(index)) return;
        pending.delete(index);
        image.removeAttribute("src");
      });
    }

    loadFrames();
    schedulePaint();
  }

  function paint() {
    animationFrame = undefined;
    const resize = needsResize;
    needsResize = false;

    if (target === 0) {
      displayed = 0;
      displayedImage = undefined;
      delete canvas.dataset.ready;
      return;
    }

    // Keep the previous image until a ready frame moves it toward the target.
    // Avoid jumping past the target or flashing an older frame on fast scroll.
    let next = displayed;
    decoded.forEach((_, index) => {
      if (
        Math.abs(index - target) < Math.abs(next - target) &&
        index >= Math.min(displayed, target) &&
        index <= Math.max(displayed, target)
      ) {
        next = index;
      }
    });

    const image = decoded.get(next) ?? displayedImage;
    if (!image || (next === displayed && !resize)) return;

    if (resize || canvas.dataset.ready === undefined) {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) {
        needsResize = true;
        return;
      }

      const scale = Math.min(
        window.devicePixelRatio || 1,
        compactViewport.matches ? 1 : 1.5,
        Math.sqrt(MAX_CANVAS_PIXELS / (width * height))
      );
      const pixelWidth = Math.max(1, Math.floor(width * scale));
      const pixelHeight = Math.max(1, Math.floor(height * scale));
      if (canvas.width !== pixelWidth) canvas.width = pixelWidth;
      if (canvas.height !== pixelHeight) canvas.height = pixelHeight;
    }

    const cover = Math.max(
      canvas.width / image.naturalWidth,
      canvas.height / image.naturalHeight
    );
    const width = image.naturalWidth * cover;
    const height = image.naturalHeight * cover;
    ctx.drawImage(image, (canvas.width - width) / 2, (canvas.height - height) / 2, width, height);
    displayed = next;
    displayedImage = image;
    canvas.dataset.ready = "";
  }

  function stop() {
    if (animationFrame !== undefined) {
      cancelAnimationFrame(animationFrame);
      animationFrame = undefined;
    }
    wanted = [];
    pending.forEach((image) => image.removeAttribute("src"));
    pending.clear();
    decoded.clear();
    failed.clear();
    target = 0;
    direction = 1;
    displayed = 0;
    displayedImage = undefined;
    needsResize = true;
    delete canvas.dataset.ready;
    canvas.width = 1;
    canvas.height = 1;
  }

  function isActive() {
    return visible && !document.hidden && !motionPreference.matches && !contextLost;
  }

  function sync() {
    if (isActive()) {
      updateTarget(frameAt(progress.get()));
    } else {
      stop();
    }
  }

  function resize() {
    needsResize = true;
    if (isActive()) schedulePaint();
  }

  function loseContext() {
    contextLost = true;
    stop();
  }

  function restoreContext() {
    contextLost = false;
    sync();
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  // Observe the sticky viewport so the callback runs when it leaves the screen.
  intersection.observe(canvas.closest(".scroll-hero__viewport") ?? container);
  const dimensions = new ResizeObserver(resize);
  dimensions.observe(canvas);
  window.addEventListener("resize", resize);
  motionPreference.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("contextlost", loseContext);
  canvas.addEventListener("contextrestored", restoreContext);

  const unsubscribe = progress.on("change", (value) => {
    const next = frameAt(value);
    if (isActive() && next !== target) updateTarget(next);
  });

  return () => {
    unsubscribe();
    intersection.disconnect();
    dimensions.disconnect();
    window.removeEventListener("resize", resize);
    motionPreference.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
    canvas.removeEventListener("contextlost", loseContext);
    canvas.removeEventListener("contextrestored", restoreContext);
    stop();
  };
}
