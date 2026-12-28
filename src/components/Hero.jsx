import { Github, Linkedin, Mail, Facebook, Instagram, MessageCircle, Download, ArrowRight } from "lucide-react";
import { profile } from "../data.js";

const socials = [
  [Facebook, "Facebook", profile.facebook], [Instagram, "Instagram", profile.instagram],
  [MessageCircle, "WhatsApp", profile.whatsapp], [Linkedin, "LinkedIn", profile.linkedin],
  [Github, "GitHub", profile.github], [Mail, "Email", `mailto:${profile.email}`],
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text fade-up">
          <p className="label">Welcome to my portfolio</p>
          <h1>Hi, I'm <span className="hl">Sinya Lohana</span></h1>
          <p className="role">Python Developer | Data Analyst</p>
          <p className="lead">
            I am a Computer Science student passionate about Python development, data analytics and building practical technology
            solutions. I enjoy solving problems, exploring data and developing meaningful software projects.
          </p>
          <div className="btn-row">
            <a href="#projects" className="btn btn-primary">View My Projects <ArrowRight size={18} /></a>
            <a href={profile.cv} download className="btn btn-outline"><Download size={18} /> Download CV</a>
          </div>
          <div className="socials">
            {socials.map(([Icon, label, href]) => (
              <a key={label} href={href} aria-label={label} title={label}
                 target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"><Icon size={19} /></a>
            ))}
          </div>
        </div>

        <div className="hero-visual fade-up">
          <div className="photo-disc"><div className="photo-frame">
            <img src={profile.photo} alt="Portrait of Sinya Lohana" width="800" height="800" />
          </div></div>
          <pre className="code-card" aria-hidden="true">{`class Sinya:
    role = "Python Developer"
    focus = ["Data", "AI"]
    def build(self):
        return "solutions"`}</pre>
        </div>
      </div>
    </section>
  );
}
