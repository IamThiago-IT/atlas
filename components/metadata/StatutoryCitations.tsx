import type { Law } from "@/lib/laws";

export function StatutoryCitations({ law }: { law: Law }) {
  return (
    <section className="mt-6">
      <h2 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
        Statutory Citations
      </h2>

      <ul className="mt-3">
        {law.citations.map((citation) => (
          <li
            key={citation.name}
            className="flex items-baseline justify-between gap-2 py-1 text-[12px] leading-[14px]"
          >
            <span className="font-medium text-ink-soft">{citation.name}</span>
            <span className="shrink-0 text-[11px] text-muted">
              {citation.type}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
