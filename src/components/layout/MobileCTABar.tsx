"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui";
import { siteConfig } from "@/lib/config";
import { Phone, AlignJustify, Home, ArrowLeft, ArrowRight } from "lucide-react";

export function MobileCTABar() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  const toggleMenu = () => {
    window.dispatchEvent(new Event("nessco:toggle-menu"));
  };

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/95 backdrop-blur px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg lg:hidden"
      role="region"
      aria-label="Quick contact"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        {!isHome && (
          <Link
            href="/"
            aria-label="Home"
            className="p-2 rounded-md text-primary hover:bg-muted transition-colors"
          >
            <Home className="h-6 w-6" aria-hidden="true" />
          </Link>
        )}
        {!isHome && (
          <button
            onClick={() => window.history.back()}
            aria-label="Back"
            className="p-2 rounded-md text-primary hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
        <button
          onClick={toggleMenu}
          aria-label="Toggle menu"
          className="p-2 rounded-md text-primary hover:bg-muted transition-colors"
        >
          <AlignJustify className="h-7 w-7" strokeWidth={2.5} aria-hidden="true" />
        </button>
        {!isHome && (
          <button
            onClick={() => window.history.forward()}
            aria-label="Forward"
            className="p-2 rounded-md text-primary hover:bg-muted transition-colors"
          >
            <ArrowRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>
      <div className="flex gap-3">
        <Button variant="outline" href={`tel:${siteConfig.phone.replace(/\D/g, "")}`} className="flex-1">
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Now
        </Button>
        <Button href="/get-help" className="flex-1">
          Get Help
        </Button>
      </div>
    </div>
  );
}