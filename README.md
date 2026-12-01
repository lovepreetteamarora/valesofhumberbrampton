# Vales of the Humber Brampton (`valesofhumberbrampton.com`)

SEO-focused Next.js App Router landing page & pre-construction buyer blog for **Vales of the Humber by Trinity Point** at Countryside Drive & McVean Drive in northeast Brampton, operated independently by **Team Arora** (RE/MAX Real Estate Centre Inc., Brokerage).

## Brand & Visual System

Styled directly around Trinity Point’s official palette on `trinitypoint.com/communities/vales-of-the-humber`:
- **Trinity Point Primary Aqua Cyan (`--primary`)**: `#78C9D8` (hover `#50B9CD`, deep `#176270`)
- **Trinity Point Secondary Coral (`--secondary`)**: `#F69371` (hover `#F36F41`, deep `#B84723`)
- **Trinity Point Chartreuse (`--yellow`)**: `#D5E386` (hover `#C7D95D`, olive `#6F7646`)
- **Trinity Point Slate & Charcoal (`--dark`)**: `#747B78` / `#252B29` / `#181D1B`
- **Architectural Light Grey & Gallery White (`--light`)**: `#D9D9D8`, `#F2F4F3`, `#FFFFFF`

## Shared Navera Google Sheets Lead Intake

All registration and buyer-resource forms post to `/api/register`. The server appends directly to Team Arora’s shared private **Navera Leads** Google Sheet (`Sheet1!A:AN`) with:
- **Project**: `vales-of-humber-brampton` (configurable via `LEAD_PROJECT`)
- **Default UTM Source**: `vales-of-humber-brampton` (configurable via `LEAD_UTM_SOURCE`; automatically preserves ad-supplied `utm_source` or Google Ads `gclid`/`gbraid`/`wbraid` click signals)
- **Domain**: `valesofhumberbrampton.com`

Columns `A:AM` match Navera’s exact layout, and Column `AN` (`Additional Answers`) stores `formName`, `projectUtmSource`, optional `message`, and any requested buyer resource as JSON. The API confirms a registration only after Google Sheets acknowledges one saved row (`updatedRows === 1`), and redirects to `/thank-you` to fire conversions exactly once.

## Google Tag Manager, GA4, Google Ads & Search Console

Add your IDs in `.env.local` (or Vercel Project Environment Variables) and redeploy:

```bash
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-123456789
NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL=YourLeadConversionLabel
NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL=YourPhoneClickLabel
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=YourSearchConsoleToken
```

### Built-In Conversion Events for Easy Google Ads Setup
1. **Direct Google Ads Tag**: Set `NEXT_PUBLIC_GOOGLE_ADS_ID` + `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL`. Enhanced Conversions are pre-enabled (`allow_enhanced_conversions: true`), and every server-confirmed lead fires `gtag('event', 'conversion', { send_to: 'AW-XXXX/LABEL', transaction_id: leadId, value: 1.0, currency: 'CAD' })` once on `/thank-you`.
2. **GTM Custom Event Triggers (`window.dataLayer`)**:
   - `generate_lead` — fired once on `/thank-you` (`transaction_id`, `project: "vales-of-humber-brampton"`, `utm_source: "vales-of-humber-brampton"`, `form_name`, `home_interest`, `is_realtor`).
   - `phone_click` — fired when clicking `tel:+1-416-910-8923` anywhere on the site (plus optional `NEXT_PUBLIC_GOOGLE_ADS_PHONE_LABEL` conversion).
   - `form_start` — fired on first form interaction.
   - `resource_request_open` — fired when opening a floor plan / price list / site plan request modal.
   - `virtual_page_view` — fired on every Next.js route transition.

## Cross-Linked Sister Communities

Includes contextual links (with referral UTM parameters) and full SEO comparison blog guides for:
- `https://orchardparkbycaivan.com` (Orchard Park by Caivan — South Caledon)
- `https://naveraatmayfieldvillage.com` (Navera at Mayfield Village — Northeast Brampton)
- `https://fiveoaksoakville.co` (Five Oaks Oakville — North Oakville)
- `https://www.auralakeviewvillage.org/` (Aura at Lakeview Village — Mississauga Waterfront)

## Local Development & Verification

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # TypeScript typecheck
npm run build    # Production build
```
