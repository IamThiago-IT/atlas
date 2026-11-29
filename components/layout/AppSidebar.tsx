import {
  BookOpen,
  Code2,
  GitCompareArrows,
  Globe,
  History,
  Languages,
  LayoutGrid,
  Scale,
  Search,
  Settings,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutGrid },
  { label: "Countries", icon: Globe },
  { label: "Regulations", icon: Scale, active: true },
  { label: "Compare", icon: GitCompareArrows },
  { label: "Search", icon: Search },
  { label: "Recent", icon: History },
  { label: "API", icon: Code2 },
  { label: "Glossary", icon: BookOpen },
];

export function AppSidebar() {
  return (
    <aside className="hidden h-full w-60 shrink-0 flex-col border-r border-line/60 bg-rail md:flex">
      <div className="px-4 pt-4">
        <div className="flex items-center gap-2">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-[2px] bg-brand font-mono text-[10px] font-semibold leading-none text-white">
            PA
          </div>
          <div className="min-w-0">
            <p className="truncate text-[16px] font-semibold leading-[22px] tracking-[-0.4px] text-ink">
              Privacy Atlas
            </p>
            <p className="truncate font-mono text-[10px] leading-[14px] text-muted">
              Legal Telemetry v2.4
            </p>
          </div>
        </div>
      </div>

      <div className="px-4 pt-2">
        <button
          type="button"
          className="flex h-8 w-full items-center justify-between rounded-[4px] border border-line/60 bg-white px-[11px] text-left transition-colors hover:border-line"
        >
          <span className="flex items-center gap-2 font-mono text-[11px] leading-4 text-ink-soft">
            <Search className="size-3.5 text-muted" strokeWidth={1.75} />
            Cmd+K Palette
          </span>
          <kbd className="rounded-[2px] border border-line/50 bg-chip px-1 py-0.5 font-mono text-[9px] leading-none text-muted">
            ⌘K
          </kbd>
        </button>
      </div>

      <nav aria-label="Primary" className="mt-4 px-4">
        <ul className="space-y-0.5">
          {navigation.map((item) => (
            <li key={item.label}>
              <a
                href="#"
                aria-current={item.active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-[13px] leading-5 transition-colors ${
                  item.active
                    ? "bg-badge font-medium text-brand"
                    : "text-ink-soft hover:bg-chip/70"
                }`}
              >
                <item.icon className="size-4 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-auto border-t border-line/60 px-4 pb-12 pt-2">
        <a
          href="#"
          className="flex items-center gap-2 rounded-[4px] px-2.5 py-0.5 text-[12px] leading-5 text-ink-soft transition-colors hover:bg-chip/70"
        >
          <Languages className="size-4 shrink-0" strokeWidth={1.75} />
          Language (EN)
        </a>
        <a
          href="#"
          className="mt-1 flex items-center gap-2 rounded-[4px] px-2.5 py-0.5 text-[12px] leading-5 text-ink-soft transition-colors hover:bg-chip/70"
        >
          <Settings className="size-4 shrink-0" strokeWidth={1.75} />
          Settings
        </a>
        <div className="mt-2 flex items-center justify-between px-2.5 font-mono text-[10px] leading-[14px] text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-dot" />
            Sync OK (42ms)
          </span>
          <span>BR-DF</span>
        </div>
      </div>
    </aside>
  );
}
