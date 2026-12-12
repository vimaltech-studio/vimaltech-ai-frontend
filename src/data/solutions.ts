export interface SolutionDetail {
  id: string;
  title: string;
  eyebrow: string;
  businessProblem: string;
  aiApproach: string;
  capabilities: readonly string[];
  useCases: readonly string[];
  benefits: readonly string[];
  technologies: readonly string[];
  ctaLabel: string;
}

export const solutionsPageData = {
  seo: {
    title: "AI Solutions | Practical Business AI Systems",
    description:
      "Explore practical AI solutions from Vimal Tech AI: customer support assistants, RAG knowledge systems, document processing, business automation, and custom AI web apps.",
  },
  eyebrow: "AI Solutions",
  headline: "Practical AI solutions built for measurable operational utility",
  subheadline:
    "Each solution is engineered around real business workflows—combining reliable software architecture, grounded language models, and clear human-in-the-loop controls.",
  solutions: [
    {
      id: "ai-customer-support",
      title: "AI Customer Support",
      eyebrow: "Customer Operations",
      businessProblem:
        "Support teams face repetitive tier-1 inquiries, slow ticket triage, and inconsistent responses across scattered help articles and policy documents.",
      aiApproach:
        "We build grounded support assistants using Retrieval-Augmented Generation (RAG) connected to your verified help center, order or ticket context, and structured escalation rules.",
      capabilities: [
        "Policy-grounded question answering with source citations",
        "Automated ticket classification and priority routing",
        "Agent reply drafting with human review before sending",
        "Clean escalation handoff with conversation summaries",
      ],
      useCases: [
        "SaaS & e-commerce customer help desks",
        "Order status and policy inquiry triage",
        "Internal IT and HR employee support desks",
      ],
      benefits: [
        "More consistent, policy-aligned customer responses",
        "Faster triage and reduced repetitive drafting for support staff",
        "Clear auditability and seamless escalation for complex cases",
      ],
      technologies: ["OpenAI API", "Ollama", "RAG Pipelines", "Next.js", "Spring Boot", "PostgreSQL"],
      ctaLabel: "Discuss Customer Support AI",
    },
    {
      id: "ai-knowledge-assistants",
      title: "AI Knowledge Assistants",
      eyebrow: "Enterprise Knowledge",
      businessProblem:
        "Critical institutional knowledge is buried in PDFs, SOPs, technical manuals, and internal wikis—slowing down onboarding and daily decision-making.",
      aiApproach:
        "We engineer private RAG knowledge assistants that index your internal documents, respect role-based access boundaries, and return answers with direct source references.",
      capabilities: [
        "Multi-format document ingestion (PDF, Markdown, DOCX)",
        "Semantic + keyword hybrid retrieval for higher relevance",
        "Inline document citations and passage previews",
        "Role-aware access scoping and private deployment options",
      ],
      useCases: [
        "Standard operating procedure (SOP) lookup for operations teams",
        "Technical documentation search for engineering and field staff",
        "Internal policy and onboarding assistants",
      ],
      benefits: [
        "Teams locate verified answers in seconds instead of manual folder searches",
        "Reduced dependency on senior staff for routine internal questions",
        "Explicit fallback behavior when source documents lack an answer",
      ],
      technologies: ["RAG Architecture", "Vector Search", "Open-Source LLMs", "Ollama", "TypeScript", "PostgreSQL"],
      ctaLabel: "Discuss a Knowledge Assistant",
    },
    {
      id: "ai-document-processing",
      title: "AI Document Processing",
      eyebrow: "Document Intelligence",
      businessProblem:
        "Operations and finance teams spend significant manual hours reading invoices, forms, contracts, and reports to re-key data into internal systems.",
      aiApproach:
        "We build structured extraction pipelines that parse incoming documents, validate extracted fields against strict schemas, and flag low-confidence items for human review.",
      capabilities: [
        "Schema-validated JSON extraction from unstructured PDFs and scans",
        "Document classification and automatic routing by type",
        "Field-level validation rules and exception flagging",
        "REST API export to ERPs, CRMs, and relational databases",
      ],
      useCases: [
        "Vendor invoice and purchase order intake",
        "Customer onboarding and application form processing",
        "Contract clause extraction and summary generation",
      ],
      benefits: [
        "Less manual data entry and fewer transcription errors",
        "Standardized structured data ready for downstream software",
        "Human review focused strictly on exceptions and edge cases",
      ],
      technologies: ["Structured Outputs", "Document Parsers", "Java 21", "Spring Boot", "PostgreSQL", "Docker"],
      ctaLabel: "Discuss Document Processing",
    },
    {
      id: "ai-business-automation",
      title: "AI Business Automation",
      eyebrow: "Operational Efficiency",
      businessProblem:
        "Routine coordination—classifying inbound emails, summarizing meeting notes, updating CRM records, and routing requests—consumes valuable staff time.",
      aiApproach:
        "We connect LLM classification and summarization steps with deterministic API workflows so routine operational tasks run reliably with full logging.",
      capabilities: [
        "Inbound inquiry and email classification with metadata extraction",
        "Automated briefing and summary generation from operational logs",
        "CRM and ticketing system synchronization via REST APIs",
        "Configurable approval checkpoints for sensitive actions",
      ],
      useCases: [
        "Sales inquiry qualification and CRM enrichment",
        "Daily operational digest and exception reporting",
        "Automated back-office request routing",
      ],
      benefits: [
        "Frees skilled teams from repetitive administrative coordination",
        "Consistent data formatting across connected business tools",
        "Transparent execution logs for operational oversight",
      ],
      technologies: ["OpenAI API", "Webhooks", "REST APIs", "Spring Boot", "TypeScript", "PostgreSQL"],
      ctaLabel: "Discuss Business Automation",
    },
    {
      id: "ai-powered-web-applications",
      title: "AI-Powered Web Applications",
      eyebrow: "Custom Digital Products",
      businessProblem:
        "Businesses launching AI-enabled products or internal portals need more than a chat box—they need responsive UIs, authentication, state management, and reliable APIs.",
      aiApproach:
        "We build full-stack web applications with Next.js, React, and TypeScript paired with structured backend services that turn AI capabilities into intuitive user experiences.",
      capabilities: [
        "Modern, accessible web interfaces with streaming and structured states",
        "Role-based user portals and administrative dashboards",
        "Clean separation between frontend UI and backend AI orchestration",
        "Production-ready deployment with Docker and Nginx",
      ],
      useCases: [
        "Customer-facing SaaS copilots and interactive workspaces",
        "Internal research, drafting, and analysis portals",
        "Industry-specific AI tools built for proprietary workflows",
      ],
      benefits: [
        "Cohesive user experience tailored to your domain",
        "Full ownership of frontend and backend source code",
        "Scalable architecture ready for iterative feature expansion",
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Java 21 / Spring Boot"],
      ctaLabel: "Discuss an AI Web App",
    },
    {
      id: "intelligent-workflow-automation",
      title: "Intelligent Workflow Automation",
      eyebrow: "AI Agents & Orchestration",
      businessProblem:
        "Multi-step business processes spanning several tools often stall when unstructured inputs require reasoning before triggering deterministic system actions.",
      aiApproach:
        "We design bounded AI agent workflows with explicit tool definitions, schema validation, retry logic, and human approval gates where needed.",
      capabilities: [
        "Bounded tool-calling agents with strict permission scopes",
        "Multi-step orchestration across internal and third-party APIs",
        "Deterministic fallback handling and timeout safeguards",
        "Traceable step-by-step execution logging",
      ],
      useCases: [
        "Automated research and dossier preparation across internal data",
        "Multi-system onboarding and provisioning workflows",
        "Cross-department request validation and routing",
      ],
      benefits: [
        "Handles unstructured inputs that brittle rule-only scripts cannot",
        "Maintains predictable guardrails and human oversight",
        "Reduces handoff delays between disconnected software tools",
      ],
      technologies: ["AI Agents", "Tool Calling", "OpenAI API", "Ollama", "Spring Boot", "Docker"],
      ctaLabel: "Discuss Workflow Automation",
    },
  ] satisfies readonly SolutionDetail[],
} as const;
