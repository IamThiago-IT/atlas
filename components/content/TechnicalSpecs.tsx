import type { ReactNode } from "react";
import { Clock, Scale, TriangleAlert, UserCheck } from "lucide-react";
import type { Law, StatutorySpec } from "@/lib/laws";

interface SpecCardProps {
  label: ReactNode;
  icon: ReactNode;
  value: ReactNode;
  body: ReactNode;
  footer: ReactNode;
}

function SpecCard({ label, icon, value, body, footer }: SpecCardProps) {
  return (
    <div className="flex h-full flex-col gap-2 rounded-[4px] border border-line/80 bg-white p-[17px]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.6px] text-muted">
          {label}
        </h3>
        <span className="mt-0.5 shrink-0 text-muted">{icon}</span>
      </div>

      <p className="text-[16px] font-semibold leading-[22px] tracking-[-0.16px] text-ink">
        {value}
      </p>

      <p className="text-[12px] leading-[19.5px] text-ink-soft">{body}</p>

      <div className="mt-auto border-t border-line/40 pt-2.5 font-mono text-[11px] leading-[14px] text-muted">
        {footer}
      </div>
    </div>
  );
}

function SpecIcon({ id }: { id: string }) {
  const className = "size-3.5 text-muted";
  switch (id) {
    case "response-timeframe":
      return <Clock className={className} strokeWidth={1.5} />;
    case "incident-notification":
      return <TriangleAlert className={className} strokeWidth={1.5} />;
    case "dpo":
      return <UserCheck className={className} strokeWidth={1.5} />;
    case "sanction-ceiling":
      return <Scale className={className} strokeWidth={1.5} />;
    default:
      return <Clock className={className} strokeWidth={1.5} />;
  }
}

export function TechnicalSpecs({ law }: { law: Law }) {
  return (
    <section className="flex flex-col gap-3 pt-4">
      <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-ink">
        Technical Specifications &amp; Compliance Parameters
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        {law.specs.map((spec: StatutorySpec) => (
          <SpecCard
            key={spec.id}
            label={
              <span className="whitespace-pre-line">{spec.label}</span>
            }
            icon={<SpecIcon id={spec.id} />}
            value={
              <span className="whitespace-pre-line">{spec.value}</span>
            }
            body={spec.body}
            footer={
              <span className="whitespace-pre-line">{spec.footer}</span>
            }
          />
        ))}
      </div>
    </section>
  );
}
