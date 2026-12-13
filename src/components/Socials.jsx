import { profile } from "../data.js";
import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

export default function Socials() {
  return (
    <div className="socials">
      <a className="icon-btn" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon /></a>
      <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon /></a>
      <a className="icon-btn" href={`mailto:${profile.email}`} aria-label="Email"><MailIcon /></a>
    </div>
  );
}
