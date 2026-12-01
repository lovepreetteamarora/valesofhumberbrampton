"use client";

import { useEffect } from "react";
import { analyticsConfig } from "@/lib/analytics-config";

export const PENDING_LEAD_STORAGE_KEY = "vales-of-humber:pending-lead";

export interface PendingLeadMarker {
  id: string;
  time: number;
  formName?: string;
  interest?: string;
  isRealtor?: string;
}

type TrackingWindow = Window & {
  dataLayer?: Record<string, unknown>[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * Fires Google Analytics `generate_lead`, GTM `dataLayer` event, and Google Ads
 * `conversion` exactly once per server-confirmed lead registration when the
 * buyer arrives on `/thank-you`.
 */
export function LeadConversion() {
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(PENDING_LEAD_STORAGE_KEY);
      if (!raw) return;
      sessionStorage.removeItem(PENDING_LEAD_STORAGE_KEY);

      const marker = JSON.parse(raw) as Partial<PendingLeadMarker>;
      if (typeof marker.id !== "string" || typeof marker.time !== "number") {
        return;
      }

      const ageMs = Date.now() - marker.time;
      if (ageMs < 0 || ageMs > 10 * 60 * 1000) return;

      const win = window as TrackingWindow;
      win.dataLayer ??= [];

      const eventPayload = {
        event: "generate_lead",
        event_id: marker.id,
        transaction_id: marker.id,
        project: "vales-of-humber-brampton",
        utm_source: "vales-of-humber-brampton",
        form_name: marker.formName ?? "vales_of_humber_registration",
        home_interest: marker.interest ?? "42′, 45′ & 47′ Detached",
        is_realtor: marker.isRealtor ?? "no",
        value: 1,
        currency: "CAD",
      };

      // 1. Push to GTM dataLayer (works with any GTM Custom Event trigger: `generate_lead`)
      win.dataLayer.push(eventPayload);

      // 2. Direct GA4 `generate_lead` key event
      if (analyticsConfig.gaId && win.gtag) {
        const { event: _eventName, ...gaParams } = eventPayload;
        win.gtag("event", "generate_lead", {
          ...gaParams,
          send_to: analyticsConfig.gaId,
        });
      }

      // 3. Direct Google Ads Lead Conversion (`AW-XXXX/LABEL`)
      if (
        analyticsConfig.googleAdsId &&
        analyticsConfig.googleAdsConversionLabel &&
        win.gtag
      ) {
        win.gtag("event", "conversion", {
          send_to: `${analyticsConfig.googleAdsId}/${analyticsConfig.googleAdsConversionLabel}`,
          transaction_id: marker.id,
          value: 1.0,
          currency: "CAD",
        });
      }
    } catch {
      // Blocked storage or ad blockers never interfere with thank-you resources.
    }
  }, []);

  return null;
}
