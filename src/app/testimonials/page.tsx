import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import TestimonialGallery from "@/components/TestimonialGallery";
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
        <TestimonialGallery />
      </section>
    </main>
  );
}
