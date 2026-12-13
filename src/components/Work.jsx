import { useState } from "react";
import { projects } from "../data.js";
import SectionHead from "./SectionHead.jsx";

const FILTER_LABELS = { all: "All", web: "Web", ai: "AI" };

function ProjectCard({ p }) {
  return (
    <a className="project" href={p.url} target="_blank" rel="noopener noreferrer">
      <div className="project-thumb">
        {p.image ? (
          <img src={p.image} alt={`${p.title} preview`} loading="lazy" />
        ) : (
          <div className="ph" style={{ background: "linear-gradient(135deg,#1b1640,#0b2a33)" }}>{p.emoji}</div>
        )}
        {p.live ? (
          <span className="badge" style={{ color: "var(--green)" }}>● Live</span>
        ) : (
          <span className="badge">Demo</span>
        )}
        <div className="project-title">
          <strong>{p.title}</strong>
          <small>{p.subtitle}</small>
        </div>
      </div>
      <div className="project-body">
        <p>{p.desc}</p>
        <div className="metric">↗ {p.metric}</div>
      </div>
    </a>
  );
}

export default function Work() {
  const [filter, setFilter] = useState("all");
  const categories = ["all", ...new Set(projects.map((p) => p.category))];
  const shown = projects.filter((p) => filter === "all" || p.category === filter);

  return (
    <section id="work">
      <div className="container">
        <SectionHead
          eyebrow="Selected Work"
          title="Things I've built and shipped"
          subtitle="Each card follows a simple formula: the problem → what you built → the result."
        />
        <div className="filter-bar">
          {categories.map((c) => (
            <button key={c} className={filter === c ? "active" : ""} onClick={() => setFilter(c)}>
              {FILTER_LABELS[c] ?? c}
            </button>
          ))}
        </div>
        <div className="projects">
          {shown.map((p) => <ProjectCard key={p.title} p={p} />)}
        </div>
      </div>
    </section>
  );
}
