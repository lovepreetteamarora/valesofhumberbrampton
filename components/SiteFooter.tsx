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
    <footer className="border-t border-white/10 bg-forest text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        {/* Top invitation row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-12 md:flex-row md:items-end">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
              Vales of the Humber
            </p>
            <p className="mt-1 text-xs font-bold tracking-[0.18em] text-meadow uppercase">
              by {PROJECT.builder} · {ADDRESS.municipality}, {ADDRESS.regionName}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-sage/85">
              {PROJECT.homeTypes} by {PROJECT.builderLegal} near{" "}
              {ADDRESS.intersection} in {ADDRESS.area}. {PROJECT.tagline}
            </p>
          </div>
          <div className="md:text-right">
            <p className="eyebrow text-meadow">
              Your next chapter in Northeast Brampton
            </p>
            <Link
              href="/#register"
              className="mt-2 inline-block font-serif text-3xl font-medium text-white transition-colors hover:text-meadow sm:text-4xl"
            >
              Join the Vales of the Humber VIP list ↗
            </Link>
          </div>
        </div>

        {/* Multi-column navigation + Cross-linked GTA Communities */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Footer navigation">
            <p className="eyebrow text-meadow">Explore Vales of the Humber</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-meadow"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#buyer-resources"
                  className="transition-colors hover:text-meadow"
                >
                  42′, 45′ &amp; 47′ Plans, Prices &amp; Site Plan
                </Link>
              </li>
              <li>
                <a
                  href={PROJECT.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-meadow"
                >
                  Official Trinity Point Community Page ↗
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Related Team Arora GTA communities">
            <p className="eyebrow text-meadow">Sister GTA Communities</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              {RELATED_COMMUNITIES.map((community) => (
                <li key={community.canonicalUrl}>
                  <a
                    href={community.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-meadow"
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
                  className="transition-colors hover:text-meadow"
                >
                  Team Arora Pre-Construction Hub ↗
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-meadow">Buyer Comparisons</p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-trinity-point-buyers-guide"
                  className="transition-colors hover:text-meadow"
                >
                  Vales of the Humber Complete Buyer’s Guide
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-orchard-park-caledon"
                  className="transition-colors hover:text-meadow"
                >
                  Vales of the Humber vs. Orchard Park Caledon
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-navera-mayfield-village"
                  className="transition-colors hover:text-meadow"
                >
                  Vales of the Humber vs. Navera Mayfield Village
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-five-oaks-oakville"
                  className="transition-colors hover:text-meadow"
                >
                  Vales of the Humber vs. Five Oaks Oakville
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/vales-of-the-humber-brampton-vs-aura-lakeview-village"
                  className="transition-colors hover:text-meadow"
                >
                  Vales of the Humber vs. Aura Lakeview Village
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow text-meadow">Independent Representation</p>
            <p className="mt-4 text-sm font-semibold text-white">
              {CONTACT.agent} · {CONTACT.team}
            </p>
            <p className="mt-1 text-xs text-sage/85">{CONTACT.brokerage}</p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <TrackedPhoneLink
                  placement="footer"
                  className="font-semibold text-meadow hover:underline"
                >
                  {CONTACT.phoneDisplay}
                </TrackedPhoneLink>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="text-white/80 transition-colors hover:text-meadow"
                >
                  {CONTACT.email}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-xs text-sage/75">
              Community reference: {ADDRESS.intersection},{" "}
              {ADDRESS.municipality}, {ADDRESS.region}
            </p>
          </div>
        </div>

        {/* Legal & freshness bar */}
        <div className="mt-12 border-t border-white/15 pt-8">
          <p className="max-w-5xl text-[11px] leading-relaxed text-sage/75">
            {DISCLAIMER}
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 text-[11px] text-sage/75">
            <div className="flex flex-wrap gap-5">
              <Link
                href="/privacy-policy"
                className="underline underline-offset-4 hover:text-meadow"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms-of-use"
                className="underline underline-offset-4 hover:text-meadow"
              >
                Terms of Use
              </Link>
              <Link
                href="/sitemap.xml"
                className="underline underline-offset-4 hover:text-meadow"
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
