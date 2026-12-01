import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import {
  hashIp,
  saveLead,
  TARGET_DOMAIN,
  TARGET_UTM_SOURCE,
} from "@/lib/leads";
import { allowedPage, resolveAttribution } from "@/lib/attribution";
import { BUYER_RESOURCES } from "@/lib/buyer-resources";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 6;
const requestCounts = new Map<string, { count: number; until: number }>();

const clean = (value: unknown, max = 200): string =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

function getAllowedOrigins(origin: string | null): Set<string> {
  const allowed = new Set<string>([
    `https://${TARGET_DOMAIN}`,
    `https://www.${TARGET_DOMAIN}`,
  ]);

  for (const host of [
    process.env.VERCEL_URL,
    process.env.VERCEL_PROJECT_PRODUCTION_URL,
  ]) {
    if (host && /^[a-z0-9.-]+\.vercel\.app$/i.test(host)) {
      allowed.add(`https://${host}`);
    }
  }

  if (process.env.SITE_URL) {
    try {
      allowed.add(new URL(process.env.SITE_URL).origin);
    } catch {
      // Ignore malformed SITE_URL
    }
  }

  if (
    process.env.NODE_ENV === "development" &&
    origin &&
    /^http:\/\/(localhost|127\.0\.0\.1):[0-9]+$/.test(origin)
  ) {
    allowed.add(origin);
  }

  return allowed;
}

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const allowed = getAllowedOrigins(origin);
  if (origin && !allowed.has(origin)) {
    return NextResponse.json(
      {
        error:
          "Please submit your enquiry directly from valesofhumberbrampton.com.",
      },
      { status: 403 },
    );
  }

  const contentType = req.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      { error: "Invalid submission format." },
      { status: 415 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (new TextEncoder().encode(raw).length > 16_000) {
      return NextResponse.json(
        { error: "Submission is too large." },
        { status: 413 },
      );
    }
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid submission payload." },
        { status: 400 },
      );
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Please complete the form and try again." },
      { status: 400 },
    );
  }

  // Honeypot anti-spam trap: silently acknowledge without persisting.
  if (clean(body.website, 200)) {
    return NextResponse.json({ ok: true, leadAccepted: false });
  }

  const fullName = clean(body.fullName, 160).replace(/\s+/g, " ");
  const firstName =
    clean(body.firstName, 80) || fullName.split(" ")[0] || "";
  const lastName =
    clean(body.lastName, 80) || fullName.split(" ").slice(1).join(" ") || "";
  const email = clean(body.email, 254).toLowerCase();
  const phone = clean(body.phone, 40);
  const phoneDigits = phone.replace(/\D/g, "");
  const isRealtorRaw = clean(body.isRealtor, 10).toLowerCase();
  const workingWithRealtor = clean(body.workingWithRealtor, 60);
  const interest = clean(body.interest, 120);
  const heardAbout = clean(body.heardAbout, 100);
  const submittedForm = clean(body.formName, 30);
  const formName = [
    "hero",
    "register",
    "blog",
    "location",
    "buyer_resource",
  ].includes(submittedForm)
    ? submittedForm
    : "register";
  const requestedResource =
    formName === "buyer_resource"
      ? BUYER_RESOURCES.find(({ id }) => id === body.requestedResource)
      : undefined;
  const message = clean(body.message, 1500);
  const consent =
    body.consent === true || body.consent === "true" || body.consent === "on";
  const smsConsent =
    body.smsConsent === true ||
    body.smsConsent === "true" ||
    body.smsConsent === "on";

  if (formName === "buyer_resource" && !requestedResource) {
    return NextResponse.json(
      {
        error:
          "Please select a Vales of the Humber buyer resource to request.",
      },
      { status: 400 },
    );
  }

  if (!firstName || (!fullName && !lastName)) {
    return NextResponse.json(
      { error: "Please enter your first and last name." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    return NextResponse.json(
      { error: "Please enter a valid 10-digit phone number." },
      { status: 400 },
    );
  }

  if (isRealtorRaw !== "yes" && isRealtorRaw !== "no") {
    return NextResponse.json(
      { error: "Please let us know whether you are a REALTOR®." },
      { status: 400 },
    );
  }

  if (!consent) {
    return NextResponse.json(
      { error: "Please confirm email consent so Team Arora can follow up." },
      { status: 400 },
    );
  }

  // Per-IP rate limit using salted hash
  const clientIp =
    req.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("cf-connecting-ip")?.trim() ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    null;

  const ipKey = hashIp(clientIp);
  if (ipKey) {
    const now = Date.now();
    for (const [key, entry] of requestCounts) {
      if (entry.until < now) requestCounts.delete(key);
    }
    const existing = requestCounts.get(ipKey) ?? {
      count: 0,
      until: now + RATE_LIMIT_WINDOW_MS,
    };
    if (existing.count >= RATE_LIMIT_MAX) {
      return NextResponse.json(
        {
          error:
            "Too many requests. Please wait a few minutes or call Team Arora at 416-910-8923.",
        },
        { status: 429 },
      );
    }
    existing.count += 1;
    requestCounts.set(ipKey, existing);
  }

  const submittedId = clean(body.submissionId, 40);
  const leadId =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
      submittedId,
    )
      ? submittedId
      : randomUUID();

  const referer = req.headers.get("referer") ?? "";
  const page =
    allowedPage(body.pageUrl, allowed) ?? allowedPage(referer, allowed);
  const stored = await saveLead({
    leadId,
    firstName,
    lastName,
    email,
    phone,
    isRealtor: isRealtorRaw,
    workingWithRealtor,
    interest,
    heardAbout,
    emailConsent: consent,
    smsConsent,
    consentVersion: "vales-of-humber-2026-12-01",
    pageUrl: page ? page.origin + page.pathname : "",
    userAgent: clean(req.headers.get("user-agent"), 500),
    ipHash: ipKey,
    attribution: resolveAttribution(body.attribution, page, referer, allowed),
    additionalAnswers: {
      formName,
      projectUtmSource: TARGET_UTM_SOURCE,
      ...(requestedResource
        ? {
            requestedResource: requestedResource.id,
            requestedResourceTitle: requestedResource.title,
          }
        : {}),
      ...(message ? { message } : {}),
    },
  });

  if (!stored) {
    return NextResponse.json(
      {
        error:
          "We could not save your enquiry right now. Please try again shortly or call Team Arora at 416-910-8923.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    {
      ok: true,
      leadAccepted: true,
      leadId,
      message: requestedResource
        ? `Thank you. Team Arora has received your request for ${requestedResource.title} and will follow up as information becomes available.`
        : "Thank you. Team Arora has received your Vales of the Humber Brampton VIP registration and will follow up with release details.",
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
