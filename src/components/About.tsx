import { portfolio } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-heading" className="portfolio-section portfolio-about">
      <div className="portfolio-shell grid items-start gap-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <div>
          <p className="portfolio-kicker">About me</p>
          <h2 id="about-heading" className="portfolio-section-title">
            AI &amp; data science student.
          </h2>
        </div>
        <div className="portfolio-card about-copy space-y-5 text-base leading-relaxed sm:text-lg">
          {portfolio.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  );
}
