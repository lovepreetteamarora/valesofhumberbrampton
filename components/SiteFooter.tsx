import Link from "next/link";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import {
  ADDRESS,
  CONTACT,
  DATES,
  DISCLAIMER,
  formatDate,
  NAV_LINKS,
  PROJECT,
  RELATED_COMMUNITIES,
} from "@/lib/project";

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-tp-coral bg-tp-cyan text-tp-obsidian">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        {/* Top invitation row — styled after Trinity Point's signature cyan footer */}
        <div className="flex flex-col justify-between gap-8 border-b border-tp-obsidian/20 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-3xl font-bold tracking-wide text-tp-obsidian sm:text-4xl">
              Vales of the Humber
            </p>
            <p className="mt-1 text-xs font-bold tracking-[0.18em] text-tp-obsidian/80 uppercase">
              by {PROJECT.builder} · {ADDRESS.municipality},{" "}
              {ADDRESS.regionName}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-tp-obsidian/85">
              {PROJECT.homeTypes} by {PROJECT.builderLegal} near{" "}
              {ADDRESS.intersection} in {ADDRESS.area}. {PROJECT.tagline}
            </p>
          </div>
          <div className="md:text-right">
            <p className="eyebrow text-tp-obsidian">
              Your next chapter in Northeast Brampton
            </p>
            <Link
              href="/#register"
              className="mt-2 inline-block font-serif text-3xl font-semibold text-tp-obsidian underline decoration-tp-obsidian/40 underline-offset-8 transition-colors hover:decoration-tp-obsidian sm:text-4xl"
            >
              Join the Vales of the Humber VIP list ↗
            </Link>
          </div>
        </div>

        {/* Multi-column navigation + Cross-linked GTA Communities */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer navigation">
            <p className="eyebrow text-tp-obsidian">
              Explore Vales of the Humber
            </p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-tp-obsidian/90">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#buyer-resources"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  42′, 45′ &amp; 47′ Plans, Prices &amp; Site Plan
                </Link>
              </li>
              <li>
                <a
                  href={PROJECT.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Official Trinity Point Community Page ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Related Team Arora GTA communities">
            <p className="eyebrow text-tp-obsidian">Sister GTA Communities</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-tp-obsidian/90">
              {RELATED_COMMUNITIES.map((community) => (
                <li key={community.canonicalUrl}>
                  <a
                    href={community.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:underline underline-offset-4"
                  >
                    {community.name} ({community.city}) ↗
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={CONTACT.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Team Arora Pre-Construction Hub ↗
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-tp-obsidian">Buyer Comparisons</p>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-tp-obsidian/90">
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-trinity-point-buyers-guide"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Vales of the Humber Complete Buyer’s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-orchard-park-caledon"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Vales of the Humber vs. Orchard Park Caledon
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-navera-mayfield-village"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Vales of the Humber vs. Navera Mayfield Village
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-five-oaks-oakville"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Vales of the Humber vs. Five Oaks Oakville
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-aura-lakeview-village"
                  className="transition-colors hover:underline underline-offset-4"
                >
                  Vales of the Humber vs. Aura Lakeview Village
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-tp-obsidian">
              Independent Representation
            </p>
            <p className="mt-4 text-sm font-bold text-tp-obsidian">
              {CONTACT.agent} · {CONTACT.team}
            </p>
            <p className="mt-1 text-xs font-medium text-tp-obsidian/80">
              {CONTACT.brokerage}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <TrackedPhoneLink
                  placement="footer"
                  className="font-bold text-tp-obsidian underline underline-offset-4"
                >
                  {CONTACT.phoneDisplay}
                </TrackedPhoneLink>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="font-medium text-tp-obsidian/90 hover:underline underline-offset-4"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-tp-obsidian/80">
              Community reference: {ADDRESS.intersection},{" "}
              {ADDRESS.municipality}, {ADDRESS.region}
            </p>
          </div>
        </div>

        {/* Legal & freshness bar */}
        <div className="mt-12 border-t border-tp-obsidian/20 pt-8">
          <p className="max-w-5xl text-[11px] leading-relaxed text-tp-obsidian/80">
            {DISCLAIMER}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-medium text-tp-obsidian/85">
            <div className="flex flex-wrap gap-5">
              <Link
                href="/privacy-policy"
                className="underline underline-offset-4 hover:text-tp-obsidian"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-use"
                className="underline underline-offset-4 hover:text-tp-obsidian"
              >
                Terms of Use
              </Link>
              <Link
                href="/sitemap.xml"
                className="underline underline-offset-4 hover:text-tp-obsidian"
              >
                Sitemap
              </Link>
            </div>
            <p>
              Information checked{" "}
              <time dateTime={DATES.modified}>
                {formatDate(DATES.modified)}
              </time>{" "}
              · © 2026 {CONTACT.team}.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
