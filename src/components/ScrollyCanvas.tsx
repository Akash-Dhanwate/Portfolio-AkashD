/**
 * Draws a local image sequence into a canvas as the opening section scrolls.
 */
"use client";

import {
  useEffect,
  useRef,
  useCallback,
} from "react";

import {
  motion,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";

const FRAME_COUNT = 105;

/** Maps a zero-based animation frame to its local WebP asset. */
const getImagePath = (index: number) =>
  `/sequence/frame_${index
    .toString()
    .padStart(3, "0")}_delay-0.067s.webp`;

/** Renders the scroll-controlled image sequence and its animated frame. */
export default function ScrollyCanvas() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const canvasRef =
    useRef<HTMLCanvasElement>(null);

  const ctxRef =
    useRef<CanvasRenderingContext2D | null>(null);

  const imagesRef =
    useRef<HTMLImageElement[]>([]);

  const requestedFrameRef =
    useRef(0);

  const currentFrameRef =
    useRef(0);

  const { scrollYProgress } =
    useScroll({
      target: containerRef,
      offset: ["start start", "end end"],
    });

  // ============================================================
  // SQUARE ANIMATION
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
      const canvas =
        canvasRef.current;

      const ctx =
        ctxRef.current;

      const img =
        imagesRef.current[index];

      if (!canvas || !ctx || !img) {
        return;
      }

      if (
        !img.complete ||
        img.naturalWidth === 0
      ) {
        return;
      }

      const width =
        canvas.clientWidth;

      const height =
        canvas.clientHeight;

      if (!width || !height) {
        return;
      }

      // ========================================================
      // DEVICE
      // ========================================================

      const isMobile =
        window.innerWidth < 768;

      // ========================================================
      // CANVAS RESOLUTION
      // ========================================================

      const dpr = isMobile
        ? 1
        : Math.min(
            window.devicePixelRatio || 1,
            1.5
          );

      const pixelWidth = Math.round(width * dpr);
      const pixelHeight = Math.round(height * dpr);

      if (
        canvas.width !== pixelWidth ||
        canvas.height !== pixelHeight
      ) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;

        ctx.setTransform(
          dpr,
          0,
          0,
          dpr,
          0,
          0
        );
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = isMobile ? "medium" : "high";

      // ========================================================
      // IMAGE RATIO
      // ========================================================

      const imageRatio =
        img.naturalWidth /
        img.naturalHeight;

      const canvasRatio =
        width / height;

      let drawWidth: number;
      let drawHeight: number;
      let x: number;
      let y: number;

      // ========================================================
      // DESKTOP
      // ========================================================

      if (!isMobile) {
        /*
         * Keep your original desktop
         * cover behavior.
         */

        if (
          imageRatio >
          canvasRatio
        ) {
          drawHeight =
            height;

          drawWidth =
            height *
            imageRatio;

          x =
            (width -
              drawWidth) /
            2;

          y = 0;
        } else {
          drawWidth =
            width;

          drawHeight =
            width /
            imageRatio;

          x = 0;

          y =
            (height -
              drawHeight) /
            2;
        }

        ctx.clearRect(
          0,
          0,
          width,
          height
        );

        ctx.drawImage(
          img,
          x,
          y,
          drawWidth,
          drawHeight
        );
      }

      // ========================================================
      // MOBILE
      // ========================================================

      else {
        /*
         * =====================================================
         * MOBILE CINEMATIC MODE
         * =====================================================
         *
         * Main image:
         * - 100% screen height
         * - original aspect ratio
         * - centered horizontally
         *
         * Background:
         * - same frame
         * - enlarged
         * - blurred
         * - fills entire screen
         */

        // ------------------------------------------------------
        // 1. CLEAR
        // ------------------------------------------------------

        ctx.clearRect(
          0,
          0,
          width,
          height
        );

        // ------------------------------------------------------
        // 2. DRAW BLURRED BACKGROUND
        // ------------------------------------------------------

        /*
         * Background uses cover.
         */

        let bgWidth: number;
        let bgHeight: number;
        let bgX: number;
        let bgY: number;

        if (
          imageRatio >
          canvasRatio
        ) {
          bgHeight =
            height;

          bgWidth =
            height *
            imageRatio;

          bgX =
            (width -
              bgWidth) /
            2;

          bgY = 0;
        } else {
          bgWidth =
            width;

          bgHeight =
            width /
            imageRatio;

          bgX = 0;

          bgY =
            (height -
              bgHeight) /
            2;
        }

        /*
         * Slight zoom on background.
         */

        const bgScale = 1.15;

        bgWidth *= bgScale;
        bgHeight *= bgScale;

        bgX =
          (width -
            bgWidth) /
          2;

        bgY =
          (height -
            bgHeight) /
          2;

        /*
         * Blur background.
         */

        ctx.save();

        ctx.filter =
          "blur(14px)";

        ctx.globalAlpha = 0.45;

        ctx.drawImage(
          img,
          bgX,
          bgY,
          bgWidth,
          bgHeight
        );

        ctx.restore();

        // ------------------------------------------------------
        // 3. DRAW MAIN IMAGE
        // ------------------------------------------------------

        /*
         * FULL HEIGHT.
         */

        drawHeight =
          height;

        drawWidth =
          height *
          imageRatio;

        /*
         * Center horizontally.
         */

        x =
          (width -
            drawWidth) /
          2;

        y = 0;

        /*
         * Draw sharp foreground.
         */

        ctx.save();

        ctx.globalAlpha = 1;

        ctx.drawImage(
          img,
          x,
          y,
          drawWidth,
          drawHeight
        );

        ctx.restore();
      }

      // ========================================================
      // CURRENT FRAME
      // ========================================================

      currentFrameRef.current =
        index;
    },
    []
  );

  /** Starts a frame request once and draws it if it is still the desired frame. */
  const requestFrame = useCallback((index: number) => {
    const image = imagesRef.current[index];

    if (!image || image.hasAttribute("src")) {
      return;
    }

    image.decoding = "async";
    image.fetchPriority = index === 0 ? "high" : "low";
    image.onload = () => {
      if (requestedFrameRef.current === index) {
        renderFrame(index);
      }
    };
    image.onerror = () => {
      console.error(`Failed to load frame ${index}:`, getImagePath(index));
    };
    image.src = getImagePath(index);
  }, [renderFrame]);

  // Load only the opening frames at first. Scrolling requests the frames around
  // the playhead, so visitors who leave early do not download the full sequence.
  useEffect(() => {
    imagesRef.current = Array.from({ length: FRAME_COUNT }, () => new Image());
    requestFrame(0);
    requestFrame(1);
    requestFrame(2);
    requestFrame(3);

    return () => {
      imagesRef.current.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [requestFrame]);

  // ============================================================
  // INITIALIZE CANVAS
  // ============================================================

  useEffect(() => {
    const canvas =
      canvasRef.current;

    if (!canvas) {
      return;
    }

    const ctx = canvas.getContext("2d", { desynchronized: true });

    if (!ctx) {
      return;
    }

    ctxRef.current = ctx;

    /** Repaints the current frame when the canvas viewport changes size. */
    const resize = () => {
      renderFrame(
        currentFrameRef.current
      );
    };

    window.addEventListener(
      "resize",
      resize
    );

    resize();

    return () => {
      window.removeEventListener(
        "resize",
        resize
      );
    };
  }, [renderFrame]);

  /** Requests nearby image frames and draws the frame selected by scroll position. */
  useMotionValueEvent(
    scrollYProgress,
    "change",
    (latest) => {
      const progress =
        Math.max(
          0,
          Math.min(1, latest)
        );

      const frame =
        Math.floor(
          progress *
            (FRAME_COUNT - 1)
        );

      requestedFrameRef.current = frame;

      for (let offset = -2; offset <= 6; offset += 1) {
        requestFrame(frame + offset);
      }

      if (frame === currentFrameRef.current) return;

      for (let distance = 0; distance <= 6; distance += 1) {
        const previousFrame = frame - distance;
        const previousImage = imagesRef.current[previousFrame];

        if (
          previousImage?.complete &&
          previousImage.naturalWidth > 0
        ) {
          if (previousFrame !== currentFrameRef.current) {
            renderFrame(previousFrame);
          }
          return;
        }

        const nextFrame = frame + distance;
        const nextImage = imagesRef.current[nextFrame];

        if (nextImage?.complete && nextImage.naturalWidth > 0) {
          if (nextFrame !== currentFrameRef.current) {
            renderFrame(nextFrame);
          }
          return;
        }
      }
    }
  );

  // ============================================================
  // RENDER
  // ============================================================

  return (
    <div
      ref={containerRef}
      className="
        relative
        h-[500vh]
        w-full
        bg-[#121212]
      "
    >
      <div
        className="
          sticky
          top-0
          flex
          h-screen
          w-full
          items-center
          justify-center
          overflow-hidden
        "
      >

        {/* ==================================================
            ANIMATED VIDEO CONTAINER
            ================================================== */}

        <motion.div
          style={{
            scale,
            borderRadius,
          }}
          className="
            relative
            h-full
            w-full
            overflow-hidden
          "
        >

          {/* ==================================================
              CANVAS
              ================================================== */}

          <canvas
            ref={canvasRef}
            role="img"
            aria-label="Animated portfolio artwork that changes as you scroll"
            className="
              absolute
              inset-0
              block
              h-full
              w-full
            "
          />

          {/* ==================================================
              BORDER
              ================================================== */}

          <motion.div
            style={{
              opacity:
                borderOpacity,
              borderRadius,
            }}
            className="
              pointer-events-none
              absolute
              inset-0
              border
              border-white/20
            "
          />

        </motion.div>

      </div>
    </div>
  );
}
