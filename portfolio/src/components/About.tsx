import { capabilities } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="about-band" aria-labelledby="about-title">
      <div className="shell about-layout">
        <div>
          <h2 id="about-title">About me<span>.</span></h2>
          <p className="about-lede">I’m a Software Engineering (Honours) student at Monash University, with experience across student-team delivery, technical troubleshooting and software QA.</p>
          <p>My background in e-commerce and POS device quality control made me curious about what happens when software meets daily operations. I like tracing a problem from the user’s experience back to the system, then checking that the fix holds up.</p>
        </div>
        <dl className="capabilities">
          {capabilities.map(({ title, tools }) => (
            <div key={title}><dt>{title}</dt><dd>{tools}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
