const GA_ID_PATTERN = /^G-[A-Z0-9]+$/i;

export type GtagFn = (
  command: "event",
  eventName: string,
  params?: Record<string, unknown>
) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
  }
}

export type ConversionEvent =
  | {
      name: "reservation_submit";
      serviceCategory: string;
      timeSlot: "pagi" | "siang";
    }
  | {
      name: "whatsapp_click" | "phone_click" | "maps_click";
      location: string;
    };

export type TrackedLinkEventName = Extract<
  ConversionEvent,
  { location: string }
>["name"];

/**
 * Validates and returns the GA4 Measurement ID, or null when unset/invalid.
 */
export function getGaMeasurementId(
  rawId: string | undefined = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
): string | null {
  const trimmed = rawId?.trim();
  if (!trimmed || !GA_ID_PATTERN.test(trimmed)) {
    return null;
  }
  return trimmed;
}

/**
 * Sends a typed conversion event to GA4 when gtag is available.
 */
export function trackConversionEvent(
  event: ConversionEvent,
  gtagFn?: GtagFn
): void {
  const send =
    gtagFn ?? (typeof window !== "undefined" ? window.gtag : undefined);
  if (typeof send !== "function") {
    return;
  }

  if (event.name === "reservation_submit") {
    send("event", "reservation_submit", {
      service_category: event.serviceCategory,
      time_slot: event.timeSlot,
    });
    return;
  }

  send("event", event.name, { location: event.location });
}
