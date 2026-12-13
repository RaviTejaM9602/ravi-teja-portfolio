import { useState } from "react";
import { stack } from "../data.js";
import SectionHead from "./SectionHead.jsx";

export default function Stack() {
  const tabs = Object.keys(stack);
  const [tab, setTab] = useState(tabs[0]);

  return (
    <section id="stack">
      <div className="container">
        <SectionHead eyebrow="Tech Stack" title="Tools I use" subtitle="Click a category to see what I work with." />
        <div className="tab-bar">
          {tabs.map((t) => (
            <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
        <p className="stack-caption">{stack[tab].caption}</p>
        {/* key={tab} re-mounts the grid so the fade-in animation replays on each tab */}
        <div className="stack-grid" key={tab}>
          {stack[tab].items.map(([icon, name], i) => (
            <div key={name} className="stack-item" style={{ animationDelay: `${i * 50}ms` }}>
              <span>{icon}</span>{name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
