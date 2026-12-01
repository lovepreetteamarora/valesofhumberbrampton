/**
 * Public Google tag identifiers only (validated strictly by format).
 * Supports Google Tag Manager, Google Analytics 4, Google Ads (Global Site Tag
 * + Lead & Phone Conversion labels), and Google Search Console verification.
 */
export interface AnalyticsConfig {
  gtmId: string | null;
  gaId: string | null;
  googleAdsId: string | null;
  googleAdsConversionLabel: string | null;
  googleAdsPhoneLabel: string | null;
  googleSiteVerification: string | null;
}

export function resolveAnalyticsConfig(env: {
  gtmId?: string;
  gaId?: string;
  googleAdsId?: string;
  googleAdsConversionLabel?: string;
  googleAdsPhoneLabel?: string;
  googleSiteVerification?: string;
}): AnalyticsConfig {
  const gtm = env.gtmId?.trim() ?? "";
  const ga = env.gaId?.trim() ?? "";
  const ads = env.googleAdsId?.trim() ?? "";
  const convLabel = env.googleAdsConversionLabel?.trim() ?? "";
  const phoneLabel = env.googleAdsPhoneLabel?.trim() ?? "";
  const verification = env.googleSiteVerification?.trim() ?? "";

  const validAds = /^AW-\d+$/.test(ads) ? ads : null;

  return {
    gtmId: /^GTM-[A-Z0-9]+$/.test(gtm) ? gtm : null,
    gaId: /^G-[A-Z0-9]+$/.test(ga) ? ga : null,
    googleAdsId: validAds,
    googleAdsConversionLabel:
      validAds && /^[A-Za-z0-9_-]+$/.test(convLabel) ? convLabel : null,
    googleAdsPhoneLabel:
      validAds && /^[A-Za-z0-9_-]+$/.test(phoneLabel) ? phoneLabel : null,
    googleSiteVerification: verification.length > 0 ? verification : null,
  };
}

export const analyticsConfig: AnalyticsConfig = resolveAnalyticsConfig({
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  gaId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID,
  googleAdsConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL,
  googleAdsPhoneLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL,
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
});
