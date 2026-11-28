import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DcaExample from "@/components/DcaExample";
import ProjectVisual from "@/components/ProjectVisual";
import { projects } from "@/lib/data";

type RouteProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function CaseStudy({ params }: RouteProps) {
  const { slug } = await params;
  const index = projects.findIndex((entry) => entry.slug === slug);
  const project = projects[index];
  if (!project) notFound();

  const next = projects[(index + 1) % projects.length];

  return (
    <main id="main-content" className={`shell case-study tone-${project.visual}`}>
      <Link href="/#work" className="back-link">All projects</Link>
      <div className="case-hero">
        <div>
          <p className="meta">{project.context}</p>
          <h1>{project.title}<span>.</span></h1>
          <p className="case-deck">{project.summary}</p>
        </div>
        <ProjectVisual visual={project.visual} />
      </div>
      <div className="case-body">
        <aside className="case-facts" aria-label="Project details">
          <dl>
            <div><dt>My contribution</dt><dd>{project.contribution}</dd></div>
            <div><dt>Technologies</dt><dd><ul>{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul></dd></div>
          </dl>
          {project.links?.map(({ label, href }) => <a key={href} className="button plain-button" href={href}>{label}</a>)}
        </aside>
        <div className="case-sections">
          {project.sections.map(({ heading, text }) => (
            <section key={heading}><h2>{heading}</h2><p>{text}</p></section>
          ))}
          {project.visual === "dca" && <DcaExample />}
        </div>
      </div>
      <div className="next-project">
        <p className="meta">Next project</p>
        <Link href={`/work/${next.slug}/`}>{next.title}</Link>
      </div>
    </main>
  );
}
