export interface TechnologyItem {
  name: string;
  role: string;
  whenUsed: string;
}

export interface TechnologyCategory {
  id: string;
  title: string;
  summary: string;
  items: readonly TechnologyItem[];
}

export interface SelectionFactor {
  factor: string;
  question: string;
  tradeoffGuidance: string;
}

export const technologyPageData = {
  seo: {
    title: "Technology Stack & AI Engineering Foundations",
    description:
      "Explore the AI models, frameworks, frontend, backend, database, cloud, and DevOps technologies Vimal Tech AI uses to build practical business software.",
  },
  eyebrow: "Engineering Stack",
  headline: "Practical, vendor-neutral technology for reliable AI systems",
  subheadline:
    "We select proven AI model integrations, full-stack web frameworks, and containerized infrastructure based on your project requirements—never hype.",
  capabilityNote:
    "Stack note: Technologies listed below reflect Vimal Tech AI's engineering capabilities and reference architectures. Specific tools are chosen per project rather than forced into every build, and listing a capability does not imply commercial production deployment for every combination.",
  categories: [
    {
      id: "ai-llms",
      title: "AI and Large Language Models",
      summary:
        "Commercial APIs and self-hosted open-source models selected according to reasoning complexity, data privacy, and unit economics.",
      items: [
        {
          name: "OpenAI API",
          role: "Managed frontier language and embedding models with structured JSON outputs and tool calling.",
          whenUsed:
            "Recommended when high reasoning accuracy, rapid prototyping, or multimodal capabilities are prioritized and cloud API usage meets compliance requirements.",
        },
        {
          name: "Ollama",
          role: "Local and self-hosted runtime for serving open-weight language and embedding models.",
          whenUsed:
            "Ideal for privacy-sensitive workloads, on-premise deployments, or predictable infrastructure costs without per-token external API fees.",
        },
        {
          name: "Open-Source LLMs",
          role: "Open-weight models (such as Llama, Mistral, or Qwen families) runnable on dedicated servers.",
          whenUsed:
            "Selected when organizations require full data residency, model-version pinning, or custom domain fine-tuning.",
        },
      ],
    },
    {
      id: "ai-frameworks",
      title: "AI Frameworks and Integration",
      summary:
        "Integration patterns that ground model outputs in verified business data and connect AI reliably to existing software.",
      items: [
        {
          name: "RAG Architectures",
          role: "Retrieval-Augmented Generation pipelines combining document chunking, semantic/keyword search, and cited synthesis.",
          whenUsed:
            "Core pattern for customer support, internal knowledge search, and policy Q&A where answers must stay grounded in approved sources.",
        },
        {
          name: "Structured Outputs & Schema Validation",
          role: "Type-safe JSON extraction paired with deterministic validation rules.",
          whenUsed:
            "Essential for document intelligence, form parsing, and feeding AI outputs safely into databases or ERPs.",
        },
        {
          name: "API & Webhook Orchestration",
          role: "Event-driven connectors linking LLM steps with CRMs, ticketing systems, and internal REST endpoints.",
          whenUsed:
            "Used for business workflow automation with explicit retry policies, rate limits, and human approval gates.",
        },
      ],
    },
    {
      id: "frontend-development",
      title: "Frontend Development",
      summary:
        "Modern, accessible web interfaces engineered for fast rendering, clean state management, and long-term maintainability.",
      items: [
        {
          name: "Next.js (App Router)",
          role: "React Server Components, server-side rendering, routing, and SEO-friendly web application architecture.",
          whenUsed:
            "Primary choice for client portals, AI dashboards, and public-facing web platforms.",
        },
        {
          name: "React",
          role: "Component-driven UI library for interactive chat interfaces, document review consoles, and workflow tools.",
          whenUsed:
            "Used across all custom web interfaces requiring responsive, stateful user interactions.",
        },
        {
          name: "TypeScript",
          role: "Static type checking across UI components, API contracts, and structured AI payload schemas.",
          whenUsed:
            "Standard across frontend and TypeScript service layers to catch contract mismatches before runtime.",
        },
        {
          name: "Tailwind CSS & Accessible UI Primitives",
          role: "Design-token-driven styling and keyboard-accessible component patterns.",
          whenUsed:
            "Ensures consistent, responsive layouts across desktop and mobile without heavy UI runtime overhead.",
        },
      ],
    },
    {
      id: "backend-development",
      title: "Backend Development",
      summary:
        "Robust API services handling authentication, business logic, deterministic validation, and AI orchestration.",
      items: [
        {
          name: "Java & Spring Boot",
          role: "Strongly typed enterprise backend framework for high-reliability REST APIs, security, and complex domain logic.",
          whenUsed:
            "Preferred for enterprise integrations, Java-based client ecosystems, and stateful backend services.",
        },
        {
          name: "REST APIs & Service Boundaries",
          role: "Clean HTTP/JSON contracts separating frontend applications from model inference and database layers.",
          whenUsed:
            "Enables existing web or mobile apps to adopt AI features without full system rewrites.",
        },
        {
          name: "Next.js Server & Route Handlers",
          role: "Lightweight server-side endpoints and form/API proxies co-located with the web frontend.",
          whenUsed:
            "Well-suited for focused web applications and BFF (Backend-for-Frontend) orchestration.",
        },
      ],
    },
    {
      id: "databases-data",
      title: "Databases and Data Management",
      summary:
        "Reliable relational storage and vector indexing to manage application state, audit logs, and retrieval corpora.",
      items: [
        {
          name: "PostgreSQL",
          role: "Transactional relational database for user accounts, ticket metadata, workflow audit logs, and structured records.",
          whenUsed:
            "Default relational datastore for nearly all business applications requiring ACID guarantees.",
        },
        {
          name: "Vector Search & Hybrid Indexing",
          role: "Embedding similarity search combined with keyword filtering and role-based metadata constraints.",
          whenUsed:
            "Powers RAG knowledge assistants and semantic search without introducing unnecessary separate database clusters when PostgreSQL extensions suffice.",
        },
        {
          name: "Data Ingestion & Validation Pipelines",
          role: "Document parsing, chunking, deduplication, and schema verification workflows.",
          whenUsed:
            "Ensures knowledge bases stay current and extracted records meet downstream system constraints.",
        },
      ],
    },
    {
      id: "cloud-infrastructure",
      title: "Cloud and Infrastructure",
      summary:
        "Portable, container-first hosting setups that run cleanly on Linux servers or managed cloud environments.",
      items: [
        {
          name: "Docker",
          role: "Containerization for consistent packaging of web frontends, backend APIs, and supporting services.",
          whenUsed:
            "Standardizes local development and production deployments across environments.",
        },
        {
          name: "Linux VPS & Self-Hosted Environments",
          role: "Predictable, cost-effective server hosting with full control over network boundaries and data residency.",
          whenUsed:
            "Well-suited for SMBs and teams wanting straightforward infrastructure without cloud lock-in.",
        },
        {
          name: "Nginx & HTTPS / TLS",
          role: "Reverse proxy, TLS termination, request routing, and security header enforcement.",
          whenUsed:
            "Protects public endpoints and routes traffic cleanly between frontend and backend services.",
        },
      ],
    },
    {
      id: "devops-deployment",
      title: "DevOps and Deployment",
      summary:
        "Automated verification, reproducible builds, and disciplined configuration management.",
      items: [
        {
          name: "GitHub Actions",
          role: "CI/CD pipelines for automated type checking, linting, production builds, and deployment workflows.",
          whenUsed:
            "Enforces code quality gates on every pull request and release.",
        },
        {
          name: "Environment & Secret Management",
          role: "Strict separation of API keys, database credentials, and environment-specific configuration.",
          whenUsed:
            "Prevents credential leakage and supports clean staging-to-production promotion.",
        },
        {
          name: "Health Checks & Structured Logging",
          role: "Endpoint readiness checks, error tracking, and traceable request/workflow logs.",
          whenUsed:
            "Helps teams diagnose integration failures and monitor AI service reliability.",
        },
      ],
    },
  ] as readonly TechnologyCategory[],
  selectionSection: {
    eyebrow: "Architecture Decisions",
    title: "How technology selection depends on project requirements",
    description:
      "There is no single 'best' AI stack. We choose tools based on five practical project constraints rather than one-size-fits-all templates.",
    factors: [
      {
        factor: "Project Requirements & Scope",
        question: "Does the problem actually need an LLM, or is deterministic logic more reliable?",
        tradeoffGuidance:
          "We use AI for unstructured language, synthesis, and classification—while keeping business rules, calculations, and permissions in deterministic code.",
      },
      {
        factor: "Data Privacy & Compliance",
        question: "Can data leave your infrastructure, or must inference stay private?",
        tradeoffGuidance:
          "When strict data residency applies, we pair self-hosted Ollama / open-source models with private PostgreSQL storage. When commercial APIs are acceptable, OpenAI accelerates time-to-value.",
      },
      {
        factor: "Existing Infrastructure",
        question: "What languages, databases, and hosting does your team already maintain?",
        tradeoffGuidance:
          "If your organization runs Java and Spring Boot on PostgreSQL, we integrate into that stack rather than introducing an unfamiliar runtime.",
      },
      {
        factor: "Scalability & Latency",
        question: "What concurrency, response-time, and document-volume targets must the system meet?",
        tradeoffGuidance:
          "Lightweight web portals run cleanly on containerized Linux VPS setups; higher-throughput workloads can scale horizontally behind load balancers and async job queues.",
      },
      {
        factor: "Budget & Total Cost of Ownership",
        question: "What is the ongoing API, hosting, and maintenance budget after launch?",
        tradeoffGuidance:
          "We balance upfront engineering effort against recurring token and GPU hosting costs—selecting simpler architectures whenever they meet operational goals.",
      },
    ] as readonly SelectionFactor[],
  },
} as const;
