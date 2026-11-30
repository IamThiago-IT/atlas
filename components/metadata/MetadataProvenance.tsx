import type { Law } from "@/lib/laws";

export function MetadataProvenance({ law }: { law: Law }) {
  const urn = `urn:lex:br:federal:lei:${law.leiDate};${law.leiNumber}`;

  return (
    <section>
      <h2 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
        Metadata &amp; Provenance
      </h2>

      <div className="mt-3 flex flex-col gap-3">
        <div className="rounded-[2px] border border-line/70 bg-white p-[11px]">
          <p className="text-[10px] leading-3 text-muted">Official Source</p>
          <p className="mt-0.5 text-[12px] font-semibold leading-[18px] text-ink">
            Diário Oficial da União (DOU)
          </p>
          <p className="font-mono text-[10px] leading-[14px] text-muted">
            {law.gazette}
          </p>
        </div>

        <div className="rounded-[2px] border border-line/70 bg-white p-[11px]">
          <p className="text-[10px] leading-3 text-muted">
            Canonical Registry ID (URN)
          </p>
          <p className="mt-0.5 break-all font-mono text-[11px] leading-[13.75px] text-brand">
            {urn}
          </p>
        </div>

        <div className="rounded-[2px] border border-line/70 bg-white p-[11px]">
          <p className="text-[10px] leading-3 text-muted">
            Telemetric Verification
          </p>
          <dl className="mt-2 flex flex-col gap-0.5">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[11px] leading-[18px] text-ink-soft">
                Last verified
              </dt>
              <dd className="font-mono text-[11px] leading-[14px] text-ink">
                {law.lastVerified}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[11px] leading-[18px] text-ink-soft">
                Cryptographic Sig
              </dt>
              <dd className="font-mono text-[11px] leading-[14px] text-ok">
                {law.signatureStatus.toUpperCase()}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
