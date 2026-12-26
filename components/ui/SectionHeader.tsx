interface SectionHeaderProps {
  index: string;
  title: string;
  subtitle?: string;
}

export function SectionHeader({ index, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-2 md:mb-12 md:grid-cols-[56px_minmax(0,1fr)] md:items-baseline md:gap-x-4 md:gap-y-0">
      <span className="font-mono text-xs tabular-nums text-ink-3">{index}</span>
      <h2 className="text-[28px] font-medium leading-8 tracking-[-0.02em] text-ink md:text-[32px] md:leading-9">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-1 max-w-[40rem] text-base leading-6 text-ink-2 md:col-start-2 md:mt-3">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
