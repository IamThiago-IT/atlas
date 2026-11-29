const specification = [
  {
    label: "Effective Date",
    value: "Aug 2020 / Sanctions Aug 2021",
  },
  {
    label: "Supervisory Authority",
    value: "ANPD (Autoridade Nacional)",
  },
  {
    label: "Territory",
    value: "Federative Republic of Brazil",
  },
  {
    label: "Territorial Scope",
    value: "Extraterritorial (Art. 3º)",
    accent: true,
  },
];

const HASH =
  "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855";

export function RegulationHeader() {
  return (
    <section className="shrink-0 border-b border-line/60 bg-white px-6 pb-5 pt-5">
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1">
          <h1 className="text-[20px] font-semibold leading-[26px] tracking-[-0.5px] text-ink">
            LGPD — Lei Geral de Proteção de Dados
          </h1>

          <div className="mt-1 flex flex-wrap items-start gap-x-2 gap-y-1.5">
            <span className="max-w-[384px] rounded-[2px] border border-line bg-badge px-2 py-[3px] text-[11px] leading-[14px] text-ink-soft">
              Lei nº 13.709/2018 (Consolidada com Emenda Res. CD/ANPD nº
              19/2024)
            </span>
            <p className="flex max-w-[430px] flex-col font-mono text-[10px] leading-[14px] text-muted">
              <span className="text-ink-soft">SHA256:</span>
              <span className="whitespace-nowrap">{HASH}</span>
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-start gap-5 pt-0.5">
          <span className="flex items-center gap-1.5 rounded-[2px] border border-line bg-chip px-[9px] py-[3px] font-mono text-[10px] leading-4 text-ink-soft">
            <span className="size-1.5 rounded-full bg-ok" />
            ACTIVE
          </span>
          <span className="flex w-20 flex-col text-[10px] leading-4 text-muted">
            <span>Version:</span>
            <span className="text-[11px] text-ink-soft">2024.3</span>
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
