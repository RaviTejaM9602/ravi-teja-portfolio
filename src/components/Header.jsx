import { useEffect, useState } from "react";
import { navLinks, profile } from "../data.js";

const label = (id) => id.charAt(0).toUpperCase() + id.slice(1);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const current = navLinks
        .map((id) => document.getElementById(id))
        .filter((el) => el && el.offsetTop - 140 <= window.scrollY)
        .pop();
      if (current) setActive(current.id);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div id="progress" style={{ height: `${progress}%` }} />
      <header className={scrolled ? "scrolled" : ""}>
        <div className="container nav-wrap">
          <a href="#home" className="logo">
            <span className="logo-badge">{profile.initials}</span>
            <span>{profile.domain}<span className="gradient-text">.dev</span></span>
          </a>

          <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
            {navLinks.map((id) => (
              <a key={id} href={`#${id}`} className={active === id ? "active" : ""} onClick={() => setMenuOpen(false)}>
                {label(id)}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={profile.resume} className="btn btn-ghost" download>⬇ Resume</a>
            <a href="#contact" className="btn btn-light">Let's talk</a>
          </div>
          <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </header>
    </>
  );
}
