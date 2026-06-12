import { profile } from "@/lib/data";
import Section from "./Section";
import Reveal from "./Reveal";

export default function About() {
  return (
    <Section id="about" number="01" title="About me">
      <Reveal>
        <div className="grid gap-10 sm:grid-cols-[1.4fr_1fr]">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            <p>{profile.about}</p>
            <p>
              Based in {profile.location}. When I&apos;m not coding, I&apos;m
              usually learning something new, exploring side projects, or
              refining the details that make a product feel right.
            </p>
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <h3 className="mb-4 font-mono text-sm text-accent">// quick facts</h3>
            <ul className="space-y-3 text-sm text-muted">
              <li>
                <span className="text-foreground">Name:</span>{" "}
                {profile.fullName}
              </li>
              <li>
                <span className="text-foreground">Focus:</span> Full-stack web
                development
              </li>
              <li>
                <span className="text-foreground">Stack:</span> React, Next.js,
                TypeScript
              </li>
              <li>
                <span className="text-foreground">Open to:</span> Internships &
                graduate roles
              </li>
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
