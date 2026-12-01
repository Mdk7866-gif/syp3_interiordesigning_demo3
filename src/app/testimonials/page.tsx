import type { Metadata } from "next";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import { testimonials } from "@/data/site";

export const metadata: Metadata = {
  title: "Client Stories | Form & Field",
  description: "A gallery of client-story stills.",
};

export default function TestimonialsPage() {
  return (
    <main className="page-shell inner-page">
      <PageIntro
        eyebrow="Testimonials"
        title="Client stories, as still images."
        description={`${testimonials.length} portraits from recorded client stories. No video plays on this page.`}
      />

      <section className="studio-panel" aria-label="Client story stills">
        <header className="studio-panel-head tone-rust">
          <p className="eyebrow"><span className="eyebrow-mark" />Gallery</p>
          <h2>Ten stills.</h2>
        </header>
        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <article className="testimonial-card" key={item.image}>
              <div className="testimonial-image-wrap">
                <Image
                  alt={`Client story still of ${item.name}`}
                  className="testimonial-image"
                  height={800}
                  sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
                  src={item.image}
                  width={800}
                />
                <span className="thumbnail-index">0{index + 1}</span>
              </div>
              <div className="testimonial-card-copy">
                <h3>{item.name}</h3>
                <p>Client story still</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
