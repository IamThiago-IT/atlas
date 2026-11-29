import { CodeXml, Download } from "lucide-react";

export function ExportActions() {
  return (
    <div className="mt-4 flex items-center gap-2">
      <button
        type="button"
        className="flex h-8 flex-1 items-center justify-center gap-1 rounded-[2px] border border-line/80 bg-chip font-mono text-[11px] leading-[14px] text-ink-soft transition-colors hover:bg-badge"
      >
        <CodeXml className="size-3" strokeWidth={1.75} />
        Export JSON-LD
      </button>
      <button
        type="button"
        aria-label="Download JSON-LD"
        className="flex size-8 items-center justify-center rounded-[2px] border border-line/80 bg-chip text-ink-soft transition-colors hover:bg-badge"
      >
        <Download className="size-3.5" strokeWidth={1.75} />
      </button>
    </div>
  );
}
