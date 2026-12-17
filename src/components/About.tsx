import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="portfolio-section border-t border-white/10">
      <div className="portfolio-shell grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <p className="portfolio-section-label">About me</p>
          <h2 id="about-heading" className="portfolio-section-title">
            AI &amp; data science <span className="text-accent">student.</span>
          </h2>
        </div>
        <div className="max-w-prose space-y-5 text-base leading-relaxed text-neutral-300 sm:text-lg">
          {portfolio.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <p className="text-neutral-100">I learn by building, breaking, and improving things.</p>
        </div>
      </div>
    </section>
  );
}
