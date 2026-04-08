"use client";

import { createContext, useContext } from "react";

type SiteLayoutContextValue = {
  openAuthDialog: () => void;
};

const SiteLayoutContext = createContext<SiteLayoutContextValue | null>(null);

export function SiteLayoutProvider({
  children,
  openAuthDialog,
}: {
  children: React.ReactNode;
  openAuthDialog: () => void;
}) {
  return (
    <SiteLayoutContext.Provider value={{ openAuthDialog }}>{children}</SiteLayoutContext.Provider>
  );
}

export function useSiteLayout() {
  const ctx = useContext(SiteLayoutContext);
  if (!ctx) {
    throw new Error("useSiteLayout must be used within SiteLayoutProvider");
  }
  return ctx;
}
