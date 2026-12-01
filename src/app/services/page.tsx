import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { services } from "@/data/site";

export const metadata: Metadata = {
  title: "Interior Design Services | Form & Field",
  description:
    "Interior architecture, homes, workplaces, renovation and project delivery from Form & Field Studio.",
};

const processSteps = [
  ["01", "Listen", "We start with how you live, work and use the space."],
  ["02", "Shape", "Layout, materials and a clear design direction."],
  ["03", "Coordinate", "Drawings and consultant decisions, kept in one line."],
  ["04", "Finish", "The last details, checked before you move in."],
];

export default function ServicesPage() {
  return (
    <main className="page-shell inner-page">
      <PageIntro
        eyebrow="Services"
        title="Design, from first plan to final finish."
        description="Five ways we shape a space — clear, practical and easy to follow."
      />

      <section className="studio-panel" aria-label="Interior design services">
        <header className="studio-panel-head tone-rust">
          <p className="eyebrow"><span className="eyebrow-mark" />What we do</p>
          <h2>Five focused services.</h2>
        </header>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <ul>
                {service.includes.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="process-title">
        <header className="studio-panel-head tone-sage">
          <p className="eyebrow"><span className="eyebrow-mark" />How it works</p>
          <h2 id="process-title">Four clear steps.</h2>
        </header>
        <div className="process-grid">
          {processSteps.map(([number, title, text]) => (
            <article className="process-card" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
