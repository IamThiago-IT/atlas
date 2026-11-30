import { ArticleCallout } from "./ArticleCallout";
import { LegalGroundsTable } from "./LegalGroundsTable";
import { StatutoryDiff } from "./StatutoryDiff";
import { TechnicalSpecs } from "./TechnicalSpecs";
import type { Law } from "@/lib/laws";

function SectionBanner({ law }: { law: Law }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line/60 pb-[9px]">
      <div className="flex min-w-0 items-start gap-3">
        <div className="flex shrink-0 flex-col font-mono text-[10px] font-semibold uppercase leading-4 tracking-[0.2px] text-brand">
          <span>Chapter</span>
          <span>{law.article.chapter}</span>
        </div>
        <span className="pt-[3px] text-[12px] leading-[18px] text-muted">/</span>
        <h2 className="max-w-[210px] text-[13px] font-semibold leading-[18px] text-ink">
          {law.article.title}
        </h2>
      </div>

      <p className="shrink-0 text-right font-mono text-[10px] leading-[14px] text-muted">
        Source: {law.article.source}
        <br />
        ART-{law.article.numeral}
      </p>
    </div>
  );
}

export function LegalArticleViewer({ law }: { law: Law }) {
  return (
    <main className="scroll-slim h-full min-h-0 overflow-y-auto bg-canvas">
      <div className="flex flex-col gap-6 p-6">
        <SectionBanner law={law} />
        <ArticleCallout law={law} />
        <TechnicalSpecs law={law} />
        <LegalGroundsTable law={law} />
        <StatutoryDiff law={law} />
      </div>
    </main>
  );
}
