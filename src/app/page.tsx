import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { departments, projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects | Form & Field",
  description:
    "A reference portfolio of architecture, interior and cultural projects for the Form & Field studio demo.",
};

export default function HomePage() {
  const featured = projects.find((project) => project.slug === "the-storeys-apartment") ?? projects[0];
  const featuredImage = featured.images[0];

  return (
    <main className="home-page">
      <section className="home-hero projects-hero" aria-labelledby="projects-title">
        <div className="home-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />Projects</p>
          <h1 id="projects-title">Selected <em>projects.</em></h1>
          <p className="home-lede">
            Architecture, interiors and cultural spaces — organized by project type.
          </p>
          <div className="home-actions">
            <a className="button button-dark" href="#architecture">
              Browse projects <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="home-location">
            <span className="location-dot" />
            <span>{projects.length} projects across three disciplines</span>
          </div>
        </div>

        <Link className="projects-hero-media" data-project={featured.slug} href={`/projects/${featured.slug}`}>
          <Image
            alt={featuredImage.alt}
            className="projects-hero-image"
            height={featuredImage.height}
            priority
            sizes="(max-width: 760px) 100vw, 52vw"
            src={featuredImage.src}
            width={featuredImage.width}
          />
          <span className="just-viewed-label">Just viewed</span>
          <span className="home-art-caption">
            <span>{featured.department}</span>
            <span>{featured.title}</span>
          </span>
        </Link>
      </section>

      <div className="page-shell projects-shell">
        <nav className="portfolio-jumps" aria-label="Project departments">
          {departments.map((department) => (
            <a href={`#${department.id}`} key={department.id}>
              {department.label}
            </a>
          ))}
        </nav>

        {departments.map((department) => {
          const departmentProjects = projects.filter(
            (project) => project.department === department.label,
          );
          const categories = [...new Set(departmentProjects.map((project) => project.category))];

          return (
            <section
              aria-labelledby={`${department.id}-title`}
              className="portfolio-section"
              id={department.id}
              key={department.id}
            >
              <div className="section-heading-row">
                <div>
                  <p className="eyebrow"><span className="eyebrow-mark" />{department.label}</p>
                  <h2 id={`${department.id}-title`}>{department.title}</h2>
                </div>
                <p className="section-side-note">
                  {department.intro} {departmentProjects.length} projects in this selection.
                </p>
              </div>

              {categories.map((category) => {
                const categoryProjects = departmentProjects.filter(
                  (project) => project.category === category,
                );
                return (
                  <div className="category-block" key={category}>
                    <div className="category-heading">
                      <h3>{category}</h3>
                      <span>{categoryProjects.length} projects</span>
                    </div>
                    <div className="project-grid">
                      {categoryProjects.map((project) => {
                        const image = project.images[0];
                        return (
                          <article className="project-card" data-project={project.slug} key={project.slug}>
                            <Link href={`/projects/${project.slug}`}>
                              <div className="project-card-media">
                                <Image
                                  alt={image.alt}
                                  className="project-card-image"
                                  fill
                                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw"
                                  src={image.src}
                                />
                                <span className="project-image-count">
                                  {project.images.length} photographs
                                </span>
                              </div>
                              <div className="project-card-copy">
                                <h4>{project.title}</h4>
                                <p>{project.location}</p>
                                <span className="just-viewed-label">Just viewed</span>
                              </div>
                            </Link>
                          </article>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </section>
          );
        })}

      </div>
    </main>
  );
}
