import type { Metadata } from "next";
import Link from "next/link";
import { LeadConversion } from "@/components/LeadConversion";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { CONTACT, PROJECT, RELATED_COMMUNITIES } from "@/lib/project";

export const metadata: Metadata = {
  title: "Thank You — VIP Registration Received",
  description:
    "Your Vales of the Humber Brampton VIP registration has been received by Team Arora.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <>
      <LeadConversion />
      <SiteHeader />

      <main className="bg-tp-mist py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="rounded-none border border-tp-stone bg-white p-8 shadow-sm sm:p-12">
            <span className="inline-block rounded-none bg-tp-lime px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-tp-obsidian uppercase">
              VIP Registration Confirmed
            </span>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-tp-ink sm:text-5xl">
              Thank you for registering for {PROJECT.longName}.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-tp-muted">
              {CONTACT.team} has received your request for Trinity Point’s
              upcoming 42′, 45′ and 47′ single-detached release at Countryside
              &amp; McVean in Brampton. We will follow up with official floor
              plans, pricing, and site plans as soon as they are released.
            </p>

            {/* Immediate resources */}
            <div className="mt-8 grid gap-4 border-t border-tp-stone pt-8 sm:grid-cols-2">
              <Link
                href="/location"
                className="flex items-center justify-between rounded-none bg-tp-cyan px-5 py-4 text-xs font-bold tracking-[0.12em] text-tp-obsidian uppercase transition-colors hover:bg-tp-cyan-hover"
              >
                <span>Explore Countryside &amp; McVean Map</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link
                href="/blog/vales-of-the-humber-brampton-trinity-point-buyers-guide"
                className="flex items-center justify-between rounded-none border border-tp-stone bg-tp-mist px-5 py-4 text-xs font-bold tracking-[0.12em] text-tp-ink uppercase transition-colors hover:border-tp-coral"
              >
                <span>Read the Complete Buyer’s Guide</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="mt-8 rounded-none border-l-4 border-tp-coral bg-tp-mist p-5 text-sm text-tp-muted">
              <p className="font-semibold text-tp-ink">
                Want to speak with {CONTACT.agent} today?
              </p>
              <p className="mt-1">
                Call{" "}
                <TrackedPhoneLink
                  placement="thank_you"
                  className="font-bold text-tp-cyan-deep underline underline-offset-4"
                >
                  {CONTACT.phoneDisplay}
                </TrackedPhoneLink>{" "}
                or email{" "}
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-semibold text-tp-cyan-deep underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
                .
              </p>
            </div>

            {/* Sister projects */}
            <div className="mt-10 border-t border-tp-stone pt-8">
              <p className="eyebrow text-tp-coral-deep">
                While you wait for Trinity Point’s launch
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-tp-ink">
                Explore sister GTA pre-construction communities
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {RELATED_COMMUNITIES.map((community) => (
                  <a
                    key={community.canonicalUrl}
                    href={community.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-none border border-tp-stone p-4 transition-colors hover:border-tp-cyan-deep hover:bg-tp-mist/60"
                  >
                    <p className="text-xs font-bold text-tp-coral-deep uppercase">
                      {community.city}
                    </p>
                    <p className="mt-1 font-serif text-xl font-semibold text-tp-ink">
                      {community.name} ↗
                    </p>
                    <p className="mt-1 text-xs text-tp-muted">
                      {community.homeTypes}
                    </p>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
