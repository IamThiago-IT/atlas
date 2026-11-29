import { ChapterNavigation } from "@/components/content/ChapterNavigation";
import { LegalArticleViewer } from "@/components/content/LegalArticleViewer";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { RegulationHeader } from "@/components/layout/RegulationHeader";
import { TopNavigation } from "@/components/layout/TopNavigation";
import { ExportActions } from "@/components/metadata/ExportActions";
import { InteroperabilityCard } from "@/components/metadata/InteroperabilityCard";
import { MetadataProvenance } from "@/components/metadata/MetadataProvenance";
import { StatutoryCitations } from "@/components/metadata/StatutoryCitations";

export default function Home() {
  return (
    <div className="flex h-screen overflow-hidden bg-canvas text-ink">
      <AppSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavigation />
        <RegulationHeader />

        <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[256px_minmax(0,1fr)] xl:grid-cols-[256px_minmax(0,1fr)_320px]">
          <ChapterNavigation />
          <LegalArticleViewer />

          <aside className="scroll-slim hidden h-full min-h-0 overflow-y-auto border-l border-line/60 bg-canvas px-4 py-4 xl:block">
            <MetadataProvenance />
            <InteroperabilityCard />
            <StatutoryCitations />
            <ExportActions />
          </aside>
        </div>
      </div>
    </div>
  );
}
