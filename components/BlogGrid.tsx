"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  POST_CATEGORIES,
  type BlogPost,
  type PostCategory,
} from "@/lib/posts";
import { formatDate } from "@/lib/project";

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-none border border-tp-stone bg-white shadow-sm transition-all hover:border-tp-coral hover:shadow-md">
      <Link
        href={`/blog/${post.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-tp-mist"
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute top-3 left-3 rounded-none bg-tp-coral px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-tp-obsidian uppercase">
          {post.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-3 text-xs text-tp-muted">
          <time dateTime={post.publishedAt}>
            {formatDate(post.publishedAt)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readMinutes} min read</span>
        </div>

        <h3 className="mt-3 font-serif text-2xl font-semibold leading-snug text-tp-ink transition-colors group-hover:text-tp-cyan-deep">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h3>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-tp-muted">
          {post.excerpt}
        </p>

        <Link
          href={`/blog/${post.slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.12em] text-tp-cyan-deep uppercase transition-colors group-hover:text-tp-coral-deep"
        >
          <span>Read Buyer Guide</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  );
}

export function FilterableBlogGrid({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<"All" | PostCategory>("All");

  const visiblePosts =
    selected === "All"
      ? posts
      : posts.filter((post) => post.category === selected);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter blog articles by category"
        className="mb-10 flex flex-wrap gap-2.5"
      >
        {(["All", ...POST_CATEGORIES] as const).map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`cursor-pointer rounded-none px-4 py-2 text-xs font-bold tracking-[0.1em] uppercase transition-colors ${
                active
                  ? "bg-tp-charcoal text-tp-cyan"
                  : "border border-tp-stone bg-white text-tp-ink hover:bg-tp-mist"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visiblePosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
