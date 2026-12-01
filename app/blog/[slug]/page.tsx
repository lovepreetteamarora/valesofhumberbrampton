import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BlogCard } from "@/components/BlogGrid";
import { RegisterForm } from "@/components/RegisterForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BlogPostSchema } from "@/components/StructuredData";
import {
  getPostBySlug,
  POSTS,
  type PostBlock,
  type RichParagraph,
} from "@/lib/posts";
import {
  CONTACT,
  formatDate,
  PROJECT,
  RELATED_COMMUNITIES,
  SITE_URL,
} from "@/lib/project";

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      modifiedTime: post.modifiedAt,
      authors: [CONTACT.team],
      section: post.category,
      images: [
        {
          url: post.image,
          width: post.imageWidth,
          height: post.imageHeight,
          alt: post.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image],
    },
  };
}

function renderRichParagraph(content: RichParagraph) {
  if (typeof content === "string") return content;

  return content.map((span, idx) => {
    if (typeof span === "string") {
      return <span key={idx}>{span}</span>;
    }
    if (!span.href) {
      return <span key={idx}>{span.text}</span>;
    }
    if (span.external) {
      return (
        <a
          key={idx}
          href={span.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {span.text}
        </a>
      );
    }
    return (
      <Link key={idx} href={span.href}>
        {span.text}
      </Link>
    );
  });
}

function renderBlock(block: PostBlock, idx: number) {
  switch (block.type) {
    case "h2":
      return (
        <h2 key={idx} id={block.id}>
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 key={idx}>{block.text}</h3>;
    case "p":
      return <p key={idx}>{renderRichParagraph(block.content)}</p>;
    case "ul":
      return (
        <ul
          key={idx}
          className="my-5 space-y-3 pl-1 text-base leading-relaxed text-tp-muted"
        >
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-tp-coral"
              />
              <span>{renderRichParagraph(item)}</span>
            </li>
          ))}
        </ul>
      );
    case "callout":
      return (
        <aside
          key={idx}
          className="my-7 rounded-none border-l-4 border-tp-coral bg-tp-mist p-5"
        >
          <p className="eyebrow text-tp-coral-deep">{block.title}</p>
          <p className="!mt-2 !mb-0 text-sm leading-relaxed text-tp-ink">
            {block.text}
          </p>
        </aside>
      );
    case "table":
      return (
        <div
          key={idx}
          role="region"
          tabIndex={0}
          aria-labelledby={`article-table-caption-${idx}`}
          className="my-7 overflow-x-auto rounded-none border border-tp-stone bg-white"
        >
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <caption
              id={`article-table-caption-${idx}`}
              className="border-b border-tp-stone bg-tp-mist px-4 py-3 text-left text-xs font-semibold text-tp-muted"
            >
              {block.caption}
            </caption>
            <thead className="bg-tp-charcoal text-white">
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 text-xs font-bold tracking-wider uppercase"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-tp-stone">
              {block.rows.map((row, rIdx) => (
                <tr key={rIdx} className="hover:bg-tp-mist/50">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3.5 align-top ${
                        cIdx === 0 ? "font-semibold text-tp-ink" : "text-tp-muted"
                      }`}
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "image":
      return (
        <figure key={idx} className="my-8">
          <div className="overflow-hidden border border-tp-stone bg-tp-mist">
            <Image
              src={block.src}
              alt={block.alt}
              width={block.width}
              height={block.height}
              sizes="(max-width: 1024px) 100vw, 760px"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-2.5 text-xs leading-relaxed text-tp-muted">
            {block.caption}
          </figcaption>
        </figure>
      );
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const headings = post.body.filter(
    (block): block is Extract<PostBlock, { type: "h2" }> => block.type === "h2",
  );
  const relatedPosts = POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <BlogPostSchema post={post} />
      <SiteHeader />

      <main>
        {/* Article Hero */}
        <header className="bg-tp-charcoal py-14 text-white sm:py-20">
          <div className="mx-auto max-w-5xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb" className="mb-5 text-xs text-tp-stone">
              <Link href="/" className="hover:text-tp-cyan">
                Home
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <Link href="/blog" className="hover:text-tp-cyan">
                Blog &amp; Guides
              </Link>{" "}
              <span aria-hidden="true">/</span>{" "}
              <span className="text-white/80">{post.category}</span>
            </nav>

            <span className="inline-block rounded-none bg-tp-coral px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-tp-obsidian uppercase">
              {post.category}
            </span>

            <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/85 sm:text-lg">
              {post.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs text-tp-stone">
              <span>By {CONTACT.team}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>
                Published {formatDate(post.publishedAt)}
              </time>
              <span aria-hidden="true">·</span>
              <span>{post.readMinutes} min read</span>
            </div>
          </div>
        </header>

        {/* Article Body + Sticky Sidebar */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
            <article className="article-prose max-w-3xl">
              <div className="mb-8 overflow-hidden border border-tp-stone bg-tp-mist">
                <Image
                  src={post.image}
                  alt={post.imageAlt}
                  width={post.imageWidth}
                  height={post.imageHeight}
                  priority
                  sizes="(max-width: 1024px) 100vw, 760px"
                  className="h-auto w-full"
                />
              </div>

              {headings.length > 0 && (
                <nav
                  aria-label="In this guide"
                  className="mb-8 rounded-none border border-tp-stone bg-tp-mist/60 p-5"
                >
                  <p className="eyebrow text-tp-coral-deep">In this guide</p>
                  <ol className="mt-3 space-y-2 text-sm">
                    {headings.map((h) => (
                      <li key={h.id}>
                        <a
                          href={`#${h.id}`}
                          className="!font-medium !text-tp-ink !no-underline hover:!text-tp-cyan-deep hover:!underline"
                        >
                          {h.text}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {post.body.map((block, idx) => renderBlock(block, idx))}

              <p className="mt-10 border-t border-tp-stone pt-6 text-xs leading-relaxed text-tp-muted">
                Independent real estate guide prepared by {CONTACT.team} (
                {CONTACT.brokerage}) for {PROJECT.longName}. Prices, releases,
                and community specifications are set by Trinity Point
                Developments and subject to change without notice. E.&amp;O.E.
              </p>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <RegisterForm
                variant="light"
                compact
                formName="blog"
                heading="Get Vales of the Humber Plans & Pricing"
                subheading="Register with Team Arora for VIP updates when Trinity Point releases 42′, 45′ & 47′ detached homes in Brampton."
              />

              <div className="rounded-none border border-tp-stone bg-white p-5">
                <p className="eyebrow text-tp-coral-deep">
                  Explore Sister Communities
                </p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {RELATED_COMMUNITIES.map((community) => (
                    <li key={community.canonicalUrl}>
                      <a
                        href={community.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-tp-ink hover:text-tp-cyan-deep"
                      >
                        {community.name} ({community.city}) ↗
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        {/* Related Posts */}
        <section className="bg-tp-mist py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-tp-coral-deep">Continue Reading</p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-tp-ink sm:text-4xl">
                  More Vales of the Humber &amp; GTA Buyer Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-bold text-tp-cyan-deep underline underline-offset-4 hover:text-tp-coral-deep"
              >
                All articles ↗
              </Link>
            </div>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
