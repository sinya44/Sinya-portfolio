import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { nav, profile } from "../data.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const ids = nav.map((n) => n.toLowerCase());
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
      const y = window.scrollY + 140;
      let cur = ids[0];
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.offsetTop <= y) cur = id; });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo">SL</a>
        <nav className={`nav-links ${open ? "open" : ""}`} aria-label="Primary">
          {nav.map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? "active" : ""} onClick={() => setOpen(false)}>{n}</a>
          ))}
          <a href={profile.cv} download className="btn btn-primary btn-sm cv-mobile"><Download size={16} /> Download CV</a>
        </nav>
        <a href={profile.cv} download className="btn btn-primary btn-sm cv-desktop"><Download size={16} /> Download CV</a>
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
}
