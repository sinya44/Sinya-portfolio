import { Mail, Phone, MapPin, GraduationCap } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { about, aboutNote, profile } from "../data.js";

const info = [
  [Mail, "Email", profile.email], [Phone, "Phone", profile.phone],
  [MapPin, "Location", profile.location], [GraduationCap, "Studying", "BSCS, SZABIST University"],
];

export default function About() {
  return (
    <Section id="about" label="Get to know me" title="About Me" tint>
      <div className="about-grid">
        <Reveal><div className="about-text">{about.map((p) => <p key={p}>{p}</p>)}
          <p className="about-note">{aboutNote}</p></div></Reveal>
        <div className="info-grid">
          {info.map(([Icon, l, v], i) => (
            <Reveal key={l} delay={i * 70}>
              <div className="card info"><span className="chip"><Icon size={18} /></span><div><small>{l}</small><strong>{v}</strong></div></div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
