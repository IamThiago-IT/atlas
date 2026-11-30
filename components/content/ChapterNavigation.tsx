import type { Law } from "@/lib/laws";

export function ChapterNavigation({ law }: { law: Law }) {
  return (
    <aside className="scroll-slim hidden h-full min-h-0 overflow-y-auto border-r border-line/60 bg-canvas px-3 pt-3 lg:block">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
          Structure / Chapters
        </h2>
        <span className="font-mono text-[10px] leading-[14px] text-muted">
          {law.artCount} ARTS
        </span>
      </div>

      <nav aria-label="Statutory outline" className="mt-2 pb-4">
        <ul className="space-y-0.5">
          {law.chapters.map((chapter) => (
            <li key={chapter.number}>
              <a
                href="#"
                aria-current={chapter.active ? "true" : undefined}
                className={`flex items-center gap-1.5 rounded-[2px] border-l-2 py-1.5 pl-1.5 pr-2 text-[12px] leading-[18px] transition-colors ${
                  chapter.active
                    ? "border-brand bg-chip font-medium text-brand"
                    : "border-transparent text-ink-soft hover:bg-chip/60"
                }`}
              >
                <span
                  className={`w-[14px] shrink-0 font-mono text-[10px] leading-[14px] ${
                    chapter.active ? "text-brand" : "text-muted"
                  }`}
                >
                  {chapter.number}
                </span>
                <span className="min-w-0 flex-1 whitespace-nowrap">
                  {chapter.title}
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] leading-[18px] ${
                    chapter.active ? "text-brand" : "text-muted"
                  }`}
                >
                  {chapter.range}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-2 border-t border-line/60 pt-[17px]">
        <h2 className="text-[10px] font-semibold uppercase leading-3 tracking-[0.5px] text-muted">
          Quick Definitions
        </h2>
        <div className="mt-2 flex flex-wrap gap-1">
          {law.definitions.map((definition) => (
            <span
              key={definition}
              className="rounded-[2px] bg-chip px-1.5 py-0.5 font-mono text-[11px] leading-[18px] text-ink-soft"
            >
              {definition}
            </span>
          ))}
        </div>
      </div>
    </aside>
  );
}
