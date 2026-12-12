export interface IndustryDetail {
  id: string;
  name: string;
  challenges: readonly string[];
  potentialApplications: readonly string[];
  relevantSolutions: readonly string[];
  opportunities: string;
  technologies: readonly string[];
}

export const industriesPageData = {
  seo: {
    title: "Industries Served | Domain-Aware AI Solutions",
    description:
      "Discover how Vimal Tech AI designs practical AI applications and integrations for Healthcare, E-commerce, Education, Financial Services, Manufacturing, SaaS, and Real Estate.",
  },
  eyebrow: "Industries",
  headline: "Domain-aware AI tailored to how your sector operates",
  subheadline:
    "Different industries work with distinct document formats, terminology, and approval workflows. We adapt AI architectures to fit your operational context—never generic one-size-fits-all templates.",
  disclaimer:
    "The applications below represent potential AI engineering patterns and capabilities we can build for your organization, tailored to your technical and operational requirements.",
  industries: [
    {
      id: "healthcare",
      name: "Healthcare",
      challenges: [
        "High administrative workload across patient intake forms, scheduling inquiries, and internal policy lookup.",
        "Fragmented operational documentation across clinics, departments, and support staff.",
      ],
      potentialApplications: [
        "Administrative intake assistants and structured form extraction.",
        "Internal RAG search across non-clinical SOPs, administrative guides, and operational manuals.",
      ],
      relevantSolutions: ["AI Document Processing", "AI Knowledge Assistants", "AI Customer Support"],
      opportunities:
        "Streamline front-desk and administrative coordination while keeping human review in control of every operational decision.",
      technologies: ["RAG Pipelines", "Structured Extraction", "Ollama (Private Hosting)", "Spring Boot", "PostgreSQL"],
    },
    {
      id: "ecommerce-and-retail",
      name: "E-commerce and Retail",
      challenges: [
        "High volume of repetitive customer questions on sizing, shipping policies, and order status.",
        "Manual effort in standardizing supplier product descriptions and catalog attributes.",
      ],
      potentialApplications: [
        "Policy-grounded customer support assistants with order-lookup integration and clean human handoff.",
        "Automated catalog attribute enrichment and product Q&A search.",
      ],
      relevantSolutions: ["AI Customer Support", "AI Business Automation", "AI-Powered Web Applications"],
      opportunities:
        "Improve self-service clarity for shoppers and reduce repetitive tier-1 workload for support teams.",
      technologies: ["OpenAI API", "RAG Pipelines", "Next.js", "REST APIs", "PostgreSQL"],
    },
    {
      id: "education",
      name: "Education",
      challenges: [
        "Students and staff navigating large volumes of course syllabi, handbooks, and administrative guidelines.",
        "Repetitive admissions and institutional support inquiries.",
      ],
      potentialApplications: [
        "Curriculum-grounded study and reference assistants with source citations.",
        "Admissions and student-services inquiry triage portals.",
      ],
      relevantSolutions: ["AI Knowledge Assistants", "AI Customer Support", "AI-Powered Web Applications"],
      opportunities:
        "Make institutional knowledge easier to navigate for learners, faculty, and administrative staff.",
      technologies: ["RAG Architecture", "Next.js", "TypeScript", "Open-Source LLMs", "PostgreSQL"],
    },
    {
      id: "financial-services",
      name: "Financial Services",
      challenges: [
        "Manual review and data entry across statements, onboarding forms, and multi-page reports.",
        "Internal teams searching lengthy policy manuals and product documentation.",
      ],
      potentialApplications: [
        "Schema-validated document extraction pipelines with human verification queues.",
        "Private internal knowledge search hosted within controlled infrastructure.",
      ],
      relevantSolutions: ["AI Document Processing", "AI Knowledge Assistants", "Intelligent Workflow Automation"],
      opportunities:
        "Standardize document intake and accelerate internal research while maintaining strict access boundaries.",
      technologies: ["Ollama", "Structured Outputs", "Java 21", "Spring Boot", "Docker"],
    },
    {
      id: "professional-services",
      name: "Professional Services",
      challenges: [
        "Consultancies, agencies, and advisory firms spending hours locating past project templates and research.",
        "Manual client onboarding checklists and proposal drafting overhead.",
      ],
      potentialApplications: [
        "Internal knowledge and precedent search across approved documents and playbooks.",
        "Structured client intake and proposal-drafting assistants.",
      ],
      relevantSolutions: ["AI Knowledge Assistants", "AI Business Automation", "AI-Powered Web Applications"],
      opportunities:
        "Help teams reuse institutional expertise faster and standardize client onboarding workflows.",
      technologies: ["OpenAI API", "RAG Pipelines", "Next.js", "TypeScript", "PostgreSQL"],
    },
    {
      id: "manufacturing",
      name: "Manufacturing",
      challenges: [
        "Technicians and operations teams searching dense equipment manuals, SOPs, and quality guidelines.",
        "Manual processing of supplier packing slips, specifications, and inspection logs.",
      ],
      potentialApplications: [
        "Technical manual Q&A assistants with exact page and section citations.",
        "Automated extraction from supplier documents and operational reports.",
      ],
      relevantSolutions: ["AI Knowledge Assistants", "AI Document Processing", "Intelligent Workflow Automation"],
      opportunities:
        "Surface technical reference information rapidly on the floor or in back-office operations.",
      technologies: ["RAG Pipelines", "Ollama", "Document Parsers", "Spring Boot", "Docker"],
    },
    {
      id: "saas-and-technology",
      name: "SaaS and Technology",
      challenges: [
        "Product teams needing reliable, well-architected AI features integrated into existing web platforms.",
        "High developer support and documentation search volume.",
      ],
      potentialApplications: [
        "Embedded product copilots, semantic search, and AI workflow features inside SaaS apps.",
        "Developer documentation assistants grounded in API references and release notes.",
      ],
      relevantSolutions: ["AI-Powered Web Applications", "AI Knowledge Assistants", "AI Integration"],
      opportunities:
        "Ship maintainable AI product capabilities without distracting core engineering teams from roadmap priorities.",
      technologies: ["Next.js", "React", "TypeScript", "OpenAI API", "REST APIs", "PostgreSQL"],
    },
    {
      id: "real-estate",
      name: "Real Estate",
      challenges: [
        "High volume of inbound property inquiries requiring qualification and scheduling.",
        "Unstructured listing descriptions, inspection summaries, and lease documents.",
      ],
      potentialApplications: [
        "Conversational inquiry qualification assistants integrated with CRM pipelines.",
        "Structured extraction and summarization for property documents and listings.",
      ],
      relevantSolutions: ["AI Customer Support", "AI Document Processing", "AI Business Automation"],
      opportunities:
        "Respond to prospective buyers and tenants consistently while keeping CRM records organized.",
      technologies: ["OpenAI API", "CRM Webhooks", "Next.js", "Spring Boot", "PostgreSQL"],
    },
  ] satisfies readonly IndustryDetail[],
} as const;
