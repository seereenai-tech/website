"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft, Plus, Minus } from "lucide-react";

export function Motion() {
  const route = usePathname();
  useEffect(() => {
    const main = document.querySelector("main")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        let delay = 0;
        for (const entry of entries)
          if (entry.isIntersecting) {
            const el = entry.target;
            el.animate(
              [
                { opacity: 0, transform: "translateY(30px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 720,
                delay: Math.min(3, delay++) * 75,
                easing: "cubic-bezier(.18,.8,.3,1)",
                fill: "backwards",
              },
            );
            observer.unobserve(el);
          }
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    main
      .querySelectorAll(
        "h2,.row,.pageLead,.showImage,.methodGrid,.quotes,.tool,form,.band p",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);
  return null;
}

export function EditorialImage({ name }: { name: string }) {
  return (
    <div className="editorial">
      <Image
        src={"/" + name + ".png"}
        fill
        sizes="(max-width: 760px) 95vw, 50vw"
        alt=""
      />
    </div>
  );
}
const work = [
  [
    "ops",
    "Operations dashboard",
    "Follow a task from intake to completion. See where work queues up, how long each step takes and which exceptions need a person.",
    "Explore data services",
    "/services/data-intelligence",
  ],
  [
    "mobile",
    "Mobile AI assistant",
    "Give field teams a way to ask about a repair, attach a photo and find the relevant instructions without searching through manuals.",
    "Explore AI agents",
    "/services/ai-autonomous-agents",
  ],
];
export function Showcase() {
  const [active, change] = useState(0);
  const [image, title, desc, cta, url] = work[active];
  return (
    <section className="wrap blockSection showcase" id="showcase">
      <div className="eyebrow">
        <span className="line" />
        Product concepts
      </div>
      <h2>
        Software in <em>focus.</em>
      </h2>
      <div className="showImage">
        <div className="tabs panel">
          {["Dashboard", "AI assistant"].map((t, i) => (
            <button
              key={t}
              onClick={() => change(i)}
              aria-pressed={i === active}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="scene" key={image}>
          <Image
            fill
            alt={title + " concept in the desert"}
            sizes="90vw"
            src={"/" + image + ".png"}
          />
        </div>
        <div className="caption panel" aria-live="polite">
          <div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
          <Link className="plain" href={url}>
            {cta}
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

const steps = [
  [
    "Map the workflow",
    "Bring examples of work that goes well and cases that slow people down. Together we identify the decision points, data sources and cost of delays.",
  ],
  [
    "Test a prototype",
    "Your team tries a working version on representative tasks. We compare its decisions with yours and record where human review is essential.",
  ],
  [
    "Connect your systems",
    "We integrate with your existing tools, set permissions and release to a small team first. Every action has an owner and a record.",
  ],
  [
    "Measure and improve",
    "Track completed tasks, review time and the cost of exceptions. We use those results to decide what to change in the next release.",
  ],
];
export function Method() {
  const [opened, set] = useState(0);
  return (
    <section className="wrap blockSection methodGrid">
      <EditorialImage name="glass" />
      <div>
        <div className="eyebrow">
          <span className="line" />
          Our approach
        </div>
        <h2>
          From idea to <em>launch.</em>
        </h2>
        {steps.map(([label, copy], i) => (
          <div key={label} className="step">
            <button
              aria-expanded={opened === i}
              onClick={() => set(opened === i ? -1 : i)}
            >
              <small>0{i + 1}</small>
              {label}
              {opened === i ? <Minus /> : <Plus />}
            </button>
            <div aria-hidden={opened !== i}>
              <p>{copy}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Replace these illustrative quotes and roles with approved client copy before publication.
const samples = [
  [
    "We used to open three different systems to answer a delivery question. Now the order, the latest update and the next step are all on one screen.",
    "Operations lead",
    "Logistics",
  ],
  [
    "The prototype showed us exactly where our support team needed to step in. That gave us the confidence to automate the routine questions.",
    "Support director",
    "Retail",
  ],
  [
    "Our engineers could follow every decision the assistant made, right back to the source document. That made the handover straightforward.",
    "Engineering lead",
    "Enterprise software",
  ],
];
export function Stories() {
  const [index, select] = useState(0);
  const [quote, role, industry] = samples[index];
  return (
    <section className="stories">
      <EditorialImage name="studio" />
      <div className="wrap blockSection">
        <div className="quotes panel">
          <div className="eyebrow">
            <span className="line" />
            Client stories
          </div>
          <div key={index} aria-live="polite">
            <blockquote>“{quote}”</blockquote>
            <p>
              {role} · {industry}
            </p>
          </div>
          <div className="switch">
            <span>0{index + 1} / 03</span>
            <button
              aria-label="Previous testimonial"
              onClick={() => select((index + 2) % 3)}
            >
              <ArrowLeft />
            </button>
            <button
              aria-label="Next testimonial"
              onClick={() => select((index + 1) % 3)}
            >
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
