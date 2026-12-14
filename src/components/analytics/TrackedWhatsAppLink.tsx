"use client";

import React from "react";
import { trackWhatsAppClick } from "@/lib/analytics";

interface TrackedWhatsAppLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  trackingLocation: string;
  trackingLabel?: string;
}

export function TrackedWhatsAppLink({
  href,
  trackingLocation,
  trackingLabel,
  onClick,
  children,
  ...rest
}: TrackedWhatsAppLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        trackWhatsAppClick(trackingLocation, trackingLabel);
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
