import { navLinks, profile } from "../data.js";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-top">
          <a href="#home" className="logo">
            <span className="logo-badge">{profile.initials}</span>{profile.name}
          </a>
          <nav className="footer-nav">
            {navLinks.map((id) => (
              <a key={id} href={`#${id}`}>{id.charAt(0).toUpperCase() + id.slice(1)}</a>
            ))}
          </nav>
          <a href="#home" className="icon-btn" aria-label="Back to top">↑</a>
        </div>
        <p className="copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
