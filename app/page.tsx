"use client";

import { BuilderProvider } from "@/context/BuilderContext";
import { PageContainer } from "@/components/layout/PageContainer";
import { Builder } from "@/components/layout/Builder";
import { Sidebar } from "@/components/layout/Sidebar";
import { ReviewPanel } from "@/components/review/ReviewPanel";
import { BuilderSkeleton } from "@/components/skeleton/BuilderSkeleton";
import { ReviewPanelSkeleton } from "@/components/skeleton/ReviewPanelSkeleton";
import { useBuilder } from "@/hooks/useBuilder";

function BuilderApp() {
  const { catalog, hasHydrated } = useBuilder();

  return (
    <PageContainer>
      {hasHydrated ? <Builder /> : <BuilderSkeleton steps={catalog.steps} />}
      <Sidebar>{hasHydrated ? <ReviewPanel /> : <ReviewPanelSkeleton />}</Sidebar>
    </PageContainer>
  );
}

export default function Home() {
  return (
    <BuilderProvider>
      <BuilderApp />
    </BuilderProvider>
  );
}
