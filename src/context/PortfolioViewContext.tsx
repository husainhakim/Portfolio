"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type PortfolioView = "selector" | "filesystem" | "recruiter";

interface PortfolioViewContextType {
  activeView: PortfolioView;
  isReady: boolean;
  selectView: (view: "filesystem" | "recruiter") => void;
  openSelector: () => void;
}

const STORAGE_KEY = "portfolio_entry_view";

const PortfolioViewContext = createContext<PortfolioViewContextType | undefined>(undefined);

export function PortfolioViewProvider({ children }: { children: React.ReactNode }) {
  const [activeView, setActiveView] = useState<PortfolioView>("selector");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlView = params.get("view");
      if (urlView === "recruiter" || urlView === "filesystem") {
        sessionStorage.setItem(STORAGE_KEY, urlView);
        setActiveView(urlView);
      } else {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved === "recruiter" || saved === "filesystem") {
          setActiveView(saved);
        } else {
          setActiveView("selector");
        }
      }
    } catch {
      setActiveView("selector");
    } finally {
      setIsReady(true);
    }
  }, []);

  useEffect(() => {
    if (!isReady) return;
    document.documentElement.setAttribute("data-portfolio-view", activeView);
  }, [activeView, isReady]);

  const selectView = useCallback((view: "filesystem" | "recruiter") => {
    try {
      sessionStorage.setItem(STORAGE_KEY, view);
    } catch {
      // Ignore storage errors in restricted environments
    }
    setActiveView(view);
    if (view === "recruiter") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  const openSelector = useCallback(() => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    setActiveView("selector");
  }, []);

  return (
    <PortfolioViewContext.Provider value={{ activeView, isReady, selectView, openSelector }}>
      {children}
    </PortfolioViewContext.Provider>
  );
}

export function usePortfolioView() {
  const ctx = useContext(PortfolioViewContext);
  if (!ctx) {
    throw new Error("usePortfolioView must be used within a PortfolioViewProvider");
  }
  return ctx;
}
