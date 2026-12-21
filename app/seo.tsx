import type { Metadata } from "next";
import { pages, services, slug } from "./data";
import { policies } from "./policies";
import { email, phones } from "./contact-details";

export const routes = [
  ...Object.keys(policies),
  ...Object.keys(pages),
  ...services.map(([name]) => "services/" + slug(name)),
];

export const site = new URL(
  process.env.SITE_URL?.trim() || "https://seereenai.vercel.app",
);
if (
  site.protocol !== "https:" ||
  site.href !== site.origin + "/" ||
  site.hostname === "localhost"
) {
  throw new Error(
    "SITE_URL must be the public HTTPS origin without a path or credentials.",
  );
}
export const indexable =
  process.env.SITE_NOINDEX !== "true" && process.env.VERCEL_ENV !== "preview";
const absolute = (path: string) => new URL("/" + path, site).href;

const copy: Record<string, [string, string]> = {
  "services/ai-autonomous-agents": [
    "Custom AI Agent Development",
    "Build AI agents for customer support, voice and chat. Connect business tools, define permissions and test when agents should ask for human review.",
  ],
  "services/business-automation": [
    "Business Process Automation Services",
    "Automate document processing, CRM and ERP updates, approvals and exception queues across your existing business systems.",
  ],
  "services/data-intelligence": [
    "Data Engineering & Business Intelligence",
    "Connect data sources, build reliable pipelines and give teams searchable knowledge, forecasts and reports for daily decisions.",
  ],
  "services/cloud-infrastructure": [
    "Cloud Infrastructure & DevOps Services",
    "Plan cloud migrations, automate deployments and monitor software and AI models in production with Seereen AI’s engineering team.",
  ],
  "": [
    "AI Agents, Automation & Custom Software",
    "Seereen AI builds autonomous AI agents, custom software and business automation for enterprise teams. Explore our services or book a free consultation.",
  ],
  services: [
    "AI Development & Software Engineering Services",
    "Explore Seereen AI’s services for AI agents, custom applications, workflow automation, data platforms, cloud infrastructure and AI consulting.",
  ],
  industries: [
    "AI & Automation by Industry",
    "Explore AI use cases in manufacturing, logistics, retail, real estate and software, from order validation to dispatch and customer support.",
  ],
  solutions: [
    "Business Automation & AI Solutions",
    "See how Seereen AI helps teams route customer requests, check documents against purchase orders and build AI features into software products.",
  ],
  about: [
    "About Our AI & Software Engineering Team",
    "Learn how Seereen AI takes a business workflow from an initial prototype to a phased rollout, with support or a documented handover after launch.",
  ],
  careers: [
    "Software Engineering Careers",
    "Explore careers at Seereen AI and introduce yourself to the team with a short note about a software project you built and the decisions behind it.",
  ],
  insights: [
    "AI Engineering Insights & Pilot Planning",
    "Read practical guidance on choosing an AI pilot, deciding when an agent needs human approval and measuring the cost of a completed task.",
  ],
  "case-studies": [
    "AI Demo Case Studies",
    "Explore Seereen AI’s demonstration projects, including a simulated support inbox that routes requests and flags cases for manual review.",
  ],
  labs: [
    "Support Ticket Routing Demo",
    "Test a rules-based support routing prototype with sample billing, login and sales questions. See which requests need a human review.",
  ],
  assessment: [
    "AI Opportunity & Time Savings Calculator",
    "Estimate the monthly hours and labour value a workflow could free up. Adjust team hours, hourly costs and expected time savings to plan an AI pilot.",
  ],
  contact: [
    "Book a Free AI & Software Consultation",
    "Discuss an AI agent, workflow automation or software project with Seereen AI. Describe your goals and suggest a time for a free consultation.",
  ],
  project: [
    "AI & Software Project Cost Estimator",
    "Select a software service and rollout scope to see an illustrative cost range in USD, then send your project requirements to Seereen AI.",
  ],
  "privacy-policy": [
    "Privacy Policy",
    "Learn how Seereen AI handles enquiries, what FormSubmit and Gmail process, how long records are kept and how to request access or deletion.",
  ],
  "terms-and-conditions": [
    "Terms & Conditions",
    "Read the terms for using Seereen AI’s website, project estimates, demos and materials, including how paid engagements and complaints are handled.",
  ],
  "cookie-policy": [
    "Cookie Policy",
    "Review Seereen AI’s cookie settings, optional analytics and browser storage. Learn how to change or withdraw your preferences.",
  ],
  "refund-policy": [
    "Refund & Cancellation Policy",
    "Understand cancellation and refund terms for paid software projects, how approved expenses are treated and how to request a review.",
  ],
  accessibility: [
    "Accessibility Statement",
    "Learn how to navigate Seereen AI with a keyboard, reduce motion and get help if you encounter a barrier on the website.",
  ],
};
export function pageMeta(path: string): Metadata {
  const [title, description] =
    copy[path] ??
    pages[path] ??
    policies[path] ??
    services.find(([name]) => path === "services/" + slug(name))!;
  const full = title + " | Seereen AI";
  const url = absolute(path);
  const images = [
    {
      url: absolute("opengraph-image"),
      width: 1200,
      height: 630,
      type: "image/png",
      alt: "Seereen AI | AI agents, automation and custom software",
    },
  ];
  return {
    title: full,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Seereen AI",
      locale: "en_US",
      title: full,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title: full, description, images },
  };
}

export function Schema({ path = "" }: { path?: string }) {
  const org = { "@id": absolute("#organization") };
  const web = { "@id": absolute("#website") };
  const url = absolute(path);
  const name = path
    ? ((pages[path] || policies[path])?.[0] ??
      services.find(([title]) => "services/" + slug(title) === path)?.[0])
    : "Seereen AI";
  const graph: object[] = [
    {
      ...org,
      "@type": "Organization",
      name: "Seereen AI",
      url: site.href,
      logo: absolute("logo.png"),
      email,
      telephone: phones.map((p) => p.number),
      sameAs: ["https://www.instagram.com/seereen.ai"],
    },
    {
      ...web,
      "@type": "WebSite",
      url: site.href,
      name: "Seereen AI",
      publisher: org,
      inLanguage: "en",
    },
    {
      "@type":
        path === "about"
          ? "AboutPage"
          : path === "contact"
            ? "ContactPage"
            : "WebPage",
      name,
      url,
      isPartOf: web,
      description: pageMeta(path).description,
    },
  ];
  if (path) {
    const crumbs = [
      ["Home", ""],
      ...(path.startsWith("services/") ? [["Services", "services"]] : []),
      [name!, path],
    ];
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([label, route], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: label,
        item: absolute(route),
      })),
    });
  }
  if (path.startsWith("services/"))
    graph.push({
      "@type": "Service",
      name,
      url,
      serviceType: name,
      description: pageMeta(path).description,
      provider: org,
    });
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": graph,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
