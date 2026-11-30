import { Copy } from "lucide-react";
import type { Law } from "@/lib/laws";

export function ArticleCallout({ law }: { law: Law }) {
  return (
    <article className="overflow-hidden rounded-[4px] border border-line/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 bg-chip px-4 pb-[11px] pt-[10px]">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[12px] leading-[4px] tracking-[-0.12px]">
          <span className="flex shrink-0 flex-col font-semibold text-brand">
            <span>Art.</span>
            <span>{`ART-${law.article.numeral}`}</span>
          </span>
          <span className="self-start pt-1 text-muted">::</span>
          <h3 className="font-medium text-ink">{law.article.title}</h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-[2px] border border-line bg-white px-[7px] py-[3px] font-mono text-[10px] leading-[5px] text-ink-soft">
            STATUTORY
            <br />
            SPEC
          </span>
          <button
            type="button"
            aria-label="Copy article reference"
            className="text-muted transition-colors hover:text-ink"
          >
            <Copy className="size-3" strokeWidth={1.75} />
          </button>
        </div>
      </header>

      <div className="px-4 pb-4 pt-[15px]">
        <p className="text-[13px] leading-[21px] tracking-[-0.026px] text-ink">
          The data subject is entitled to obtain from the controller, in
          relation to the data of the subject processed by the controller, at
          any time and upon request:
        </p>

        <div className="mt-4 flex flex-col gap-2">
          {law.clauses.map((clause) => (
            <div
              key={clause.numeral}
              className="flex items-start gap-3 rounded-[2px] border border-line/50 bg-canvas p-[11px]"
            >
              <span className="w-7 shrink-0 break-words font-mono text-[11px] font-semibold leading-[14px] text-brand">
                {clause.numeral}
              </span>

              <div className="min-w-0 flex-1">
                <h4 className="text-[13px] font-medium leading-5 tracking-[-0.026px] text-ink">
                  {clause.title}
                </h4>
                <p className="text-[12px] leading-[18px] text-ink-soft">
                  {clause.description}
                </p>
              </div>

              <span className="shrink-0 rounded-[2px] bg-chip px-1.5 py-px font-mono text-[10px] leading-[18px] text-muted">
                {clause.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
