"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { analyticsConfig } from "@/lib/analytics-config";
import { captureCurrentAttribution } from "@/lib/attribution";

const PROJECT_ID = "vales-of-humber-brampton";

type TrackingWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * 1. Persists first-touch / last-touch Google Ads & UTM attribution on landing.
 * 2. Fires clean SPA `page_view` events to GA4 and `dataLayer` on every route change.
 */
export function AnalyticsPageViews() {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return;

    captureCurrentAttribution();

    if (previousPath.current === pathname) return;
    previousPath.current = pathname;

    const win = window as TrackingWindow;
    const pageLocation = window.location.href;
    const pageTitle = document.title;

    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "virtual_page_view",
      page_path: pathname,
      page_location: pageLocation,
      page_title: pageTitle,
      project: PROJECT_ID,
      utm_source: PROJECT_ID,
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "page_view", {
        page_path: pathname,
        page_title: pageTitle,
        page_location: pageLocation,
        send_to: analyticsConfig.gaId,
      });
    }
  }, [pathname]);

  return null;
}

export function trackPhoneClick(placement: string) {
  try {
    const win = window as TrackingWindow;
    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "phone_click",
      project: PROJECT_ID,
      utm_source: PROJECT_ID,
      placement,
      phone: "416-910-8923",
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "phone_click", {
        event_category: "lead",
        event_label: placement,
        project: PROJECT_ID,
        send_to: analyticsConfig.gaId,
      });
    }

    if (
      analyticsConfig.googleAdsId &&
      analyticsConfig.googleAdsPhoneLabel &&
      win.gtag
    ) {
      win.gtag("event", "conversion", {
        send_to: `${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsPhoneLabel}`,
      });
    }
  } catch {
    // Analytics must never interrupt dialing.
  }
}

export function trackFormStart(formName: string) {
  try {
    const win = window as TrackingWindow;
    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "form_start",
      project: PROJECT_ID,
      utm_source: PROJECT_ID,
      form_name: `vales_of_humber_${formName}`,
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "form_start", {
        form_name: `vales_of_humber_${formName}`,
        project: PROJECT_ID,
        send_to: analyticsConfig.gaId,
      });
    }
  } catch {
    // Ignore tracking failures.
  }
}

export function trackResourceOpen(resourceId: string, resourceTitle: string) {
  try {
    const win = window as TrackingWindow;
    win.dataLayer ??= [];
    win.dataLayer.push({
      event: "resource_request_open",
      project: PROJECT_ID,
      utm_source: PROJECT_ID,
      resource_id: resourceId,
      resource_title: resourceTitle,
    });

    if (analyticsConfig.gaId && win.gtag) {
      win.gtag("event", "select_content", {
        content_type: "buyer_resource",
        item_id: resourceId,
        project: PROJECT_ID,
        send_to: analyticsConfig.gaId,
      });
    }
  } catch {
    // Ignore tracking failures.
  }
}
