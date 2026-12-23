"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { smoothScrollTo } from "@/lib/scroll";
import { dispatchServiceItemSelect } from "@/lib/service-events";

interface ServiceFooterLinkProps {
  serviceId: string;
  className?: string;
  children: ReactNode;
}

/**
 * Client anchor link that activates a specific service item in #layanan
 * and scrolls to the catalog without jumping to the reservation form.
 */
export function ServiceFooterLink({
  serviceId,
  className,
  children,
}: ServiceFooterLinkProps) {
  return (
    <Link
      href="#layanan"
      onClick={(e) => {
        e.preventDefault();
        dispatchServiceItemSelect(serviceId);
        if (window.matchMedia("(min-width: 1024px)").matches) {
          smoothScrollTo("layanan", e);
        } else if (window.history) {
          window.history.replaceState(null, "", "#layanan");
        }
      }}
      className={className}
    >
      {children}
    </Link>
  );
}
