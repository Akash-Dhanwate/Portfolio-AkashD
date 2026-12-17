import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="work" aria-labelledby="work-heading" className="portfolio-section border-t border-white/10">
      <div className="portfolio-shell">
        <div className="mb-9 max-w-2xl sm:mb-12">
          <p className="portfolio-section-label">Selected work</p>
          <h2 id="work-heading" className="portfolio-section-title">Things I build<span className="text-accent">.</span></h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-300 sm:text-lg">
            Software projects and experiments in AI, data, and developer tools.
          </p>
        </div>
        {/* Preserve list semantics in Safari when Tailwind removes markers. */}
        {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
        <ul role="list" className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.id} className="min-w-0">
              <article className="portfolio-card flex h-full flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
                  <p className="text-neutral-300">{project.category}</p>
                  <p className="rounded-full border border-white/20 px-2.5 py-1 text-neutral-200">{project.status}</p>
                </div>
                <h3 className="mt-5 text-xl font-extrabold leading-tight sm:text-2xl">
                  {project.href ? (
                    <a href={project.href} className="underline decoration-[var(--accent)] underline-offset-4 hover:text-accent">
                      {project.title}
                    </a>
                  ) : project.title}
                </h3>
                <p className="mb-5 mt-3 max-w-prose leading-relaxed text-neutral-300">{project.description}</p>
                {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
                <ul role="list" aria-label="Technologies" className="mt-auto flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <li key={technology} className="rounded-md bg-white/[0.07] px-2.5 py-1 text-sm text-neutral-200">
                      {technology}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-white/10 pt-3 font-mono text-sm text-neutral-300">{project.year}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
