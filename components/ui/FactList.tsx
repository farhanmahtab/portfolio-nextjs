export interface FactItem {
  readonly label: string;
  readonly value: string;
  readonly detail?: string;
  readonly mono?: boolean;
}

interface FactListProps {
  items: readonly FactItem[];
  className?: string;
}

export function FactList({ items, className = "" }: FactListProps) {
  return (
    <dl className={`border-t border-line ${className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-1 gap-1 border-b border-line py-4 text-[15px] leading-[22px] md:grid-cols-[160px_minmax(0,1fr)] md:gap-4"
        >
          <dt className="font-mono text-xs leading-[22px] text-ink-3">
            {item.label}
          </dt>
          <dd className={`text-ink ${item.mono ? "tabular-nums" : ""}`}>
            {item.value}
            {item.detail ? (
              <small className="block text-[13px] leading-5 text-ink-3">
                {item.detail}
              </small>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
