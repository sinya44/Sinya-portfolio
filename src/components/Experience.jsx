import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { experience } from "../data.js";

export default function Experience() {
  return (
    <Section id="experience" label="My journey" title="Experience & Internships">
      <ol className="timeline">
        {experience.map((e, i) => (
          <Reveal key={e.org} delay={i * 60}>
            <li className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="card">
                {e.period && <span className="period">{e.period}</span>}
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
                <p className="muted">{e.text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
