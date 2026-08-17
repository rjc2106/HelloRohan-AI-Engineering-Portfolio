import { Project, SkillCategory, Education, Experience, Certification } from './types';

export const PERSONAL_INFO = {
  name: "Rohan Chakraborty",
  title: "AI & Full-Stack Software Engineer | LLM Systems & Cloud Infrastructure",
  location: "Kolkata, West Bengal, India",
  phone: "+91 7063533976",
  email: "contact.rjc21@gmail.com",
  linkedin: "linkedin.com/in/rohan-chakraborty-246920313",
  github: "github.com/rjc2106",
  twitter: "x.com/rjcsssss",
  website: "hellorohan.xyz",
  summary: "AI and full-stack software engineer specializing in production-grade LLM architecture, multi-agent orchestration (LangGraph), and high-throughput async backends (FastAPI, Node.js, TypeScript). Experienced in AI benchmarking and evaluation, AWS cloud deployment, and CI/CD-driven delivery, with a track record of shipping complex, constraint-heavy systems as clean, reliable software. AWS Certified Cloud Practitioner; HackerRank Certified Software Engineer."
};

export const EXPERIENCES: Experience[] = [
  {
    id: "snorkel-ai",
    company: "Snorkel AI",
    role: "Software Test Engineer (Part-time)",
    period: "Jul 2026 – Present",
    location: "Redwood City, CA · Remote",
    techStack: ["Python", "Git", "CI/CD", "AWS", "LLM Evaluation"],
    highlights: [
      "Ensure benchmark tasks are solvable, clear, free of leakage, verifiable, and authentic — adhering strictly to core evaluation principles.",
      "Solvable: Completable from instructions alone by a competent engineer without guesswork, grounding all claims in real repo behavior, APIs, and files.",
      "Clear: Describe problem and expected behavior without being overly prescriptive (e.g. no naming exact functions) while fully documenting required output schemas.",
      "Free of leakage: Prevent shortcut paths by ensuring zero solution hints, PR links, spoilers, or exposed test details in instructions or environment.",
      "Verifiable: Build sound, deterministic test suites with 10+ fail-to-pass outcome-based tests that execute code and check real behavior.",
      "Authentic: Design realistic, substantial engineering workflows (~100+ lines across multiple files) matching real-world engineering communication."
    ]
  },
  {
    id: "handshake",
    company: "Handshake",
    role: "Full Stack Engineer (Freelance)",
    period: "Mar 2025 – Jun 2026",
    location: "San Francisco, CA · Remote",
    techStack: ["TypeScript", "Node.js", "Terminal Tasks", "AI Models"],
    highlights: [
      "Instrumental in developing innovative terminal-based tasks that challenged AI models and reflected real-world engineering scenarios.",
      "Collaborated with diverse teams to create impactful problem-solving tasks.",
      "Utilized practical software engineering expertise to enhance AI capabilities.",
      "Focused on meaningful design to drive advancements in AI technology."
    ]
  },
  {
    id: "brainwave",
    company: "Brainwave Matrix Solutions",
    role: "Python Developer (Intern)",
    period: "Sep 2024 – Feb 2025",
    location: "Noida, Uttar Pradesh, India · On-site",
    techStack: ["Python", "PostgreSQL", "REST APIs", "Git Security"],
    highlights: [
      "Engineered resilient server-side applications and low-latency REST APIs in Python, supporting reliable, high-volume data communication across services.",
      "Implemented optimized, normalized PostgreSQL schemas and complex queries, materially improving data retrieval speed.",
      "Applied Git-based security workflows across the pipeline, identifying vulnerabilities and hardening backend endpoints to production-ready standards."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "pipeline-validation",
    number: "01",
    category: "React Flow, FastAPI, Python, NetworkX, Graph Theory",
    year: "2025",
    title: "Node-Based AI Pipeline Validation Engine",
    description: "Interactive visual DAG workflow builder with real-time cycle detection and execution validation for AI pipeline authors.",
    highlights: [
      "Built DAG validation in Python/FastAPI using depth-first-search cycle detection at O(V+E) complexity, with real-time feedback for pipeline authors.",
      "Designed and shipped an interactive React Flow front end for live, node-based pipeline construction, deployed end-to-end for public use."
    ],
    techStack: ["React Flow", "FastAPI", "Python", "NetworkX", "Graph Theory"],
    demoUrl: "https://aipipelinevalidationengine.netlify.app/",
    tags: ["All", "AI & LLM", "Frontend", "Backend"]
  },
  {
    id: "aegis-security",
    number: "02",
    category: "Python, FastAPI, Pydantic, LLM Guardrails",
    year: "2025",
    title: "Aegis + Vanguard: Zero-Trust AI Security Validation Platform",
    description: "Runtime zero-trust defense gateway intercepting prompt injections, jailbreak attempts, and adversarial inputs for enterprise LLM endpoints.",
    highlights: [
      "Built a runtime defense gateway in Python/FastAPI performing payload sanitization, adversarial input filtering, and heuristic guardrails for LLM endpoints.",
      "Configured layered Pydantic schemas to intercept prompt injection and jailbreak attempts before model inference, strengthening the gateway's security posture."
    ],
    techStack: ["Python", "FastAPI", "Pydantic", "LLM Guardrails", "Security"],
    demoUrl: "https://github.com/rjc2106/llm-security-gateway",
    tags: ["All", "AI & LLM", "Security", "Backend"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: ["Python", "TypeScript", "JavaScript", "SQL"]
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js", "React Flow", "HTML5", "CSS3"]
  },
  {
    title: "Backend",
    skills: ["FastAPI", "Node.js", "REST APIs", "Pydantic", "Microservices"]
  },
  {
    title: "AI & LLM Systems",
    skills: ["LangGraph", "LangChain", "RAG", "LLM Evaluation", "Prompt Engineering"]
  },
  {
    title: "Database & Messaging",
    skills: ["PostgreSQL", "Redis", "Vector Databases", "Apache Kafka"]
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS (EC2, S3)", "Docker", "CI/CD", "Git", "GitHub Actions"]
  }
];

export const EDUCATION: Education = {
  degree: "B.Tech in Computer Science and Engineering (AI & ML)",
  institution: "Swami Vivekananda University",
  period: "Aug 2022 – Jun 2026",
  coursework: [
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Data Structures & Algorithms",
    "Database Systems"
  ]
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Claude Foundation Course",
    issuer: "HCL GUVI",
    issueDate: "Aug 2026",
    credentialId: "o46696vjk6M5P71288",
    credentialUrl: "https://www.guvi.in/share-certificate/o46696vjk6M5P71288",
    category: "AI & LLM Systems",
    skills: ["Anthropic Claude", "Artificial Intelligence (AI)"]
  },
  {
    title: "Software Engineer",
    issuer: "HackerRank",
    issueDate: "Jul 2026",
    credentialId: "96EE25C6A309",
    credentialUrl: "https://www.hackerrank.com/certificates/96ee25c6a309",
    category: "Software Engineering",
    skills: ["REST APIs", "MySQL", "Problem Solving", "Software Engineering"]
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "2025",
    category: "Cloud & Infrastructure",
    skills: ["AWS Core Services", "Cloud Architecture", "Cloud Security"]
  }
];
