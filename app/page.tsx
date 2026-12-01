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

const COLLECTION_ACCENTS = [
  {
    badgeBg: "bg-tp-cyan text-tp-obsidian",
    borderHover: "hover:border-tp-cyan-deep",
    dot: "bg-tp-cyan ring-tp-cyan-deep/30",
  },
  {
    badgeBg: "bg-tp-coral text-tp-obsidian",
    borderHover: "hover:border-tp-coral-deep",
    dot: "bg-tp-coral ring-tp-coral-deep/30",
  },
  {
    badgeBg: "bg-tp-lime text-tp-obsidian",
    borderHover: "hover:border-tp-olive",
    dot: "bg-tp-lime ring-tp-olive/40",
  },
] as const;

export default function HomePage() {
  const featuredPosts = POSTS.slice(0, 3);

  return (
    <>
      <HomeStructuredData />
      <SiteHeader />

      <main id="top">
        {/* ------------------------------------------------------------ Hero */}
        <section className="relative isolate overflow-hidden bg-tp-charcoal text-white">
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
            className="absolute inset-0 -z-10 bg-linear-to-b from-tp-obsidian/84 via-tp-charcoal/70 via-45% to-tp-charcoal/55 lg:bg-linear-to-r lg:from-tp-obsidian/92 lg:via-tp-charcoal/76 lg:via-52% lg:to-tp-charcoal/35"
          />

          <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-14 pb-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-20">
            <div>
              <p className="inline-flex items-center gap-2.5 rounded-none border border-tp-coral/60 bg-tp-obsidian/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-tp-coral uppercase backdrop-blur-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-tp-coral"
                />
                {PROJECT.status}
              </p>

              <h1 className="mt-6 font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Vales of the Humber{" "}
                <span className="block font-normal italic text-tp-cyan">
                  Brampton by Trinity Point
                </span>
              </h1>

              <p className="mt-5 font-serif text-2xl leading-snug text-tp-lime sm:text-3xl">
                42′, 45′ &amp; 47′ Single-Detached Homes at Countryside &amp;
                McVean.
              </p>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/88">
                A new executive collection of wide-lot single-detached homes is
                coming soon to Vales of the Humber in northeast Brampton —
                surrounded by parks, ravines, and green spaces just minutes from
                Brampton, Bolton, and Vaughan.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 rounded-none bg-tp-cyan px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase transition-colors hover:bg-tp-cyan-hover"
                >
                  <span>Explore 42′, 45′ &amp; 47′ Lots</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <Link
                  href="/location"
                  className="inline-flex items-center gap-2 rounded-none border border-tp-coral bg-tp-obsidian/55 px-6 py-3.5 text-xs font-bold tracking-[0.14em] text-tp-coral uppercase backdrop-blur-sm transition-colors hover:bg-tp-coral hover:text-tp-obsidian"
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
                heading="Stay in the loop."
                subheading="Get Trinity Point’s 42′, 45′ & 47′ floor plans, site plan, and first-release pricing from Team Arora the moment they launch."
              />
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Key Facts */}
        <section
          aria-label="Vales of the Humber key facts"
          className="border-b border-tp-stone bg-tp-mist text-tp-ink"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-tp-stone px-5 py-7 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {KEY_FACTS.map((fact) => (
              <div
                key={fact.label}
                className="py-3 sm:px-5 lg:py-1 lg:first:pl-0 lg:last:pr-0"
              >
                <p className="eyebrow text-tp-coral-deep">{fact.label}</p>
                <p className="mt-1 font-serif text-2xl font-semibold leading-tight text-tp-ink sm:text-3xl">
                  {fact.value}
                </p>
                <p className="mt-1 text-xs text-tp-muted">{fact.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ------------------------------------------------ Community Overview */}
        <section id="overview" className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="eyebrow text-tp-coral-deep">
                Brampton · Detached · Coming Soon
              </p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.06] text-tp-ink sm:text-5xl lg:text-6xl">
                Executive valley living where Brampton, Bolton &amp; Vaughan
                meet.
              </h2>
              <p className="mt-5 text-sm text-tp-muted">
                Checked against Trinity Point’s official Vales of the Humber
                release page on {DATES.checkedLabel}.
              </p>
            </div>

            <div className="space-y-5">
              <p className="font-serif text-2xl leading-relaxed text-tp-ink sm:text-3xl">
                Wide 42′, 45′ and 47′ detached lots tucked beside the West
                Humber River Valley — minutes from Gore Meadows, Highway 427,
                and Highway 407.
              </p>
              <p className="text-base leading-relaxed text-tp-muted">
                <strong>Vales of the Humber by Trinity Point</strong> brings a
                highly anticipated release of{" "}
                <strong>42′, 45′ and 47′ single-detached homes</strong> to{" "}
                {ADDRESS.intersection} in northeast Brampton. Set within one of
                Peel Region’s most prestigious low-density residential pockets,
                the community surrounds families with parks, ravine trails, and
                immediate connections to the urban amenities of Brampton,
                Bolton, and Vaughan.
              </p>
              <p className="text-base leading-relaxed text-tp-muted">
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
                  className="font-semibold text-tp-cyan-deep underline underline-offset-4 hover:text-tp-coral-deep"
                >
                  Navera at Mayfield Village
                </a>{" "}
                and{" "}
                <a
                  href={RELATED_COMMUNITIES[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-tp-cyan-deep underline underline-offset-4 hover:text-tp-coral-deep"
                >
                  Orchard Park by Caivan
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-tp-cyan-deep pb-1 text-sm font-bold text-tp-cyan-deep transition-colors hover:border-tp-coral-deep hover:text-tp-coral-deep"
                >
                  Join VIP release alerts ↗
                </a>
                <Link
                  href="/blog/vales-of-the-humber-brampton-trinity-point-buyers-guide"
                  className="inline-flex items-center gap-1.5 border-b border-tp-slate/50 pb-1 text-sm font-semibold text-tp-ink transition-colors hover:border-tp-coral-deep hover:text-tp-coral-deep"
                >
                  Read the complete buyer’s guide ↗
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ------------------------------------ Full-bleed Streetscape Showcase Banner */}
        <section className="relative isolate min-h-[460px] overflow-hidden bg-tp-charcoal sm:min-h-[540px]">
          <Image
            src="/images/vales-streetscape-concept.jpg"
            alt="Illustrative executive brick and stone single-detached homes lining a tree-canopied crescent street in northeast Brampton"
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-tp-obsidian/70 via-tp-obsidian/20 to-transparent"
          />
          <div className="relative mx-auto flex min-h-[460px] max-w-7xl items-end px-5 py-10 sm:min-h-[540px] sm:px-8">
            <div className="max-w-lg rounded-none border-l-4 border-tp-coral bg-tp-charcoal/92 p-7 text-white shadow-2xl backdrop-blur-sm sm:p-10">
              <p className="eyebrow text-tp-coral">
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
              <p className="mt-4 text-[11px] text-tp-stone/85">
                Illustrative executive detached streetscape concept. Official
                Trinity Point renderings will be published upon launch.
              </p>
            </div>
          </div>
        </section>

        {/* -------------------------------------------- Home Collections (42', 45', 47') */}
        <section id="collections" className="bg-tp-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-tp-coral-deep">
                  Confirmed Lot Frontages
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                  42′, 45′ &amp; 47′ Single-Detached Homes coming soon.
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-tp-muted">
                Exact model names, square footages, elevations, and starting
                prices will be confirmed at Trinity Point’s release. Select your
                preferred lot width below to receive launch materials first.
              </p>
            </div>

            <div className="mt-12 grid gap-7 lg:grid-cols-3">
              {HOME_COLLECTIONS.map((col, idx) => {
                const accent = COLLECTION_ACCENTS[idx % COLLECTION_ACCENTS.length];
                return (
                  <article
                    key={col.id}
                    className={`flex flex-col justify-between rounded-none border border-tp-stone bg-white p-7 shadow-sm transition-colors sm:p-8 ${accent.borderHover}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-block rounded-none px-3 py-1 text-[10px] font-bold tracking-[0.16em] uppercase ${accent.badgeBg}`}
                        >
                          {col.badge}
                        </span>
                        <span className="font-serif text-3xl font-bold text-tp-ink">
                          {col.lotWidth}
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-3xl font-semibold text-tp-ink">
                        {col.name}
                      </h3>
                      <p className="mt-2 font-serif text-lg italic text-tp-cyan-deep">
                        {col.headline}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-tp-muted">
                        {col.description}
                      </p>

                      <div className="mt-6 border-t border-tp-stone pt-5">
                        <p className="eyebrow text-tp-coral-deep">
                          Best Suited For
                        </p>
                        <p className="mt-1 text-sm font-medium text-tp-ink">
                          {col.idealFor}
                        </p>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {col.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-tp-muted"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ring-2 ${accent.dot}`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-tp-stone pt-6">
                      <a
                        href="#register"
                        className="inline-flex w-full items-center justify-between gap-2 rounded-none bg-tp-cyan px-5 py-3 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase transition-colors hover:bg-tp-cyan-hover"
                      >
                        <span>Request {col.lotWidth} Release Package</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <BuyerResources />

        {/* -------------------------------------------- Why Vales of the Humber Pillars */}
        <section className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="eyebrow text-tp-cyan-deep">
                Why Brampton &amp; Vaughan Buyers Are Watching
              </p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                Four reasons Vales of the Humber stands apart in Peel Region.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {BUYER_PILLARS.map((pillar, i) => {
                const topBorder = [
                  "border-tp-coral",
                  "border-tp-cyan",
                  "border-tp-lime",
                  "border-tp-slate",
                ][i % 4];
                return (
                  <div
                    key={pillar.eyebrow}
                    className={`rounded-none border border-tp-stone border-t-4 ${topBorder} bg-white p-6 shadow-sm`}
                  >
                    <p className="eyebrow text-tp-cyan-deep">
                      {pillar.eyebrow}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-semibold text-tp-ink">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-tp-muted">
                      {pillar.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ------------------------------------ Location & Corridor Map Explorer */}
        <section id="location" className="bg-tp-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-tp-coral-deep">
                  {ADDRESS.intersection} · {ADDRESS.municipality}
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                  Location, highways, Gore Meadows &amp; area directory.
                </h2>
              </div>
              <Link
                href="/location"
                className="inline-flex items-center gap-1.5 border-b-2 border-tp-cyan-deep pb-1 text-sm font-bold text-tp-cyan-deep transition-colors hover:border-tp-coral-deep hover:text-tp-coral-deep"
              >
                Open full Countryside &amp; McVean location guide ↗
              </Link>
            </div>

            <AmenityExplorer />
          </div>
        </section>

        {/* -------------------------------------------- About Trinity Point Developments */}
        <section id="builder" className="bg-tp-charcoal py-20 text-white sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="border-l-4 border-tp-coral pl-6">
              <p className="eyebrow text-tp-coral">The Builder</p>
              <p className="mt-3 font-serif text-4xl tracking-[0.12em] text-white uppercase sm:text-6xl">
                TRINITY POINT
              </p>
              <p className="mt-3 text-xs tracking-wider text-tp-cyan uppercase">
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
                    className="rounded-none border border-tp-lime/45 bg-tp-obsidian/65 px-2.5 py-1 text-[11px] font-medium text-tp-lime"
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
                  className="inline-flex items-center gap-2 border-b border-tp-cyan pb-1 text-sm font-semibold text-tp-cyan transition-colors hover:text-tp-coral"
                >
                  View Trinity Point’s official Vales of the Humber page ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* --------------------------- Cross-Links: Sister Team Arora Communities */}
        <section id="communities" className="bg-white py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-tp-coral-deep">
                  Compare GTA West Pre-Construction Communities
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                  Also exploring Caledon, Brampton, Oakville, or Mississauga?
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-tp-muted">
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
                  className="flex flex-col justify-between rounded-none border border-tp-stone bg-white p-6 shadow-sm transition-all hover:border-tp-cyan-deep hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-none bg-tp-lime/55 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-tp-obsidian uppercase">
                        {item.city}
                      </span>
                      <span className="text-xs font-medium text-tp-muted">
                        {item.builder}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-semibold text-tp-ink">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-tp-coral-deep">
                      {item.intersection} · {item.homeTypes}
                    </p>
                    <p className="mt-3.5 text-sm leading-relaxed text-tp-muted">
                      {item.highlight}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 border-t border-tp-stone pt-5">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between rounded-none bg-tp-charcoal px-4 py-2.5 text-xs font-bold tracking-[0.12em] text-tp-cyan uppercase transition-colors hover:bg-tp-cyan hover:text-tp-obsidian"
                    >
                      <span>{item.ctaLabel}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <Link
                      href={`/blog/${item.comparisonSlug}`}
                      className="text-xs font-semibold text-tp-cyan-deep underline underline-offset-4 hover:text-tp-coral-deep"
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
        <section id="blog" className="bg-tp-mist py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-tp-coral-deep">
                  The Vales of the Humber Journal
                </p>
                <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                  Brampton buyer guides &amp; community comparisons.
                </h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 border-b-2 border-tp-cyan-deep pb-1 text-sm font-bold text-tp-cyan-deep transition-colors hover:border-tp-coral-deep hover:text-tp-coral-deep"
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
        <section id="faq" className="bg-white py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <p className="eyebrow text-tp-coral-deep">Clear, Honest Answers</p>
              <h2 className="mt-2 font-serif text-4xl font-semibold leading-tight text-tp-ink sm:text-5xl">
                Vales of the Humber Brampton FAQ.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-tp-muted">
                Factual answers grounded in Trinity Point’s published Vales of
                the Humber overview and northeast Brampton area data — without
                invented pricing or unverified promises.
              </p>
              <div className="mt-6">
                <a
                  href="#register"
                  className="inline-flex items-center gap-1.5 border-b-2 border-tp-cyan-deep pb-1 text-sm font-bold text-tp-cyan-deep hover:border-tp-coral-deep hover:text-tp-coral-deep"
                >
                  Have a specific question? Ask Team Arora ↗
                </a>
              </div>
            </div>

            <FaqAccordion />
          </div>
        </section>

        {/* ------------------------------------ Final Registration Band (Trinity Point Dark Slate + Coral/Cyan) */}
        <section
          id="register"
          className="scroll-mt-20 border-t-4 border-tp-coral bg-tp-charcoal py-20 text-white sm:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <div>
              <p className="eyebrow text-tp-coral">VIP First-Release Priority</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
                Stay in the loop for Vales of the Humber Brampton.
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/88">
                Tell Team Arora whether you are targeting a 42′, 45′ or 47′
                single-detached home at Countryside &amp; McVean. We will send
                you official Trinity Point floor plans, price lists, site plans,
                deposit schedules, and release incentives as soon as they launch.
              </p>

              <div className="mt-8 space-y-2 border-t border-white/20 pt-6 text-sm">
                <p className="font-semibold text-tp-lime">
                  {CONTACT.agent} · {CONTACT.team}
                </p>
                <p className="text-white/80">{CONTACT.brokerage}</p>
                <p className="pt-2">
                  Direct:{" "}
                  <TrackedPhoneLink
                    placement="register_section"
                    className="font-bold text-tp-cyan underline underline-offset-4 hover:text-tp-coral"
                  >
                    {CONTACT.phoneDisplay}
                  </TrackedPhoneLink>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="underline underline-offset-4 hover:text-tp-cyan"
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
