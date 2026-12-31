"use client";

import { Button } from "@/components/ui";
import { trackEvent } from "@/lib/analytics";

/** Hero CTA that scrolls to the inline scheduler and records the funnel click. */
export function TrackedBookingButton({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Button
      size="lg"
      className={className}
      href="#booking"
      onClick={() => trackEvent("booking_click", { from: "consultation" })}
    >
      {children}
    </Button>
  );
}