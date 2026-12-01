import type { Metadata } from "next";
import Link from "next/link";
import { FilterableBlogGrid } from "@/components/BlogGrid";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BreadcrumbSchema } from "@/components/StructuredData";
import { POSTS } from "@/lib/posts";
import { PROJECT, SITE_URL } from "@/lib/project";

export const metadata: Metadata = {
  title: "Blog & Brampton Pre-Construction Buyer Guides",
  description:
    "In-depth buyer guides for Vales of the Humber Brampton by Trinity Point: 42′, 45′ & 47′ detached checklists, Countryside & McVean location insights, and comparisons with Orchard Park Caledon, Navera, Five Oaks Oakville & Aura.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog & Buyer Guides | ${PROJECT.longName}`,
    description:
      "Read factual buyer guides and GTA community comparisons for Vales of the Humber by Trinity Point in northeast Brampton.",
    url: `${SITE_URL}/blog`,
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: SITE_URL },
          { name: "Blog & Guides", url: `${SITE_URL}/blog` },
        ]}
      />
      <SiteHeader />

      <main>
        <section className="bg-tp-charcoal py-16 text-white sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-tp-stone">
              <Link href="/" className="hover:text-tp-cyan">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white">Blog &amp; Guides</span>
            </nav>
            <p className="eyebrow text-tp-coral">
              The Vales of the Humber Journal
            </p>
            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-semibold leading-tight sm:text-6xl">
              Vales of the Humber Brampton Buyer Guides &amp; Community
              Comparisons
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85">
              Fact-checked articles covering Trinity Point’s upcoming 42′, 45′
              and 47′ detached release at Countryside &amp; McVean, northeast
              Brampton schools and transit, and direct comparisons with Orchard
              Park by Caivan, Navera at Mayfield Village, Five Oaks Oakville,
              and Aura at Lakeview Village.
            </p>
          </div>
        </section>

        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <FilterableBlogGrid posts={POSTS} />
          </div>
        </section>

        <section className="bg-tp-mist py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-5 sm:px-8">
            <RegisterForm
              variant="light"
              formName="blog"
              heading="Want Vales of the Humber Floor Plans & Pricing First?"
              subheading="Register with Team Arora to receive Trinity Point’s official Vales of the Humber brochure, 42′–47′ floor plans, and price list upon launch."
            />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
