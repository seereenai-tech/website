import Link from "next/link";
import { notFound } from "next/navigation";
import { pages, services, slug } from "../data";
import Tools from "../tools";
import { policies } from "../policies";
import Image from "next/image";
import { routes, pageMeta, Schema } from "../seo";
import { serviceDetails } from "../service-details";
type Props = { params: Promise<{ route: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.map((r) => ({ route: r.split("/") }));
}
function info(route: string[]) {
  const p = route.join("/");
  if (!routes.includes(p)) notFound();
  const item = services.find((s) => slug(s[0]) === route[1]);
  return {
    p,
    item,
    data:
      policies[p] ||
      pages[p] ||
      ([item![0], item![1], []] as [string, string, string[][]]),
  };
}
export async function generateMetadata({ params }: Props) {
  return pageMeta(info((await params).route).p);
}
export default async function Page({ params }: Props) {
  const {
    p,
    item,
    data: [title, intro, rows],
  } = info((await params).route);

  const policy = Boolean(policies[p]);
  const interactive = [
    "contact",
    "project",
    "assessment",
    "labs",
    "careers",
  ].includes(p);
  const scene = item
    ? ["sphere", "pavilion", "horizon", "pavilion", "sphere", "twilight"][
        services.indexOf(item)
      ]
    : policy || ["insights", "contact"].includes(p)
      ? "twilight"
      : ["services", "labs", "assessment"].includes(p)
        ? "sphere"
        : ["about", "careers", "project", "case-studies"].includes(p)
          ? "pavilion"
          : "horizon";
  const lastSpace = title.lastIndexOf(" ") + 1;
  const lead = (
    <div className="innerLead">
      <div className="innerScenery">
        <Image src={`/${scene}.webp`} alt="" fill sizes="100vw" preload />
      </div>
      <div className="wrap innerCopy">
        <Link className="eyebrow" href={item ? "/services" : "/"}>
          ← {item ? "Services" : "Seereen AI"}
        </Link>
        <h1>
          {title.slice(0, lastSpace)}
          <em>{title.slice(lastSpace)}.</em>
        </h1>
        <p>{intro}</p>
      </div>
    </div>
  );
  if (policy)
    return (
      <article className="interior reading">
        <Schema path={p} />
        {lead}
        <div className="wrap policy">
          {rows.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
          {p === "privacy-policy" && (
            <p>
              <a href="https://formsubmit.co/privacy.pdf">
                FormSubmit privacy policy (PDF)
              </a>{" "}
              · <Link href="/cookie-policy">Cookie policy</Link>
            </p>
          )}
          {p === "cookie-policy" && (
            <p>
              <a href="https://policies.google.com/technologies/cookies">
                Google’s cookie information
              </a>
            </p>
          )}
          <a className="plain" href="#business">
            Contact Seereen AI ↓
          </a>
        </div>
      </article>
    );
  const target =
    p === "case-studies"
      ? "labs"
      : p === "solutions"
        ? "assessment"
        : "contact";

  return (
    <section className={`sub interior${interactive ? " interactive" : ""}`}>
      <Schema path={p} />
      {lead}
      <div className="wrap innerBody">
        {rows.length > 0 && (
          <div className="listing">
            {rows.map(([label, desc], i) => {
              const content = (
                <>
                  <span className="accent">0{i + 1}</span>
                  <div>
                    <h2 className="rowTitle">{label}</h2>
                    <p>{desc}</p>
                  </div>
                </>
              );
              return p === "services" ? (
                <Link
                  className="row"
                  key={label}
                  href={"/services/" + slug(label)}
                >
                  {content}
                  <span aria-hidden="true" className="roundArrow">
                    ↗
                  </span>
                </Link>
              ) : (
                <article className="row" key={label}>
                  {content}
                </article>
              );
            })}
          </div>
        )}
        {item && (
          <div className="listing">
            {item.slice(2).map((s, i) => (
              <article key={s} className="row">
                <span className="accent">0{i + 1}</span>
                <div>
                  <h2 className="rowTitle">{s}</h2>
                  <p>{serviceDetails[s]}</p>
                </div>
              </article>
            ))}
          </div>
        )}
        {interactive ? (
          <Tools key={p} page={p} />
        ) : (
          <div className="innerActions">
            <Link className="pill" href={"/" + target}>
              {target === "labs"
                ? "Try the demo"
                : target === "assessment"
                  ? "Assess a workflow"
                  : "Book a Free Consultation"}{" "}
              ↗
            </Link>
            {item && (
              <Link className="plain" href="/project">
                Estimate a project →
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
