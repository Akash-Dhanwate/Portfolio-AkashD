import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section aria-labelledby="skills-heading" className="portfolio-section border-t border-white/10">
      <div className="portfolio-shell">
        <h2 id="skills-heading" className="portfolio-section-title mb-8">Technology skills<span className="text-accent">.</span></h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title} className="portfolio-card p-5">
              <h3 className="mb-4 text-base font-extrabold">{group.title}</h3>
              {/* Preserve list semantics in Safari when Tailwind removes markers. */}
              {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
              <ul role="list" className="flex flex-wrap gap-x-3 gap-y-2 text-sm text-neutral-300">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
