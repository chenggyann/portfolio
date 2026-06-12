import { profile } from "@/lib/data";
import Section from "./Section";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <Section id="contact" number="04" title="Get in touch">
      <Reveal>
        <div className="mx-auto max-w-xl text-center">
          <p className="text-base leading-relaxed text-muted">
            I&apos;m currently open to internships and graduate roles. Whether
            you have an opportunity, a question, or just want to connect, my
            inbox is always open.
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block rounded-full bg-accent px-8 py-3 text-sm font-semibold text-background transition-transform hover:-translate-y-0.5"
          >
            Say hello
          </a>

          <div className="mt-10 flex justify-center gap-6 text-sm text-muted">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="transition-colors hover:text-accent"
            >
              Email
            </a>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
