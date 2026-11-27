import Section from "./Section.jsx";
import { profile } from "../data/profile.js";
export default function About() {
  return (
    <Section id="about" title="About">
      <div className="about-grid">
        <div className="about-text">{profile.about.map((p) => <p key={p}>{p}</p>)}</div>
        <aside className="card lang" aria-label="Languages">
          <h3>Languages</h3>
          <ul>{profile.languages.map((l) => <li key={l.name}><strong>{l.name}</strong><span>{l.level}</span></li>)}</ul>
        </aside>
      </div>
    </Section>
  );
}
