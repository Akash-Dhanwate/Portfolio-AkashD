/**
 * Draws a local image sequence into a canvas as the opening section scrolls.
 * Respects prefers-reduced-motion and implements LRU caching for memory efficiency.
 */
"use client";

import {
  useEffect,
  useRef,
  useCallback,
  useState,
} from "react";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
  useReducedMotion,
} from "framer-motion";

const FRAME_COUNT = 105;
const MAX_CACHED_FRAMES = 12; // LRU cache size to prevent memory leaks

/** Maps a zero-based animation frame to its local WebP asset. */
const getImagePath = (index: number) =>
  `/sequence/frame_${index.toString().padStart(3, "0")}_delay-0.067s.webp`;

/** Simple LRU cache for loaded images */
class ImageLRUCache {
  private cache = new Map<number, HTMLImageElement>();
  private accessOrder: number[] = [];
  private maxSize: number;

  constructor(maxSize: number) {
    this.maxSize = maxSize;
  }

  get(key: number): HTMLImageElement | undefined {
    const img = this.cache.get(key);
    if (img) {
      // Move to end (most recently used)
      this.accessOrder = this.accessOrder.filter((k) => k !== key);
      this.accessOrder.push(key);
    }
    return img;
  }

  set(key: number, value: HTMLImageElement): void {
    if (this.cache.has(key)) {
      this.accessOrder = this.accessOrder.filter((k) => k !== key);
    } else if (this.cache.size >= this.maxSize) {
      // Evict least recently used
      const lruKey = this.accessOrder.shift();
      if (lruKey !== undefined) {
        const oldImg = this.cache.get(lruKey);
        if (oldImg) {
          oldImg.onload = null;
          oldImg.onerror = null;
          oldImg.src = "";
        }
        this.cache.delete(lruKey);
      }
    }
    this.cache.set(key, value);
    this.accessOrder.push(key);
  }

  has(key: number): boolean {
    return this.cache.has(key);
  }

  clear(): void {
    this.cache.forEach((img) => {
      img.onload = null;
      img.onerror = null;
      img.src = "";
    });
    this.cache.clear();
    this.accessOrder = [];
  }
}

/** Renders the scroll-controlled image sequence and its animated frame. */
export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const cacheRef = useRef(new ImageLRUCache(MAX_CACHED_FRAMES));
  const requestedFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const reduceMotion = useReducedMotion();
  const [staticFrameLoaded, setStaticFrameLoaded] = useState(false);
  const [canvasError, setCanvasError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // ============================================================
  // SQUARE ANIMATION (disabled when reduceMotion is true)
  // ============================================================

  const scale = useTransform(
    scrollYProgress,
    [0, 0.65, 0.82, 1],
    [1, 1, 0.58, 0.58]
  );

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.65, 0.82, 1],
    [0, 0, 28, 28]
  );

  const borderOpacity = useTransform(
    scrollYProgress,
    [0.65, 0.82],
    [0, 1]
  );

  // ============================================================
  // DRAW FRAME
  // ============================================================

  /** Draws a loaded frame with a sharp mobile foreground and fitted desktop image. */
  const renderFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const ctx = ctxRef.current;
      const img = cacheRef.current.get(index);

      if (!canvas || !ctx || !img) {
        return;
      }

      if (!img.complete || img.naturalWidth === 0) {
        return;
      }

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      if (!width || !height) {
        return;
      }

      // ========================================================
      // DEVICE
      // ========================================================

      const isMobile = window.innerWidth < 768;

      // ========================================================
      // CANVAS RESOLUTION
      // ========================================================

      const dpr = isMobile
        ? 1
        : window.devicePixelRatio || 1; // Removed 1.5 cap for better quality on high-DPR screens

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = isMobile ? "medium" : "high";

      // ========================================================
      // IMAGE RATIO
      // ========================================================

      const imageRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = width / height;

      let drawWidth: number;
      let drawHeight: number;
      let x: number;
      let y: number;

      // ========================================================
      // DESKTOP
      // ========================================================

      if (!isMobile) {
        if (imageRatio > canvasRatio) {
          drawHeight = height;
          drawWidth = height * imageRatio;
          x = (width - drawWidth) / 2;
          y = 0;
        } else {
          drawWidth = width;
          drawHeight = width / imageRatio;
          x = 0;
          y = (height - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
      }

      // ========================================================
      // MOBILE
      // ========================================================

      else {
        ctx.clearRect(0, 0, width, height);

        // 2. DRAW BLURRED BACKGROUND
        let bgWidth: number;
        let bgHeight: number;
        let bgX: number;
        let bgY: number;

        if (imageRatio > canvasRatio) {
          bgHeight = height;
          bgWidth = height * imageRatio;
          bgX = (width - bgWidth) / 2;
          bgY = 0;
        } else {
          bgWidth = width;
          bgHeight = width / imageRatio;
          bgX = 0;
          bgY = (height - bgHeight) / 2;
        }

        const bgScale = 1.15;
        bgWidth *= bgScale;
        bgHeight *= bgScale;
        bgX = (width - bgWidth) / 2;
        bgY = (height - bgHeight) / 2;

        ctx.save();
        ctx.filter = "blur(14px)";
        ctx.globalAlpha = 0.45;
        ctx.drawImage(img, bgX, bgY, bgWidth, bgHeight);
        ctx.restore();

        // 3. DRAW MAIN IMAGE
        drawHeight = height;
        drawWidth = height * imageRatio;
        x = (width - drawWidth) / 2;
        y = 0;

        ctx.save();
        ctx.globalAlpha = 1;
        ctx.drawImage(img, x, y, drawWidth, drawHeight);
        ctx.restore();
      }

      currentFrameRef.current = index;
    },
    []
  );

  /** Loads a frame with AbortController support for cleanup */
  const loadFrame = useCallback(
    (index: number): Promise<HTMLImageElement> => {
      return new Promise((resolve, reject) => {
        // Check cache first
        const cached = cacheRef.current.get(index);
        if (cached?.complete && cached.naturalWidth > 0) {
          resolve(cached);
          return;
        }

        const img = new Image();
        img.decoding = "async";
        img.fetchPriority = index === 0 ? "high" : "low";

        const cleanup = () => {
          img.onload = null;
          img.onerror = null;
        };

        img.onload = () => {
          cleanup();
          cacheRef.current.set(index, img);
          resolve(img);
        };

        img.onerror = () => {
          cleanup();
          console.error(`Failed to load frame ${index}:`, getImagePath(index));
          reject(new Error(`Failed to load frame ${index}`));
        };

        img.src = getImagePath(index);
      });
    },
    []
  );

  /** Prefetches nearby frames for smooth scrolling */
  const prefetchFrames = useCallback(
    async (centerFrame: number) => {
      const offsets = [-2, -1, 0, 1, 2, 3, 4, 5, 6];
      await Promise.allSettled(
        offsets.map((offset) => {
          const frameIndex = centerFrame + offset;
          if (frameIndex >= 0 && frameIndex < FRAME_COUNT && !cacheRef.current.has(frameIndex)) {
            return loadFrame(frameIndex);
          }
          return Promise.resolve();
        })
      );
    },
    [loadFrame]
  );

  // ============================================================
  // INITIALIZE: Load first frame for reduced-motion fallback
  // ============================================================

  useEffect(() => {
    let mounted = true;

    const initStaticFrame = async () => {
      try {
        const img = await loadFrame(0);
        if (mounted) {
          cacheRef.current.set(0, img);
          setStaticFrameLoaded(true);
        }
      } catch {
        if (mounted) {
          setCanvasError(true);
        }
      }
    };

    initStaticFrame();

    return () => {
      mounted = false;
    };
  }, [loadFrame]);

  // ============================================================
  // INITIALIZE CANVAS
  // ============================================================

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { desynchronized: true });
    if (!ctx) return;

    ctxRef.current = ctx;

    /** Repaints the current frame when the canvas viewport changes size. */
    const resize = () => {
      if (reduceMotion && staticFrameLoaded) {
        renderFrame(0);
      } else if (!reduceMotion) {
        renderFrame(currentFrameRef.current);
      }
    };

    window.addEventListener("resize", resize);
    resize();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, [renderFrame, reduceMotion, staticFrameLoaded]);

  // ============================================================
  // SCROLL-DRIVEN FRAME REQUESTS (only when not reduced motion)
  // ============================================================

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (reduceMotion) return; // Skip all scroll animation logic

    const progress = Math.max(0, Math.min(1, latest));
    const frame = Math.floor(progress * (FRAME_COUNT - 1));
    requestedFrameRef.current = frame;

    // Prefetch nearby frames
    prefetchFrames(frame);

    // Render the current or nearest available frame
    if (frame === currentFrameRef.current) return;

    for (let distance = 0; distance <= 6; distance += 1) {
      const previousFrame = frame - distance;
      const previousImg = cacheRef.current.get(previousFrame);

      if (previousImg?.complete && previousImg.naturalWidth > 0) {
        if (previousFrame !== currentFrameRef.current) {
          renderFrame(previousFrame);
        }
        return;
      }

      const nextFrame = frame + distance;
      const nextImg = cacheRef.current.get(nextFrame);

      if (nextImg?.complete && nextImg.naturalWidth > 0) {
        if (nextFrame !== currentFrameRef.current) {
          renderFrame(nextFrame);
        }
        return;
      }
    }
  });

  // ============================================================
  // CLEANUP ON UNMOUNT
  // ============================================================

  useEffect(() => {
    const cache = cacheRef.current;
    return () => {
      cache.clear();
    };
  }, []);

  // ============================================================
  // RENDER
  // ============================================================

  // Fallback for canvas errors or reduced motion without loaded frame
  if (canvasError) {
    return (
      <div
        ref={containerRef}
        className="relative h-[500vh] w-full bg-[#121212]"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden bg-[#121212]">
          <div className="text-center text-white/50">
            <p>Unable to load animation</p>
          </div>
        </div>
      </div>
    );
  }

  // Reduced motion: show static first frame
  if (reduceMotion) {
    return (
      <div
        ref={containerRef}
        className="relative h-[500vh] w-full bg-[#121212]"
      >
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div
            style={{
              scale: reduceMotion ? 1 : scale,
              borderRadius: reduceMotion ? 0 : borderRadius,
            }}
            className="relative h-full w-full overflow-hidden"
          >
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="Portfolio artwork"
              className="absolute inset-0 block h-full w-full"
            />
            <motion.div
              style={{ opacity: reduceMotion ? 0 : borderOpacity, borderRadius: reduceMotion ? 0 : borderRadius }}
              className="pointer-events-none absolute inset-0 border border-white/20"
            />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative h-[500vh] w-full bg-[#121212]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        {/* ==================================================
            ANIMATED VIDEO CONTAINER
            ================================================== */}

        <motion.div
          style={{ scale, borderRadius }}
          className="relative h-full w-full overflow-hidden"
        >
          {/* ==================================================
              CANVAS
              ================================================== */}

          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Animated portfolio artwork that changes as you scroll"
            className="absolute inset-0 block h-full w-full"
          />

          {/* ==================================================
              BORDER
              ================================================== */}

          <motion.div
            style={{ opacity: borderOpacity, borderRadius }}
            className="pointer-events-none absolute inset-0 border border-white/20"
          />
        </motion.div>
      </div>
    </div>
  );
}