"use client";

import { useState } from "react";
import { CodeXml, Download } from "lucide-react";
import type { Law } from "@/lib/laws";

function buildJsonLd(law: Law) {
  return {
    "@context": "https://schema.org",
    "@type": "LegislationObject",
    legislativeName: law.name,
    shortName: law.shortName,
    identifier: law.sha256,
    legislationVersion: law.version,
    legislationStatus: law.status,
    effectiveDate: law.effectiveDate,
    authority: law.authority,
    jurisdiction: {
      name: law.territory,
      type: "Country",
    },
    territorialScope: law.territorialScope,
    consolidatedWith: law.consolidatedWith ?? undefined,
    article: law.article,
    source: {
      name: "Diário Oficial da União (DOU)",
      gazette: law.gazette,
    },
  };
}

export function ExportActions({ law }: { law: Law }) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const jsonLd = buildJsonLd(law);
      const blob = new Blob([JSON.stringify(jsonLd, null, 2)], {
        type: "application/ld+json",
      });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${law.slug}.jsonld`;
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="mt-4 flex items-center gap-2">
      <button
        type="button"
        onClick={handleExport}
        disabled={exporting}
        className="flex h-8 flex-1 items-center justify-center gap-1 rounded-[2px] border border-line/80 bg-chip font-mono text-[11px] leading-[14px] text-ink-soft transition-colors hover:bg-badge disabled:opacity-60"
      >
        <CodeXml className="size-3" strokeWidth={1.75} />
        Export JSON-LD
      </button>
      <button
        type="button"
        aria-label="Download JSON-LD"
        onClick={handleExport}
        disabled={exporting}
        className="flex size-8 items-center justify-center rounded-[2px] border border-line/80 bg-chip text-ink-soft transition-colors hover:bg-badge disabled:opacity-60"
      >
        <Download className="size-3.5" strokeWidth={1.75} />
      </button>
    </div>
  );
}
