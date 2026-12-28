import Reveal from "./Reveal.jsx";

export default function Section({ id, label, title, tint = false, children }) {
  return (
    <section id={id} className={`section ${tint ? "tint" : ""}`}>
      <div className="container">
        <Reveal>
          <p className="label">{label}</p>
          <h2 className="title">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
