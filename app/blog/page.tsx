import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { posts, topics, formatDate } from "@/lib/posts";
import { getService } from "@/lib/services";
import { SITE_URL, studio, jsonLdScript, openGraphBase, orgId, breadcrumbJsonLd } from "@/lib/site";

const description =
  "Guides for Ahmedabad homeowners from Mankrruuti Design Studio: choosing an interior designer, planning and budgeting a 2BHK or 3BHK, curtains, blinds and sofas.";

export const metadata: Metadata = {
  title: "Ahmedabad Home Interior Guides",
  description,
  alternates: { canonical: "/blog" },
  openGraph: { ...openGraphBase, title: `Journal | ${studio.name}`, description, url: "/blog" },
};

export default function BlogIndex() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      "@id": `${SITE_URL}/blog#blog`,
      name: `${studio.name} Journal`,
      description,
      url: `${SITE_URL}/blog`,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: `${SITE_URL}/blog/${p.slug}`,
        datePublished: p.published,
        dateModified: p.updated,
      })),
    },
    breadcrumbJsonLd([{ name: "Journal", path: "/blog" }]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />
      <section className="wrap post__head" aria-labelledby="journal-title">
        <nav className="crumbs" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li aria-current="page">Journal</li>
          </ol>
        </nav>
        <h1 id="journal-title">Journal</h1>
        <p className="lede">
          Guides for choosing a designer, planning a flat or bungalow and furnishing it, written by the studio in Hathijan for
          homeowners in Ahmedabad.
        </p>
        <div className="journal__intro">
          <p>
            Each guide opens with a short answer and ends with the questions people ask us most. Where a guide quotes prices or
            facts about other firms, it links to where they came from, so you can check them yourself. The photographs are stock
            images used for illustration, not the studio’s projects.
          </p>
          <nav aria-label="Journal topics">
            <ul className="journal__topics">
              {topics.map((t) => (
                <li key={t.id}><a className="link link--brass" href={`#${t.id}`}>{t.title}</a></li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {topics.map((t) => {
        const group = posts.filter((p) => p.topic === t.id);
        if (group.length === 0) return null;
        const service = getService(t.serviceSlug);
        return (
          <section key={t.id} id={t.id} className="wrap journal__group" aria-labelledby={`${t.id}-title`}>
            <div className="journal__group-head">
              <h2 id={`${t.id}-title`}>{t.title}</h2>
              <p>{t.intro}</p>
              <Link className="link link--brass" href={`/${service.slug}`}>{service.h1}</Link>
            </div>
            <ul className="journal">
              {group.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="journal__card">
                    <div className="journal__img">
                      <Image src={p.image.src} alt="" fill sizes="(max-width: 48rem) 100vw, 40vw" placeholder="blur" />
                    </div>
                    <div className="journal__text">
                      <time dateTime={p.updated}>
                        {p.updated !== p.published ? `Updated ${formatDate(p.updated)}` : formatDate(p.published)}
                      </time>
                      <h3>{p.title}</h3>
                      <p>{p.description}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}
