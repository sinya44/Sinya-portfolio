import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data.js";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container foot-inner">
        <p>Designed &amp; Developed by <strong>Sinya Lohana</strong> · © {new Date().getFullYear()}</p>
        <div className="socials">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
