import ExtLink from "./ExtLink.jsx";
import { GithubIcon } from "./Icons.jsx";
export default function ProjectCard({ project: p }) {
  return (
    <article className="card project">
      <div className="project-top">
        <p className="project-type">{p.type}</p>
        <h3>{p.name}</h3>
      </div>
      <div className="project-body">
        <div className="project-desc">{p.description.map((d) => <p key={d}>{d}</p>)}</div>
        <div>
          <h4>Key features</h4>
          <ul className="features">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        </div>
      </div>
      <ul className="chips" aria-label="Tech stack">{p.stack.map((s) => <li key={s}>{s}</li>)}</ul>
      <div className="btn-row">
        <ExtLink href={p.github} className="btn primary"><GithubIcon /> GitHub Repository</ExtLink>
        {p.live && <ExtLink href={p.live} className="btn ghost">Live Demo</ExtLink>}
      </div>
    </article>
  );
}
