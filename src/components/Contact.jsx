import { useState } from "react";
import { perks, profile } from "../data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");
  const [copied, setCopied] = useState("Copy");

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();

    // No Formspree ID yet → open the visitor's email app with the message filled in
    if (!profile.formspreeId) {
      const subject = encodeURIComponent(`Project inquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("Sending…");
    try {
      const res = await fetch(`https://formspree.io/f/${profile.formspreeId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("Thanks! I'll get back to you soon.");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Something went wrong. Please email me instead.");
      }
    } catch {
      setStatus("Network error. Please email me instead.");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied("Copied!");
    } catch {
      setCopied("Copy failed");
    }
    setTimeout(() => setCopied("Copy"), 1800);
  };

  return (
    <section id="contact">
      <div className="container">
        <SectionHead eyebrow="Contact" title="Let's work together" subtitle="Send a message through the form, email me, or connect on LinkedIn." />
        <div className="contact-grid">
          <Reveal className="card contact-card">
            <h3>Say hello 👋</h3>
            <p>I usually reply within a day.</p>

            <form onSubmit={submit}>
              <div className="form-row">
                <div>
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" placeholder="Your name" required value={form.name} onChange={update} />
                </div>
                <div>
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" placeholder="you@company.com" required value={form.email} onChange={update} />
                </div>
              </div>
              <div>
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="What are you building? Scope, timeline, budget…" required value={form.message} onChange={update} />
              </div>
              <button className="btn btn-primary" type="submit">Send message ➤</button>
              <div className="form-status">{status}</div>
            </form>

            <div className="divider">or email directly</div>
            <div className="email-row">
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>✉ {profile.email}</a>
              <button className="btn btn-ghost" type="button" onClick={copyEmail}>{copied}</button>
              <a className="btn btn-ghost" href={profile.resume} download>⬇ Resume</a>
            </div>
          </Reveal>

          <Reveal as="ul" className="perks">
            {perks.map((p) => <li key={p}>{p}</li>)}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
