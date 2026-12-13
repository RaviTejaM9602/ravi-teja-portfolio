import { useEffect, useState } from "react";
import { heroChips, profile, roles } from "../data.js";
import Socials from "./Socials.jsx";

/** Types and deletes each word in `words`, one after another. */
function useTypewriter(words) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    let delay = deleting ? 45 : 85;

    if (!deleting && text === word) {
      delay = 1600;
      const t = setTimeout(() => setDeleting(true), delay);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return text;
}

export default function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="status-pill"><span className="status-dot" />{profile.status}</div>
          <h1>
            Hi, I'm {profile.name} —<br />
            I build as a
            <span className="typed-line">
              <span className="gradient-text typed">{typed}</span>
              <span className="cursor" />
            </span>
          </h1>
          <p className="lead">{profile.intro}</p>
          <div className="hero-ctas">
            <a href="#contact" className="btn btn-primary">Get in touch ↗</a>
            <a href="#work" className="btn btn-ghost">See my work</a>
          </div>
          <Socials />
        </div>

        <div className="hero-visual">
          <div className="avatar">
            {profile.photo ? <img src={profile.photo} alt={profile.name} /> : profile.initials}
          </div>
          {heroChips.map((chip, i) => (
            <div key={chip.label} className="chip" style={{ ...chip.style, animationDelay: `-${i}s` }}>
              <span>{chip.icon}</span>{chip.label}
            </div>
          ))}
        </div>
      </div>
      <a href="#about" className="scroll-hint">Scroll<br />↓</a>
    </section>
  );
}
