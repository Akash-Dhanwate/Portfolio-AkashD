import { portfolio } from "@/data/portfolio";
import portrait from "@/app/hero-portrait.webp";

export default function Hero() {
  const [firstName, lastName] = portfolio.displayName.split("\n");

  return (
    <section id="home" aria-labelledby="hero-heading" className="portfolio-hero">
      <div className="portfolio-hero__layout mx-auto max-w-7xl">
        <div className="portfolio-hero__content">
          <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-neutral-300">
            <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[var(--accent)]" />
            {portfolio.role}
          </p>
          <h1 id="hero-heading" aria-label={portfolio.name} className="portfolio-hero__title font-extrabold">
            {firstName}
            <span className="block text-accent">{lastName}</span>
          </h1>
          <p className="mt-6 max-w-[28ch] text-lg leading-relaxed text-neutral-300 sm:text-xl">
            {portfolio.tagline}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#work"
              className="inline-flex min-h-12 items-center gap-4 rounded-md bg-[#f2eeeb] px-5 font-semibold text-[#141414] transition-colors hover:bg-white"
            >
              View my work <span aria-hidden="true">↗</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-12 items-center font-medium text-neutral-300 underline-offset-4 hover:text-white hover:underline"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div className="portfolio-hero__portrait">
          {/* This WebP is already optimized and the browser can load it from the HTML. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={portrait.src}
            alt=""
            width={portrait.width}
            height={portrait.height}
            fetchPriority="high"
            className="portfolio-hero__image absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
