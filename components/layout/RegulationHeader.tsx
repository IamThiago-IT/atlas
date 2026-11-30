import type { Law } from "@/lib/laws";

export function RegulationHeader({ law }: { law: Law }) {
  const specification = [
    {
      label: "Effective Date",
      value: law.effectiveDate,
    },
    {
      label: "Supervisory Authority",
      value: law.authority,
    },
    {
      label: "Territory",
      value: law.territory,
    },
    {
      label: "Territorial Scope",
      value: law.territorialScope,
      accent: true,
    },
  ];

  return (
    <section className="shrink-0 border-b border-line/60 bg-white px-6 pb-5 pt-5">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-[20px] font-semibold leading-[26px] tracking-[-0.5px] text-ink">
            {law.name}
          </h1>

          <div className="mt-1 flex flex-wrap items-start gap-x-2 gap-y-1.5">
            <span className="max-w-[384px] rounded-[2px] border border-line bg-badge px-2 py-[3px] text-[11px] leading-[14px] text-ink-soft">
              {law.leiCitation}
            </span>
            <p className="flex max-w-[430px] flex-col font-mono text-[10px] leading-[14px] text-muted">
              <span className="text-ink-soft">SHA256:</span>
              <span className="whitespace-nowrap">{law.sha256}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-start gap-5 pt-0.5">
          <span className="flex items-center gap-1.5 rounded-[2px] border border-line bg-chip px-[9px] py-[3px] font-mono text-[10px] leading-4 text-ink-soft">
            <span className="size-1.5 rounded-full bg-ok" />
            {law.status.toUpperCase()}
          </span>
          <span className="flex w-20 flex-col text-[10px] leading-4 text-muted">
            <span>Version:</span>
            <span className="text-[11px] text-ink-soft">{law.version}</span>
          </span>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-3 border-t border-line/40 pt-[13px] lg:grid-cols-4">
        {specification.map((item) => (
          <div key={item.label} className="min-w-0">
            <dt className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
              {item.label}
            </dt>
            <dd
              className={`mt-0.5 text-[12px] leading-[18px] ${
                item.accent ? "text-brand" : "text-ink-soft"
              }`}
            >
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
