import Link from "next/link";
import { notFound } from "next/navigation";
import { pages, services, slug } from "../data";
import Tools from "../tools";
import { policies } from "../policies";
import { EditorialImage } from "../experience";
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
  if (policies[p])
    return (
      <article className="wrap blockSection policy">
        <Schema path={p} />
        <Link className="eyebrow" href="/">
          ← Seereen AI
        </Link>
        <h1>
          {title}
          <span>.</span>
        </h1>
        <p>{intro}</p>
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
      </article>
    );
  const target =
    p === "case-studies"
      ? "labs"
      : p === "solutions"
        ? "assessment"
        : "contact";
  const visual = item
    ? ["field", "ops", "studio", "studio", "ops", "studio"][
        services.indexOf(item)
      ]
    : (
        {
          services: "studio",
          industries: "field",
          solutions: "ops",
          about: "studio",
          labs: "field",
          careers: "studio",
          project: "ops",
          assessment: "studio",
          insights: "studio",
          contact: "studio",
          "case-studies": "ops",
        } as Record<string, string>
      )[p];
  return (
    <section className="sub">
      <Schema path={p} />
      <div className="wrap blockSection">
        <div className="pageLead">
          <div>
            <Link className="eyebrow" href={item ? "/services" : "/"}>
              ← {item ? "Services" : "Seereen AI"}
            </Link>
            <h1>
              {title}
              <span>.</span>
            </h1>
            <p>{intro}</p>
          </div>
          <EditorialImage name={visual} preload />
        </div>
        {rows.length > 0 && (
          <div className="listing grid md:grid-cols-2 gap-x-16">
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
                  {content}↗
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
            {item.slice(2).map((s) => (
              <article key={s} className="row">
                <div>
                  <h2 className="rowTitle">{s}</h2>
                  <p>{serviceDetails[s]}</p>
                </div>
              </article>
            ))}
            <Link className="plain accent" href="/project">
              Estimate a project →
            </Link>
          </div>
        )}
        {["contact", "project", "assessment", "labs", "careers"].includes(p) ? (
          <Tools key={p} page={p} />
        ) : (
          <Link className="pill" href={"/" + target}>
            {target === "labs"
              ? "Try the demo"
              : target === "assessment"
                ? "Assess a workflow"
                : "Book a Free Consultation"}{" "}
            ↗
          </Link>
        )}
      </div>
    </section>
  );
}
