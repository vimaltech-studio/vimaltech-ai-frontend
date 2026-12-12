export type ServiceSlug = "ai-development" | "ai-consulting" | "ai-integration";

export interface ServiceCapability {
  title: string;
  description: string;
}

export interface ServiceUseCase {
  title: string;
  scenario: string;
  outcome: string;
}

export interface ServiceApproachStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceTechGroup {
  category: string;
  items: readonly string[];
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceDetailData {
  slug: ServiceSlug;
  path: `/services/${ServiceSlug}`;
  seo: {
    title: string;
    description: string;
  };
  eyebrow: string;
  title: string;
  headline: string;
  subheadline: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  engagementSnapshot: {
    idealFor: string;
    deliveryFocus: string;
    pricingModel: string;
    typicalOutputs: readonly string[];
  };
  introduction: {
    title: string;
    paragraphs: readonly string[];
  };
  businessProblems: {
    title: string;
    description: string;
    items: readonly string[];
  };
  capabilities: {
    title: string;
    description: string;
    items: readonly ServiceCapability[];
  };
  useCases: {
    title: string;
    description: string;
    items: readonly ServiceUseCase[];
  };
  benefits: {
    title: string;
    description: string;
    items: readonly string[];
  };
  approach: {
    title: string;
    description: string;
    steps: readonly ServiceApproachStep[];
  };
  technologies: {
    title: string;
    description: string;
    groups: readonly ServiceTechGroup[];
  };
  faqs: readonly ServiceFaq[];
  finalCta: {
    headline: string;
    description: string;
    primaryCtaLabel: string;
  };
}

export interface ServiceOverviewCard {
  slug: ServiceSlug;
  title: string;
  href: `/services/${ServiceSlug}`;
  bestWhen: string;
  summary: string;
  keyFocus: readonly string[];
  ctaLabel: string;
}

export const servicesOverviewData = {
  seo: {
    title: "AI Services | AI Development, Consulting & Integration",
    description:
      "Explore Vimal Tech AI services: custom AI application development, practical AI consulting, and AI integration into existing business software.",
  },
  eyebrow: "Our Services",
  headline: "Focused AI services for every stage of adoption",
  subheadline:
    "Whether you need to evaluate AI feasibility, build a custom AI application from scratch, or integrate LLMs into existing software, Vimal Tech AI delivers clear architecture and custom project-based execution.",
  services: [
    {
      slug: "ai-development",
      title: "AI Development",
      href: "/services/ai-development",
      bestWhen: "You want to build a new AI-powered product, portal, assistant, or automation system.",
      summary:
        "End-to-end engineering of custom AI web applications, RAG knowledge systems, chatbots, AI agents, and intelligent document workflows.",
      keyFocus: [
        "Custom AI & LLM Applications",
        "AI-Powered Web Applications",
        "Retrieval-Augmented Generation (RAG)",
        "AI Agents & Business Automation",
      ],
      ctaLabel: "Explore AI Development",
    },
    {
      slug: "ai-consulting",
      title: "AI Consulting",
      href: "/services/ai-consulting",
      bestWhen: "You want clarity on where AI fits, what to build first, and how to architect it safely.",
      summary:
        "Practical AI strategy, readiness assessments, use-case prioritization, model selection, and implementation roadmaps tailored to your business.",
      keyFocus: [
        "AI Strategy & Implementation Roadmap",
        "AI Readiness & Workflow Assessment",
        "Model & Technology Selection",
        "AI Architecture & Scoping",
      ],
      ctaLabel: "Explore AI Consulting",
    },
    {
      slug: "ai-integration",
      title: "AI Integration",
      href: "/services/ai-integration",
      bestWhen: "You already have software, CRMs, or internal tools and want to embed AI capabilities.",
      summary:
        "Seamless integration of OpenAI APIs, open-source LLMs, Ollama, and RAG pipelines into your existing applications and operational workflows.",
      keyFocus: [
        "OpenAI & Third-Party AI APIs",
        "Open-Source LLM & Ollama Integration",
        "CRM & Enterprise Workflow Integration",
        "Existing Software AI Modernization",
      ],
      ctaLabel: "Explore AI Integration",
    },
  ] satisfies readonly ServiceOverviewCard[],
  selectionGuide: [
    {
      question: "Building something new from the ground up?",
      recommendation: "Start with AI Development",
      href: "/services/ai-development",
      detail:
        "Ideal for custom AI web apps, customer-facing assistants, internal RAG portals, and bespoke automation tools.",
    },
    {
      question: "Unsure which AI use cases justify investment?",
      recommendation: "Start with AI Consulting",
      href: "/services/ai-consulting",
      detail:
        "Ideal for leadership teams evaluating feasibility, data readiness, build-vs-buy trade-offs, and technical architecture.",
    },
    {
      question: "Want AI inside your current platform or CRM?",
      recommendation: "Start with AI Integration",
      href: "/services/ai-integration",
      detail:
        "Ideal for modernizing existing web apps, internal dashboards, and back-office workflows without a full rewrite.",
    },
  ],
} as const;

export const serviceDetailsBySlug: Record<ServiceSlug, ServiceDetailData> = {
  "ai-development": {
    slug: "ai-development",
    path: "/services/ai-development",
    seo: {
      title: "AI Development Services | Custom AI Applications & RAG Systems",
      description:
        "Custom AI application development, AI-powered web apps, RAG knowledge assistants, chatbots, AI agents, and document intelligence by Vimal Tech AI.",
    },
    eyebrow: "AI Development",
    title: "AI Development",
    headline: "Custom AI applications engineered for real business workflows",
    subheadline:
      "We design and build production-ready AI web applications, Retrieval-Augmented Generation (RAG) assistants, intelligent chatbots, and automated document pipelines tailored to your operations.",
    primaryCta: {
      label: "Book a Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore AI Solutions",
      href: "/solutions",
    },
    engagementSnapshot: {
      idealFor: "Startups, SMBs, and enterprises launching custom AI software or internal platforms.",
      deliveryFocus: "Full-stack AI engineering from prompt & retrieval architecture to UI and API deployment.",
      pricingModel: "Custom project-based quotation scoped to features and integrations.",
      typicalOutputs: [
        "Production Next.js / React frontend",
        "Structured backend & LLM orchestration APIs",
        "Evaluation, guardrails, and deployment setup",
      ],
    },
    introduction: {
      title: "Purpose-built AI software beyond generic wrappers",
      paragraphs: [
        "Off-the-shelf AI tools rarely fit the exact data structures, approval flows, and user roles of a growing business. Vimal Tech AI builds custom AI applications where language models, retrieval pipelines, and deterministic business logic work together reliably.",
        "Whether you are launching an AI-powered SaaS product or an internal operational portal, we engineer both the user experience and the underlying AI orchestration for long-term maintainability.",
      ],
    },
    businessProblems: {
      title: "Business problems AI Development solves",
      description:
        "Custom AI engineering addresses bottlenecks that generic chat interfaces and manual processes cannot resolve.",
      items: [
        "Employees spending hours searching across scattered PDFs, SOPs, and internal documentation.",
        "Customer support teams handling repetitive inquiries without grounded, policy-aware triage.",
        "Manual data entry from invoices, forms, contracts, and unstructured email attachments.",
        "Off-the-shelf AI tools that lack integration with your database, permissions, or business rules.",
        "Product teams needing differentiated AI features built cleanly into a modern web application.",
      ],
    },
    capabilities: {
      title: "Core AI Development capabilities",
      description:
        "Full-stack engineering across user interfaces, model orchestration, retrieval, and automation.",
      items: [
        {
          title: "Custom AI & LLM Applications",
          description:
            "Tailored software combining structured business workflows with commercial or open-source large language models.",
        },
        {
          title: "AI-Powered Web Applications",
          description:
            "Modern, responsive web portals and SaaS products built with Next.js, React, TypeScript, and clean API backends.",
        },
        {
          title: "Retrieval-Augmented Generation (RAG)",
          description:
            "Private knowledge bases that ground model responses in your verified documents with source citations.",
        },
        {
          title: "AI Chatbots & Virtual Assistants",
          description:
            "Context-aware customer and internal assistants with structured intent routing and human escalation paths.",
        },
        {
          title: "AI Agent Development",
          description:
            "Multi-step tool-calling workflows that classify, retrieve, validate, and trigger downstream system actions.",
        },
        {
          title: "Intelligent Document Processing",
          description:
            "Automated parsing, classification, and schema-validated extraction from PDFs, reports, and business forms.",
        },
        {
          title: "AI Customer Support Systems",
          description:
            "Unified support interfaces that draft responses, surface relevant help articles, and organize ticket queues.",
        },
        {
          title: "AI Business Automation",
          description:
            "Reliable background pipelines that summarize, route, and synchronize operational data across tools.",
        },
      ],
    },
    useCases: {
      title: "Practical AI Development use cases",
      description:
        "Examples of how businesses apply custom AI engineering across customer-facing and internal operations.",
      items: [
        {
          title: "Internal Knowledge & SOP Assistant",
          scenario: "Teams struggle to find accurate answers across hundreds of policy manuals and technical PDFs.",
          outcome: "A private RAG portal delivers cited answers with role-based document access.",
        },
        {
          title: "Customer Support Triage & Copilot",
          scenario: "Support agents spend excessive time looking up order context and drafting routine replies.",
          outcome: "An AI assistant summarizes ticket history, drafts grounded replies, and escalates edge cases.",
        },
        {
          title: "Structured Document Intake Pipeline",
          scenario: "Operations staff manually key in data from vendor invoices, applications, or compliance forms.",
          outcome: "Automated extraction outputs validated JSON ready for review and database storage.",
        },
      ],
    },
    benefits: {
      title: "Expected operational benefits",
      description: "Practical advantages of commissioning custom-engineered AI software.",
      items: [
        "Faster access to verified internal knowledge across teams and departments.",
        "Reduced manual effort on repetitive triage, drafting, and document extraction.",
        "Full ownership of application code, prompts, retrieval schemas, and deployment.",
        "Cleaner user adoption through interfaces designed around your actual workflows.",
      ],
    },
    approach: {
      title: "How we build your AI application",
      description: "A structured engineering workflow from initial discovery to production handover.",
      steps: [
        {
          step: "01",
          title: "Scope & Data Review",
          description:
            "We map your target workflow, document formats, user roles, and edge cases to define clear functional requirements.",
        },
        {
          step: "02",
          title: "Architecture & Quotation",
          description:
            "We design the frontend, backend, model, and retrieval architecture and provide a custom project-based quotation.",
        },
        {
          step: "03",
          title: "Iterative Engineering",
          description:
            "We build the application in transparent milestones with structured prompt testing, validation, and UI review.",
        },
        {
          step: "04",
          title: "Deployment & Handover",
          description:
            "We deploy to your cloud or VPS environment, configure security headers and monitoring, and document the system.",
        },
      ],
    },
    technologies: {
      title: "Technologies we use for AI Development",
      description: "Modern, maintainable tools selected for reliability and clean code ownership.",
      groups: [
        {
          category: "AI & Orchestration",
          items: ["OpenAI API", "Open-Source LLMs", "Ollama", "RAG Pipelines", "Structured Outputs"],
        },
        {
          category: "Frontend",
          items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
        },
        {
          category: "Backend & Data",
          items: ["Java 21", "Spring Boot", "REST APIs", "PostgreSQL", "Vector Indexing"],
        },
        {
          category: "Infrastructure",
          items: ["Docker", "Linux VPS", "Nginx", "GitHub Actions"],
        },
      ],
    },
    faqs: [
      {
        question: "How is a custom AI development project quoted?",
        answer:
          "Every project is quoted on a custom basis after reviewing your scope, data sources, required integrations, and user-facing complexity. We do not use arbitrary fixed tiers.",
      },
      {
        question: "Can we host the AI application on our own servers?",
        answer:
          "Yes. We build containerized applications (Docker) that can run on your cloud account or Linux VPS, and we support self-hosted open-source models via Ollama when data locality is required.",
      },
      {
        question: "How do you prevent the AI from inventing inaccurate answers?",
        answer:
          "For knowledge-heavy applications, we use Retrieval-Augmented Generation (RAG) with strict grounding prompts, source citations, schema validation, and explicit fallback behavior when information is not found.",
      },
    ],
    finalCta: {
      headline: "Ready to build a custom AI application?",
      description:
        "Share your workflow, product idea, or technical requirements with Vimal Tech AI to receive a structured scope and custom project quotation.",
      primaryCtaLabel: "Discuss Your AI Project",
    },
  },

  "ai-consulting": {
    slug: "ai-consulting",
    path: "/services/ai-consulting",
    seo: {
      title: "AI Consulting Services | AI Strategy, Readiness & Architecture",
      description:
        "Practical AI consulting for businesses: AI strategy and roadmaps, readiness assessments, use-case identification, model selection, and architecture planning.",
    },
    eyebrow: "AI Consulting",
    title: "AI Consulting",
    headline: "Practical AI strategy and architecture before you commit budget",
    subheadline:
      "We help founders, product leaders, and operations teams evaluate AI readiness, identify high-value use cases, select the right models, and plan realistic implementations.",
    primaryCta: {
      label: "Book a Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Contact Vimal Tech AI",
      href: "/contact",
    },
    engagementSnapshot: {
      idealFor: "Businesses evaluating AI adoption, architecture trade-offs, or build-vs-buy decisions.",
      deliveryFocus: "Clear technical feasibility, risk evaluation, and actionable implementation roadmaps.",
      pricingModel: "Custom project-based quotation aligned with advisory scope.",
      typicalOutputs: [
        "AI readiness & workflow assessment",
        "Prioritized use-case & feasibility matrix",
        "Target system architecture & delivery plan",
      ],
    },
    introduction: {
      title: "Make informed AI decisions without the hype",
      paragraphs: [
        "Many organizations feel pressured to adopt AI quickly, yet struggle to separate genuinely useful automation from expensive experiments. Poorly scoped AI projects often stall due to unclear data readiness, wrong model choices, or missing integration plans.",
        "Vimal Tech AI provides engineering-led consulting. Because we also build and integrate production AI systems, our recommendations are grounded in what actually works reliably in software—not abstract slide decks.",
      ],
    },
    businessProblems: {
      title: "Business challenges AI Consulting resolves",
      description:
        "Advisory clarity helps leadership avoid costly missteps before engineering begins.",
      items: [
        "Uncertainty over which business workflows will genuinely benefit from AI versus standard automation.",
        "Difficulty comparing commercial APIs (e.g., OpenAI) against self-hosted open-source LLMs (e.g., Ollama).",
        "Lack of clarity on data preparation, document quality, and privacy boundaries.",
        "Internal teams needing a concrete technical architecture before approving development budget.",
        "Disconnected AI proofs-of-concept that have no clear path to production integration.",
      ],
    },
    capabilities: {
      title: "Core AI Consulting capabilities",
      description:
        "Focused advisory deliverables designed to guide confident technical and business decisions.",
      items: [
        {
          title: "AI Strategy & Roadmap",
          description:
            "Phased adoption planning aligned with business priorities, team capacity, and budget constraints.",
        },
        {
          title: "AI Readiness Assessment",
          description:
            "Objective review of your existing data sources, software systems, security needs, and operational workflows.",
        },
        {
          title: "AI Use-Case Identification",
          description:
            "Systematic evaluation of candidate workflows ranked by operational impact and technical feasibility.",
        },
        {
          title: "AI Architecture Consulting",
          description:
            "Blueprint design covering RAG pipelines, API boundaries, human-in-the-loop review, and hosting topology.",
        },
        {
          title: "Model & Technology Selection",
          description:
            "Vendor-neutral guidance on commercial APIs versus open-source models based on privacy, latency, and cost.",
        },
        {
          title: "AI Implementation Planning",
          description:
            "Detailed milestone breakdown, integration dependencies, and realistic scoping for engineering execution.",
        },
        {
          title: "AI Adoption Guidance",
          description:
            "Practical recommendations for rollout, staff onboarding, quality review, and governance.",
        },
      ],
    },
    useCases: {
      title: "When businesses engage us for AI Consulting",
      description:
        "Common decision points where structured technical advisory saves time and capital.",
      items: [
        {
          title: "Pre-Build Architecture & Feasibility",
          scenario: "A company wants to build a RAG assistant or document pipeline but needs architecture validation first.",
          outcome: "A documented system design, model recommendation, and phased build plan.",
        },
        {
          title: "Build vs. Buy Evaluation",
          scenario: "Leadership is weighing SaaS AI tools against custom internal development.",
          outcome: "Clear comparison of capability gaps, data control, and long-term flexibility.",
        },
        {
          title: "Departmental Workflow Audit",
          scenario: "Operations and support teams have manual bottlenecks and want a prioritized AI roadmap.",
          outcome: "Ranked use cases showing where AI fits—and where simpler software is better.",
        },
      ],
    },
    benefits: {
      title: "Expected consulting outcomes",
      description: "Clarity and confidence before committing to full-scale development.",
      items: [
        "Clear separation between practical AI opportunities and unnecessary complexity.",
        "Vendor-neutral architecture tailored to your privacy and infrastructure constraints.",
        "Actionable implementation roadmap ready for internal teams or Vimal Tech AI to execute.",
        "Better budget predictability through well-defined technical scope.",
      ],
    },
    approach: {
      title: "Our AI Consulting process",
      description: "A focused four-step advisory engagement.",
      steps: [
        {
          step: "01",
          title: "Stakeholder & Workflow Discovery",
          description:
            "We interview key stakeholders and review current operational workflows and pain points.",
        },
        {
          step: "02",
          title: "Data & Systems Audit",
          description:
            "We inspect existing software, APIs, document formats, and data governance requirements.",
        },
        {
          step: "03",
          title: "Architecture & Model Evaluation",
          description:
            "We evaluate suitable AI patterns (RAG, agents, extraction, APIs) and hosting options.",
        },
        {
          step: "04",
          title: "Roadmap & Scoping Handover",
          description:
            "You receive a clear implementation plan, architecture blueprint, and optional development quotation.",
        },
      ],
    },
    technologies: {
      title: "Ecosystems we advise on",
      description: "Hands-on engineering familiarity across commercial and open-source AI stacks.",
      groups: [
        {
          category: "Model Ecosystems",
          items: ["OpenAI API", "Open-Source LLMs", "Ollama", "Embedding Models"],
        },
        {
          category: "AI Patterns",
          items: ["RAG Architecture", "Tool-Calling Agents", "Document Extraction", "Evaluation"],
        },
        {
          category: "Application Stack",
          items: ["Next.js", "TypeScript", "Java / Spring Boot", "REST APIs", "PostgreSQL"],
        },
        {
          category: "Deployment Models",
          items: ["Cloud APIs", "Self-Hosted VPS", "Docker", "Private Networks"],
        },
      ],
    },
    faqs: [
      {
        question: "Do we need to commit to a development contract to book AI Consulting?",
        answer:
          "No. AI Consulting can be engaged as a standalone advisory phase. You receive complete documentation and architecture recommendations that your own team or another partner can implement—or you can continue with Vimal Tech AI.",
      },
      {
        question: "Will you tell us if AI is not the right solution for a problem?",
        answer:
          "Yes. Our role is to recommend the most reliable, cost-effective technical approach. If standard software or workflow automation solves the problem better than an LLM, we will tell you directly.",
      },
      {
        question: "How is AI Consulting priced?",
        answer:
          "Consulting engagements are quoted on a custom project basis depending on the number of workflows, systems, and stakeholders involved.",
      },
    ],
    finalCta: {
      headline: "Need clarity on your AI strategy?",
      description:
        "Book a consultation with Vimal Tech AI to discuss your business goals, evaluate readiness, and define a practical AI roadmap.",
      primaryCtaLabel: "Book a Consultation",
    },
  },

  "ai-integration": {
    slug: "ai-integration",
    path: "/services/ai-integration",
    seo: {
      title: "AI Integration Services | OpenAI, Ollama, RAG & System Modernization",
      description:
        "Integrate OpenAI APIs, open-source LLMs, Ollama, and RAG into existing web apps, CRMs, and enterprise software with Vimal Tech AI.",
    },
    eyebrow: "AI Integration",
    title: "AI Integration",
    headline: "Embed AI capabilities into your existing software and workflows",
    subheadline:
      "We connect commercial AI APIs, self-hosted open-source models, and RAG pipelines directly into your web applications, CRMs, and backend systems without disrupting core operations.",
    primaryCta: {
      label: "Book a Consultation",
      href: "/contact",
    },
    secondaryCta: {
      label: "Explore AI Solutions",
      href: "/solutions",
    },
    engagementSnapshot: {
      idealFor: "Companies with existing products, CRMs, or internal software ready for AI modernization.",
      deliveryFocus: "Clean API integration, prompt & schema reliability, and minimal disruption to live systems.",
      pricingModel: "Custom project-based quotation based on target systems and integration complexity.",
      typicalOutputs: [
        "Production AI API / LLM service layer",
        "Connected CRM, ERP, or app workflows",
        "Fallback handling, validation, and logging",
      ],
    },
    introduction: {
      title: "Modernize existing systems without rebuilding from scratch",
      paragraphs: [
        "Most businesses already rely on established web applications, CRMs, databases, and internal tools. Replacing those systems just to gain AI capabilities is rarely practical.",
        "Vimal Tech AI integrates AI directly into your existing architecture—whether that means connecting OpenAI APIs, deploying local models with Ollama, embedding semantic search (RAG), or automating multi-step CRM and back-office workflows.",
      ],
    },
    businessProblems: {
      title: "Integration challenges we solve",
      description:
        "Connecting non-deterministic language models to deterministic business software requires careful engineering.",
      items: [
        "Existing web or SaaS products lacking modern AI features requested by users.",
        "Manual copy-pasting between AI chat tools, email, CRMs, and internal databases.",
        "Unreliable prototype API calls that break when model outputs vary in format.",
        "Privacy constraints requiring self-hosted open-source LLMs instead of external cloud APIs.",
        "Legacy backend systems needing structured AI enrichment, classification, or summarization.",
      ],
    },
    capabilities: {
      title: "Core AI Integration capabilities",
      description:
        "Reliable engineering bridges between AI models and your production software.",
      items: [
        {
          title: "OpenAI & Commercial API Integration",
          description:
            "Production integration with structured JSON outputs, rate-limit handling, retries, and clean abstraction layers.",
        },
        {
          title: "Open-Source LLM & Ollama Integration",
          description:
            "Deploy and connect local or private-cloud open-source models via Ollama for greater data control.",
        },
        {
          title: "RAG Pipeline Integration",
          description:
            "Connect document indexing and vector retrieval directly into your existing application search or support portal.",
        },
        {
          title: "Existing Application Modernization",
          description:
            "Add intelligent drafting, summarization, semantic search, or copilot features to live web and SaaS apps.",
        },
        {
          title: "CRM & Business Workflow Integration",
          description:
            "Automate lead enrichment, inquiry classification, ticket routing, and summary generation inside your CRM.",
        },
        {
          title: "Enterprise Software Integration",
          description:
            "Connect AI microservices cleanly with Java / Spring Boot backends, REST APIs, and relational databases.",
        },
      ],
    },
    useCases: {
      title: "Practical AI Integration use cases",
      description:
        "How businesses upgrade existing software and operational pipelines with AI.",
      items: [
        {
          title: "CRM Inquiry Classification & Routing",
          scenario: "Inbound inquiries arrive through forms and email without consistent categorization.",
          outcome: "An integrated AI service classifies intent, extracts key fields, and updates CRM records automatically.",
        },
        {
          title: "Private Ollama Integration for Internal Tools",
          scenario: "A company wants LLM summarization inside an internal portal without sending data to third-party APIs.",
          outcome: "Self-hosted Ollama models run behind your backend API with full network isolation.",
        },
        {
          title: "SaaS Product Semantic Search",
          scenario: "Users struggle with keyword-only search across large knowledge bases or product catalogs.",
          outcome: "Embedded RAG retrieval upgrades existing search without changing the rest of the platform.",
        },
      ],
    },
    benefits: {
      title: "Expected integration benefits",
      description: "Upgrade your existing technology investment cleanly and safely.",
      items: [
        "Preserve your existing software, database schemas, and user workflows.",
        "Flexibility to switch between commercial APIs and open-source models behind clean interfaces.",
        "Structured output validation and error handling that keep core systems stable.",
        "Reduced manual handoffs between disconnected business tools.",
      ],
    },
    approach: {
      title: "Our AI Integration process",
      description: "Designed to protect existing production stability while introducing AI capabilities.",
      steps: [
        {
          step: "01",
          title: "System & API Assessment",
          description:
            "We review your existing codebase, APIs, authentication, data flows, and latency requirements.",
        },
        {
          step: "02",
          title: "Integration Design & Quotation",
          description:
            "We define the model layer, fallback rules, and API contracts with a custom project-based quotation.",
        },
        {
          step: "03",
          title: "Implementation & Validation",
          description:
            "We build the integration layer, enforce schema validation, and test edge cases in staging.",
        },
        {
          step: "04",
          title: "Rollout & Documentation",
          description:
            "We deploy alongside your existing services with clear operational runbooks and monitoring.",
        },
      ],
    },
    technologies: {
      title: "Integration technologies we work with",
      description: "Interoperable AI and backend technologies built for production reliability.",
      groups: [
        {
          category: "LLM Providers & Runtimes",
          items: ["OpenAI API", "Ollama", "Open-Source LLMs", "Third-Party AI APIs"],
        },
        {
          category: "Backend & APIs",
          items: ["Java 21", "Spring Boot", "REST APIs", "Webhooks", "TypeScript"],
        },
        {
          category: "Data & Retrieval",
          items: ["PostgreSQL", "RAG Pipelines", "Document Parsers", "JSON Schema"],
        },
        {
          category: "Deployment",
          items: ["Docker", "Linux VPS", "Nginx", "HTTPS / TLS"],
        },
      ],
    },
    faqs: [
      {
        question: "Can you integrate AI into a Java / Spring Boot or existing web backend?",
        answer:
          "Yes. We design clean REST API contracts and microservice boundaries so AI capabilities integrate smoothly with Java 21 / Spring Boot backends as well as TypeScript/Next.js applications.",
      },
      {
        question: "Can we switch models later without rewriting our whole application?",
        answer:
          "Yes. We structure the AI integration behind a dedicated service interface, making it straightforward to adjust prompts or swap between commercial APIs and self-hosted Ollama models.",
      },
      {
        question: "What happens if an external AI API is temporarily unavailable?",
        answer:
          "We design explicit timeouts, retries, and graceful fallback states so your core application remains operational even if an upstream AI provider experiences downtime.",
      },
    ],
    finalCta: {
      headline: "Ready to integrate AI into your existing systems?",
      description:
        "Tell us about your current software stack and workflow goals. Vimal Tech AI will propose a clean integration plan and custom quotation.",
      primaryCtaLabel: "Discuss Your AI Project",
    },
  },
};
