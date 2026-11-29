export function StatutoryDiff() {
  return (
    <section className="flex flex-col gap-2 pt-2">
      <div className="flex items-start justify-between gap-3">
        <h2 className="max-w-[290px] text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
          Statutory Diff Engine: ANPD Res. 19/2024 Amendment
        </h2>
        <p className="shrink-0 text-right font-mono text-[11px] leading-[14px] text-muted">
          v2020.1 →
          <br />
          v2024.1
        </p>
      </div>

      <div className="flex flex-col gap-1 rounded-[4px] border border-line/80 bg-rail p-[13px]">
        <p className="font-mono text-[11px] leading-[14px] text-muted">
          {"// Art. 19 § 3º Procedural Notification Pipeline"}
        </p>

        <div className="flex gap-2 rounded-[2px] bg-danger-bg px-2 py-0.5 font-mono text-[12px] leading-4 tracking-[-0.12px] text-danger">
          <span className="w-2 shrink-0">-</span>
          <div>
            <p>The request shall be answered within an indefinite</p>
            <p>operational period according to industry customs.</p>
          </div>
        </div>

        <div className="flex gap-2 rounded-[2px] bg-add-bg px-2 py-0.5 font-mono text-[12px] leading-4 tracking-[-0.12px] text-add">
          <span className="w-2 shrink-0">+</span>
          <div>
            <p>The request shall be answered within up to 15</p>
            <p>(fifteen) calendar days from date of verified</p>
            <p>submission.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
