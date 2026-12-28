import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import Icon from "./Icon.jsx";
import { skills } from "../data.js";

export default function Skills() {
  return (
    <Section id="skills" label="What I do" title="Technical Skills">
      <div className="grid g4">
        {skills.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <div className="card lift">
              <span className="chip"><Icon name={s.icon} /></span>
              <h3>{s.title}</h3>
              <ul className="skill-list">{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
