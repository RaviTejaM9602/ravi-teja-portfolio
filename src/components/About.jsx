import { about } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <SectionHead eyebrow="About" title={about.headline} subtitle={about.subtitle} />
        <div className="about-grid">
          <Reveal className="card about-intro">
            <h3>Who I am</h3>
            <p>{about.story}</p>
            <div className="tags">
              {about.tags.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
          </Reveal>
          <div className="about-cards">
            {about.cards.map((c) => (
              <Reveal key={c.title} className="card">
                <div className="card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
