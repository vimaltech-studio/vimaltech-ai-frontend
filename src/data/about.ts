export const aboutPageData = {
  seo: {
    title: "About Vimal Tech AI | AI Development Agency-Consultancy",
    description:
      "Learn about Vimal Tech AI, an AI development agency-consultancy focused on practical AI engineering, vendor-neutral consulting, and reliable software integration.",
  },
  eyebrow: "About Vimal Tech AI",
  headline: "An AI development agency-consultancy built on engineering rigor",
  subheadline:
    "Vimal Tech AI helps startups, SMBs, and established organizations across India and international markets turn artificial intelligence into dependable, maintainable business software.",
  intro: {
    title: "Who we are",
    paragraphs: [
      "Vimal Tech AI is a specialized AI Development Agency-Consultancy focused on bridging the gap between rapidly evolving AI capabilities and real-world software engineering.",
      "Rather than selling generic templates or hype-driven experiments, we work closely with business and technical leaders to design, build, and integrate practical AI systems—spanning custom web applications, Retrieval-Augmented Generation (RAG), workflow automation, and existing system modernization.",
    ],
  },
  missionVision: {
    mission: {
      title: "Our Mission",
      description:
        "To help organizations adopt artificial intelligence practically and responsibly—by pairing honest technical consulting with clean, production-oriented software engineering.",
    },
    vision: {
      title: "Our Vision",
      description:
        "To be a trusted long-term engineering partner for businesses seeking clear AI strategy, full code ownership, and systems that deliver lasting operational value.",
    },
  },
  philosophy: {
    title: "Engineering philosophy",
    description:
      "How we think about software architecture, AI models, and business utility.",
    principles: [
      {
        title: "Solve the Business Problem First",
        description:
          "We start with operational bottlenecks and user workflows. If deterministic software is more reliable than an LLM for a given step, we say so.",
      },
      {
        title: "Vendor-Neutral Model Choices",
        description:
          "We select between commercial APIs and self-hosted open-source models (such as Ollama) based on your privacy, latency, and budget requirements.",
      },
      {
        title: "Maintainable Full-Stack Code",
        description:
          "AI features live inside real applications. We build with clean TypeScript, Next.js, Java 21 / Spring Boot, and PostgreSQL so systems remain extensible.",
      },
      {
        title: "Explicit Guardrails & Fallbacks",
        description:
          "Non-deterministic models require schema validation, source grounding, timeouts, and graceful error handling before reaching end users.",
      },
    ],
  },
  developmentApproach: {
    title: "AI development approach",
    description:
      "A disciplined four-stage lifecycle designed for clarity and predictable delivery.",
    steps: [
      {
        step: "01",
        title: "Discovery & Readiness",
        description:
          "Evaluate workflows, document formats, existing APIs, and data boundaries before writing production code.",
      },
      {
        step: "02",
        title: "Architecture & Scoping",
        description:
          "Define the target system design, integration contracts, and a custom project-based quotation.",
      },
      {
        step: "03",
        title: "Iterative Engineering",
        description:
          "Build frontend interfaces, backend services, and AI pipelines in verifiable milestones.",
      },
      {
        step: "04",
        title: "Deployment & Handover",
        description:
          "Containerized deployment, security header hardening, and thorough documentation for your team.",
      },
    ],
  },
  technicalCapabilities: {
    title: "Technical capabilities",
    description:
      "Full-stack engineering across modern AI ecosystems and production web infrastructure.",
    groups: [
      {
        category: "AI & LLM Engineering",
        items: [
          "OpenAI API Integration",
          "Open-Source LLMs & Ollama",
          "Retrieval-Augmented Generation (RAG)",
          "AI Agents & Tool Calling",
          "Structured Document Extraction",
        ],
      },
      {
        category: "Frontend & Product UI",
        items: [
          "Next.js (App Router)",
          "React 19",
          "TypeScript",
          "Tailwind CSS",
          "Accessible Component Systems",
        ],
      },
      {
        category: "Backend & Data",
        items: [
          "Java 21",
          "Spring Boot",
          "Spring Data JPA",
          "REST API Architecture",
          "PostgreSQL",
        ],
      },
      {
        category: "Infrastructure & Delivery",
        items: [
          "Docker & Containerization",
          "Linux VPS Deployment",
          "Nginx Reverse Proxy",
          "GitHub Actions CI/CD",
          "HTTPS / TLS Configuration",
        ],
      },
    ],
  },
  qualityAndSecurity: {
    title: "Quality & security principles",
    description:
      "Practical engineering safeguards built into every project from day one.",
    items: [
      {
        title: "Strict Secret & Credential Hygiene",
        description:
          "API keys and private credentials are never exposed in client bundles or committed to version control.",
      },
      {
        title: "Input Validation & Output Verification",
        description:
          "Both user inputs and model outputs are validated against explicit schemas before triggering downstream actions.",
      },
      {
        title: "Data Locality Options",
        description:
          "Support for self-hosted open-source models via Ollama when internal policies restrict third-party AI APIs.",
      },
      {
        title: "Independent & Resilient Frontends",
        description:
          "Clear separation between frontend UI and backend APIs with explicit loading, error, and unavailable states.",
      },
    ],
  },
  engagementModel: {
    title: "Custom engagement model",
    description:
      "Vimal Tech AI operates on custom project-based quotations—never one-size-fits-all retainers or fabricated fixed packages.",
    points: [
      "Scoped around your exact business objectives, data complexity, and integration requirements.",
      "Clear milestone breakdown covering consulting, development, integration, and deployment.",
      "Remote-first collaboration serving businesses across India, the United States, the United Kingdom, Europe, and international markets.",
    ],
  },
} as const;
