import { sign } from "node:crypto";
import { classifyTouch, type AttributionState } from "./attribution";

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const SCOPE = "https://www.googleapis.com/auth/spreadsheets";
let cachedToken:
  | { credential: string; token: string; expiresAt: number }
  | undefined;

export type SheetLead = {
  leadId: string;
  project: string;
  domain: string;
  defaultUtmSource?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  isRealtor: string;
  workingWithRealtor?: string;
  interest?: string;
  heardAbout?: string;
  emailConsent?: boolean;
  smsConsent?: boolean;
  consentVersion?: string;
  pageUrl: string;
  ipHash: string | null;
  userAgent: string;
  attribution: AttributionState | null;
  additionalAnswers?: Record<string, string>;
};

function getSpreadsheetId(): string | undefined {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID?.trim();
  if (
    spreadsheetId &&
    /^[A-Za-z0-9_-]{20,}$/.test(spreadsheetId) &&
    process.env.GOOGLE_SHEETS_TAB?.trim() === "Sheet1" &&
    process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() &&
    process.env.LEAD_IP_SALT?.trim()
  ) {
    return spreadsheetId;
  }
}

export function isSheetsConfigured(): boolean {
  return Boolean(getSpreadsheetId());
}

async function getAccessToken(
  credential: string,
  fetchGoogle: typeof fetch,
  signal: AbortSignal,
) {
  if (
    cachedToken?.credential === credential &&
    cachedToken.expiresAt > Date.now()
  ) {
    return cachedToken.token;
  }
  const account = JSON.parse(credential);
  if (
    account.type !== "service_account" ||
    !account.client_email ||
    !account.private_key
  ) {
    throw new Error("Invalid Google Sheets service account configuration");
  }
  const now = Math.floor(Date.now() / 1000);
  const encode = (value: object) =>
    Buffer.from(JSON.stringify(value)).toString("base64url");
  const claims = `${encode({ alg: "RS256", typ: "JWT" })}.${encode({
    iss: account.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  })}`;
  const assertion = `${claims}.${sign("RSA-SHA256", Buffer.from(claims), account.private_key).toString("base64url")}`;
  const response = await fetchGoogle(TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    signal,
  });
  if (!response.ok) {
    throw new Error(`Google authentication failed (${response.status})`);
  }
  const result = await response.json();
  if (
    typeof result.access_token !== "string" ||
    !result.access_token ||
    !(result.expires_in > 60)
  ) {
    throw new Error("Google did not return a valid access token");
  }
  cachedToken = {
    credential,
    token: result.access_token,
    expiresAt: Date.now() + (result.expires_in - 60) * 1000,
  };
  return cachedToken.token;
}

export function leadValues(lead: SheetLead) {
  const first = lead.attribution?.firstTouch;
  const last = lead.attribution?.lastTouch;
  const firstSource = classifyTouch(first);
  const lastSource = classifyTouch(last);

  // Preserve ad/campaign utm_source when present; fall back to this project's
  // dedicated utm_source tag so Navera's shared Google Sheet cleanly distinguishes
  // Vales of the Humber leads from Navera at Mayfield Village leads.
  const effectiveLastUtmSource =
    last?.utm_source ||
    (last?.googleClick || last?.googleDisplayClick
      ? "google"
      : (lead.defaultUtmSource ?? ""));
  const effectiveFirstUtmSource =
    first?.utm_source ||
    (first?.googleClick || first?.googleDisplayClick
      ? "google"
      : (lead.defaultUtmSource ?? ""));

  // Navera's A:AM columns, followed by AN for project-specific answers.
  return [
    new Date().toISOString(),
    lead.project,
    lead.firstName,
    lead.lastName,
    lead.email,
    lead.phone,
    lead.isRealtor,
    lead.workingWithRealtor ?? "",
    lead.interest ?? "",
    lead.heardAbout ?? "",
    lead.emailConsent ?? "",
    lead.smsConsent ?? "",
    lead.consentVersion ?? "",
    effectiveLastUtmSource,
    last?.utm_medium ?? "",
    last?.utm_campaign ?? "",
    lead.pageUrl,
    lead.firstName === "TEST" ? "Test" : "New",
    "",
    lead.leadId,
    lead.domain,
    lead.ipHash ?? "",
    lead.userAgent,
    lastSource.source,
    lastSource.channel,
    lastSource.evidence,
    last?.landingPage ?? "",
    last?.referrer ?? "",
    last?.utm_content ?? "",
    last?.utm_term ?? "",
    firstSource.source,
    firstSource.channel,
    effectiveFirstUtmSource,
    first?.utm_medium ?? "",
    first?.utm_campaign ?? "",
    first?.landingPage ?? "",
    first?.referrer ?? "",
    first?.capturedAt ?? "",
    last?.capturedAt ?? "",
    lead.additionalAnswers ? JSON.stringify(lead.additionalAnswers) : "",
  ];
}

export async function saveLeadToSheet(
  lead: SheetLead,
  fetchGoogle: typeof fetch = fetch,
): Promise<boolean> {
  const spreadsheetId = getSpreadsheetId();
  if (!spreadsheetId) return false;

  try {
    const signal = AbortSignal.timeout(10_000);
    const token = await getAccessToken(
      process.env.GOOGLE_SERVICE_ACCOUNT_JSON!.trim(),
      fetchGoogle,
      signal,
    );
    const range = encodeURIComponent("'Sheet1'!A:AN");
    const url = `https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`;
    const response = await fetchGoogle(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        majorDimension: "ROWS",
        values: [leadValues(lead)],
      }),
      signal,
    });
    if (!response.ok) {
      throw new Error(`Google Sheets save failed (${response.status})`);
    }
    const result = await response.json();
    if (result.updates?.updatedRows !== 1 || !result.updates.updatedRange) {
      throw new Error("Google Sheets did not confirm the lead row was saved");
    }
    return true;
  } catch (error) {
    // API responses and raw exceptions can contain credentials or lead data.
    console.error(
      "[lead] Could not confirm shared Google Sheets delivery",
      error instanceof Error &&
        /^Google Sheets save failed \(\d+\)$/.test(error.message)
        ? error.message
        : "",
    );
    return false;
  }
}
