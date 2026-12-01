"use client";

import type { ComponentPropsWithoutRef } from "react";
import {
  trackConversionEvent,
  type TrackedLinkEventName,
} from "@/lib/analytics";

interface TrackedLinkProps extends ComponentPropsWithoutRef<"a"> {
  eventName: TrackedLinkEventName;
  eventLocation: string;
}

/**
 * Client anchor link that sends a GA4 conversion event on click so Server
 * Components (such as Footer and FaqSection) can track outbound actions.
 */
export function TrackedLink({
  eventName,
  eventLocation,
  onClick,
  children,
  ...props
}: TrackedLinkProps) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackConversionEvent({ name: eventName, location: eventLocation });
        onClick?.(e);
      }}
    >
      {children}
    </a>
  );
}
