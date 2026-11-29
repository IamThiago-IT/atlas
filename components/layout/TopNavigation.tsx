import { FileText, GitCompareArrows, Globe, Share2 } from "lucide-react";

export function TopNavigation() {
  return (
    <header className="flex h-[33px] shrink-0 items-center justify-between gap-4 border-b border-line/70 bg-white px-4">
      <nav
        aria-label="Breadcrumb"
        className="flex min-w-0 items-center gap-1.5 whitespace-nowrap text-[12px] leading-[18px] text-ink-soft"
      >
        <a href="#" className="transition-colors hover:text-brand">
          Countries
        </a>
        <span className="text-line">/</span>
        <a href="#" className="flex items-center gap-1 transition-colors hover:text-brand">
          Brazil
          <span aria-label="Brazil" className="text-[10px] leading-none">
            🇧🇷
          </span>
        </a>
        <span className="text-line">/</span>
        <span className="font-medium text-ink">LGPD (Lei 13.709/18)</span>
      </nav>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          className="flex h-[25px] items-center gap-1.5 rounded-[2px] border border-line/60 bg-chip px-2.5 text-[11px] leading-none text-ink-soft transition-colors hover:bg-badge"
        >
          <Globe className="size-3" strokeWidth={1.75} />
          Interface: English
        </button>

        <span className="h-4 w-px bg-line" />

        <button
          type="button"
          className="hidden h-8 items-center gap-1.5 rounded-[2px] border border-line/80 bg-white px-3 text-[12px] font-medium leading-none text-ink-soft transition-colors hover:bg-chip/60 sm:flex"
        >
          <GitCompareArrows className="size-3" strokeWidth={1.75} />
          Compare with GDPR
        </button>

        <button
          type="button"
          className="hidden h-8 items-center gap-1.5 rounded-[2px] border border-line/80 bg-white px-3 text-[12px] font-medium leading-none text-ink-soft transition-colors hover:bg-chip/60 sm:flex"
        >
          <FileText className="size-3" strokeWidth={1.75} />
          Raw Legal Text
        </button>

        <button
          type="button"
          aria-label="Share this document"
          className="flex size-8 items-center justify-center rounded-[2px] border border-line/80 bg-white text-ink-soft transition-colors hover:bg-chip/60"
        >
          <Share2 className="size-3" strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
}
