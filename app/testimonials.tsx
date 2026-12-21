"use client";

import { useState } from "react";

const testimonials = [
  {
    role: "Operations director",
    industry: "Logistics",
    quote:
      "We used to start every morning opening shipment updates one by one. Now the first thing we see is which deliveries need a phone call.",
  },
  {
    role: "Head of customer support",
    industry: "Retail",
    quote:
      "I was worried the assistant would promise refunds it couldn’t approve. Seereen built in a handoff so my team sees the order history and makes the final call.",
  },
  {
    role: "Product lead",
    industry: "Enterprise software",
    quote:
      "Our customers kept asking where the answers came from. Being able to open the exact paragraph in the original document made all the difference.",
  },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  function step(direction: number) {
    setIndex((current) => (current + direction + count) % count);
  }
  return (
    <section
      className="wrap blockSection testimonials"
      aria-labelledby="quotes-title"
    >
      <h2 className="eyebrow" id="quotes-title">
        <span className="line testimonialLine" /> Client's experiences
      </h2>
      <div className="quoteSlides" aria-live="polite" aria-atomic="true">
        {testimonials.map(({ quote, role, industry }, position) => (
          <figure key={role} aria-hidden={position !== index}>
            <blockquote>“{quote}”</blockquote>
            <figcaption>
              {role} <span> / </span> {industry}
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="quoteNav">
        <button aria-label="Previous testimonial" onClick={() => step(-1)}>
          ←
        </button>
        <span>
          {String(index + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </span>
        <button aria-label="Next testimonial" onClick={() => step(1)}>
          →
        </button>
      </div>
    </section>
  );
}
