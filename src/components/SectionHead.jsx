import Reveal from "./Reveal.jsx";

export default function SectionHead({ eyebrow, title, subtitle }) {
  return (
    <Reveal className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
    </Reveal>
  );
}
