import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project | Form & Field" };

  return {
    title: `${project.title} | Form & Field`,
    description: `${project.title}, ${project.category} in ${project.location}. Project reference and photographs by Prashant Parmar Architect.`
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.slug);
  const [lead, ...rest] = project.images;
  const tone = project.department === "Interior"
    ? "tone-rust"
    : project.department === "Cultural Complexes"
      ? "tone-slate"
      : "tone-sage";
  const backHref = project.department === "Cultural Complexes"
    ? "/#cultural-complexes"
    : `/#${project.department.toLowerCase()}`;

  return (
    <main className="page-shell project-detail">
      <p className="project-back">
        <Link href={backHref}>← All projects</Link>
      </p>

      <header className={`project-detail-header ${tone}`}>
        <p className="eyebrow">
          <span className="eyebrow-mark" />
          {project.department} · {project.category}
        </p>
        <h1>{project.title}</h1>
        <p className="project-location">{project.location}</p>
        {project.facts.length > 0 && (
          <dl className="project-facts">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </header>

      <section aria-label={`${project.title} photographs`} className="project-gallery">
        <figure className="gallery-lead">
          <Image
            alt={lead.alt}
            height={lead.height}
            priority
            sizes="(max-width: 900px) 100vw, 1100px"
            src={lead.src}
            width={lead.width}
          />
        </figure>
        {rest.length > 0 && (
          <div className="gallery-grid">
            {rest.map((image, index) => (
              <figure
                className={image.height > image.width ? "is-portrait" : "is-landscape"}
                key={image.src}
              >
                <Image
                  alt={image.alt}
                  height={image.height}
                  sizes="(max-width: 700px) 100vw, 50vw"
                  src={image.src}
                  width={image.width}
                />
                <figcaption>0{index + 2}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      <nav aria-label="More projects" className="project-pager">
        {previous ? (
          <Link href={`/projects/${previous.slug}`}>
            <span>Previous</span>
            <strong>{previous.title}</strong>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/projects/${next.slug}`}>
            <span>Next</span>
            <strong>{next.title}</strong>
          </Link>
        ) : <span />}
      </nav>
    </main>
  );
}
