"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/site";

type Testimonial = (typeof testimonials)[number];

export default function TestimonialGallery() {
  const [activeStory, setActiveStory] = useState<Testimonial | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeStory) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActiveStory(null);
        lastTriggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeStory]);

  function closeDialog() {
    setActiveStory(null);
    lastTriggerRef.current?.focus();
  }

  return (
    <>
      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <article className="testimonial-card" key={item.image}>
            <div className="testimonial-image-wrap">
              <Image
                alt=""
                className="testimonial-image"
                height={800}
                sizes="(max-width: 560px) 100vw, (max-width: 900px) 50vw, 25vw"
                src={item.image}
                width={800}
              />
              <button
                aria-label={`Show video availability for ${item.name}`}
                className="testimonial-thumbnail"
                onClick={(event) => {
                  lastTriggerRef.current = event.currentTarget;
                  setActiveStory(item);
                }}
                type="button"
              >
                <span className="thumbnail-index">0{index + 1}</span>
                <span aria-hidden="true" className="thumbnail-play">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5.8v12.4L18 12 8 5.8Z" />
                  </svg>
                </span>
                <span className="thumbnail-video-label">Video still</span>
              </button>
            </div>
            <div className="testimonial-card-copy">
              <h3>{item.name}</h3>
              <p>Client story still · demo</p>
            </div>
          </article>
        ))}
      </div>

      {activeStory && (
        <div
          className="video-modal-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeDialog();
          }}
        >
          <section
            aria-describedby="video-modal-message"
            aria-labelledby="video-modal-title"
            aria-modal="true"
            className="video-modal"
            role="dialog"
          >
            <button
              aria-label="Close message"
              className="video-modal-close"
              onClick={closeDialog}
              ref={closeButtonRef}
              type="button"
            >
              <span aria-hidden="true">×</span>
            </button>
            <p className="eyebrow"><span className="eyebrow-mark" />Demo preview</p>
            <h2 id="video-modal-title">Video not available</h2>
            <p id="video-modal-message">
              This is a demo website, so the video for “{activeStory.name}” isn’t available to play.
            </p>
          </section>
        </div>
      )}
    </>
  );
}
