"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { smoothScrollTo } from "@/lib/scroll";

interface SectionLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
}

/**
 * Client anchor link that delegates same-page hash navigation to smoothScrollTo
 * so Server Components (such as Footer and FaqSection) can render anchor navigation.
 */
export function SectionLink({ href, className, children }: SectionLinkProps) {
  return (
    <Link
      href={href}
      onClick={(e) => smoothScrollTo(href, e)}
      className={className}
    >
      {children}
    </Link>
  );
}
