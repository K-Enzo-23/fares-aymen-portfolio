import Section from "./Section.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../data/projects.js";
export default function Projects() {
  return (
    <Section id="projects" title="Projects" intro="Backend-focused projects with real source code on GitHub.">
      <div className="projects">{projects.map((p) => <ProjectCard key={p.name} project={p} />)}</div>
    </Section>
  );
}
