"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import {
  Home as HomeIcon,
  Building2,
  User,
  LogIn,
  LogOut,
  Menu,
  X,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { motion } from "framer-motion";
import { AuthDialogContent } from "./auth-dialog";

interface HeaderProps {
  currentView: string;
  onNavigateView: (view: string) => void;
  authDialogOpen: boolean;
  onAuthDialogOpenChange: (open: boolean) => void;
}

export function Header({
  currentView,
  onNavigateView,
  authDialogOpen,
  onAuthDialogOpenChange,
}: HeaderProps) {
  const { data: session } = useSession();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: HomeIcon },
    { id: "buy", label: "Buy", icon: Building2 },
  ];

  const roleBasedItems =
    session?.user?.role === "SELLER"
      ? [{ id: "seller-dashboard", label: "Dashboard", icon: Settings }]
      : session?.user?.role === "ADMIN"
        ? [{ id: "admin-dashboard", label: "Admin Panel", icon: Settings }]
        : [];

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between">
            <button
              type="button"
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => onNavigateView("home")}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">Swastik Properties</span>
            </button>

            <nav className="hidden md:flex items-center gap-1">
              {[...navItems, ...roleBasedItems].map((item) => (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  className={`gap-2 ${currentView === item.id ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                  onClick={() => onNavigateView(item.id)}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-2">
              {session ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full">
                    <User className="w-4 h-4 text-gray-600" />
                    <span className="text-sm font-medium">{session.user?.name}</span>
                    <Badge variant="outline" className="text-xs">
                      {session.user?.role}
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => signOut()}
                    className="gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Dialog open={authDialogOpen} onOpenChange={onAuthDialogOpenChange}>
                  <DialogTrigger asChild>
                    <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                      <LogIn className="w-4 h-4" />
                      Login / Register
                    </Button>
                  </DialogTrigger>
                  <AuthDialogContent onClose={() => onAuthDialogOpenChange(false)} />
                </Dialog>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t bg-white"
          >
            <div className="container mx-auto px-4 py-4 space-y-3">
              {[...navItems, ...roleBasedItems].map((item) => (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  className={`w-full justify-start gap-2 ${currentView === item.id ? "bg-blue-600 hover:bg-blue-700" : ""}`}
                  onClick={() => {
                    onNavigateView(item.id);
                    setMobileMenuOpen(false);
                  }}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
              {session ? (
                <div className="pt-3 border-t space-y-2">
                  <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                    <User className="w-4 h-4" />
                    <span className="font-medium">{session.user?.name}</span>
                    <Badge variant="outline" className="ml-auto">
                      {session.user?.role}
                    </Badge>
                  </div>
                  <Button
                    variant="outline"
                    className="w-full gap-2"
                    onClick={() => signOut()}
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Dialog open={authDialogOpen} onOpenChange={onAuthDialogOpenChange}>
                  <DialogTrigger asChild>
                    <Button className="w-full gap-2 bg-blue-600 hover:bg-blue-700">
                      <LogIn className="w-4 h-4" />
                      Login / Register
                    </Button>
                  </DialogTrigger>
                  <AuthDialogContent onClose={() => onAuthDialogOpenChange(false)} />
                </Dialog>
              )}
            </div>
          </motion.div>
        )}
      </header>
    </>
  );
}
