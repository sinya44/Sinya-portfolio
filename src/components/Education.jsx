import { GraduationCap } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { education } from "../data.js";

export default function Education() {
  return (
    <Section id="education" label="Academic background" title="Education" tint>
      <ol className="timeline">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 70}>
            <li className="tl-item">
              <span className="tl-dot" aria-hidden="true" />
              <div className="card edu">
                <span className="chip big"><GraduationCap size={26} /></span>
                <div>
                  <span className="period">{e.period}</span>
                  <h3>{e.degree}</h3>
                  <p className="org">{e.school}</p>
                </div>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
