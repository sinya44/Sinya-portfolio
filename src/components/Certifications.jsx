import { Award, ExternalLink } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { certs } from "../data.js";

export default function Certifications() {
  return (
    <Section id="certifications" label="Learning" title="Certifications">
      <div className="grid g4">
        {certs.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <div className="card lift cert">
              {c.image ? (
                <img className="cert-img" src={c.image} alt={`${c.title} certificate`} loading="lazy" />
              ) : (
                <span className="chip"><Award size={20} /></span>
              )}
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer}</p>
              {c.date && <p className="cert-date">{c.date}</p>}
              {c.link && (
                <a className="btn btn-outline btn-sm" href={c.link} target="_blank" rel="noopener noreferrer">
                  <ExternalLink size={15} /> View Certificate
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
