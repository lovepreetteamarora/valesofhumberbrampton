import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT, DATES, formatDate, PROJECT, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Team Arora collects, uses, stores, and protects enquiries submitted on valesofhumberbrampton.com, including Google Analytics, Tag Manager, and Ads cookie disclosures.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main className="py-16 sm:py-20">
        <div className="article-prose mx-auto max-w-3xl px-5 sm:px-8">
          <p className="eyebrow text-tp-coral-deep">Privacy &amp; Data Protection</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-tp-ink sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-3 text-xs text-tp-muted">
            Effective date:{" "}
            <time dateTime={DATES.modified}>{formatDate(DATES.modified)}</time>{" "}
            · {SITE_URL}
          </p>

          <h2>1. Who operates this website</h2>
          <p>
            This website (<strong>valesofhumberbrampton.com</strong>) is an
            independent real estate information portal operated by{" "}
            <strong>
              {CONTACT.agent} · {CONTACT.team} ({CONTACT.brokerage})
            </strong>
            . It is not the official website of {PROJECT.builderLegal}.
          </p>

          <h2>2. Information you provide when registering</h2>
          <p>
            When you submit a VIP registration or buyer resource request on this
            site, we collect the details you enter — such as your name, email
            address, phone number, lot-width preference, REALTOR® status, and
            any optional message — along with campaign attribution parameters
            (such as UTM tags and landing page URL) and a salted one-way hash of
            your IP address used strictly for spam and rate-limit protection.
          </p>

          <h2>3. How your enquiry is used and stored</h2>
          <p>
            Team Arora stores enquiries in a private shared Google Sheet for its
            GTA pre-construction projects (distinctly tagged under project{" "}
            <code>vales-of-humber-brampton</code>). Team Arora uses the
            information to follow up about {PROJECT.longName} release updates,
            42′, 45′ and 47′ floor plans, pricing, and related GTA
            pre-construction opportunities you express interest in. We do not
            sell your personal contact information to third-party brokers or
            data aggregators. Browser storage retains first and latest campaign
            and referral attribution for up to 30 days.
          </p>

          <h2>4. Google Analytics, Tag Manager &amp; Google Ads cookies</h2>
          <p>
            This website may use Google Tag Manager, Google Analytics 4, and
            Google Ads conversion measurement to understand aggregate traffic
            patterns and measure advertising performance when visitors complete
            an enquiry form or click a contact link. You may block or clear
            cookies through your browser settings or Google’s Ads Settings at
            any time.
          </p>

          <h2>5. Withdrawing consent &amp; accessing your data</h2>
          <p>
            In compliance with Canada’s Anti-Spam Legislation (CASL) and PIPEDA,
            you may withdraw consent to receive emails or text messages, or
            request access to or deletion of your registration record, at any
            time by emailing{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or calling{" "}
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>.
          </p>

          <p className="pt-4">
            <Link href="/">← Return to Vales of the Humber Brampton</Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
