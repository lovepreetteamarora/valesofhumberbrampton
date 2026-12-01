import Script from "next/script";
import { analyticsConfig } from "@/lib/analytics-config";
import { AnalyticsPageViews } from "@/components/AnalyticsPageViews";

/**
 * Loads Google Tag Manager, Google Analytics 4 (gtag.js), and Google Ads
 * conversion tracking cleanly via validated NEXT_PUBLIC_* environment variables.
 *
 * - Always initializes `window.dataLayer` and `window.gtag` before interactive
 *   so conversion events (`generate_lead`, `phone_click`, `form_start`,
 *   `resource_request_open`, `sister_community_click`) work out of the box
 *   with GTM triggers and Google Ads tags.
 * - Enables Google Ads Enhanced Conversions (`allow_enhanced_conversions: true`).
 * - `AnalyticsPageViews` dispatches SPA page views on route transitions and
 *   persists Google Ads gclid/gbraid/wbraid + UTM attribution for 30 days.
 */
export function GoogleTracking() {
  const { gtmId, gaId, googleAdsId } = analyticsConfig;
  const primaryGtagId = gaId || googleAdsId;

  return (
    <>
      <Script id="google-datalayer-init" strategy="beforeInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
          ${primaryGtagId ? `window.gtag('js', new Date());` : ""}
          ${
            gaId
              ? `window.gtag('config', ${JSON.stringify(gaId)}, { send_page_view: false, anonymize_ip: true });`
              : ""
          }
          ${
            googleAdsId
              ? `window.gtag('config', ${JSON.stringify(googleAdsId)}, { allow_enhanced_conversions: true });`
              : ""
          }
        `}
      </Script>

      {gtmId && (
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer',${JSON.stringify(gtmId)});
          `}
        </Script>
      )}

      {primaryGtagId && (
        <Script
          id="google-gtag-js"
          src={`https://www.googletagmanager.com/gtag/js?id=${primaryGtagId}`}
          strategy="afterInteractive"
        />
      )}

      <AnalyticsPageViews />
    </>
  );
}

export function GoogleTagManagerNoScript() {
  if (!analyticsConfig.gtmId) return null;
  return (
    <noscript>
      <iframe
        title="Google Tag Manager"
        src={`https://www.googletagmanager.com/ns.html?id=${analyticsConfig.gtmId}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
      />
    </noscript>
  );
}
