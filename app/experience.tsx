"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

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
        "h2,.row,.pageLead,.showImage,.methodGrid,.tool,form,.band p",
      )
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);
  return null;
}

export function EditorialImage({
  name,
  preload = false,
}: {
  name: string;
  preload?: boolean;
}) {
  return (
    <div className="editorial">
      <Image
        src={"/" + name + ".png"}
        preload={preload}
        fill
        sizes="(max-width: 760px) 95vw, 50vw"
        alt=""
      />
    </div>
  );
}
export function Showcase() {
  const [mobile, setMobile] = useState(false);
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
        <div className="tabs">
          <button aria-pressed={!mobile} onClick={() => setMobile(false)}>
            Dashboard
          </button>
          <button aria-pressed={mobile} onClick={() => setMobile(true)}>
            Field assistant
          </button>
        </div>
        <div className="scene" key={String(mobile)}>
          <Image
            fill
            alt={
              mobile
                ? "Mobile field assistant"
                : "Operations dashboard concept in the desert"
            }
            sizes="90vw"
            src={mobile ? "/field.png" : "/ops.png"}
          />
        </div>
        <div className="caption panel" aria-live="polite">
          <div>
            <h3>
              {mobile ? "Mobile field assistant" : "Operations dashboard"}
            </h3>
            <p>
              {mobile
                ? "Match equipment photos to inspection instructions and open the relevant manual on site."
                : "Track the time and cost of each task and see which exceptions need a human decision."}
            </p>
          </div>
          <Link
            className="plain"
            href={
              mobile
                ? "/services/ai-autonomous-agents"
                : "/services/data-intelligence"
            }
          >
            {mobile ? "Explore AI agents" : "Explore data services"}↗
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
      <EditorialImage name="studio" />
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
              <span aria-hidden="true">{opened === i ? "−" : "+"}</span>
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
