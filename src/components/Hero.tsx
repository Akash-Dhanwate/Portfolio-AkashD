import HeroCharacter from "./HeroCharacter";
import HeroTechProps from "./HeroTechProps";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="portfolio-hero">
      <input id="pause-hero" type="checkbox" className="hero-motion-toggle sr-only" />

      <div className="portfolio-shell portfolio-hero__layout">
        <p className="portfolio-kicker hero-role">{portfolio.role}</p>
        <h1 id="hero-heading" aria-label={portfolio.name} className="portfolio-hero__title">
          {portfolio.displayName.split("\n").map((line, lineIndex) => (
            <span key={line} className="hero-title-line" aria-hidden="true">
              <span>
                {Array.from(line).map((letter, index) => (
                  <span
                    key={index}
                    className="hero-title-letter"
                    style={{ animationDelay: `${(index + lineIndex * 3) * 32}ms` }}
                  >
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </h1>
        <div className="hero-tech-stage">
          <HeroTechProps />
          <HeroCharacter />
        </div>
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

      <label htmlFor="pause-hero" className="hero-motion-label">
        Pause hero motion
      </label>
    </section>
  );
}
