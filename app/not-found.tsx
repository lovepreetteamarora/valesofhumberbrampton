import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="py-24">
        <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
          <p className="eyebrow text-tp-coral-deep">404 · Page Not Found</p>
          <h1 className="mt-3 font-serif text-5xl font-semibold text-tp-ink">
            We couldn’t find that page.
          </h1>
          <p className="mt-4 text-base text-tp-muted">
            Explore Vales of the Humber Brampton by Trinity Point, our
            Countryside &amp; McVean location guide, or our pre-construction
            buyer articles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/"
              className="rounded-none bg-tp-cyan px-6 py-3 text-xs font-bold tracking-[0.14em] text-tp-obsidian uppercase hover:bg-tp-cyan-hover"
            >
              Back to Home
            </Link>
            <Link
              href="/blog"
              className="rounded-none border border-tp-stone bg-white px-6 py-3 text-xs font-bold tracking-[0.14em] text-tp-ink uppercase hover:border-tp-coral"
            >
              Read Buyer Guides
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
