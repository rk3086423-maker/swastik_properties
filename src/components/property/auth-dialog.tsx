"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface AuthDialogContentProps {
  onClose: () => void;
}

export function AuthDialogContent({ onClose }: AuthDialogContentProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    role: "BUYER",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const result = await signIn("credentials", {
          email: formData.email,
          password: formData.password,
          redirect: false,
        });

        if (result?.error) {
          toast.error("Invalid email or password");
        } else {
          toast.success("Login successful!");
          window.location.reload();
        }
      } else {
        const base = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
        if (!base) {
          throw new Error("NEXT_PUBLIC_API_URL is not set (FastAPI base URL).");
        }
        const res = await fetch(`${base}/api/auth/register`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          const error = (await res.json().catch(() => ({}))) as {
            detail?: unknown;
            error?: string;
          };
          const msg =
            typeof error.detail === "string"
              ? error.detail
              : error.error || "Registration failed";
          throw new Error(msg);
        }
        toast.success("Registration successful! Please login.");
        setIsLogin(true);
      }
    } catch (error: unknown) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DialogContent className="sm:max-w-md">
      <DialogHeader>
        <DialogTitle>{isLogin ? "Login" : "Create Account"}</DialogTitle>
      </DialogHeader>
      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <>
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>I want to</Label>
              <div className="flex gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="buyer"
                    checked={formData.role === "BUYER"}
                    onCheckedChange={() => setFormData({ ...formData, role: "BUYER" })}
                  />
                  <label htmlFor="buyer" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Buy Property
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="seller"
                    checked={formData.role === "SELLER"}
                    onCheckedChange={() => setFormData({ ...formData, role: "SELLER" })}
                  />
                  <label htmlFor="seller" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Sell Property
                  </label>
                </div>
              </div>
            </div>
          </>
        )}
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>
        <Button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700" disabled={loading}>
          {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          {isLogin ? "Login" : "Register"}
        </Button>
        <p className="text-center text-sm text-gray-500">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <Button type="button" variant="link" className="p-0 h-auto" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? "Register" : "Login"}
          </Button>
        </p>
      </form>
    </DialogContent>
  );
}
