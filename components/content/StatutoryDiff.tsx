import type { Law } from "@/lib/laws";

export function StatutoryDiff({ law }: { law: Law }) {
  return (
    <section className="flex flex-col gap-2 pt-2">
      <div className="flex items-start justify-between gap-3">
        <h2 className="max-w-[290px] text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
          {law.diff.engine}
        </h2>
        <p className="shrink-0 text-right font-mono text-[11px] leading-[14px] text-muted">
          {law.diff.fromVersion} →
          <br />
          {law.diff.toVersion}
        </p>
      </div>

      <div className="flex flex-col gap-1 rounded-[4px] border border-line/80 bg-rail p-[13px]">
        <p className="font-mono text-[11px] leading-[14px] text-muted">
          {"// " + law.diff.note}
        </p>

        <div className="flex gap-2 rounded-[2px] bg-danger-bg px-2 py-0.5 font-mono text-[12px] leading-[4px] tracking-[-0.12px] text-danger">
          <span className="w-2 shrink-0">-</span>
          <div>
            <p>{law.diff.previous}</p>
          </div>
        </div>

        <div className="flex gap-2 rounded-[2px] bg-add-bg px-2 py-0.5 font-mono text-[12px] leading-[4px] tracking-[-0.12px] text-add">
          <span className="w-2 shrink-0">+</span>
          <div>
            <p>{law.diff.updated}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
