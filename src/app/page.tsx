"use client";

import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import {
  Header,
  HeroSection,
  PropertyListingSection,
  SellerDashboard,
  AdminDashboard,
  FeaturedPropertiesCarousel,
  HomeTestimonialsSection,
  HomeContactSection,
  HomeFaqSection,
  SiteFooter,
  SiteLayoutProvider,
} from "@/components/property";

const VALID_VIEWS = ["home", "buy", "seller-dashboard", "admin-dashboard"] as const;

const defaultFilters = {
  location: "",
  bhk: "",
  propertyType: "",
  minPrice: "",
  maxPrice: "",
};

function PropertyAppInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [authDialogOpen, setAuthDialogOpen] = useState(false);
  const [searchFilters, setSearchFilters] = useState(defaultFilters);

  const rawView = searchParams.get("view") || "home";
  const view = VALID_VIEWS.includes(rawView as (typeof VALID_VIEWS)[number])
    ? rawView
    : "home";

  useEffect(() => {
    if (view === "home") {
      setSearchFilters({ ...defaultFilters });
    }
  }, [view]);

  useEffect(() => {
    if (view !== "buy") return;
    setSearchFilters({
      location: searchParams.get("location") ?? "",
      bhk: searchParams.get("bhk") ?? "",
      propertyType: searchParams.get("propertyType") ?? "",
      minPrice: searchParams.get("minPrice") ?? "",
      maxPrice: searchParams.get("maxPrice") ?? "",
    });
  }, [view, searchParams]);

  useEffect(() => {
    if (view !== "home") return;
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    if (!hash) return;
    const id = hash.replace(/^#/, "");
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  }, [view, searchParams]);

  const navigateView = useCallback(
    (next: string) => {
      if (next === "home") {
        router.push("/");
        return;
      }
      router.push(`/?view=${next}`);
    },
    [router]
  );

  const handleSearch = useCallback(() => {
    const p = new URLSearchParams();
    p.set("view", "buy");
    if (searchFilters.location.trim()) p.set("location", searchFilters.location.trim());
    if (searchFilters.bhk && searchFilters.bhk !== "all") p.set("bhk", searchFilters.bhk);
    if (searchFilters.propertyType && searchFilters.propertyType !== "all") {
      p.set("propertyType", searchFilters.propertyType);
    }
    if (searchFilters.minPrice && searchFilters.minPrice !== "0") {
      p.set("minPrice", searchFilters.minPrice);
    }
    if (searchFilters.maxPrice) p.set("maxPrice", searchFilters.maxPrice);
    router.push(`/?${p.toString()}`);
  }, [searchFilters, router]);

  const listingFilters = useMemo(() => {
    const f: Record<string, string> = {};
    if (searchFilters.location.trim()) f.location = searchFilters.location.trim();
    if (searchFilters.bhk && searchFilters.bhk !== "all") f.bhk = searchFilters.bhk;
    if (searchFilters.propertyType && searchFilters.propertyType !== "all") {
      f.propertyType = searchFilters.propertyType;
    }
    if (searchFilters.minPrice && searchFilters.minPrice !== "0") {
      f.minPrice = searchFilters.minPrice;
    }
    if (searchFilters.maxPrice) f.maxPrice = searchFilters.maxPrice;
    return f;
  }, [searchFilters]);

  return (
    <SiteLayoutProvider openAuthDialog={() => setAuthDialogOpen(true)}>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header
          currentView={view}
          onNavigateView={navigateView}
          authDialogOpen={authDialogOpen}
          onAuthDialogOpenChange={setAuthDialogOpen}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {view === "home" && (
              <motion.div
                key="home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <HeroSection
                  onSearch={handleSearch}
                  searchFilters={searchFilters}
                  setSearchFilters={setSearchFilters}
                />
                <FeaturedPropertiesCarousel />
                <HomeTestimonialsSection />
                <HomeContactSection />
                <HomeFaqSection />
              </motion.div>
            )}

            {view === "buy" && (
              <motion.div
                key="buy"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <HeroSection
                  onSearch={handleSearch}
                  searchFilters={searchFilters}
                  setSearchFilters={setSearchFilters}
                />
                <PropertyListingSection filters={listingFilters} title="Properties for sale" />
              </motion.div>
            )}

            {view === "seller-dashboard" && (
              <motion.div
                key="seller"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <SellerDashboard />
              </motion.div>
            )}

            {view === "admin-dashboard" && (
              <motion.div
                key="admin"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <AdminDashboard />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <SiteFooter />
      </div>
    </SiteLayoutProvider>
  );
}

export default function PropertyApp() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <Loader2 className="w-10 h-10 animate-spin text-blue-600" />
        </div>
      }
    >
      <PropertyAppInner />
    </Suspense>
  );
}
