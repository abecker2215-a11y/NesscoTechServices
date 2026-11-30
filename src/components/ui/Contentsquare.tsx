"use client";

import { useEffect } from "react";
import { injectContentsquareScript } from "@contentsquare/tag-sdk";

let contentsquareInjected = false;

export function Contentsquare() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Never initialize Contentsquare more than once per page session, and
    // never if another tag (GTM, CDN, etc.) already injected it. A duplicate
    // `injectContentsquareScript` call throws at runtime and breaks the page.
    if (contentsquareInjected) return;
    try {
      const alreadyPresent =
        !!(window as unknown as Record<string, unknown>).contentsquare ||
        document.querySelector('script[src*="contentsquare.net"]') !== null;
      if (alreadyPresent) {
        contentsquareInjected = true;
        return;
      }
      injectContentsquareScript({ clientId: "517ff20d715f9" });
      contentsquareInjected = true;
    } catch {
      // Contentsquare already running via another tag; ignore so the page
      // never crashes on duplicate initialization.
      contentsquareInjected = true;
    }
  }, []);

  return null;
}