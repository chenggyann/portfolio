import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="shell contact-layout" aria-labelledby="contact-title">
      <div>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <p>I’m interested in early-career opportunities in software engineering, quality engineering and technical integration.</p>
      </div>
      <div className="contact-links">
        <a href={`mailto:${profile.email}`}>Email Luke</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <a href={profile.github}>GitHub</a>
      </div>
    </section>
  );
}
