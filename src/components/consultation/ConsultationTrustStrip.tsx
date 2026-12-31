"use client";

import { useEffect, useState } from "react";
import { Star, BadgeCheck, Clock, ShieldCheck, Award } from "lucide-react";
import { siteConfig } from "@/lib/config";

interface LiveRating {
  rating: number;
  total: number | null;
}

function listingHref(name: string): string | undefined {
  return siteConfig.businessListings?.find((l) => l.name === name)?.href;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={i < Math.round(rating) ? "h-4 w-4 fill-warning text-warning" : "h-4 w-4 text-border"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const stats = [
  { icon: Clock, value: "2 hrs", label: "Typical response" },
  { icon: ShieldCheck, value: "No fix, no fee", label: "On remote work" },
  { icon: Award, value: "25+ years", label: "IT experience" },
];

/**
 * Above-the-fold trust strip. Shows the live Google rating when /api/reviews
 * returns real data; otherwise falls back to real business stats and review
 * links. Never fabricates a numeric rating. Fixed min-height prevents CLS.
 */
export function ConsultationTrustStrip() {
  const [live, setLive] = useState<LiveRating | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/reviews")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !data || data.source !== "google") return;
        if (typeof data.rating === "number") {
          setLive({ rating: data.rating, total: data.total ?? null });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const googleHref = siteConfig.googleReviewUrl;
  const clutchHref = listingHref("Clutch");
  const bbbHref = listingHref("Better Business Bureau");

  return (
    <div className="mx-auto mt-12 min-h-[92px] max-w-3xl">
      {live ? (
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-border bg-background px-6 pt-9 pb-5 sm:flex-row sm:gap-4">
          <BadgeCheck className="h-8 w-8 shrink-0 text-success" aria-hidden="true" />
          <div className="flex flex-col items-center sm:items-start">
            <div className="flex items-center gap-2">
              <Stars rating={live.rating} />
              <span className="text-lg font-bold text-foreground">{live.rating.toFixed(1)} / 5</span>
            </div>
            <p className="text-sm text-muted-foreground">
              from {live.total ?? "our"} live Google reviews
            </p>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-border bg-background px-6 pt-9 pb-5">
          <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.value} className="flex items-center justify-center gap-3 sm:justify-start">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="text-center sm:text-left">
                  <dt className="text-sm font-semibold text-foreground">{s.value}</dt>
                  <dd className="text-xs text-muted-foreground">{s.label}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
            <span>Read our reviews on</span>
            {googleHref && (
              <a href={googleHref} target="_blank" rel="noopener" className="font-medium text-primary hover:underline">
                Google
              </a>
            )}
            {clutchHref && (
              <a href={clutchHref} target="_blank" rel="noopener" className="font-medium text-primary hover:underline">
                Clutch
              </a>
            )}
            {bbbHref && (
              <a href={bbbHref} target="_blank" rel="noopener" className="font-medium text-primary hover:underline">
                BBB
              </a>
            )}
          </p>
        </div>
      )}
    </div>
  );
}