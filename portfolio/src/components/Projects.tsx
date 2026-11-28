import Link from "next/link";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="work" className="shell section-block" aria-labelledby="work-title">
      <div className="section-heading">
        <h2 id="work-title">Selected work<span>.</span></h2>
        <p>What I built, how I tested it and what I learned.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article key={project.slug} className={`project-card tone-${project.visual}`}>
            <ProjectVisual visual={project.visual} />
            <div className="project-copy">
              <p className="meta">{project.context}</p>
              <h3><Link href={`/work/${project.slug}/`}>{project.title}</Link></h3>
              <p>{project.summary}</p>
              <span className="case-label" aria-hidden="true">Read case study</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
