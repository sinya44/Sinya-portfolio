import { Github, ExternalLink } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon from "./Icon.jsx";
import { projects } from "../data.js";

export default function Projects() {
  return (
    <Section id="projects" label="My work" title="Featured Projects" tint>
      <div className="grid g2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 80}>
            <article className="card lift project">
              {p.image ? (
                <img className="proj-img" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />
              ) : (
                <span className="chip"><Icon name={p.icon} /></span>
              )}
              <h3>{p.title}</h3>
              <p className="muted">{p.text}</p>
              <div className="tags">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
              <div className="btn-row">
                {p.github && <a className="btn btn-outline btn-sm" href={p.github} target="_blank" rel="noopener noreferrer"><Github size={16} /> GitHub</a>}
                {p.demo && <a className="btn btn-primary btn-sm" href={p.demo} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} /> Live Demo</a>}
                {!p.github && !p.demo && <span className="soon">GitHub link coming soon</span>}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
