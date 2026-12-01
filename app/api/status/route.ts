import { NextResponse } from "next/server";
import {
  isLeadStorageConfigured,
  TARGET_DOMAIN,
  TARGET_PROJECT_SLUG,
  TARGET_UTM_SOURCE,
} from "@/lib/leads";

export const runtime = "nodejs";

export async function GET() {
  return NextResponse.json(
    {
      onlineDelivery: isLeadStorageConfigured(),
      project: TARGET_PROJECT_SLUG,
      utmSource: TARGET_UTM_SOURCE,
      domain: TARGET_DOMAIN,
    },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}
