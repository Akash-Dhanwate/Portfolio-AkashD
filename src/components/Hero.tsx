import type { CSSProperties } from "react";
import HeroCharacter from "./HeroCharacter";
import HeroTechProps from "./HeroTechProps";
import { portfolio } from "@/data/portfolio";

export default function Hero() {
  const lines = portfolio.displayName.split("\n");
  return (
    <section id="home" tabIndex={-1} aria-labelledby="hero-heading" className="portfolio-hero">
      <input id="pause-hero" type="checkbox" className="hero-motion-toggle sr-only" />

      <div className="hero-texture" aria-hidden="true" />

      <div className="portfolio-shell portfolio-hero__layout">
        <p className="portfolio-kicker hero-role">{portfolio.role}</p>
        <h1 id="hero-heading" aria-label={portfolio.name} className="portfolio-hero__title">
          {lines.map((line, lineIndex) => (
            <span key={line} className="hero-title-line" aria-hidden="true">
              <span>
                {Array.from(line).map((letter, index) => (
                  <span
                    key={index}
                    className="hero-title-letter"
                    data-letter={letter}
                    style={{
                      "--glyph": Array.from(lines.slice(0, lineIndex).join("")).length + index,
                    } as CSSProperties}
                  >
                    <span>{letter}</span>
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

      <div className="hero-readout">
        <p className="hero-readout__lines">
          <span className="sr-only">{portfolio.techLines.join(" ")}</span>
          {portfolio.techLines.map((line, index) => (
            <span
              key={line}
              aria-hidden="true"
              className="hero-readout__message"
              style={{ "--index": index } as CSSProperties}
            >
              {line}
            </span>
          ))}
        </p>
        <label htmlFor="pause-hero" className="hero-motion-label">
          <span className="sr-only">Pause hero motion</span>
        </label>
      </div>
    </section>
  );
}
