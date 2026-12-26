export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly note: string;
  readonly href: string;
  readonly linkLabel: string;
}

export interface SkillGroup {
  readonly title: string;
  readonly items: readonly SkillItem[];
}

export const DEFAULT_SKILL_ID = "pgvector";

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: "Languages",
    items: [
      {
        id: "ts",
        name: "TypeScript",
        note: "Primary typed language for Next.js dashboards and production web applications.",
        href: "/#projects",
        linkLabel: "See projects",
      },
      {
        id: "js",
        name: "JavaScript",
        note: "Used across Node.js, Express, React and Next.js client and server modules.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "ruby",
        name: "Ruby",
        note: "Core backend language for the BizMotion vehicle valuation platform with Rails.",
        href: "/#experience",
        linkLabel: "BizMotion role",
      },
      {
        id: "python",
        name: "Python",
        note: "Used at Sazim Tech for FastAPI services, Celery workers, OCR and LLM pipelines.",
        href: "/#experience",
        linkLabel: "Sazim Tech role",
      },
      {
        id: "go",
        name: "Go",
        note: "Listed on latest resume for systems and backend development.",
        href: "/#about",
        linkLabel: "About",
      },
      {
        id: "java",
        name: "Java",
        note: "Strong computer science and algorithmic foundation from B.Sc. Software Engineering.",
        href: "/#about",
        linkLabel: "Education",
      },
      {
        id: "cpp",
        name: "C++",
        note: "Primary language used across 500+ algorithmic problems on Codeforces, LeetCode and HackerRank.",
        href: "/#about",
        linkLabel: "Problem solving",
      },
      {
        id: "htmlcss",
        name: "HTML & CSS",
        note: "Semantic markup, responsive layouts and Tailwind CSS across shipped frontends.",
        href: "/#projects",
        linkLabel: "See projects",
      },
    ],
  },
  {
    title: "Frameworks",
    items: [
      {
        id: "nextjs",
        name: "Next.js",
        note: "Used at Sazim Tech (review dashboard), BizMotion (Cypress), Mapage apps and IICT SUST.",
        href: "/#projects",
        linkLabel: "See projects",
      },
      {
        id: "rails",
        name: "Ruby on Rails",
        note: "Backend API and business logic for vehicle resale estimation at BizMotion Ltd.",
        href: "/#experience",
        linkLabel: "BizMotion role",
      },
      {
        id: "fastapi",
        name: "FastAPI",
        note: "Built the document processing REST API at Sazim Tech Ltd alongside Celery workers.",
        href: "/#experience",
        linkLabel: "Sazim Tech role",
      },
      {
        id: "nestjs",
        name: "NestJS",
        note: "Listed on latest resume among production backend frameworks.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "react",
        name: "React",
        note: "Interactive dashboards, Kriyakarak booking marketplace and Mapage client portals.",
        href: "/#projects",
        linkLabel: "See projects",
      },
      {
        id: "node",
        name: "Node.js & Express",
        note: "REST APIs and full-stack modules across Kriyakarak, Mapage and IICT SUST.",
        href: "/#projects",
        linkLabel: "See projects",
      },
      {
        id: "celery",
        name: "Celery",
        note: "Async background jobs for OCR, text extraction and embedding generation at Sazim Tech.",
        href: "/#experience",
        linkLabel: "Sazim Tech role",
      },
    ],
  },
  {
    title: "Data & AI",
    items: [
      {
        id: "pgvector",
        name: "PostgreSQL & pgvector",
        note: "Used at Sazim Tech for similarity search (<100ms with Redis) and at BizMotion for tuned REST APIs.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "redis",
        name: "Redis",
        note: "Caching for sub-100ms semantic search at Sazim Tech and Socket.IO pub/sub at ShellBeeHaken.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        note: "Primary document store across Kriyakarak, Mapage EC/User/Space and IICT Website.",
        href: "/#projects",
        linkLabel: "See projects",
      },
      {
        id: "mysql",
        name: "MySQL",
        note: "Relational database listed on latest resume for backend services.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "ocr",
        name: "Tesseract OCR & PyPDF",
        note: "Automated raw text and metadata extraction from unstructured documents at Sazim Tech.",
        href: "/#experience",
        linkLabel: "Sazim Tech role",
      },
      {
        id: "litellm",
        name: "LiteLLM (Gemini / OpenAI)",
        note: "Fallback chains for AI summarization and high-dimensional embeddings at Sazim Tech.",
        href: "/#experience",
        linkLabel: "Sazim Tech role",
      },
    ],
  },
  {
    title: "Cloud & tools",
    items: [
      {
        id: "lambda",
        name: "AWS Lambda",
        note: "Batch payment disbursement systems and Mapage backend workflows at ShellBeeHaken.",
        href: "/#experience",
        linkLabel: "ShellBeeHaken role",
      },
      {
        id: "docker",
        name: "Docker",
        note: "Containerized local and production environments across backend and full-stack services.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "firebase",
        name: "Firebase",
        note: "Cloud tooling and authentication/messaging support listed on latest resume.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "socketio",
        name: "Socket.IO",
        note: "Built real-time messaging paired with Redis across three projects at ShellBeeHaken.",
        href: "/#experience",
        linkLabel: "ShellBeeHaken role",
      },
      {
        id: "git",
        name: "Git & Bitbucket",
        note: "Version control, code reviews and branch workflows across engineering teams.",
        href: "/#experience",
        linkLabel: "See experience",
      },
      {
        id: "jira",
        name: "Jira & Confluence",
        note: "Sprint planning, technical specs and cross-team documentation.",
        href: "/#experience",
        linkLabel: "See experience",
      },
    ],
  },
] as const;

export function getSkillById(id: string): SkillItem | undefined {
  for (const group of SKILL_GROUPS) {
    const found = group.items.find((item) => item.id === id);
    if (found) return found;
  }
  return undefined;
}
