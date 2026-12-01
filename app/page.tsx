import Image from "next/image";
import Link from "next/link";
import { AmenityExplorer } from "@/components/AmenityExplorer";
import { BlogCard } from "@/components/BlogGrid";
import { BuyerResources } from "@/components/BuyerResources";
import { FaqAccordion } from "@/components/FaqAccordion";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { HomeStructuredData } from "@/components/StructuredData";
import { TrackedPhoneLink } from "@/components/TrackedPhoneLink";
import { POSTS } from "@/lib/posts";
import {
  ADDRESS,
  BUYER_PILLARS,
  CONTACT,
  DATES,
  HOME_COLLECTIONS,
  KEY_FACTS,
  PROJECT,
  RELATED_COMMUNITIES,
} from "@/lib/project";

export default function HomePage() {
  const featuredPosts = POSTS.slice(0, 3);

  return (
    <>
      <HomeStructuredData />
      <SiteHeader />

      <main id="top">
        {/* ------------------------------------------------------------ Hero */}
        <section className="relative isolate overflow-hidden bg-forest text-white">
          <Image
            src="/images/vales-of-the-humber-hero.webp"
            alt="Sunlit rolling green valley hills representing Vales of the Humber in Brampton by Trinity Point"
            fill
            priority
            sizes="100vw"
            className="-z-20 object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-linear-to-b from-forest/85 via-forest/72 via-45% to-canopy/55 lg:bg-linear-to-r lg:from-forest/92 lg:via-canopy/75 lg:via-52% lg:to-canopy/35"
          />

          <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-sm border border-meadow/45 bg-canopy/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-ivory uppercase backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-meadow"
                />
                {PROJECT.status}
              </p>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Vales of the Humber{" "}
                <span className="block font-normal italic text-meadow">
                  Brampton by Trinity Point
                </span>
              </h1>

              <p className="mt-5 font-serif text-2xl leading-snug text-ivory sm:text-3xl">
                42′, 45′ &amp; 47′ Single-Detached Homes at Countryside &amp;
                McVean.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85">
                A new executive collection of wide-lot single-detached homes is
                coming soon to Vales of the Humber in northeast Brampton —
                surrounded by parks, ravines, and green spaces just minutes from
                Brampton, Bolton, and Vaughan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-sm border border-ivory bg-forest/55 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-forest"
                >
                  <span>Explore 42′, 45′ &amp; 47′ Lots</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 rounded-sm border border-meadow/70 bg-forest/45 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-meadow uppercase backdrop-blur-sm transition-colors hover:border-meadow hover:bg-meadow hover:text-forest"
                >
                  <span>Explore Location &amp; Transit</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <p className="mt-8 text-[11px] text-white/80">
                Community imagery courtesy of Trinity Point · Independent
                brokerage website operated by {CONTACT.team}.
              </p>
            </div>

            <div className="scroll-mt-24">
              <RegisterForm
                variant="dark"
                compact
                formName="hero"
                heading="Register for VIP Release Access"
                subheading="Get Trinity Point’s 42′, 45′ & 47′ floor plans, site plan, and first-release pricing from Team Arora the moment they launch."
              />
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Key Facts */}
        <section
          aria-label="Vales of the Humber key facts"
          className="border-b border-valley/20 bg-mist text-forest"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-forest/15 px-5 py-7 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {KEY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3 sm:px-5 lg:py-1 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="eyebrow text-valley">{fact.label}</p>
                <p className="mt-1 font-serif text-2xl font-semibold leading-tight text-forest sm:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-forest/80">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ Community Overview */}
        <section id="overview" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="eyebrow text-valley">
                Discover Vales of the Humber
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.06] text-ink sm:text-5xl lg:text-6xl">
                Executive valley living where Brampton, Bolton &amp; Vaughan
                meet.
              </h2>
              <p className="mt-5 text-sm text-muted">
                Checked against Trinity Point’s official Vales of the Humber
                release page on {DATES.checkedLabel}.
              </p>
            </div>

            <div className="space-y-5">
              <p className="font-serif text-2xl leading-relaxed text-ink sm:text-3xl">
                Wide 42′, 45′ and 47′ detached lots tucked beside the West
                Humber River Valley — minutes from Gore Meadows, Highway 427,
                and Highway 407.
              </p>
              <p className="text-base leading-relaxed text-muted">
                <strong>Vales of the Humber by Trinity Point</strong> brings a
                highly anticipated release of{" "}
                <strong>42′, 45′ and 47′ single-detached homes</strong> to{" "}
                {ADDRESS.intersection} in northeast Brampton. Set within one of
                Peel Region’s most prestigious low-density residential pockets,
                the community surrounds families with parks, ravine trails, and
                immediate connections to the urban amenities of Brampton,
                Bolton, and Vaughan.
              </p>
              <p className="text-base leading-relaxed text-muted">
                Because Trinity Point has not yet publicly published official
                pricing, individual model floor plans, or deposit milestones,
                registering early with <strong>{CONTACT.team}</strong> gives you
                independent buyer representation, first-day document delivery,
                and transparent side-by-side comparisons against neighbouring
                releases including{" "}
                <a
                  href={RELATED_COMMUNITIES[1].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-valley underline underline-offset-4 hover:text-canopy"
                >
                  Navera at Mayfield Village
                </a>{" "}
                and{" "}
                <a
                  href={RELATED_COMMUNITIES[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-valley underline underline-offset-4 hover:text-canopy"
                >
                  Orchard Park by Caivan
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-valley pb-1 text-sm font-bold text-valley transition-colors hover:border-canopy hover:text-canopy"
                >
                  Join VIP release alerts ↗
                </a>
                <Link
                  href="/blog/vales-of-the-humber-brampton-trinity-point-buyers-guide"
                  className="inline-flex items-center gap-1.5 border-b border-muted/50 pb-1 text-sm font-semibold text-ink transition-colors hover:border-valley hover:text-valley"
                >
                  Read the complete buyer’s guide ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------ Full-bleed Streetscape Showcase Banner */}
        <section className="relative isolate min-h-[460px] overflow-hidden bg-valley sm:min-h-[540px]">
          <Image
            src="/images/vales-streetscape-concept.jpg"
            alt="Illustrative executive brick and stone single-detached homes lining a tree-canopied crescent street in northeast Brampton"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-forest/65 via-forest/20 to-transparent"
          />
          <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-end px-5 py-10 sm:min-h-[540px] sm:px-8">
            <div className="max-w-lg rounded-sm bg-canopy/92 p-7 text-white shadow-2xl backdrop-blur-sm sm:p-10">
              <p className="eyebrow text-meadow">
                Northeast Brampton Executive Enclave
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                Built around parks, trails &amp; lasting curb appeal.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/90">
                Morning walks along the West Humber River Valley, swimming and
                library afternoons at Gore Meadows Community Centre, and smooth
                highway links east into Vaughan or north to Bolton.
              </p>
              <p className="mt-4 text-[11px] text-sage">
                Illustrative executive detached streetscape concept. Official
                Trinity Point renderings will be published upon launch.
              </p>
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Home Collections (42', 45', 47') */}
        <section id="collections" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-valley">Confirmed Lot Frontages</p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  42′, 45′ &amp; 47′ Single-Detached Homes coming soon.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Exact model names, square footages, elevations, and starting
                prices will be confirmed at Trinity Point’s release. Select your
                preferred lot width below to receive launch materials first.
              </p>
            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-3">
              {HOME_COLLECTIONS.map((col) => (
                <article
                  key={col.id}
                  className="flex flex-col justify-between rounded-sm border border-valley/20 bg-white p-7 shadow-sm transition-colors hover:border-valley sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-block rounded-sm bg-canopy px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-meadow uppercase">
                        {col.badge}
                      </span>
                      <span className="font-serif text-3xl font-bold text-valley">
                        {col.lotWidth}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-3xl font-semibold text-ink">
                      {col.name}
                    </h3>
                    <p className="mt-2 font-serif text-lg italic text-valley">
                      {col.headline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {col.description}
                    </p>

                    <div className="mt-6 border-t border-valley/15 pt-5">
                      <p className="eyebrow text-valley">Best Suited For</p>
                      <p className="mt-1 text-sm font-medium text-ink">
                        {col.idealFor}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {col.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-muted"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-meadow ring-2 ring-valley"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 border-t border-valley/15 pt-6">
                    <a
                      href="#register"
                      className="inline-flex w-full items-center justify-between gap-2 rounded-sm bg-valley px-5 py-3 text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors hover:bg-canopy"
                    >
                      <span>Request {col.lotWidth} Release Package</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <BuyerResources />

        {/* -------------------------------------------- Why Vales of the Humber Pillars */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow text-valley">
                Why Brampton &amp; Vaughan Buyers Are Watching
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Four reasons Vales of the Humber stands apart in Peel Region.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_PILLARS.map((pillar) => (
                <div
                  key={pillar.eyebrow}
                  className="rounded-sm border-t-4 border-valley bg-white p-6 shadow-sm"
                >
                  <p className="eyebrow text-valley">{pillar.eyebrow}</p>
                  <h3 className="mt-3 font-serif text-2xl font-semibold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {pillar.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------ Location & Corridor Map Explorer */}
        <section id="location" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-valley">
                  {ADDRESS.intersection} · {ADDRESS.municipality}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Location, highways, Gore Meadows &amp; area directory.
                </h2>
              </div>
              <Link
                href="/location"
                className="inline-flex items-center gap-1.5 border-b-2 border-valley pb-1 text-sm font-bold text-valley transition-colors hover:border-canopy hover:text-canopy"
              >
                Open full Countryside &amp; McVean location guide ↗
              </Link>
            </div>

            <AmenityExplorer />
          </div>
        </section>

        {/* -------------------------------------------- About Trinity Point Developments */}
        <section id="builder" className="bg-canopy py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="border-l-4 border-meadow pl-6">
              <p className="eyebrow text-meadow">The Builder</p>
              <p className="mt-3 font-serif text-4xl tracking-[0.12em] text-white uppercase sm:text-6xl">
                TRINITY POINT
              </p>
              <p className="mt-3 text-xs tracking-wider text-sage uppercase">
                Greenpark Group Division · HCRA Licensed · Tarion Backed
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Permeability",
                  "Connectivity",
                  "Active Public Realm",
                  "Curated Amenities",
                  "Shared Spaces",
                ].map((value) => (
                  <span
                    key={value}
                    className="rounded-sm border border-meadow/35 bg-forest/60 px-2.5 py-1 text-[11px] font-medium text-meadow"
                  >
                    {value}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl">
                Built on five decades of GTA homebuilding craftsmanship.
              </h2>
              <p className="text-base leading-relaxed text-white/85">
                Based in Vaughan, <strong>Trinity Point Developments</strong>{" "}
                operates under the renowned <strong>Greenpark Group</strong>{" "}
                umbrella (founded in 1967), combining third-generation land
                development expertise with modern, neighbourhood-focused
                architecture across the Greater Toronto Area.
              </p>
              <p className="text-base leading-relaxed text-white/80">
                Trinity Point’s GTA portfolio includes{" "}
                <strong>Vales of the Humber</strong> and{" "}
                <strong>Castlefield Estates</strong> in Brampton,{" "}
                <strong>Noble Residences</strong> and <strong>Kingsmoor</strong>{" "}
                in Vaughan, <strong>Angus Green</strong> and{" "}
                <strong>Platform 68</strong> in Markham,{" "}
                <strong>Elements</strong> and <strong>Thompson Towers</strong>{" "}
                in Milton, and <strong>Red Oaks</strong> in Richmond Hill — all
                licensed with the HCRA and protected by Ontario’s Tarion
                warranty.
              </p>
              <div className="pt-2">
                <a
                  href={PROJECT.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-meadow pb-1 text-sm font-semibold text-meadow transition-colors hover:text-white"
                >
                  View Trinity Point’s official Vales of the Humber page ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------- Cross-Links: Sister Team Arora Communities */}
        <section id="communities" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-valley">
                  Compare GTA West Pre-Construction Communities
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Also exploring Caledon, Brampton, Oakville, or Mississauga?
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                Compare Vales of the Humber Brampton side by side with our
                sister pre-construction portals — including Orchard Park by
                Caivan, Navera at Mayfield Village, Five Oaks Oakville, and Aura
                at Lakeview Village.
              </p>
            </div>

            <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
              {RELATED_COMMUNITIES.map((item) => (
                <article
                  key={item.canonicalUrl}
                  className="flex flex-col justify-between rounded-sm border border-valley/20 bg-white p-6 shadow-sm transition-all hover:border-valley hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-sm bg-mist px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-valley uppercase">
                        {item.city}
                      </span>
                      <span className="text-xs font-medium text-muted">
                        {item.builder}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-ink">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-valley">
                      {item.intersection} · {item.homeTypes}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-muted">
                      {item.highlight}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-valley/15 pt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-sm bg-canopy px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-meadow uppercase transition-colors hover:bg-valley hover:text-white"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      href={`/blog/${item.comparisonSlug}`}
                      className="text-xs font-semibold text-valley underline underline-offset-4 hover:text-canopy"
                    >
                      Compare Vales vs. {item.name} →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Vales of the Humber Blog & Buyer Guides */}
        <section id="blog" className="bg-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-valley">
                  The Vales of the Humber Journal
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                  Brampton buyer guides &amp; community comparisons.
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 border-b-2 border-valley pb-1 text-sm font-bold text-valley transition-colors hover:border-canopy hover:text-canopy"
              >
                Explore all {POSTS.length} guides &amp; articles ↗
              </Link>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------ FAQ Section */}
        <section id="faq" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow text-valley">Clear, Honest Answers</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-ink sm:text-5xl">
                Vales of the Humber Brampton FAQ.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted">
                Factual answers grounded in Trinity Point’s published Vales of
                the Humber overview and northeast Brampton area data — without
                invented pricing or unverified promises.
              </p>
              <div className="mt-6">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-valley pb-1 text-sm font-bold text-valley hover:text-canopy"
                >
                  Have a specific question? Ask Team Arora ↗
                </a>
              </div>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* ------------------------------------ Final Valley Green Registration Band */}
        <section
          id="register"
          className="scroll-mt-20 bg-valley py-20 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="eyebrow text-meadow">VIP First-Release Priority</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Register for Vales of the Humber Brampton.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90">
                Tell Team Arora whether you are targeting a 42′, 45′ or 47′
                single-detached home at Countryside &amp; McVean. We will send
                you official Trinity Point floor plans, price lists, site plans,
                deposit schedules, and release incentives as soon as they launch.
              </p>

              <div className="mt-8 space-y-2 border-t border-white/25 pt-6 text-sm">
                <p className="font-semibold text-meadow">
                  {CONTACT.agent} · {CONTACT.team}
                </p>
                <p className="text-white/80">{CONTACT.brokerage}</p>
                <p className="pt-2">
                  Direct:{" "}
                  <TrackedPhoneLink
                    placement="register_section"
                    className="font-bold text-meadow underline underline-offset-4"
                  >
                    {CONTACT.phoneDisplay}
                  </TrackedPhoneLink>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="underline underline-offset-4 hover:text-meadow"
                  >
                    {CONTACT.email}
                  </a>
                </p>
              </div>
            </div>

            <RegisterForm
              variant="dark"
              formName="register"
              heading="Request the Vales of the Humber VIP Package"
              subheading="Complete this form to receive launch alerts, 42′–47′ floor plans, pricing, and independent buyer representation from Team Arora."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
