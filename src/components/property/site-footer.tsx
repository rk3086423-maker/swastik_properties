"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Building2, MessageCircle, Phone } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useSiteLayout } from "./site-layout-context";

export function SiteFooter() {
  const router = useRouter();
  const { data: session } = useSession();
  const { openAuthDialog } = useSiteLayout();

  const role = session?.user?.role;

  /** Buyer (or admin browsing): buy page. Not logged in: login. Seller: can still open buy to browse listings. */
  const handleBuyProperty = () => {
    if (!session) {
      openAuthDialog();
      return;
    }
    if (role === "BUYER" || role === "ADMIN") {
      router.push("/?view=buy");
      return;
    }
    if (role === "SELLER") {
      router.push("/?view=buy");
      return;
    }
    openAuthDialog();
  };

  /** Seller: dashboard. Otherwise: login. */
  const handleSellProperty = () => {
    if (!session) {
      openAuthDialog();
      return;
    }
    if (role === "SELLER") {
      router.push("/?view=seller-dashboard");
      return;
    }
    openAuthDialog();
  };

  return (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">Swastik Properties</span>
            </div>
            <p className="text-gray-400 text-sm">
              Find your dream property with a trusted real estate partner.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  type="button"
                  onClick={handleBuyProperty}
                  className="hover:text-white text-left"
                >
                  Buy property
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleSellProperty}
                  className="hover:text-white text-left"
                >
                  Sell property
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <Link href="/?view=home#contact" className="hover:text-white">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/?view=home#faq" className="hover:text-white">
                  FAQs
                </Link>
              </li>
              <li>
                <Link href="/?view=home#testimonials" className="hover:text-white">
                  Testimonials
                </Link>
              </li>
              <li>
                <span className="cursor-default">Privacy policy</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 shrink-0" />
                info@swastikproperties.com
              </li>
            </ul>
          </div>
        </div>
        <Separator className="my-6 bg-gray-700" />
        <p className="text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Swastik Properties. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
