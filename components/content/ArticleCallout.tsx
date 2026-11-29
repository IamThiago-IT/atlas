import { Copy } from "lucide-react";

interface Clause {
  numeral: string;
  title: string;
  description: string;
  tag: string;
}

const clauses: Clause[] = [
  {
    numeral: "I",
    title: "Confirmation of the existence of processing",
    description:
      "Confirmation must be issued immediately in simplified format, or within 15 days via complete dossier.",
    tag: "Art. 19",
  },
  {
    numeral: "II",
    title: "Access to the data",
    description:
      "Clear and complete access to all personal data points stored and processed by the system.",
    tag: "REST-API",
  },
  {
    numeral: "III",
    title: "Correction of incomplete, inaccurate or out-of-date data",
    description:
      "Mandatory propagation to downstream processors (operadores) within reasonable operational window.",
    tag: "Mutation",
  },
  {
    numeral: "IV",
    title: "Anonymization, blocking or deletion of unnecessary or excessive data",
    description:
      "Enforceable for data processed in non-compliance with the provisions of Lei 13.709/2018.",
    tag: "Purge",
  },
  {
    numeral: "V",
    title: "Portability of the data to another service provider",
    description:
      "Subject to ANPD technical standard regulation, safeguarding commercial and industrial trade secrets.",
    tag: "Interop",
  },
  {
    numeral: "VI",
    title: "Deletion of personal data processed with the consent",
    description:
      "Exceptions preserved under Art. 16 (compliance with statutory obligation, transfer to third party, or exclusive internal research).",
    tag: "Right-to-erase",
  },
  {
    numeral: "VII-IX",
    title: "Information on entities shared with & Revocation of consent",
    description:
      "Mandatory disclosure of all public and private entities with whom the controller shared telemetry.",
    tag: "Audit-trail",
  },
];

export function ArticleCallout() {
  return (
    <article className="overflow-hidden rounded-[4px] border border-line/80 bg-white shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line/80 bg-chip px-4 pb-[11px] pt-[10px]">
        <div className="flex min-w-0 items-center gap-2 font-mono text-[12px] leading-4 tracking-[-0.12px]">
          <span className="flex shrink-0 flex-col font-semibold text-brand">
            <span>Art.</span>
            <span>18</span>
          </span>
          <span className="self-start pt-1 text-muted">::</span>
          <h3 className="font-medium text-ink">
            Rights of the data subject
            <br />
            (Direitos do Titular)
          </h3>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span className="rounded-[2px] border border-line bg-white px-[7px] py-[3px] font-mono text-[10px] leading-5 text-ink-soft">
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
          {clauses.map((clause) => (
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

              <span className="shrink-0 rounded-[2px] bg-chip px-1.5 py-px font-mono text-[10px] leading-5 text-muted">
                {clause.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
