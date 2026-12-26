"use client";

import { useState, type KeyboardEvent } from "react";
import { SYSTEM_TABS } from "@/lib/data/systems";

function DocumentAiDiagram({
  activeNode,
  onSelect,
}: {
  activeNode: number;
  onSelect: (idx: number) => void;
}) {
  const nodes = [
    { x: 0, idx: "01", title: "Extract", sub: "OCR, PyPDF", aria: "Stage 1, extract: OCR and PyPDF" },
    { x: 128, idx: "02", title: "Embed", sub: "LiteLLM", aria: "Stage 2, embed: LiteLLM" },
    { x: 256, idx: "03", title: "Search", sub: "pgvector", aria: "Stage 3, search: pgvector and Redis" },
    { x: 384, idx: "04", title: "Review", sub: "Next.js", aria: "Stage 4, review: Next.js dashboard" },
  ];

  const handleKey = (e: KeyboardEvent<SVGGElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(idx);
    }
  };

  return (
    <svg
      className="sys-svg block h-auto w-full"
      viewBox="0 0 480 220"
      role="group"
      aria-label="Pipeline of four stages. Select a stage to read about it."
    >
      <line className="sys-ax" x1="0" x2="480" y1="170" y2="170" />
      {nodes.map((node, i) => (
        <g key={node.idx}>
          <text className="sys-lbl-2" x={node.x} y="52">
            {node.idx}
          </text>
          <g
            className="sys-nd"
            role="button"
            tabIndex={0}
            aria-pressed={activeNode === i}
            aria-label={node.aria}
            onClick={() => onSelect(i)}
            onMouseEnter={() => onSelect(i)}
            onKeyDown={(e) => handleKey(e, i)}
          >
            <rect
              className="sys-node-rect"
              x={node.x}
              y="60"
              width="96"
              height="64"
              rx="8"
            />
            <text className="sys-lbl" x={node.x + 48} y="88" textAnchor="middle">
              {node.title}
            </text>
            <text
              className="sys-lbl-2"
              x={node.x + 48}
              y="106"
              textAnchor="middle"
            >
              {node.sub}
            </text>
          </g>
        </g>
      ))}
      <path
        className="sys-arrow sys-arrow-draw"
        pathLength="1"
        style={{ ["--d" as string]: "0ms" }}
        d="M100 92h24M118 86l6 6-6 6"
      />
      <path
        className="sys-arrow sys-arrow-draw"
        pathLength="1"
        style={{ ["--d" as string]: "120ms" }}
        d="M228 92h24M246 86l6 6-6 6"
      />
      <path
        className="sys-arrow sys-arrow-draw"
        pathLength="1"
        style={{ ["--d" as string]: "240ms" }}
        d="M356 92h24M374 86l6 6-6 6"
      />
      <text x="0" y="192">
        Raw documents
      </text>
      <text x="480" y="192" textAnchor="end">
        Corrected record
      </text>
    </svg>
  );
}

function ValuationDiagram({
  activeNode,
  onSelect,
}: {
  activeNode: number;
  onSelect: (idx: number) => void;
}) {
  const markers = [
    { cx: 40, cy: 36, aria: "Start of term" },
    { cx: 250, cy: 70, aria: "Mid-term" },
    { cx: 464, cy: 104, aria: "Term end" },
  ];

  const handleKey = (e: KeyboardEvent<SVGGElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(idx);
    }
  };

  return (
    <>
      <svg
        className="sys-svg block h-auto w-full"
        viewBox="0 0 480 220"
        role="group"
        aria-label="Line chart: market value declines slowly while principal declines faster over the term. Three markers can be selected."
      >
        <g>
          <line className="sys-grid" x1="40" x2="470" y1="30" y2="30" />
          <line className="sys-grid" x1="40" x2="470" y1="80" y2="80" />
          <line className="sys-grid" x1="40" x2="470" y1="130" y2="130" />
        </g>
        <line className="sys-ax" x1="40" x2="470" y1="180" y2="180" />
        <path
          className="sys-alt"
          pathLength="1"
          d="M40 62 C120 88 180 112 250 128 S400 162 464 172"
        />
        <path
          className="sys-main"
          pathLength="1"
          d="M40 36 C120 46 180 58 250 70 S400 92 464 104"
        />
        {markers.map((marker, i) => (
          <g
            key={marker.aria}
            className="sys-ms"
            role="button"
            tabIndex={0}
            aria-pressed={activeNode === i}
            aria-label={marker.aria}
            onClick={() => onSelect(i)}
            onMouseEnter={() => onSelect(i)}
            onKeyDown={(e) => handleKey(e, i)}
          >
            <circle className="sys-hit" cx={marker.cx} cy={marker.cy} r="14" />
            <circle className="sys-dot" cx={marker.cx} cy={marker.cy} r="5" />
          </g>
        ))}
        <text x="40" y="200">
          Start
        </text>
        <text x="250" y="200" textAnchor="middle">
          Mid-term
        </text>
        <text x="470" y="200" textAnchor="end">
          Term end
        </text>
        <text x="34" y="34" textAnchor="end">
          High
        </text>
        <text x="34" y="184" textAnchor="end">
          Low
        </text>
      </svg>
      <div className="mt-2 flex gap-5 text-xs text-ink-2">
        <span className="inline-flex items-center gap-2">
          <i className="h-[2px] w-3 rounded-[1px] bg-accent" />
          Market value
        </span>
        <span className="inline-flex items-center gap-2">
          <i className="h-[2px] w-3 rounded-[1px] bg-ink-3" />
          Principal
        </span>
      </div>
    </>
  );
}

function PayoutsDiagram({
  activeNode,
  onSelect,
}: {
  activeNode: number;
  onSelect: (idx: number) => void;
}) {
  const nodes = [
    { x: 12, title: "Pending", sub: "payments", aria: "Pending payments" },
    { x: 192, title: "Lambda", sub: "batch worker", aria: "Lambda batch worker" },
    { x: 372, title: "Disbursed", sub: "per batch", aria: "Disbursed" },
  ];

  const handleKey = (e: KeyboardEvent<SVGGElement>, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(idx);
    }
  };

  return (
    <svg
      className="sys-svg block h-auto w-full"
      viewBox="0 0 480 220"
      role="group"
      aria-label="Flow of pending payments, a Lambda batch worker and disbursement, with a retry loop. Select a stage to read about it."
    >
      <line className="sys-ax" x1="12" x2="468" y1="182" y2="182" />
      {nodes.map((node, i) => (
        <g
          key={node.title}
          className="sys-nd"
          role="button"
          tabIndex={0}
          aria-pressed={activeNode === i}
          aria-label={node.aria}
          onClick={() => onSelect(i)}
          onMouseEnter={() => onSelect(i)}
          onKeyDown={(e) => handleKey(e, i)}
        >
          <rect
            className="sys-node-rect"
            x={node.x}
            y="64"
            width="96"
            height="56"
            rx="8"
          />
          <text className="sys-lbl" x={node.x + 48} y="90" textAnchor="middle">
            {node.title}
          </text>
          <text
            className="sys-lbl-2"
            x={node.x + 48}
            y="106"
            textAnchor="middle"
          >
            {node.sub}
          </text>
        </g>
      ))}
      <path
        className="sys-arrow sys-arrow-draw"
        pathLength="1"
        style={{ ["--d" as string]: "0ms" }}
        d="M112 92h74M180 86l8 6-8 6"
      />
      <path
        className="sys-arrow sys-arrow-draw"
        pathLength="1"
        style={{ ["--d" as string]: "140ms" }}
        d="M292 92h74M360 86l8 6-8 6"
      />
      <path
        className="sys-arrow"
        d="M240 120v32h-60M186 146l-8 6 8 6"
        strokeDasharray="4 4"
      />
      <text className="sys-lbl-2" x="172" y="156" textAnchor="end">
        retry on failure
      </text>
      <text x="12" y="202">
        Queue in
      </text>
      <text x="468" y="202" textAnchor="end">
        Ledger out
      </text>
    </svg>
  );
}

export function ProductionSystemsPanel() {
  const [tabIndex, setTabIndex] = useState(0);
  const [activeNode, setActiveNode] = useState(0);

  const tab = SYSTEM_TABS[tabIndex];

  const selectTab = (index: number) => {
    setTabIndex(index);
    setActiveNode(0);
  };

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % SYSTEM_TABS.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index + SYSTEM_TABS.length - 1) % SYSTEM_TABS.length);
    }
  };

  return (
    <div
      className="rise rounded-2xl border border-line bg-surface p-4 md:p-5"
      style={{ ["--i" as string]: 3 }}
    >
      <div
        role="tablist"
        aria-label="Production systems"
        className="flex gap-0.5 rounded-[10px] border border-line bg-bg p-1 md:gap-1"
      >
        {SYSTEM_TABS.map((item, idx) => {
          const selected = idx === tabIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`sys-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`sys-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectTab(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              className={`h-8 flex-1 whitespace-nowrap rounded-md px-2 text-xs transition-[color,background-color] duration-[140ms] ease-[var(--ease-ui)] md:flex-none md:px-3 md:text-[13px] ${
                selected
                  ? "bg-raised text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "text-ink-2 hover:text-ink"
              }`}
            >
              {item.tabLabel}
            </button>
          );
        })}
      </div>

      <div
        key={tab.id}
        id={`sys-panel-${tab.id}`}
        role="tabpanel"
        aria-labelledby={`sys-tab-${tab.id}`}
        className="fade-in sys-play mt-5"
      >
        <div className="flex flex-col gap-1 text-sm text-ink-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <strong className="font-medium text-ink">{tab.title}</strong>
          <span className="whitespace-nowrap font-mono text-xs text-ink-3">
            {tab.context}
          </span>
        </div>

        <div className="mt-3">
          {tab.id === "doc-ai" ? (
            <DocumentAiDiagram
              activeNode={activeNode}
              onSelect={setActiveNode}
            />
          ) : tab.id === "valuation" ? (
            <ValuationDiagram
              activeNode={activeNode}
              onSelect={setActiveNode}
            />
          ) : (
            <PayoutsDiagram activeNode={activeNode} onSelect={setActiveNode} />
          )}
        </div>

        <p
          key={`${tab.id}-${activeNode}`}
          aria-live="polite"
          className="fade-in mt-3 min-h-[80px] text-[13px] leading-5 text-ink-2 md:min-h-[60px]"
        >
          {tab.nodeNotes[activeNode]}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 border-t border-line pt-5 sm:grid-cols-3">
        {tab.stats.map((stat, idx) => (
          <div
            key={stat.label}
            className={`grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-3 sm:block sm:py-0 ${
              idx === 0
                ? "sm:pr-4"
                : "border-t border-line sm:border-l sm:border-t-0 sm:px-4"
            }`}
          >
            <div className="col-start-1 text-xs leading-4 text-ink-3">
              {stat.label}
            </div>
            <div className="col-start-2 row-span-2 row-start-1 text-[28px] font-medium leading-8 tracking-[-0.01em] tabular-nums text-ink sm:mt-2">
              {stat.figure}
            </div>
            <div className="col-start-1 font-mono text-xs leading-4 text-ink-3 sm:mt-1">
              {stat.note}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs leading-4 text-ink-3">{tab.footnote}</p>
    </div>
  );
}
