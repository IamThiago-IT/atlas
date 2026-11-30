import type { Law } from "@/lib/laws";
import { AppSidebar } from "./AppSidebar";
import { RegulationHeader } from "./RegulationHeader";
import { TopNavigation } from "./TopNavigation";
import { ChapterNavigation } from "../content/ChapterNavigation";
import { LegalArticleViewer } from "../content/LegalArticleViewer";
import { MetadataProvenance } from "../metadata/MetadataProvenance";
import { InteroperabilityCard } from "../metadata/InteroperabilityCard";
import { StatutoryCitations } from "../metadata/StatutoryCitations";
import { ExportActions } from "../metadata/ExportActions";

export function LawWorkspace({ law }: { law: Law }) {
  return (
    <div className="flex h-screen overflow-hidden bg-canvas text-ink">
      <AppSidebar law={law} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavigation law={law} />
        <RegulationHeader law={law} />

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[256px_minmax(0,1fr)] xl:grid-cols-[256px_minmax(0,1fr)_320px]">
          <ChapterNavigation law={law} />
          <LegalArticleViewer law={law} />

          <aside className="scroll-slim hidden h-full min-h-0 overflow-y-auto border-l border-line/60 bg-canvas px-4 py-4 xl:block">
            <MetadataProvenance law={law} />
            <InteroperabilityCard law={law} />
            <StatutoryCitations law={law} />
            <ExportActions law={law} />
          </aside>
        </div>
      </div>
    </div>
  );
}
