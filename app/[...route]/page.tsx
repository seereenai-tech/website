import Link from "next/link";
import { notFound } from "next/navigation";
import { pages, services, slug } from "../data";
import { ArrowUpRight } from "lucide-react";
import Tools from "../tools";
import { EditorialImage } from "../experience";
type Props = { params: Promise<{ route: string[] }> };
const routes = [
  ...Object.keys(pages),
  ...services.map((s) => "services/" + slug(s[0])),
];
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
      pages[p] || ([item![0], item![1], []] as [string, string, string[][]]),
  };
}
export async function generateMetadata({ params }: Props) {
  const { data } = info((await params).route);
  return { title: data[0], description: data[1] };
}
export default async function Page({ params }: Props) {
  const {
    p,
    item,
    data: [title, intro, rows],
  } = info((await params).route);
  const target =
    p === "case-studies"
      ? "labs"
      : p === "solutions"
        ? "assessment"
        : "contact";
  const visual = item
    ? ["mobile", "ops", "studio", "glass", "ops", "glass"][
        services.indexOf(item)
      ]
    : (
        {
          services: "glass",
          industries: "studio",
          solutions: "ops",
          about: "studio",
          labs: "mobile",
          careers: "studio",
          project: "ops",
          assessment: "glass",
          insights: "glass",
          contact: "studio",
          "case-studies": "mobile",
        } as Record<string, string>
      )[p];
  return (
    <section className="sub">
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
          <EditorialImage name={visual} />
        </div>
        {rows.length > 0 && (
          <div className="listing grid md:grid-cols-2 gap-x-16">
            {rows.map(([label, desc], i) => {
              const content = (
                <>
                  <span className="accent">0{i + 1}</span>
                  <div>
                    <h3>{label}</h3>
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
                  <ArrowUpRight />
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
              <Link key={s} className="row" href="/project">
                <h3>{s}</h3>
                <ArrowUpRight />
              </Link>
            ))}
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
            <ArrowUpRight size={17} />
          </Link>
        )}
      </div>
    </section>
  );
}
