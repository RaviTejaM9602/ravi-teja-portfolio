import { services } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

const Tags = ({ items }) => (
  <div className="tags">{items.map((t) => <span key={t} className="tag">{t}</span>)}</div>
);

export default function Services() {
  const { featured, items } = services;
  return (
    <section id="services">
      <div className="container">
        <SectionHead eyebrow="What I Can Build" title="How I can help" subtitle="List the kinds of work people can hire you for." />

        <Reveal className="card service-wide">
          <div className="card-icon">{featured.icon}</div>
          <div>
            <h3>{featured.title}</h3>
            <p>{featured.text}</p>
            <Tags items={featured.tags} />
          </div>
        </Reveal>

        <div className="services-grid">
          {items.map((s) => (
            <Reveal key={s.title} className="card">
              <div className="card-icon">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <Tags items={s.tags} />
            </Reveal>
          ))}
        </div>

        <Reveal className="cta-banner">
          <div>
            <strong>Have a project in mind?</strong>
            <p>Tell me about it and I'll reply with honest next steps.</p>
          </div>
          <a href="#contact" className="btn btn-primary">Start a project ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
