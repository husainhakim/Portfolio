"use client";

import React from "react";
import { usePortfolioView } from "@/context/PortfolioViewContext";
import { Header } from "@/components/Header";
import { AchievementBanner } from "@/components/achievements/AchievementBanner";
import { AchievementPanelModal } from "@/components/achievements/AchievementPanelModal";
import { ViewSelectorScreen } from "@/components/entry/ViewSelectorScreen";
import { RecruiterPortfolio } from "@/components/recruiter/RecruiterPortfolio";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { activeView, isReady } = usePortfolioView();

  if (!isReady) {
    return <div style={{ minHeight: "100dvh", backgroundColor: "#f7f6f2" }} />;
  }

  if (activeView === "selector") {
    return <ViewSelectorScreen />;
  }

  if (activeView === "recruiter") {
    return <RecruiterPortfolio />;
  }

  return (
    <>
      <div className="app-shell">
        <Header />
        <div className="workspace-main">{children}</div>
      </div>
      <AchievementBanner />
      <AchievementPanelModal />
    </>
  );
}
