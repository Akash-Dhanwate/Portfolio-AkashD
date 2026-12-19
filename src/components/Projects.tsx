import { projects } from "@/data/projects";
import { socialLinks } from "@/data/social";

const github = socialLinks.find((profile) => profile.label === "GitHub");

export default function Projects() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-heading" className="portfolio-section portfolio-work">
      <div className="portfolio-shell">
        <div className="work-heading">
          <div>
            <p className="portfolio-kicker">Selected work</p>
            <h2 id="work-heading" className="portfolio-section-title">Things I build.</h2>
          </div>
          {github && (
            <a className="portfolio-button portfolio-button--paper" href={github.href}>
              GitHub profile <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
        {/* Keep list semantics in Safari after Tailwind removes markers. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul role="list" className="work-grid">
          {projects.map((project) => (
            <li key={project.id} className={`work-item work-item--${project.visual}`}>
              <article className="work-card">
                <div className="work-card__banner">
                  <p>{project.category}</p>
                  <p className="work-card__status">{project.status} · {project.year}</p>
                </div>
                <div className="work-card__body">
                  <h3>
                    {project.href ? <a href={project.href}>{project.title} <span aria-hidden="true">↗</span></a> : project.title}
                  </h3>
                  <p>{project.description}</p>
                  <details className="work-card__details">
                    <summary>Technology stack</summary>
                    {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                    <ul role="list" aria-label="Technologies" className="work-card__stack">
                      {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </details>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
