export const services = [
  [
    "AI & Autonomous Agents",
    "Connect agents to the tools your teams use. Give them a defined job, a spending limit and a clear path to a human reviewer.",
    "Customer support and triage",
    "Voice and chat assistants",
    "Agent evaluation and monitoring",
  ],
  [
    "Custom Software Development",
    "Build the product your customers need or replace the spreadsheet your operations team has outgrown.",
    "Web and mobile applications",
    "SaaS platforms",
    "Internal tools and APIs",
  ],
  [
    "AI Consulting & Transformation",
    "Map the cost of a workflow, test a model on representative cases and decide where automation earns its keep.",
    "Opportunity assessment",
    "Pilot design",
    "Team training",
  ],
  [
    "Business Automation",
    "Move work between inboxes, documents and business systems with checks for missing data and duplicate requests.",
    "Document processing",
    "CRM and ERP integration",
    "Approvals and exception queues",
  ],
  [
    "Data & Intelligence",
    "Bring scattered records together so analysts and assistants can answer questions from the same sources.",
    "Data pipelines",
    "Search and retrieval",
    "Forecasting and reporting",
  ],
  [
    "Cloud & Infrastructure",
    "Make releases repeatable and trace incidents from the customer request to the service that failed.",
    "Cloud migration",
    "Deployment automation",
    "Model serving and observability",
  ],
];
export const industries = [
  [
    "Manufacturing",
    "Compare incoming orders with product specifications and flag missing dimensions before production.",
  ],
  [
    "Logistics",
    "Extract delivery details from shipment emails and route late loads to a dispatcher.",
  ],
  [
    "Retail & E-commerce",
    "Unify order history, return policies and inventory so support teams can resolve requests faster.",
  ],
  [
    "Professional Services",
    "Assemble project briefs from approved documents with a source for each claim.",
  ],
  [
    "Real Estate",
    "Qualify enquiries against available properties and coordinate viewings with agents.",
  ],
  [
    "Software & Technology",
    "Add permission-aware search and AI assistance to an existing product.",
  ],
];
export const pages: Record<string, [string, string, string[][]]> = {
  services: [
    "Our services",
    "From the first feasibility test to a live system and the team that runs it.",
    services,
  ],
  industries: [
    "Industries",
    "Explore practical starting points for your business.",
    industries,
  ],
  solutions: [
    "Business solutions",
    "Start with the work that slows your team down.",
    [
      [
        "Customer operations",
        "Classify requests, pull account context and prepare replies. Send exceptions to the right person with the conversation attached.",
      ],
      [
        "Document workflows",
        "Extract fields from emails and PDFs, compare them with purchase orders and present discrepancies for review.",
      ],
      [
        "Enterprise knowledge",
        "Search approved sources with the reader’s own access rights. Show citations and flag unanswered questions.",
      ],
      [
        "Product engineering",
        "Design, build and maintain customer portals and SaaS products with AI features where they help.",
      ],
    ],
  ],
  about: [
    "About Seereen",
    "An AI-native software engineering company for growing businesses and enterprise teams.",
    [
      [
        "The name",
        "Seereen takes its name from the scholar Ibn Seereen. Our mark brings together the initial S, a camel and the curve of a sand dune.",
      ],
      [
        "How we work",
        "Start with real examples from a single workflow. Agree on what success looks like, test a working prototype, then roll it out in stages.",
      ],
      [
        "After launch",
        "We can stay on to monitor quality, handle incidents and improve the system, or hand it over with documentation and training.",
      ],
    ],
  ],
  careers: [
    "Careers",
    "We’re interested in people who enjoy working directly with customers and seeing software through to production.",
    [
      [
        "Open enquiries",
        "We have no advertised roles right now. Send a short introduction with a project link, what you built and one decision you would change.",
      ],
    ],
  ],
  insights: [
    "Insights",
    "Engineering notes from Seereen.",
    [
      [
        "How to choose an AI pilot",
        "Look for work that repeats frequently and leaves a record. Gather normal cases and unusual ones. Ask two operators to agree on the correct response. If they disagree, clarify the policy before evaluating a model. Measure review time alongside accuracy.",
      ],
      [
        "When should an agent ask for help?",
        "Start with reversible actions such as tagging a ticket or drafting an email. Keep refunds, account changes and external messages behind approval. Log the evidence for each decision so reviewers can spot recurring mistakes.",
      ],
      [
        "What automation actually costs",
        "Include model calls, infrastructure, monitoring and time spent reviewing exceptions. Divide the monthly total by successfully completed cases. Compare that figure with the current process at the same quality threshold.",
      ],
    ],
  ],
  "case-studies": [
    "Case studies",
    "Our public portfolio starts with demonstration projects. Client work will appear here with permission.",
    [
      [
        "Support routing · Lab study",
        "A simulated inbox receives refund requests, login problems and purchase enquiries. A rule-based prototype sorts the queue and explains each decision. Try changing the wording to see when a person needs to intervene.",
      ],
    ],
  ],
  labs: ["Seereen Labs", "Try a working prototype with sample data.", []],
  assessment: [
    "AI opportunity assessment",
    "Find a first workflow to test and estimate the value of the time it could free up.",
    [],
  ],
  contact: [
    "Book a free consultation",
    "Tell us what you’d like to explore and suggest a time. Your appointment is confirmed separately.",
    [],
  ],
  project: [
    "Start a project",
    "Describe the outcome you want and get an indicative project range.",
    [],
  ],
};
export const slug = (s: string) =>
  s.toLowerCase().replace(/ & /g, "-").replaceAll(" ", "-");
