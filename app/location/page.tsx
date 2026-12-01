import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AmenityExplorer } from "@/components/AmenityExplorer";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { ADDRESS, PROJECT, RELATED_COMMUNITIES, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Location & Transit — Countryside & McVean, Brampton",
  description:
    "Explore Vales of the Humber by Trinity Point at Countryside Drive & McVean Drive in northeast Brampton: Highway 427, Highway 407, Gore Meadows Community Centre, Humber River Valley trails, shopping & schools.",
  alternates: { canonical: "/location" },
  openGraph: {
    title: "Vales of the Humber Brampton Location, Transit & Area Guide",
    description:
      "Interactive northeast Brampton corridor map and neighbourhood directory for Vales of the Humber at Countryside Drive & McVean Drive.",
    url: `${SITE_URL}/location`,
    images: [
      {
        url: "/images/humber-valley-trails.jpg",
        width: 1376,
        height: 768,
        alt: "West Humber River Valley trails and green space near Vales of the Humber in northeast Brampton",
      },
    ],
  },
};

export default function LocationPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Location & Transit", url: `${SITE_URL}/location` },
        ]}
      />
      <SiteHeader />

      <main>
        {/* Page Header */}
        <section className="bg-tp-charcoal py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-tp-stone">
              <Link href="/" className="hover:text-tp-cyan">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white">Location &amp; Transit</span>
            </nav>
            <p className="eyebrow text-tp-coral">
              {ADDRESS.area} · Secondary Plan Area 50
            </p>
            <h1 className="mt-3 max-w-4xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Vales of the Humber Location: Countryside Drive &amp; McVean
              Drive, Brampton
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
              Set in the scenic northeast corner of Brampton along the West
              Humber River Valley, Trinity Point’s upcoming 42′, 45′ and 47′
              detached homes connect residents quickly to Gore Meadows Community
              Centre, Highway 427, Highway 407, Bolton, and Vaughan.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <a
                href={ADDRESS.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-none bg-tp-cyan px-5 py-3 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase hover:bg-tp-cyan-hover"
              >
                Open Intersection in Google Maps ↗
              </a>
              <a
                href="#location-register"
                className="inline-flex items-center gap-2 rounded-none border border-tp-coral px-5 py-3 text-xs font-bold tracking-[0.14em] text-tp-coral uppercase hover:bg-tp-coral hover:text-tp-obsidian"
              >
                Request Official Site Plan ↓
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section className="bg-tp-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <AmenityExplorer />
          </div>
        </section>

        {/* Valley Lifestyle Visual + Commute Due Diligence + Registration */}
        <section id="location-register" className="bg-white py-16 sm:py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.95fr] lg:items-start">
            <div className="space-y-6">
              <div className="overflow-hidden border border-tp-stone bg-tp-mist">
                <Image
                  src="/images/humber-valley-trails.jpg"
                  alt="Illustrative Humber River Valley trail framed by lush summer ravine trees in northeast Brampton"
                  width={1376}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>
              <p className="eyebrow text-tp-coral-deep">
                Neighbourhood Due Diligence
              </p>
              <h2 className="font-serif text-4xl font-semibold text-tp-ink">
                How to evaluate Countryside &amp; McVean before launch day.
              </h2>
              <p className="text-base leading-relaxed text-tp-muted">
                Because {PROJECT.longName} sits at the junction of Brampton,
                Caledon/Bolton, and Vaughan, buyers benefit from three municipal
                economies at once: Vaughan’s Highway 7 and 427 employment hubs,
                Brampton’s established Gore Meadows and Castlemore services, and
                Caledon’s greenbelt recreation.
              </p>
              <ul className="space-y-3 text-sm text-tp-muted">
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tp-coral" />
                  <span>
                    <strong className="text-tp-ink">
                      Test your peak-hour route:
                    </strong>{" "}
                    Drive east to Highway 50 / Highway 427 or south toward
                    Highway 407 and Bramalea GO during morning rush hours to
                    verify real door-to-door commute times.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tp-cyan" />
                  <span>
                    <strong className="text-tp-ink">
                      Confirm PDSB / DPCDSB school catchments:
                    </strong>{" "}
                    Always confirm exact assigned public and Catholic schools by
                    lot street address once Trinity Point releases the community
                    site plan.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-tp-lime" />
                  <span>
                    <strong className="text-tp-ink">
                      Compare neighbouring Peel &amp; GTA sites:
                    </strong>{" "}
                    Read our comparisons against{" "}
                    <a
                      href={RELATED_COMMUNITIES[1].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-tp-cyan-deep underline"
                    >
                      Navera at Mayfield Village
                    </a>{" "}
                    (just west on Countryside Dr) and{" "}
                    <a
                      href={RELATED_COMMUNITIES[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-tp-cyan-deep underline"
                    >
                      Orchard Park by Caivan
                    </a>{" "}
                    in South Caledon.
                  </span>
                </li>
              </ul>
            </div>

            <RegisterForm
              variant="light"
              formName="location"
              heading="Request Site Plan & Release Updates"
              subheading="Be the first to receive Trinity Point’s Vales of the Humber site plan, lot release map, and 42′–47′ pricing from Team Arora."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
