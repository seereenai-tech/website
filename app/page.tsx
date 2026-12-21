import Link from "next/link";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowRight,
  BrainCircuit,
  CodeXml,
  Compass,
  Workflow,
  ChartNoAxesCombined,
  Cloud,
} from "lucide-react";
import { services, slug } from "./data";
import Sand from "./sand";
import { Showcase, Stories, Method } from "./experience";
export default function Home() {
  return (
    <>
      <div className="journey">
        <section className="hero">
          <Sand />
          <div className="wrap heroInner">
            <div className="intro">
              <div className="eyebrow">
                <span className="line" />
                AI-NATIVE SOFTWARE COMPANY
              </div>
              <h1>
                Engineering
                <br />
                <em>Intelligence</em>
                <br />
                Into Business<span>.</span>
              </h1>
              <p>
                We build custom software, autonomous AI agents, and intelligent
                automation for businesses and enterprises.
              </p>
              <div className="actions">
                <Link href="/contact" className="pill">
                  Book a Free Consultation <ArrowUpRight size={18} />
                </Link>
                <Link href="/project" className="plain">
                  Start a Project <ArrowRight size={18} />
                </Link>
              </div>
            </div>
            <a href="#showcase" className="scroll">
              <ArrowDown size={16} /> Scroll to explore
            </a>
          </div>
        </section>
      </div>
      <Showcase />
      <section id="services" className="wrap blockSection capabilities">
        <div className="eyebrow">
          <span className="line" />
          Our services
        </div>
        <h2>
          What we <em>build.</em>
        </h2>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
          {services.map(([title, text], i) => {
            const Icon = [
              BrainCircuit,
              CodeXml,
              Compass,
              Workflow,
              ChartNoAxesCombined,
              Cloud,
            ][i];
            return (
              <Link
                className="row panel"
                href={"/services/" + slug(title)}
                key={title}
              >
                <Icon className="accent" size={28} strokeWidth={1.4} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <ArrowUpRight />
              </Link>
            );
          })}
        </div>
      </section>
      <Method />
      <Stories />
      <section className="band">
        <div className="wrap blockSection">
          <div className="eyebrow">
            <span className="line" />
            Opportunity assessment
          </div>
          <h2>
            Where could AI <em>help?</em>
          </h2>
          <p>
            Choose a workflow and estimate how much time your team could free up
            each month.
          </p>
          <Link className="pill" href="/assessment">
            Assess My Workflow <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
