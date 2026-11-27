import Section from "./Section.jsx";
import { skills } from "../data/skills.js";
export default function Skills() {
  return (
    <Section id="skills" title="Skills" intro="Technologies I use to build and ship backend systems.">
      <div className="skills-grid">
        {skills.map((c) => (
          <article key={c.title} className={`card skill ${c.featured ? "featured" : ""}`}>
            <h3>{c.title}</h3>
            <ul className="chips">{c.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>
        ))}
      </div>
    </Section>
  );
}
