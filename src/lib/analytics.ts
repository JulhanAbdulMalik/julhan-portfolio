declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetId: string | Date,
      params?: Record<string, string | number | boolean>
    ) => void;
  }
}

export function trackEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}

export function trackWhatsAppClick(location: string, label?: string) {
  trackEvent("click_whatsapp_cta", {
    event_category: "conversion",
    cta_location: location,
    cta_label: label || "general_consultation",
  });
}

export function trackCvDownload(format: "ATS" | "Design") {
  trackEvent("download_cv", {
    event_category: "engagement",
    cv_format: format,
  });
}

export function trackContactSubmit(serviceType: string) {
  trackEvent("submit_contact_form", {
    event_category: "conversion",
    service_type: serviceType,
  });
}
