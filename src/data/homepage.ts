export interface TrustPillar {
  title: string;
  description: string;
  icon: "shield" | "layers" | "cpu" | "compass";
}

export interface CoreServiceItem {
  id: string;
  title: string;
  href: string;
  summary: string;
  problemSolved: string;
  capabilities: readonly string[];
  icon: "code" | "compass" | "plug";
}

export interface SolutionItem {
  title: string;
  description: string;
  outcome: string;
  icon: "headphones" | "book-open" | "file-text" | "workflow" | "globe" | "zap";
}

export interface IndustryItem {
  name: string;
  application: string;
}

export interface DifferentiatorItem {
  title: string;
  description: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface DemoProjectItem {
  title: string;
  category: string;
  label: "Demonstration Project";
  summary: string;
  capabilities: readonly string[];
  href: string;
}

export interface TechGroupItem {
  category: string;
  items: readonly string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroData = {
  eyebrow: "AI Development Agency-Consultancy",
  headline: "Build Smarter Businesses with Custom AI Solutions.",
  subheadline:
    "Vimal Tech AI partners with startups, SMBs, and established enterprises across India and international markets to design, build, and integrate practical AI systems that solve real operational problems.",
  primaryCta: {
    label: "Book a Consultation",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore AI Services",
    href: "/services",
  },
  highlights: [
    "Custom AI Applications & RAG Systems",
    "Vendor-Neutral AI Strategy & Consulting",
    "Seamless Existing Software Integration",
    "Custom Project-Based Quotations",
  ],
} as const;

export const trustPillars: readonly TrustPillar[] = [
  {
    title: "Production-First Engineering",
    description:
      "We build maintainable, full-stack AI systems designed for real business workflows—not fragile prototypes.",
    icon: "cpu",
  },
  {
    title: "Business-Aligned Consulting",
    description:
      "Every engagement starts with operational bottlenecks, feasibility, and measurable workflow impact before writing code.",
    icon: "compass",
  },
  {
    title: "Security & Data Conscious",
    description:
      "Supports cloud APIs or self-hosted open-source LLMs with clear access boundaries and data handling controls.",
    icon: "shield",
  },
  {
    title: "Full-Stack Integration",
    description:
      "AI capabilities engineered directly into your web applications, CRMs, internal tools, and backend APIs.",
    icon: "layers",
  },
];

export const coreServices: readonly CoreServiceItem[] = [
  {
    id: "ai-development",
    title: "AI Development",
    href: "/services/ai-development",
    summary:
      "End-to-end engineering of custom AI applications, intelligent assistants, and workflow automation tailored to your business.",
    problemSolved:
      "Eliminates manual repetitive work and off-the-shelf tool limitations with purpose-built AI software.",
    capabilities: [
      "Custom AI Web Applications",
      "Retrieval-Augmented Generation (RAG)",
      "AI Chatbots & Virtual Assistants",
      "AI Agents & Document Processing",
    ],
    icon: "code",
  },
  {
    id: "ai-consulting",
    title: "AI Consulting",
    href: "/services/ai-consulting",
    summary:
      "Practical AI strategy, readiness assessments, and architecture planning to help leadership invest in the right use cases.",
    problemSolved:
      "Prevents wasted budget on hype-driven experiments by establishing a clear technical and commercial roadmap.",
    capabilities: [
      "AI Strategy & Implementation Roadmap",
      "AI Readiness & Workflow Assessment",
      "Use-Case Identification & Scoping",
      "Model & Architecture Selection",
    ],
    icon: "compass",
  },
  {
    id: "ai-integration",
    title: "AI Integration",
    href: "/services/ai-integration",
    summary:
      "Connect commercial LLMs, open-source models, and AI APIs directly into your existing software and business processes.",
    problemSolved:
      "Modernizes legacy systems and existing products with AI capabilities without requiring a full platform rewrite.",
    capabilities: [
      "OpenAI & Third-Party AI API Integration",
      "Open-Source LLM & Ollama Deployment",
      "CRM & Enterprise System Integration",
      "Existing Software AI Modernization",
    ],
    icon: "plug",
  },
];

export const solutionsOverview: readonly SolutionItem[] = [
  {
    title: "AI Customer Support",
    description:
      "Context-aware support assistants grounded in your help center, policies, and order or ticket workflows.",
    outcome: "Faster first-response resolution with clean human handoff.",
    icon: "headphones",
  },
  {
    title: "AI Knowledge Assistants",
    description:
      "Private RAG search and question-answering across internal SOPs, technical manuals, and company documents.",
    outcome: "Teams find verified answers in seconds with source citations.",
    icon: "book-open",
  },
  {
    title: "AI Document Processing",
    description:
      "Automated extraction, classification, and structured validation for invoices, forms, contracts, and reports.",
    outcome: "Reduces manual data entry and accelerates downstream processing.",
    icon: "file-text",
  },
  {
    title: "AI Business Automation",
    description:
      "Intelligent routing, summarization, and multi-step operational workflows across email, CRM, and back-office tools.",
    outcome: "Frees staff from repetitive coordination and triage tasks.",
    icon: "workflow",
  },
  {
    title: "AI-Powered Business Applications",
    description:
      "Custom web portals, SaaS features, and internal decision tools built with modern React, Next.js, and backend APIs.",
    outcome: "Delivers differentiated digital products built for scale.",
    icon: "globe",
  },
  {
    title: "Intelligent Workflow Automation",
    description:
      "AI agents and API orchestrations that connect disparate business tools into reliable, auditable pipelines.",
    outcome: "Consistent execution across teams and systems.",
    icon: "zap",
  },
];

export const industriesServed: readonly IndustryItem[] = [
  {
    name: "Healthcare",
    application: "Patient intake assistants, clinical knowledge search, and administrative document workflows.",
  },
  {
    name: "E-commerce & Retail",
    application: "Product discovery assistants, catalog enrichment, and automated customer support triage.",
  },
  {
    name: "Education",
    application: "Interactive study companions, curriculum search, and institutional knowledge portals.",
  },
  {
    name: "Financial Services",
    application: "Document extraction, internal research assistants, and structured reporting workflows.",
  },
  {
    name: "Professional Services",
    application: "Proposal drafting support, precedent search, and client onboarding automation.",
  },
  {
    name: "Manufacturing",
    application: "Technical manual assistants, quality documentation search, and supplier workflow automation.",
  },
  {
    name: "SaaS & Technology",
    application: "Embedded AI product features, copilot interfaces, and API-driven intelligence.",
  },
  {
    name: "Real Estate",
    application: "Property inquiry qualification, listing intelligence, and document processing.",
  },
];

export const whyChooseUs: readonly DifferentiatorItem[] = [
  {
    title: "Business Outcomes Over Hype",
    description:
      "We focus on practical AI implementations that solve clear operational problems—never adding AI where simpler software works better.",
  },
  {
    title: "Vendor-Neutral Model Architecture",
    description:
      "We recommend commercial APIs or self-hosted open-source models (such as Ollama) based on your privacy, latency, and cost requirements.",
  },
  {
    title: "Clean, Maintainable Full-Stack Code",
    description:
      "Built with modern TypeScript, Next.js, and structured backend architectures so your team can own and extend the system long-term.",
  },
  {
    title: "Transparent Custom Quotations",
    description:
      "Every project is scoped around your exact requirements, integrations, and infrastructure—with no opaque retainers or fabricated tiers.",
  },
];

export const developmentProcess: readonly ProcessStepItem[] = [
  {
    step: "01",
    title: "Discovery & AI Readiness",
    description:
      "We review your business workflows, data sources, existing software stack, and goals to identify high-value AI opportunities.",
  },
  {
    step: "02",
    title: "Architecture & Custom Quotation",
    description:
      "You receive a clear technical architecture, delivery milestones, and a custom project-based quotation aligned with scope.",
  },
  {
    step: "03",
    title: "Iterative Build & Integration",
    description:
      "We engineer the AI application, RAG pipeline, or system integration in transparent sprints with regular verification.",
  },
  {
    step: "04",
    title: "Deployment & Handover",
    description:
      "We deploy to your infrastructure, verify reliability and security controls, and provide documentation for your team.",
  },
];

export const featuredDemos: readonly DemoProjectItem[] = [
  {
    title: "AI Customer Support Platform",
    category: "Customer Operations",
    label: "Demonstration Project",
    summary:
      "Multi-channel support assistant architecture combining knowledge-base retrieval, intent routing, and human escalation.",
    capabilities: ["RAG Retrieval", "Ticket Triage", "Human Handoff"],
    href: "/case-studies#ai-customer-support-platform",
  },
  {
    title: "AI Knowledge Assistant",
    category: "Internal Productivity",
    label: "Demonstration Project",
    summary:
      "Private enterprise document search and Q&A interface with source citations and role-aware access patterns.",
    capabilities: ["Document Indexing", "Cited Answers", "Access Control"],
    href: "/case-studies#ai-knowledge-assistant",
  },
  {
    title: "AI Document Intelligence",
    category: "Document Automation",
    label: "Demonstration Project",
    summary:
      "Structured extraction pipeline converting PDFs, invoices, and forms into validated JSON ready for ERP or database ingestion.",
    capabilities: ["Schema Extraction", "Validation Rules", "API Export"],
    href: "/case-studies#ai-document-intelligence",
  },
  {
    title: "AI Business Automation",
    category: "Workflow Orchestration",
    label: "Demonstration Project",
    summary:
      "Automated operational pipeline connecting inbound inquiries, classification, CRM updates, and notification triggers.",
    capabilities: ["Workflow Routing", "CRM Sync", "Audit Logging"],
    href: "/case-studies#ai-business-automation",
  },
];

export const technologyGroups: readonly TechGroupItem[] = [
  {
    category: "AI & Large Language Models",
    items: ["OpenAI API", "Open-Source LLMs", "Ollama", "RAG Pipelines", "AI Agents"],
  },
  {
    category: "Frontend & User Experience",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  },
  {
    category: "Backend & Data",
    items: ["Java 21", "Spring Boot", "REST APIs", "PostgreSQL", "Vector Search"],
  },
  {
    category: "Infrastructure & Delivery",
    items: ["Docker", "Linux VPS", "Nginx", "GitHub Actions", "HTTPS / TLS"],
  },
];

export const homepageFaqs: readonly FaqItem[] = [
  {
    question: "How does Vimal Tech AI price projects?",
    answer:
      "All engagements are quoted on a custom project basis. Pricing depends on scope, system complexity, third-party or internal integrations, model hosting requirements, and delivery timeline. After an initial discovery call, we provide a clear written proposal.",
  },
  {
    question: "Can you integrate AI into our existing software without rebuilding everything?",
    answer:
      "Yes. Through our AI Integration service, we add LLM capabilities, semantic search, document extraction, or automation workflows into existing web applications, CRMs, and backend APIs.",
  },
  {
    question: "Do we have to send sensitive company data to external AI providers?",
    answer:
      "No. Depending on your privacy and infrastructure requirements, we can architect solutions using commercial AI APIs with enterprise data controls or self-hosted open-source models via Ollama on your own servers.",
  },
  {
    question: "We are not sure where AI fits in our business yet. Can we start with consulting?",
    answer:
      "Yes. Our AI Consulting service helps leadership assess workflow readiness, evaluate feasibility, compare build-versus-buy options, and define a practical implementation roadmap before committing to full development.",
  },
  {
    question: "Which regions do you work with?",
    answer:
      "Vimal Tech AI serves businesses across India, the United States, the United Kingdom, Europe, and other international markets with remote-first collaboration.",
  },
];

export const finalCtaData = {
  eyebrow: "Start Your AI Project",
  headline: "Ready to explore practical AI for your business?",
  description:
    "Discuss your goals, existing systems, and technical requirements with Vimal Tech AI. We will help you define the right approach and provide a custom project-based quotation.",
  primaryCta: {
    label: "Book a Consultation",
    href: "/contact",
  },
  secondaryCta: {
    label: "Explore Services",
    href: "/services",
  },
} as const;
