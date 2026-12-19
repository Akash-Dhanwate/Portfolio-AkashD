import { skillGroups } from "@/data/skills";

const skills = Array.from(new Set(skillGroups.flatMap((group) => group.skills)));

export default function Skills() {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-heading" className="portfolio-section portfolio-skills">
      <div className="portfolio-shell">
        <h2 id="skills-heading" className="portfolio-section-title">Technology skills.</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <div key={group.title} className="portfolio-card skills-card">
              <h3>{group.title}</h3>
              {/* Keep list semantics in Safari after Tailwind removes markers. */}
              {/* eslint-disable-next-line jsx-a11y/no-redundant-roles */}
              <ul role="list">
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="skills-ticker">
        <input id="pause-skills" type="checkbox" className="skills-ticker__pause" />
        <label htmlFor="pause-skills">Pause skills strip</label>
        <div className="skills-ticker__window" aria-hidden="true">
          <div className="skills-ticker__track">
            {[0, 1].map((copy) => (
              <div key={copy} className="skills-ticker__group">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
