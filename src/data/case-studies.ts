export interface ArchitectureNode {
  step: string;
  title: string;
  detail: string;
  layer: "Input" | "Processing" | "Intelligence" | "Output";
}

export interface CapabilityScope {
  implementedAndVerified: readonly string[];
  proposedArchitecture: readonly string[];
  potentialFutureCapabilities: readonly string[];
}

export interface RelatedLink {
  label: string;
  href: string;
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  label: "Demonstration Project";
  category: string;
  title: string;
  introduction: string;
  businessProblem: string;
  proposedSolution: string;
  architectureSummary: string;
  architectureFlow: readonly ArchitectureNode[];
  technologyStack: readonly string[];
  implementationApproach: readonly string[];
  capabilityScope: CapabilityScope;
  technicalConsiderations: readonly string[];
  potentialBusinessApplications: readonly string[];
  relatedLinks: readonly RelatedLink[];
}

export const caseStudiesPageData = {
  seo: {
    title: "Case Studies & AI Demonstration Architectures",
    description:
      "Explore four AI demonstration projects from Vimal Tech AI: AI Customer Support Platform, AI Knowledge Assistant, AI Document Intelligence, and AI Business Automation.",
  },
  eyebrow: "Architecture & Demonstrations",
  headline: "AI demonstration projects and reference architectures",
  subheadline:
    "These four Demonstration Projects illustrate how Vimal Tech AI designs practical AI systems—clearly separating verified capabilities from proposed architectures and future extensions.",
  transparencyNote:
    "Transparency notice: Every project below is labeled as a Demonstration Project. None are presented as completed commercial client engagements, and no fabricated metrics or customer claims are included.",
  caseStudies: [
    {
      id: "ai-customer-support-platform",
      slug: "ai-customer-support-platform",
      label: "Demonstration Project",
      category: "Customer Operations",
      title: "AI Customer Support Platform",
      introduction:
        "A reference architecture for an AI-assisted customer support platform designed to help support teams handle repetitive inquiries while keeping human agents in control of complex or sensitive cases.",
      businessProblem:
        "Growing businesses often receive high volumes of repetitive tier-1 questions across email and web chat while policy documentation is spread across help articles and internal notes. Manual triage slows response times and creates inconsistent answers.",
      proposedSolution:
        "A modular support architecture that pairs a web-based intake interface with knowledge-base retrieval, structured intent routing, and explicit escalation handoff to human support agents.",
      architectureSummary:
        "Inbound customer inquiries pass through an API gateway into an intent and context router, query a curated knowledge index when appropriate, and either generate a grounded draft response or escalate to a human queue with a structured summary.",
      architectureFlow: [
        {
          step: "01",
          title: "Channel Intake",
          detail: "Web chat or support ticket payload enters via REST API with session context.",
          layer: "Input",
        },
        {
          step: "02",
          title: "Intent & Policy Router",
          detail: "Classifies inquiry type, checks confidence thresholds, and applies safety rules.",
          layer: "Processing",
        },
        {
          step: "03",
          title: "Grounded Retrieval & Synthesis",
          detail: "Retrieves approved help-center passages (RAG) to draft a cited response.",
          layer: "Intelligence",
        },
        {
          step: "04",
          title: "Response or Human Handoff",
          detail: "Delivers grounded answer or routes to a human agent with conversation summary.",
          layer: "Output",
        },
      ],
      technologyStack: [
        "Next.js",
        "React",
        "TypeScript",
        "Java / Spring Boot",
        "PostgreSQL",
        "OpenAI API or Ollama",
        "RAG Architecture",
        "Docker",
      ],
      implementationApproach: [
        "Define approved support policies, FAQ sources, and explicit non-answer boundaries.",
        "Build a structured backend API layer to manage sessions, ticket metadata, and audit logs.",
        "Implement retrieval indexing over verified help documentation before connecting LLM generation.",
        "Enforce deterministic escalation rules for billing disputes, account changes, or low-confidence queries.",
      ],
      capabilityScope: {
        implementedAndVerified: [
          "Reference architecture specification and UI presentation verified within the Vimal Tech AI web platform.",
          "No live support backend, RAG pipeline, or automated ticket-routing service is deployed in this static marketing repository.",
        ],
        proposedArchitecture: [
          "Retrieval-Augmented Generation (RAG) grounded in curated help-center and policy documents.",
          "Intent classification and priority routing to separate routine FAQs from complex tickets.",
          "Human escalation handoff package containing conversation history and extracted user intent.",
        ],
        potentialFutureCapabilities: [
          "Multi-channel connectors for email, WhatsApp, or existing helpdesk suites (e.g., Zendesk, Freshdesk).",
          "Agent-assist mode that pre-drafts replies inside an internal support console for one-click approval.",
          "Automated regression evaluation against curated support Q&A test sets.",
        ],
      },
      technicalConsiderations: [
        "Hallucination mitigation requires strict grounding prompts and fallback to human agents when retrieval confidence is low.",
        "PII redaction and session isolation must be enforced before sending context to external LLM APIs, or handled via self-hosted models.",
        "Rate limiting and token budgets prevent runaway API costs during traffic spikes.",
      ],
      potentialBusinessApplications: [
        "SaaS onboarding and product usage support desks",
        "E-commerce order-policy and returns guidance",
        "Internal IT or HR employee helpdesks",
      ],
      relatedLinks: [
        { label: "AI Customer Support Solution", href: "/solutions#ai-customer-support" },
        { label: "AI Development Service", href: "/services/ai-development" },
        { label: "Technology Stack", href: "/technology" },
      ],
    },
    {
      id: "ai-knowledge-assistant",
      slug: "ai-knowledge-assistant",
      label: "Demonstration Project",
      category: "Internal Productivity",
      title: "AI Knowledge Assistant",
      introduction:
        "A private enterprise knowledge search and question-answering architecture enabling teams to query internal documentation with source citations and role-aware access patterns.",
      businessProblem:
        "Standard operating procedures, engineering specs, and policy PDFs are frequently scattered across shared drives and wikis. Employees spend excessive time searching folders or interrupting senior colleagues for routine answers.",
      proposedSolution:
        "A private RAG-based knowledge assistant that ingests approved internal documents, preserves document permissions, and returns concise answers accompanied by clickable source references.",
      architectureSummary:
        "Documents are parsed, chunked, and indexed with metadata tags; user queries are filtered by role permissions before hybrid semantic-and-keyword retrieval feeds an LLM synthesizer.",
      architectureFlow: [
        {
          step: "01",
          title: "Document Ingestion",
          detail: "Parses PDFs, Markdown, and DOCX files into clean text chunks with source metadata.",
          layer: "Input",
        },
        {
          step: "02",
          title: "Hybrid Vector & Keyword Index",
          detail: "Stores embeddings and full-text tokens alongside access-control metadata in PostgreSQL.",
          layer: "Processing",
        },
        {
          step: "03",
          title: "Permission-Filtered Retrieval",
          detail: "Retrieves top relevant passages only from documents the querying user is authorized to view.",
          layer: "Intelligence",
        },
        {
          step: "04",
          title: "Cited Answer Output",
          detail: "Synthesizes a concise answer with inline document titles and section references.",
          layer: "Output",
        },
      ],
      technologyStack: [
        "Next.js",
        "TypeScript",
        "PostgreSQL + Vector Search",
        "Ollama / Open-Source LLMs",
        "OpenAI API",
        "RAG Pipelines",
        "Docker",
      ],
      implementationApproach: [
        "Audit document formats, update frequency, and access-control groups before indexing.",
        "Design chunking strategies that preserve headings, tables, and section context.",
        "Implement metadata filtering at retrieval time so unauthorized documents never enter the prompt.",
        "Require explicit citation formatting and clear 'not found in sources' fallback behavior.",
      ],
      capabilityScope: {
        implementedAndVerified: [
          "Architectural blueprint and interface specification verified within the Vimal Tech AI showcase.",
          "No live document index or vector database is connected in this frontend-only repository.",
        ],
        proposedArchitecture: [
          "Multi-format document ingestion pipeline with incremental re-indexing on file updates.",
          "Hybrid semantic + keyword retrieval with role-based metadata filtering.",
          "Source-cited answer generation with passage previews for human verification.",
        ],
        potentialFutureCapabilities: [
          "Scheduled sync connectors for Google Drive, SharePoint, Notion, or Confluence.",
          "Feedback flags allowing subject-matter experts to mark outdated source documents.",
          "Private on-premise deployment using Ollama for air-gapped or strict compliance environments.",
        ],
      },
      technicalConsiderations: [
        "Stale documents degrade trust; incremental re-indexing and document timestamps are essential.",
        "Tables and multi-column PDFs require careful layout-aware parsing before chunking.",
        "Access control must be enforced at the database/retrieval layer, never solely in UI or prompts.",
      ],
      potentialBusinessApplications: [
        "Operations SOP and compliance manual lookup",
        "Engineering and field-service technical documentation search",
        "New-hire onboarding and internal policy portals",
      ],
      relatedLinks: [
        { label: "AI Knowledge Assistants Solution", href: "/solutions#ai-knowledge-assistants" },
        { label: "AI Integration Service", href: "/services/ai-integration" },
        { label: "Technology Stack", href: "/technology" },
      ],
    },
    {
      id: "ai-document-intelligence",
      slug: "ai-document-intelligence",
      label: "Demonstration Project",
      category: "Document Automation",
      title: "AI Document Intelligence",
      introduction:
        "A structured document extraction and validation pipeline designed to convert unstructured PDFs, invoices, and forms into schema-validated JSON for downstream ERP or database ingestion.",
      businessProblem:
        "Operations and finance teams manually re-key data from vendor invoices, purchase orders, and onboarding forms into spreadsheets or ERPs—introducing transcription errors and processing backlogs.",
      proposedSolution:
        "An automated extraction pipeline combining document text/OCR parsing, schema-guided LLM extraction, deterministic business validation rules, and a human review queue for exceptions.",
      architectureSummary:
        "Uploaded documents undergo text extraction, are mapped to strict TypeScript/JSON schemas using structured model outputs, pass deterministic validation checks, and export to downstream APIs or human review.",
      architectureFlow: [
        {
          step: "01",
          title: "Document Upload & Parsing",
          detail: "Accepts PDFs or scanned forms and extracts raw text and layout structure.",
          layer: "Input",
        },
        {
          step: "02",
          title: "Schema-Guided Extraction",
          detail: "Maps unstructured text into a strict typed JSON schema (line items, totals, dates).",
          layer: "Intelligence",
        },
        {
          step: "03",
          title: "Deterministic Validation",
          detail: "Verifies math totals, required fields, date formats, and vendor IDs against rules.",
          layer: "Processing",
        },
        {
          step: "04",
          title: "ERP Export or Exception Review",
          detail: "Pushes validated records via REST API or flags discrepancies for human approval.",
          layer: "Output",
        },
      ],
      technologyStack: [
        "TypeScript",
        "Next.js",
        "Java / Spring Boot",
        "PostgreSQL",
        "OpenAI Structured Outputs",
        "Open-Source LLMs",
        "REST APIs",
      ],
      implementationApproach: [
        "Catalog document variants and define a canonical JSON output schema.",
        "Separate probabilistic LLM extraction from deterministic arithmetic and format validation.",
        "Build a lightweight exception-review UI showing the source document alongside extracted fields.",
        "Log every extraction and human correction for auditability.",
      ],
      capabilityScope: {
        implementedAndVerified: [
          "Reference pipeline architecture and data-flow specification documented on Vimal Tech AI.",
          "No live OCR or document-upload processing endpoint is hosted in this frontend repository.",
        ],
        proposedArchitecture: [
          "Schema-enforced extraction producing predictable JSON payloads.",
          "Deterministic rule engine checking line-item sums, tax calculations, and mandatory fields.",
          "Structured REST export ready for ERP, accounting, or PostgreSQL storage.",
        ],
        potentialFutureCapabilities: [
          "Automated email-attachment ingestion with sender classification.",
          "Confidence-based auto-approval thresholds for recurring vendor templates.",
          "Side-by-side bounding-box highlighting in the review interface.",
        ],
      },
      technicalConsiderations: [
        "Low-quality scans or handwritten notes require dedicated OCR pre-processing before LLM extraction.",
        "Never trust LLM arithmetic alone; always validate totals and tax calculations deterministically in code.",
        "Idempotency keys are needed to prevent duplicate invoice or record ingestion.",
      ],
      potentialBusinessApplications: [
        "Accounts payable invoice and receipt processing",
        "Client onboarding and KYC form digitization",
        "Logistics bills of lading and customs manifest extraction",
      ],
      relatedLinks: [
        { label: "AI Document Processing Solution", href: "/solutions#ai-document-processing" },
        { label: "AI Development Service", href: "/services/ai-development" },
        { label: "Book a Consultation", href: "/contact" },
      ],
    },
    {
      id: "ai-business-automation",
      slug: "ai-business-automation",
      label: "Demonstration Project",
      category: "Workflow Orchestration",
      title: "AI Business Automation",
      introduction:
        "An event-driven operational automation architecture that connects inbound business inquiries, AI classification, CRM synchronization, and auditable notification workflows.",
      businessProblem:
        "Leads, partner requests, and operational alerts arrive across forms and inboxes without consistent categorization, causing delayed follow-ups and manual copy-pasting between tools.",
      proposedSolution:
        "An API-first workflow orchestration layer that classifies incoming events, extracts key entities, routes tasks according to explicit business rules, and records every action in an audit log.",
      architectureSummary:
        "Webhook or form events enter a backend orchestrator, pass through an AI classification and summarization step, trigger deterministic CRM/notification actions, and persist execution logs.",
      architectureFlow: [
        {
          step: "01",
          title: "Inbound Event Trigger",
          detail: "Receives form submissions, emails, or webhook events from business tools.",
          layer: "Input",
        },
        {
          step: "02",
          title: "AI Triage & Summarization",
          detail: "Classifies urgency, extracts company/intent fields, and generates a concise brief.",
          layer: "Intelligence",
        },
        {
          step: "03",
          title: "Deterministic Rule Router",
          detail: "Applies explicit routing logic, retry policies, and approval gates.",
          layer: "Processing",
        },
        {
          step: "04",
          title: "CRM Sync & Audit Log",
          detail: "Updates CRM records, dispatches team alerts, and stores a traceable audit trail.",
          layer: "Output",
        },
      ],
      technologyStack: [
        "Next.js",
        "TypeScript",
        "Java / Spring Boot",
        "PostgreSQL",
        "OpenAI API / Ollama",
        "REST & Webhook APIs",
        "Docker",
      ],
      implementationApproach: [
        "Map the end-to-end business process and identify where deterministic rules outperform AI.",
        "Use AI strictly for unstructured classification, entity extraction, and summarization steps.",
        "Implement idempotent webhook handlers, dead-letter retries, and structured execution logging.",
        "Add human approval checkpoints before high-impact external actions (e.g., sending client emails).",
      ],
      capabilityScope: {
        implementedAndVerified: [
          "Reference workflow architecture documented on Vimal Tech AI; contact-form submission plumbing exists separately in the site frontend.",
          "No live third-party CRM sync or autonomous background workflow engine is active in this marketing repository.",
        ],
        proposedArchitecture: [
          "Structured inquiry classification and entity extraction into typed payloads.",
          "Rule-based routing to assign owners, update CRM entities, and trigger notifications.",
          "Persistent audit trail capturing inputs, model outputs, and downstream API responses.",
        ],
        potentialFutureCapabilities: [
          "Human-in-the-loop Slack or email approval buttons for proposed outbound responses.",
          "Scheduled digest summaries of weekly inquiry trends and bottlenecks.",
          "Bi-directional sync with HubSpot, Salesforce, or custom internal ERPs.",
        ],
      },
      technicalConsiderations: [
        "External API failures require retry queues with exponential backoff and alerting.",
        "Prompt injection from untrusted inbound text must be mitigated by separating data fields from system instructions and restricting tool permissions.",
        "Clear observability logs are essential so teams can inspect why a workflow took a specific branch.",
      ],
      potentialBusinessApplications: [
        "Inbound lead qualification and CRM enrichment",
        "Operations ticket routing and SLA escalation",
        "Automated weekly reporting and executive digests",
      ],
      relatedLinks: [
        { label: "AI Business Automation Solution", href: "/solutions#ai-business-automation" },
        { label: "AI Consulting Service", href: "/services/ai-consulting" },
        { label: "Technology Stack", href: "/technology" },
      ],
    },
  ] as readonly CaseStudyItem[],
} as const;
