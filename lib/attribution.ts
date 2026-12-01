/**
 * First-touch & last-touch campaign attribution shared between browser & server.
 * Captures UTM parameters and ad click presence (Google Ads gclid/gbraid/wbraid,
 * Meta fbclid, Microsoft msclkid, Pinterest epik) without storing raw click IDs.
 */

export const ATTRIBUTION_STORAGE_KEY = "vales_of_humber_attribution_v1";
export const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;

export interface AttributionTouch {
  landingPage: string;
  referrer: string;
  capturedAt: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
  utm_term: string;
  googleClick: boolean;
  googleDisplayClick: boolean;
  bingClick: boolean;
  facebookClick: boolean;
  pinterestClick?: boolean;
}

export interface AttributionState {
  firstTouch: AttributionTouch;
  lastTouch: AttributionTouch;
}

const clean = (value: unknown, max = 200): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const sameSite = (a: string, b: string) =>
  a.replace(/^www\./, "").toLowerCase() === b.replace(/^www\./, "").toLowerCase();

function parseHttpUrl(value: unknown): URL | null {
  try {
    const u = new URL(clean(value, 2000));
    if (
      (u.protocol === "http:" || u.protocol === "https:") &&
      !u.username &&
      !u.password
    ) {
      return u;
    }
    return null;
  } catch {
    return null;
  }
}

export function createTouch(
  pageUrl: string,
  referrer = "",
  now = Date.now(),
): AttributionTouch | null {
  const page = parseHttpUrl(pageUrl);
  if (!page) return null;
  const ref = parseHttpUrl(referrer);

  return {
    landingPage: page.origin + page.pathname,
    referrer: ref && !sameSite(ref.hostname, page.hostname) ? ref.origin : "",
    capturedAt: new Date(now).toISOString(),
    utm_source: clean(page.searchParams.get("utm_source")),
    utm_medium: clean(page.searchParams.get("utm_medium")),
    utm_campaign: clean(page.searchParams.get("utm_campaign")),
    utm_content: clean(page.searchParams.get("utm_content")),
    utm_term: clean(page.searchParams.get("utm_term")),
    googleClick: ["gclid", "gbraid", "wbraid"].some((k) =>
      Boolean(page.searchParams.get(k)),
    ),
    googleDisplayClick: Boolean(page.searchParams.get("dclid")),
    bingClick: Boolean(page.searchParams.get("msclkid")),
    facebookClick: Boolean(page.searchParams.get("fbclid")),
    pinterestClick: Boolean(page.searchParams.get("epik")),
  };
}

export function isMeaningfulTouch(touch: AttributionTouch | null): boolean {
  if (!touch) return false;
  return Boolean(
    touch.utm_source ||
      touch.utm_medium ||
      touch.utm_campaign ||
      touch.googleClick ||
      touch.googleDisplayClick ||
      touch.bingClick ||
      touch.facebookClick ||
      touch.pinterestClick ||
      touch.referrer,
  );
}

export function captureBrowserAttribution(
  pageUrl: string,
  referrer = "",
  storage?: Pick<Storage, "getItem" | "setItem"> | null,
  now = Date.now(),
): AttributionState | null {
  const current = createTouch(pageUrl, referrer, now);
  if (!current) return null;

  let stored: Partial<AttributionState> | null = null;
  try {
    const raw = storage?.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) stored = JSON.parse(raw) as Partial<AttributionState>;
  } catch {
    // Ignore storage access errors in private browsing.
  }

  const origins = new Set([new URL(current.landingPage).origin]);
  const prevLast = validTouch(stored?.lastTouch, origins, now);
  const prevFirst = validTouch(stored?.firstTouch, origins, now) ?? prevLast;

  const result: AttributionState = prevLast
    ? {
        firstTouch: prevFirst ?? prevLast,
        lastTouch: isMeaningfulTouch(current) ? current : prevLast,
      }
    : {
        firstTouch: current,
        lastTouch: current,
      };

  try {
    storage?.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(result));
  } catch {
    // Storage quota or privacy restrictions must not block UX.
  }

  return result;
}

const searchSources: Record<string, string> = {
  google: "Google",
  bing: "Bing",
  yahoo: "Yahoo",
  duckduckgo: "DuckDuckGo",
  ecosia: "Ecosia",
};

const socialSources: Record<string, string> = {
  facebook: "Facebook",
  fb: "Facebook",
  instagram: "Instagram",
  ig: "Instagram",
  pinterest: "Pinterest",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  youtube: "YouTube",
  twitter: "X",
  x: "X",
  meta: "Meta",
};

const hostMatches = (host: string, domain: string) =>
  host === domain || host.endsWith(`.${domain}`);

const searchHost = (host: string) => {
  if (
    /^(?:[a-z0-9-]+\.)*google\.(?:com|ca|co\.uk|com\.au|co\.in|[a-z]{2})$/.test(
      host,
    )
  ) {
    return "Google";
  }
  for (const [domain, name] of [
    ["bing.com", "Bing"],
    ["search.yahoo.com", "Yahoo"],
    ["duckduckgo.com", "DuckDuckGo"],
    ["ecosia.org", "Ecosia"],
  ]) {
    if (hostMatches(host, domain)) return name;
  }
  return "";
};

const socialHost = (host: string) => {
  for (const [domain, name] of [
    ["facebook.com", "Facebook"],
    ["fb.com", "Facebook"],
    ["instagram.com", "Instagram"],
    ["pinterest.com", "Pinterest"],
    ["pinterest.ca", "Pinterest"],
    ["pin.it", "Pinterest"],
    ["linkedin.com", "LinkedIn"],
    ["t.co", "X"],
    ["twitter.com", "X"],
    ["x.com", "X"],
    ["tiktok.com", "TikTok"],
    ["youtube.com", "YouTube"],
  ]) {
    if (hostMatches(host, domain)) return name;
  }
  return "";
};

export function classifyTouch(touch?: Partial<AttributionTouch> | null) {
  const t = touch ?? {};
  const source = clean(t.utm_source).toLowerCase();
  const medium = clean(t.utm_medium).toLowerCase().replace(/[-\s]+/g, "_");
  const host = parseHttpUrl(t.referrer)?.hostname || "";
  const search = Object.hasOwn(searchSources, source)
    ? searchSources[source]
    : "";
  const social = Object.hasOwn(socialSources, source)
    ? socialSources[source]
    : "";
  const paid =
    /^(cpc|ppc|paid|paid_social|paidsocial|paid_search|paidsearch|display|cpm|paid_video|paid_shopping)$/.test(
      medium,
    );
  const evidence =
    source || medium
      ? "UTM parameters"
      : t.googleClick || t.googleDisplayClick || t.bingClick
        ? "Ad click signal"
        : host
          ? "Referrer"
          : t.facebookClick || t.pinterestClick
            ? "Social click signal"
            : "No source signal";
  const result = (src: string, channel: string) => ({
    source: src,
    channel,
    evidence,
  });

  if (t.googleDisplayClick && !source) {
    return result("Google Display Ads", "Display");
  }
  if (t.googleClick && (!source || source === "google") && !paid) {
    return result("Google Ads", "Paid (network unknown)");
  }
  if (t.bingClick && !source) {
    return result("Microsoft Ads", "Paid (network unknown)");
  }
  if (paid) {
    if (social) {
      return result(
        `${social} Ads`,
        medium === "paid_video" ? "Paid Video" : "Paid Social",
      );
    }
    if (medium === "display" || medium === "cpm") {
      return result(`${search || source || "Unknown"} Display Ads`, "Display");
    }
    if (medium === "paid_search" || medium === "paidsearch") {
      return result(
        `${search || source || "Unknown"} Search Ads`,
        "Paid Search",
      );
    }
    if (medium === "paid_shopping") {
      return result(
        `${search || source || "Unknown"} Shopping Ads`,
        "Paid Shopping",
      );
    }
    return result(
      `${search || source || "Unknown"} Ads`,
      "Paid (network unknown)",
    );
  }
  if (medium === "email") return result(source || "Email", "Email");
  if (medium === "sms") return result(source || "SMS", "SMS");
  if (medium === "organic" && social) {
    return result(`${social} Organic`, "Organic Social");
  }
  if (medium === "organic" || medium === "organic_search") {
    return result(`${search || source || "Unknown"} Organic`, "Organic Search");
  }
  if (social && ["organic_social", "social", "social_media"].includes(medium)) {
    return result(`${social} Organic`, "Organic Social");
  }
  if (social) {
    return result(`${social} (unclassified)`, "Social (paid/organic unknown)");
  }
  if (source) {
    return result(source, medium === "referral" ? "Referral" : "Unclassified");
  }
  if (t.facebookClick) {
    return result("Facebook (unclassified)", "Social (paid/organic unknown)");
  }
  if (t.pinterestClick) {
    return result("Pinterest (unclassified)", "Social (paid/organic unknown)");
  }
  if (socialHost(host)) {
    return result(
      `${socialHost(host)} (unclassified)`,
      "Social (paid/organic unknown)",
    );
  }
  if (searchHost(host)) {
    return result(`${searchHost(host)} Organic`, "Organic Search");
  }
  if (host) return result(host, "Referral");
  return result("Direct / Unknown", "Direct / Unknown");
}

const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
] as const;

const CLICK_KEYS = [
  "googleClick",
  "googleDisplayClick",
  "bingClick",
  "facebookClick",
  "pinterestClick",
] as const;

function validTouch(
  input: unknown,
  allowedOrigins: ReadonlySet<string>,
  now: number,
) {
  if (!input || typeof input !== "object") return null;
  const touch = input as Record<string, unknown>;
  const landing = parseHttpUrl(touch.landingPage);
  const timestamp = Date.parse(clean(touch.capturedAt, 35));
  if (
    !landing ||
    !allowedOrigins.has(landing.origin) ||
    !Number.isFinite(timestamp) ||
    timestamp > now + 60_000 ||
    now - timestamp > ATTRIBUTION_TTL_MS
  ) {
    return null;
  }

  const normalized = createTouch(
    landing.href,
    clean(touch.referrer, 2000),
    timestamp,
  )!;
  for (const key of UTM_KEYS) normalized[key] = clean(touch[key]);
  for (const key of CLICK_KEYS) normalized[key] = touch[key] === true;
  return normalized;
}

export function allowedPage(
  value: unknown,
  allowedOrigins: ReadonlySet<string>,
): URL | null {
  const page = parseHttpUrl(value);
  return page && allowedOrigins.has(page.origin) ? page : null;
}

export function resolveAttribution(
  input: unknown,
  page: URL | null,
  referrer: string,
  allowedOrigins: ReadonlySet<string>,
  now = Date.now(),
): AttributionState | null {
  const state =
    input && typeof input === "object"
      ? (input as Partial<AttributionState>)
      : null;
  const lastTouch =
    validTouch(state?.lastTouch, allowedOrigins, now) ??
    (page && createTouch(page.href, referrer, now));
  if (!lastTouch) return null;
  const candidate = validTouch(state?.firstTouch, allowedOrigins, now);
  const firstTouch =
    candidate && candidate.capturedAt <= lastTouch.capturedAt
      ? candidate
      : lastTouch;
  return { firstTouch, lastTouch };
}

let hasCapturedDocumentReferrer = false;
let inMemoryAttribution: string | null = null;

export function captureCurrentAttribution(): AttributionState | null {
  const referrer = hasCapturedDocumentReferrer ? "" : document.referrer;
  hasCapturedDocumentReferrer = true;
  return captureBrowserAttribution(window.location.href, referrer, {
    getItem(key) {
      try {
        return window.localStorage.getItem(key) ?? inMemoryAttribution;
      } catch {
        return inMemoryAttribution;
      }
    },
    setItem(key, value) {
      inMemoryAttribution = value;
      try {
        window.localStorage.setItem(key, value);
      } catch {
        // In-memory attribution still works for this page.
      }
    },
  });
}
