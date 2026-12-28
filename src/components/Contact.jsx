import { useState } from "react";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import Section from "./Section.jsx";
import { profile } from "../data.js";

const FORM_ID = import.meta.env.VITE_FORMSPREE_ID;
const empty = { name: "", email: "", message: "" };

export default function Contact() {
  const [v, setV] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    const err = {};
    if (v.name.trim().length < 2) err.name = "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) err.email = "Please enter a valid email.";
    if (v.message.trim().length < 10) err.message = "Message should be at least 10 characters.";
    setErrors(err);
    if (Object.keys(err).length) return;

    if (!FORM_ID) {
      const body = encodeURIComponent(`${v.message}\n\nFrom: ${v.name} (${v.email})`);
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio message from " + v.name)}&body=${body}`;
      setStatus("mailto");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!res.ok) throw new Error();
      setStatus("success"); setV(empty);
    } catch { setStatus("error"); }
  }

  return (
    <Section id="contact" label="Get in touch" title="Let's Connect" tint>
      <div className="contact-grid">
        <div>
          <p className="muted lead">I'm always interested in learning, collaborating and exploring new opportunities in technology.</p>
          <ul className="contact-list">
            <li><span className="chip"><Mail size={18} /></span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><span className="chip"><Linkedin size={18} /></span><a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn Profile</a></li>
            <li><span className="chip"><Github size={18} /></span><a href={profile.github} target="_blank" rel="noopener noreferrer">github.com/sinya44</a></li>
          </ul>
        </div>
        <form className="card form" onSubmit={submit} noValidate>
          {[["name", "Name", "text"], ["email", "Email", "email"]].map(([k, l, t]) => (
            <label key={k}>{l}<input type={t} value={v[k]} onChange={set(k)} aria-invalid={!!errors[k]} />{errors[k] && <em>{errors[k]}</em>}</label>
          ))}
          <label>Message<textarea rows="5" value={v.message} onChange={set("message")} aria-invalid={!!errors.message} />{errors.message && <em>{errors.message}</em>}</label>
          <button className="btn btn-primary" type="submit" disabled={status === "sending"}><Send size={16} /> {status === "sending" ? "Sending…" : "Send Message"}</button>
          <div role="status" aria-live="polite">
            {status === "success" && <p className="ok">Message sent. Thank you!</p>}
            {status === "mailto" && <p className="ok">Your email app should open with the message ready to send.</p>}
            {status === "error" && <p className="bad">Could not send. Please email {profile.email} directly.</p>}
          </div>
        </form>
      </div>
    </Section>
  );
}
