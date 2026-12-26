export interface SystemStat {
  readonly label: string;
  readonly figure: string;
  readonly note: string;
}

export interface SystemTab {
  readonly id: "doc-ai" | "valuation" | "payouts";
  readonly tabLabel: string;
  readonly title: string;
  readonly context: string;
  readonly footnote: string;
  readonly stats: readonly [SystemStat, SystemStat, SystemStat];
  readonly nodeNotes: readonly string[];
}

export const SYSTEM_TABS: readonly SystemTab[] = [
  {
    id: "doc-ai",
    tabLabel: "Document AI",
    title: "Document processing pipeline",
    context: "Sazim Tech · FastAPI",
    footnote:
      "Facts from Farhan_Mahtab_Mahi_Resume.pdf. Select a stage to inspect the stack.",
    stats: [
      { label: "Semantic search", figure: "<100ms", note: "pgvector + Redis" },
      { label: "LLM fallback", figure: "2 models", note: "Gemini / OpenAI" },
      { label: "Review flow", figure: "Rollback", note: "Next.js + Celery" },
    ],
    nodeNotes: [
      "01 Extract — Tesseract OCR and PyPDF extract raw text and metadata from unstructured documents via Celery workers.",
      "02 Embed — LiteLLM fallback chains across Gemini and OpenAI summarize content and generate high-dimensional embeddings.",
      "03 Search — PostgreSQL with pgvector similarity search and Redis caching deliver sub-100ms semantic search responses.",
      "04 Review — Next.js side-by-side comparison views and a lifecycle timeline support human-in-the-loop corrections and rollbacks.",
    ],
  },
  {
    id: "valuation",
    tabLabel: "Valuation",
    title: "Market value against principal",
    context: "BizMotion · Cypress",
    footnote:
      "Facts from Farhan_Mahtab_Mahi_Resume.pdf. Chart shape is illustrative; select a marker.",
    stats: [
      {
        label: "Datasets",
        figure: "Large-scale",
        note: "pricing & depreciation",
      },
      { label: "API layer", figure: "PostgreSQL", note: "tuned REST queries" },
      { label: "Architecture", figure: "Full-stack", note: "Rails + Next.js" },
    ],
    nodeNotes: [
      "Start — Purchase baseline sets initial vehicle market value against financing principal.",
      "Mid-term — Large-scale depreciation trends compare holding cost against resale equity.",
      "Term end — Optimal selling-time estimate surfaces from PostgreSQL-backed pricing insights.",
    ],
  },
  {
    id: "payouts",
    tabLabel: "Payouts",
    title: "Payment batches with retries",
    context: "ShellBeeHaken · AWS Lambda",
    footnote:
      "Facts from Farhan_Mahtab_Mahi_Resume.pdf. Simplified flow; select a stage.",
    stats: [
      { label: "Backend apps", figure: "3", note: "production systems" },
      { label: "Real-time apps", figure: "3", note: "Socket.IO + Redis" },
      { label: "Scale", figure: "1,000s", note: "active users served" },
    ],
    nodeNotes: [
      "Pending — Business-critical payout items queued for scheduled batch execution.",
      "Lambda — AWS Lambda batch worker processes disbursements with fault-tolerant retries on failure.",
      "Disbursed — Verified payouts settle per batch across production client applications.",
    ],
  },
] as const;
