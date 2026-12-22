import "./home.css";
import Link from "next/link";
import Image from "next/image";
import { services, slug } from "./data";
import { Lab } from "./tools";
import Sand from "./sand";
import { Showcase, Method } from "./experience";
import { Testimonials } from "./testimonials";
import { pageMeta, Schema } from "./seo";
export const metadata = pageMeta("");
export default function Home() {
  return (
    <>
      <Schema />
      <Sand>
        <div className="wrap vistaFooter">
          <div>
            <p>
              We build custom software, autonomous AI agents, and intelligent
              automation for businesses and enterprises.
            </p>
            <div className="actions">
              <Link href="/contact" className="pill">
                Book a Free Consultation ↗
              </Link>
              <Link href="/project" className="plain">
                Start a Project →
              </Link>
            </div>
          </div>
          <a href="#showcase" className="explore">
            Scroll to explore <span>↓</span>
          </a>
        </div>
      </Sand>
      <div className="desertHome">
        <Showcase />
        <section id="services" className="wrap blockSection capabilities">
          <div className="eyebrow">
            <span className="line" />
            Our services
          </div>
          <h2>
            What we <em>build.</em>
          </h2>
          <div className="serviceLayout">
            <div className="mirror">
              <Image
                width={1086}
                height={1448}
                sizes="(max-width: 760px) 90vw, 36vw"
                alt=""
                src="/mirror.webp"
              />
            </div>
            <div className="serviceIndex">
              {services.map(([title, text], i) => {
                return (
                  <Link
                    className="row"
                    href={"/services/" + slug(title)}
                    key={title}
                  >
                    <small className="accent">0{i + 1}</small>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <span aria-hidden="true">↗</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <Method />
        <section className="wrap labDemo blockSection">
          <div>
            <div className="eyebrow">Seereen Labs</div>
            <h2>
              Try the <em>prototype.</em>
            </h2>
            <p>
              See how a support request reaches the right team. Change the
              message to test what happens when two departments need to respond.
            </p>
          </div>
          <Lab />
        </section>
        <Testimonials />
        <section className="band">
          <Image
            src="/twilight.webp"
            fill
            sizes="100vw"
            alt=""
            style={{
              objectFit: "cover",

              zIndex: -2,
            }}
          />
          <div className="wrap blockSection">
            <div className="eyebrow">
              <span className="line" />
              Opportunity assessment
            </div>
            <h2>
              Where could AI <em>help?</em>
            </h2>
            <p>
              Choose a workflow and estimate how much time your team could free
              up each month.
            </p>
            <Link className="pill" href="/assessment">
              Assess My Workflow ↗
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
