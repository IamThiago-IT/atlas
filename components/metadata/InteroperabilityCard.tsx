import { Link2 } from "lucide-react";

export function InteroperabilityCard() {
  return (
    <section className="mt-6">
      <h2 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
        Interoperability Status
      </h2>

      <div className="mt-3 rounded-[2px] border border-line/70 bg-white p-[13px]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[13px] font-semibold leading-[18px] text-ink">
            EU Adequacy Decision
          </h3>
          <span className="rounded-[2px] bg-chip px-1.5 py-0.5 text-[10px] leading-5 text-muted">
            Pending
          </span>
        </div>

        <p className="mt-2 text-[12px] leading-[18px] text-ink-soft">
          Standard Contractual Clauses (CPCs) ANPD aligned under Res. CD/ANPD nº
          19/2024, facilitating cross-border equivalence.
        </p>

        <a
          href="#"
          className="mt-2 inline-flex items-center gap-1 text-[12px] leading-[14px] text-brand transition-colors hover:text-ink"
        >
          <Link2 className="size-3" strokeWidth={1.75} />
          View CPC ANPD Templates
        </a>
      </div>
    </section>
  );
}
