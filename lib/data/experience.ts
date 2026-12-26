export interface RoleEntry {
  readonly title: string;
  readonly period?: string;
  readonly bullets: readonly {
    readonly prefix: string;
    readonly emphasis?: string;
    readonly suffix?: string;
  }[];
}

export interface CompanyExperience {
  readonly company: string;
  readonly period: string;
  readonly note?: string;
  readonly roles: readonly RoleEntry[];
}

export const EXPERIENCE: readonly CompanyExperience[] = [
  {
    company: "Sazim Tech Ltd",
    period: "Oct 2025 – Mar 2026",
    roles: [
      {
        title: "Software Engineer L-1",
        bullets: [
          {
            prefix:
              "Designed and built a full-stack document processing application with FastAPI, Celery and Next.js that automates text extraction, AI summarisation and metadata categorisation.",
          },
          {
            prefix:
              "Structured unstructured documents with Tesseract OCR, PyPDF and LiteLLM fallback chains (Gemini and OpenAI) to extract insights and generate high-dimensional embeddings.",
          },
          {
            prefix:
              "Built a REST API on PostgreSQL and pgvector, tuned similarity search queries and added Redis caching for ",
            emphasis: "sub-100ms",
            suffix: " semantic search responses.",
          },
          {
            prefix:
              "Architected a Next.js dashboard with side-by-side comparison views and a document lifecycle timeline for human-in-the-loop AI corrections and rollbacks.",
          },
        ],
      },
    ],
  },
  {
    company: "BizMotion Ltd",
    period: "Oct 2025 – Mar 2026",
    roles: [
      {
        title: "Software Engineer",
        bullets: [
          {
            prefix:
              "Designed and built a full-stack web application with Ruby on Rails and Next.js that estimates car resale profit and the best time to sell.",
          },
          {
            prefix:
              "Processed and analysed large vehicle datasets for pricing, depreciation trends and market insights.",
          },
          {
            prefix:
              "Built a REST API on PostgreSQL and optimised queries for performance and scalability.",
          },
          {
            prefix:
              "Worked closely with product and frontend teams to deliver features end to end.",
          },
        ],
      },
    ],
  },
  {
    company: "ShellBeeHaken Ltd",
    period: "Feb 2023 – Oct 2025",
    note: "Three promotions in one team",
    roles: [
      {
        title: "Software Engineer I / Associate Team Lead",
        period: "Jan 2025 – Oct 2025",
        bullets: [
          {
            prefix: "Designed and implemented backend systems for ",
            emphasis: "three",
            suffix: " production applications serving client requirements.",
          },
          {
            prefix:
              "Built payment disbursement with AWS Lambda batch processing, designed for reliability and fault tolerance.",
          },
          {
            prefix:
              "Worked on microservices and distributed systems, improving modularity and scalability.",
          },
          {
            prefix:
              "Helped with technical decisions and code reviews as associate team lead.",
          },
        ],
      },
      {
        title: "Associate Software Engineer",
        period: "Aug 2023 – Dec 2024",
        bullets: [
          {
            prefix:
              "Built real-time messaging with Socket.IO and Redis across ",
            emphasis: "three",
            suffix: " projects.",
          },
          {
            prefix:
              "Built secure authentication and authorisation, plus REST APIs and frontend features for applications serving thousands of active users.",
          },
          {
            prefix:
              "Improved performance with server-side and client-side caching, and refactored codebases for maintainability.",
          },
          {
            prefix:
              "Mentored interns and junior engineers during onboarding and project work.",
          },
        ],
      },
      {
        title: "Intern Software Engineer",
        period: "Feb 2023 – Aug 2023",
        bullets: [
          {
            prefix: "Worked with Next.js, React, Express and MongoDB on ",
            emphasis: "two",
            suffix: " projects, building full-stack modules.",
          },
          {
            prefix:
              "Helped maintain a legacy system and shipped production features with senior engineers.",
          },
        ],
      },
    ],
  },
] as const;
