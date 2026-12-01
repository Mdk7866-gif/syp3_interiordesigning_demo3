import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { awards } from "@/data/site";

export const metadata: Metadata = {
  title: "Awards & Recognition | Form & Field",
  description: "A gallery of architecture and design award images.",
};

export default function AwardsPage() {
  const years = [...new Set(awards.map((award) => award.year))];

  return (
    <main className="page-shell inner-page">
      <PageIntro
        eyebrow="Awards"
        title="Recognition, gathered in one place."
        description={`${awards.length} award images, grouped by year.`}
      />

      {years.map((year) => {
        const yearAwards = awards.filter((award) => award.year === year);
        return (
          <section className="studio-panel" key={year} aria-labelledby={`awards-${year}`}>
            <header className="studio-panel-head tone-ink">
              <p className="eyebrow"><span className="eyebrow-mark" />Year</p>
              <h2 id={`awards-${year}`}>{year}</h2>
            </header>
            <div className="award-grid">
              {yearAwards.map((award) => (
                <article className="award-card" key={award.image}>
                  <div className="award-image-wrap">
                    <Image
                      alt={`${award.name}, ${award.year}`}
                      className="award-image"
                      height={800}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      src={award.image}
                      width={800}
                    />
                    <span className="award-year">{award.year}</span>
                  </div>
                  <div className="award-card-copy">
                    <h3>{award.name}</h3>
                    <p className="award-recognition">{award.recognition}</p>
                    <p className="award-project">{award.project}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </main>
  );
}
