import type { ReactNode } from "react";
import { Clock, Scale, TriangleAlert, UserCheck } from "lucide-react";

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

const mono = "font-mono text-[11px] font-medium text-ink";

export function TechnicalSpecs() {
  return (
    <section className="flex flex-col gap-3 pt-4">
      <h2 className="text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-ink">
        Technical Specifications &amp; Compliance Parameters
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <SpecCard
          label={
            <>
              Response Timeframe
              <br />
              Parameter
            </>
          }
          icon={<Clock className="size-3.5" strokeWidth={1.5} />}
          value="Immediate / 15 Days"
          body={
            <>
              Art. 19 dictates an immediate simplified status response, or an
              exhaustive, structurally certified declaration provided within a
              maximum window of{" "}
              <span className={mono}>15 calendar days</span>.
            </>
          }
          footer={
            <>
              Method: Electronic or
              <br />
              Physical
            </>
          }
        />

        <SpecCard
          label={
            <>
              Incident Notification
              <br />
              SLA
            </>
          }
          icon={<TriangleAlert className="size-3.5" strokeWidth={1.5} />}
          value="3 Business Days"
          body={
            <>
              Consolidated benchmark: Notification to the ANPD and data subjects
              required in a &quot;reasonable timeframe&quot;, standardized to{" "}
              <span className={mono}>3 business days</span> pursuant to ANPD
              Res. CD/ANPD nº 15/2024.
            </>
          }
          footer={
            <>
              Applies: Security
              <br />
              Incidents &gt; Risk Threshold
            </>
          }
        />

        <SpecCard
          label={
            <>
              DPO / Encarregado
              <br />
              Architecture
            </>
          }
          icon={<UserCheck className="size-3.5" strokeWidth={1.5} />}
          value="Mandatory (Art. 41)"
          body={
            <>
              General controllers must appoint a DPO and publicly display
              contact coordinates. Simplified exemptions apply to designated
              small-market entities (Startups / Microenterprises) under Res.
              CD/ANPD nº 2/2022.
            </>
          }
          footer={
            <>
              Scope: Publicly indexable
              <br />
              registry
            </>
          }
        />

        <SpecCard
          label={
            <>
              Sanction Ceiling (Art.
              <br />
              52)
            </>
          }
          icon={<Scale className="size-3.5" strokeWidth={1.5} />}
          value={
            <>
              2% Revenue / Max
              <br />
              R$ 50M
            </>
          }
          body={
            <>
              Fines of up to <span className={mono}>2.0%</span> of corporate
              group gross billings in Brazil in the preceding financial year,
              capped at <span className={mono}>R$ 50,000,000</span> per single
              statutory infringement.
            </>
          }
          footer={
            <>
              Remedies: Daily fine +
              <br />
              Database suspension
            </>
          }
        />
      </div>
    </section>
  );
}
