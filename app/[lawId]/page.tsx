import { notFound } from "next/navigation";
import { LawWorkspace } from "@/components/layout/LawWorkspace";
import { LAWS, getLaw } from "@/lib/laws";

interface LawPageProps {
  params: Promise<{ lawId: string }>;
}

export function generateStaticParams() {
  return LAWS.map((law) => ({ lawId: law.id }));
}

export async function generateMetadata({ params }: LawPageProps) {
  const { lawId } = await params;
  const law = getLaw(lawId);

  if (!law) {
    return { title: "Privacy Atlas" };
  }

  return {
    title: law.name,
    description: law.description,
  };
}

export default async function LawPage({ params }: LawPageProps) {
  const { lawId } = await params;
  const law = getLaw(lawId);

  if (!law) {
    notFound();
  }

  return <LawWorkspace law={law} />;
}
