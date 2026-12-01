import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { CONTACT, DATES, formatDate, PROJECT, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Independent brokerage disclosures, accuracy notices, and terms of use for valesofhumberbrampton.com.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return (
    <>
      <SiteHeader />
      <main className="py-16 sm:py-20">
        <div className="article-prose mx-auto max-w-3xl px-5 sm:px-8">
          <p className="eyebrow text-tp-coral-deep">Legal &amp; Brokerage Disclosure</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-tp-ink sm:text-5xl">
            Terms of Use
          </h1>
          <p className="mt-3 text-xs text-tp-muted">
            Last reviewed:{" "}
            <time dateTime={DATES.modified}>{formatDate(DATES.modified)}</time>{" "}
            · {SITE_URL}
          </p>

          <h2>1. Independent real estate website</h2>
          <p>
            <strong>valesofhumberbrampton.com</strong> is operated
            independently by{" "}
            <strong>
              {CONTACT.agent}, {CONTACT.team} ({CONTACT.brokerage})
            </strong>
            . We do not represent the developer, {PROJECT.builderLegal}, and
            this website is not an official builder website. All trademarks,
            logos, and community artwork remain the property of their respective
            owners.
          </p>

          <h2>2. Information accuracy &amp; illustrative concepts</h2>
          <p>
            All community descriptions, corridor schematics, imagery, and buyer
            guides are provided for general informational purposes only.
            Renderings, streetscapes, and maps are artist’s concepts or
            illustrative scenes. Pricing, floor plans, lot depths, lot
            availability, deposit structures, incentives, school boundaries, and
            closing dates are set by the builder or relevant authorities and are
            subject to change without notice.
          </p>

          <h2>3. No property reservation or legal advice</h2>
          <p>
            Submitting a form on this website requests information and buyer
            representation follow-up from {CONTACT.team}. It does not reserve a
            lot, guarantee VIP allocation, or establish an Agreement of Purchase
            and Sale. Note that Canada’s Federal Prohibition on the Purchase of
            Residential Property by Non-Canadians Act applies to residential
            real estate purchases — consult a qualified Ontario real estate
            solicitor regarding eligibility, legal, mortgage, or tax questions.
          </p>

          <h2>4. Non-solicitation</h2>
          <p>
            This website is not intended to solicit buyers or sellers currently
            under an active representation agreement with another real estate
            brokerage. E.&amp;O.E.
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
