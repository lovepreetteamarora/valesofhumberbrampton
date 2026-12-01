import {
  ADDRESS,
  CONTACT,
  DATES,
  FAQ,
  PROJECT,
  RELATED_COMMUNITIES,
  SITE_URL,
} from "@/lib/project";
import type { BlogPost } from "@/lib/posts";

/**
 * Rich JSON-LD structured data graph for valesofhumberbrampton.com.
 * Keeps RealEstateAgent, Builder, Place, WebSite, WebPage, and FAQPage
 * strictly synchronized with `lib/project.ts`.
 */
export function HomeStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "RealEstateAgent",
        "@id": `${SITE_URL}/#organization`,
        name: `${CONTACT.team} — ${CONTACT.brokerage}`,
        url: CONTACT.website,
        telephone: CONTACT.phone,
        email: CONTACT.email,
        areaServed: [
          { "@type": "City", name: "Brampton" },
          { "@type": "City", name: "Caledon" },
          { "@type": "City", name: "Vaughan" },
          { "@type": "City", name: "Oakville" },
          { "@type": "City", name: "Mississauga" },
        ],
        sameAs: [
          CONTACT.website,
          ...RELATED_COMMUNITIES.map((c) => c.canonicalUrl),
        ],
        description:
          "Independent real estate team providing pre-construction buyer information and VIP registration for Vales of the Humber Brampton by Trinity Point.",
      },
      {
        "@type": "Organization",
        "@id": "https://trinitypoint.com/#organization",
        name: PROJECT.builderLegal,
        url: "https://trinitypoint.com/",
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: PROJECT.longName,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-CA",
      },
      {
        "@type": "Place",
        "@id": `${SITE_URL}/#community`,
        name: PROJECT.longName,
        description: PROJECT.summary,
        url: SITE_URL,
        sameAs: [PROJECT.officialUrl],
        address: {
          "@type": "PostalAddress",
          streetAddress: ADDRESS.intersection,
          addressLocality: ADDRESS.municipality,
          addressRegion: ADDRESS.region,
          addressCountry: ADDRESS.country,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 43.7966,
          longitude: -79.6873,
        },
        image: `${SITE_URL}/images/vales-of-the-humber-hero.webp`,
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: PROJECT.seoTitle,
        description: PROJECT.summary,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#community` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        datePublished: DATES.published,
        dateModified: DATES.modified,
        inLanguage: "en-CA",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${SITE_URL}/images/vales-of-the-humber-hero.webp`,
          width: 1920,
          height: 1080,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostSchema({ post }: { post: BlogPost }) {
  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${postUrl}#article`,
        mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
        headline: post.title,
        description: post.description,
        image: `${SITE_URL}${post.image}`,
        datePublished: post.publishedAt,
        dateModified: post.modifiedAt,
        inLanguage: "en-CA",
        keywords: post.keywords.join(", "),
        author: {
          "@type": "Organization",
          name: CONTACT.team,
          url: CONTACT.website,
        },
        publisher: {
          "@type": "Organization",
          name: PROJECT.longName,
          url: SITE_URL,
        },
        about: {
          "@type": "Place",
          name: PROJECT.longName,
          address: {
            "@type": "PostalAddress",
            streetAddress: ADDRESS.intersection,
            addressLocality: ADDRESS.municipality,
            addressRegion: ADDRESS.region,
            addressCountry: ADDRESS.country,
          },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog & Guides",
            item: `${SITE_URL}/blog`,
          },
          { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
