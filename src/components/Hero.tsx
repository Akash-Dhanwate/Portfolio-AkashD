import { portfolio } from "@/data/portfolio";
import portrait from "@/app/hero-portrait.webp";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="portfolio-hero">
      <div className="portfolio-shell portfolio-hero__layout">
        <div className="portfolio-hero__content">
          <p className="portfolio-kicker hero-role">{portfolio.role}</p>
          <h1 id="hero-heading" aria-label={portfolio.name} className="portfolio-hero__title">
            {portfolio.displayName.split("\n").map((line) => (
              <span key={line} className="hero-title-line" aria-hidden="true">
                <span>{line}</span>
              </span>
            ))}
          </h1>
          <p className="hero-summary">{portfolio.tagline}</p>
          <div className="hero-actions">
            <a href="#work" className="portfolio-button">
              View my work <span aria-hidden="true">↘</span>
            </a>
            <a href="#contact" className="portfolio-button portfolio-button--red">
              Get in touch <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="portfolio-hero__frame">
          <div className="portfolio-hero__portrait">
            {/* The portrait is a pre-compressed WebP and can load directly from the HTML. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={portrait.src}
              alt=""
              width={portrait.width}
              height={portrait.height}
              fetchPriority="high"
              className="portfolio-hero__image"
            />
          </div>
          <div className="portfolio-hero__caption">
            <span>Based in {portfolio.location}</span>
            <span className="portfolio-hero__spark" aria-hidden="true">✳</span>
          </div>
        </div>
      </div>
    </section>
  );
}
