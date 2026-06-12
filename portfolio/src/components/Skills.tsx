import { skills } from "@/lib/data";
import Section from "./Section";
import Reveal from "./Reveal";

const categories = ["Languages", "Frontend", "Backend & Data", "Tools"];

export default function Skills() {
  return (
    <Section id="skills" number="02" title="Skills & tools">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category, i) => (
          <Reveal key={category} delay={i * 80}>
            <div className="h-full rounded-xl border border-border bg-card p-6">
              <h3 className="mb-4 font-mono text-sm text-accent">{category}</h3>
              <ul className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === category)
                  .map((s) => (
                    <li
                      key={s.name}
                      className="rounded-md border border-border bg-background px-3 py-1 text-sm text-muted"
                    >
                      {s.name}
                    </li>
                  ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
