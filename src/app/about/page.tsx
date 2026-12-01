import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { founder, studio, team } from "@/data/site";

export const metadata: Metadata = {
  title: "About the Studio | Form & Field",
  description:
    "Meet Neel Vora, founder of Form & Field Studio, and the four people on the studio team.",
};

export default function AboutPage() {
  return (
    <main className="page-shell inner-page">
      <PageIntro
        eyebrow="About"
        title="A small studio with a clear point of view."
        description="Founded in Ahmedabad. Architecture, interiors and delivery, under one roof."
      />

      <section className="studio-panel about-story" aria-labelledby="studio-story-title">
        <div className="story-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />Since {studio.founded}</p>
          <h2 id="studio-story-title">Started by <em>{founder.name}.</em></h2>
          <p>
            Form & Field began in Ahmedabad as a close studio for thoughtful, personal spaces.
          </p>
          <p>
            The work still follows that idea: listen first, then shape the plan, materials and details together.
          </p>
        </div>
        <figure className="story-photo">
          <Image
            alt="Interior detail from a bungalow project in Morbi"
            height={1026}
            sizes="(max-width: 760px) 100vw, 38vw"
            src="/images/projects/bungalow-at-morbi/02.webp"
            width={1600}
          />
          <figcaption>
            <span>Project reference</span>
            <p>Bungalow at Morbi</p>
          </figcaption>
        </figure>
      </section>

      <section className="founder-feature" aria-labelledby="founder-name">
        <figure className="founder-photo">
          <Image
            alt={`Portrait of ${founder.name}, founder of Form & Field Studio`}
            height={1180}
            sizes="(max-width: 760px) 100vw, 38vw"
            src={founder.image}
            width={960}
          />
          <figcaption>Founder</figcaption>
        </figure>
        <div className="founder-copy">
          <p className="eyebrow"><span className="eyebrow-mark" />Studio founder</p>
          <h2 id="founder-name">{founder.name}</h2>
          <p className="founder-role">{founder.role}</p>
          <p>{founder.bio}</p>
        </div>
      </section>

      <section className="studio-panel" aria-labelledby="team-title">
        <header className="studio-panel-head tone-sage">
          <p className="eyebrow"><span className="eyebrow-mark" />The team</p>
          <h2 id="team-title">Four people beside the founder.</h2>
        </header>
        <div className="team-grid">
          {team.map((member, index) => (
            <article className="team-card" key={member.name}>
              <div className="team-image-wrap">
                <Image
                  alt={`Portrait of ${member.name}, ${member.role}`}
                  className="team-photo"
                  height={1180}
                  sizes="(max-width: 640px) 50vw, 25vw"
                  src={member.image}
                  width={960}
                />
                <span className="team-index">0{index + 1}</span>
              </div>
              <div className="team-card-copy">
                <div>
                  <h3>{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                </div>
                <p className="team-bio">{member.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-disclaimer">Studio names and portraits are fictional demo content.</p>
      </section>
    </main>
  );
}
