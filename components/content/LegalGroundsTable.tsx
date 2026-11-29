interface Ground {
  numeral: string;
  basis: string;
  prerequisite: string;
  gdpr: string;
}

const grounds: Ground[] = [
  {
    numeral: "I",
    basis: "Consent (Consentimento)",
    prerequisite:
      "Free, informed, unambiguous, and for a specified purpose.",
    gdpr: "Art. 6(1)(a)",
  },
  {
    numeral: "II",
    basis: "Legal or Regulatory Obligation",
    prerequisite:
      "Strict compliance with Brazilian federal, state, or municipal law.",
    gdpr: "Art. 6(1)(c)",
  },
  {
    numeral: "III",
    basis: "Public Administration Directives",
    prerequisite:
      "Execution of public policies provided in statutory enactments.",
    gdpr: "Art. 6(1)(e)",
  },
  {
    numeral: "IV",
    basis: "Research Entities (Estudos)",
    prerequisite: "Anonymization mandated whenever operationally feasible.",
    gdpr: "Art. 89",
  },
  {
    numeral: "V",
    basis: "Contract Performance",
    prerequisite:
      "Direct execution of contract or pre-contractual steps requested.",
    gdpr: "Art. 6(1)(b)",
  },
  {
    numeral: "VI",
    basis: "Defense in Judicial/Arbitral Proceedings",
    prerequisite:
      "Exercise of constitutional rights in administrative or arbitral litigation.",
    gdpr: "Art. 9(2)(f)",
  },
  {
    numeral: "IX",
    basis: "Legitimate Interest (Legítimo Interesse)",
    prerequisite:
      "LIA documentation required; subject to fundamental rights balancing test.",
    gdpr: "Art. 6(1)(f)",
  },
  {
    numeral: "X",
    basis: "Credit Protection (Proteção do Crédito)",
    prerequisite:
      "Specific Brazilian statutory base pursuant to financial solvency code.",
    gdpr: "Sui Generis",
  },
];

const columns = "grid-cols-[48px_132px_138px_minmax(0,1fr)]";

export function LegalGroundsTable() {
  return (
    <section className="flex flex-col gap-3 border-t border-line/60 pt-[9px]">
      <div className="flex items-start justify-between gap-3">
        <h2 className="max-w-[300px] text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-ink">
          Statutory Grounds Matrix (Art. 7 Taxonomy)
        </h2>
        <p className="shrink-0 whitespace-pre-line text-right font-mono text-[11px] leading-[14px] text-muted">
          {"10 Exhaustive\nBases"}
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[400px] overflow-hidden rounded-[4px] border border-line/80 bg-white">
          <div
            className={`grid ${columns} border-b border-line/80 bg-rail`}
            role="row"
          >
            {[
              "INC",
              "LEGAL BASIS\n(TAXONOMY)",
              "OPERATIONAL\nPREREQUISITE",
              "GDPR\nMAPPING",
            ].map((label) => (
              <div
                key={label}
                className="whitespace-pre-line px-3 py-[14px] text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted"
              >
                {label}
              </div>
            ))}
          </div>

          <div className="divide-y divide-line/40">
            {grounds.map((ground) => (
              <div
                key={ground.numeral}
                className={`grid ${columns} items-center`}
              >
                <div className="px-3 py-2 font-mono text-[11px] font-medium leading-[14px] text-brand">
                  {ground.numeral}
                </div>
                <div className="px-3 py-2 text-[12px] font-medium leading-[18px] text-ink">
                  {ground.basis}
                </div>
                <div className="px-3 py-2 text-[12px] leading-[18px] text-ink-soft">
                  {ground.prerequisite}
                </div>
                <div className="px-3 py-2 font-mono text-[11px] leading-[14px] text-muted">
                  {ground.gdpr}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
