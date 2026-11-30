import { notFound } from "next/navigation";
import { LawWorkspace } from "@/components/layout/LawWorkspace";
import { getLaw } from "@/lib/laws";

export default function Home() {
  const law = getLaw("lgpd");

  if (!law) notFound();

  return <LawWorkspace law={law} />;
}
