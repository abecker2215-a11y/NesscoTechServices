"use client";

import Link from "next/link";
import { trackEvent } from "@/lib/analytics";

interface AssessmentCtaProps {
  href?: string;
  location: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

/** Primary managed-IT assessment CTA that records a click before navigating. */
export function AssessmentCta({
  href = "/free-consultation",
  location,
  className,
  style,
  children,
}: AssessmentCtaProps) {
  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={() => trackEvent("assessment_click", { location })}
    >
      {children}
    </Link>
  );
}