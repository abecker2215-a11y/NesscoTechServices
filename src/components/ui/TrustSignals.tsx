"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Shield, Award, Star, Lock, BadgeCheck } from "lucide-react";
interface LiveCounterProps {
  label: string;
  start: number;
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export function LiveCounter({ 
  label, 
  start, 
  end, 
  duration = 2000, 
  suffix = "+",
  prefix = "",
  icon: Icon 
}: LiveCounterProps) {
  const [count, setCount] = useState(start);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const animateCount = useCallback(() => {
    const startTime = Date.now();
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(start + (end - start) * eased);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    animate();
  }, [start, end, duration]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    observerRef.current = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount();
        }
      },
      { threshold: 0.5 }
    );

    observerRef.current.observe(element);

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [hasAnimated, animateCount]);

  return (
    <div
      ref={elementRef}
      className="flex flex-col items-center gap-0.5 text-center px-1 pt-0 pb-2 sm:gap-0.5 sm:px-2 sm:pt-0 sm:pb-2 md:gap-1 md:pt-1 md:pb-4"
    >
      {Icon && (
        <div className="flex h-4 w-4 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Icon className="h-3 w-3" aria-hidden="true" />
        </div>
      )}
      <div className="text-2xl sm:text-3xl font-bold text-foreground">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className="text-xs sm:text-base text-slate-300">{label}</div>
    </div>
  );
}

interface SecurityBadgeProps {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  description?: string;
}

export function SecurityBadge({ label, icon: Icon, description }: SecurityBadgeProps) {
  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border border-border bg-background hover:border-primary/50 transition-colors">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {Icon ? <Icon className="h-5 w-5" aria-hidden="true" /> : <Shield className="h-5 w-5" aria-hidden="true" />}
      </div>
      <div>
        <p className="font-medium text-foreground">{label}</p>
        {description && <p className="text-xs text-muted-foreground">{description}</p>}
      </div>
    </div>
  );
}

export function TrustSignalBar() {
  const badges = [
    { label: "Upfront Pricing", icon: BadgeCheck, desc: "Published rates, no surprises" },
    { label: "No Fix, No Fee", icon: Shield, desc: "On remote work we can't resolve" },
    { label: "Month-to-Month", icon: Award, desc: "30-day cancellation on plans" },
    { label: "Local Tampa Bay Team", icon: Lock, desc: "Mon–Fri 8am–6pm" },
  ];

  return (
    <div className="bg-muted/30 border-y border-border py-6" aria-label="Trust signals">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge, i) => (
            <SecurityBadge key={i} {...badge} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function LiveStats() {
  return (
    <div className="bg-primary text-primary-foreground rounded-2xl pt-1 md:pt-4 pb-1 md:py-4 px-1 md:px-6 flex flex-col items-center" aria-label="Service facts">
      <div className="flex flex-wrap gap-x-2 gap-y-0 sm:gap-2 md:gap-6 items-center justify-center">
        <LiveCounter label="Remote fixes from" start={0} end={75} prefix="$" suffix="/hr" duration={2000} />
        <LiveCounter label="Avg Response Time" start={0} end={47} suffix=" min" duration={2000} />
        <LiveCounter label="Clients Served" start={0} end={500} suffix="+" duration={2000} />
        <LiveCounter label="Tickets Resolved" start={0} end={88247} suffix="+" duration={2000} />
        <LiveCounter label="Across Tampa Bay" start={0} end={56} suffix=" cities" duration={2000} />
        <LiveCounter label="Satisfaction Rate" start={0} end={98} suffix="%" duration={2000} />
        <LiveCounter label="Google rating" start={0} end={5} suffix=" ★" duration={2000} />
      </div>
    </div>
  );
}

export function GoogleReviewsWidget({
  reviews = [],
  rating = 0,
  apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
}: {
  reviews?: { author: string; rating: number; text: string; time: number }[];
  rating?: number;
  apiKey?: string;
}) {
  if (!apiKey || reviews.length === 0) {
    return (
      <div className="text-center text-muted-foreground py-8">
        <p>Google reviews unavailable</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center gap-2">
        <div className="flex items-center gap-1">
          <span className="text-2xl font-bold text-foreground">{rating}</span>
          <Star className="h-5 w-5 fill-warning text-warning" aria-hidden="true" />
          <span className="text-muted-foreground">Google</span>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {reviews.map((review, i) => (
          <div key={i} className="p-4 rounded-lg border border-border bg-background">
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, j) => (
                <Star
                  key={j}
                  className={`h-4 w-4 ${j < review.rating ? "fill-warning text-warning" : "text-muted-foreground"}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-sm text-foreground mb-1">{review.text}</p>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="font-medium">{review.author}</span>
              <span>•</span>
              <span>{formatDistance(review.time)}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function formatDistance(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days}d ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function ResponseTimeIndicator() {
  return (
    <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-medium" role="status">
      <span className="relative flex h-2 w-2">
        <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
      </span>
      <span>Typical response: within 2 business hours</span>
    </div>
  );
}

export function ViewersCounter() {
  return null;
}