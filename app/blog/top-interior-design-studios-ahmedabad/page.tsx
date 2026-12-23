import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaqList } from "@/components/FaqList";
import { getPost, formatDate, posts } from "@/lib/posts";
import {
  SITE_URL, studio, bookVisitLink, faqJsonLd, jsonLdScript, openGraphBase, orgId, breadcrumbJsonLd, type Faq,
} from "@/lib/site";

const post = getPost("top-interior-design-studios-ahmedabad");
const path = `/blog/${post.slug}`;

export const metadata: Metadata = {
  title: { absolute: post.metaTitle },
  description: post.description,
  alternates: { canonical: path },
  openGraph: {
    ...openGraphBase,
    type: "article",
    title: post.metaTitle,
    description: post.description,
    url: path,
    publishedTime: post.published,
    modifiedTime: post.updated,
    authors: [SITE_URL],
  },
};

type Entry = {
  name: string;
  area: string;
  since: string;
  led: string;
  knownFor: string;
  bestFor: string;
  body: string;
  // The studio's own website, when it has a working one. Used in the ItemList schema.
  site?: string;
  links: { href: string; label: string }[];
};

// Facts for entries 2–10 come from each firm's own website, or from the press and directory pages linked from the
// entry when the website doesn't say. Last checked 23 December 2026. Re-open every link before updating the post.
const studios: Entry[] = [
  {
    name: studio.name,
    area: "Hathijan, south-east Ahmedabad",
    since: "2025",
    led: "Studio team, Hathijan",
    knownFor: "Interiors, curtains, blinds and custom sofas planned and made by one studio",
    bestFor: "2BHK and 3BHK flats and bungalows in east and south Ahmedabad, when you want design and soft furnishings from one place",
    body:
      "Mankrruuti Design Studio opened on 30 April 2025 near Hathijan Circle, opposite SK Cinema. It plans complete homes and single rooms in 3D, checks every layout against vastu, designs modular kitchens and wardrobes, and makes curtains, zebra and roller blinds, sofas and upholstery to measure. The fabric on the sofa and the drape at the window are chosen together, by hand, in the studio. That suits homeowners in Hathijan, Vatva, Narol, Isanpur, Ramol, Maninagar, CTM and Vastral who would otherwise deal with a designer, a curtain shop and a sofa maker separately. It is also the studio that publishes this list.",
    links: [{ href: "/interior-designer-ahmedabad", label: "Interior design for flats and bungalows with the studio" }],
  },
  {
    name: "Designers’ Circle",
    area: "Iscon Road, Ambli",
    since: "1987",
    led: "Rajesh Sheth, principal architect",
    knownFor: "Architecture, interiors and landscape",
    bestFor: "Large homes where the architecture, interiors and garden are handled by one practice",
    body:
      "Designers’ Circle lists architecture, interiors and landscape as its services, with apartment and commercial projects in its portfolio, and works from Binori B-Square 2 on Iscon Road, Ambli. Its Buildofy profile gives 1987 as the year it was established and names Rajesh Sheth as principal architect.",
    site: "https://designerscircle.co.in/",
    links: [
      { href: "https://designerscircle.co.in/", label: "designerscircle.co.in" },
      { href: "https://buildofy.com/architects-interior-design-firms-india/designers-circle-ahmedabad", label: "Profile on Buildofy" },
    ],
  },
  {
    name: "The Grid Architects",
    area: "Near Gujarat High Court",
    since: "2002",
    led: "Snehal Suthar and Bhadri Suthar, co-founders",
    knownFor: "Calm, nature-led architecture and interiors",
    bestFor: "Clients building a new home who want architecture and interiors designed together",
    body:
      "Founded in 2002 by Snehal Suthar, who trained in sustainable architecture, and interior designer Bhadri Suthar, The Grid Architects works from Ganesh Meridian, opposite the Gujarat High Court. Its awards page lists THE PLAN Awards for 2023, 2024 and 2025 and the World Architecture Festival for 2023 to 2025.",
    site: "https://www.thegrid-arch.com/",
    links: [{ href: "https://www.thegrid-arch.com/awards", label: "Awards on thegrid-arch.com" }],
  },
  {
    name: "Workshop Inc.",
    area: "Ahmedabad",
    since: "Not stated",
    led: "Varun Shah and Keta Shah, principal architects",
    knownFor: "Homes that mix contemporary and traditional Indian design; a Japandi apartment",
    bestFor: "Design-led apartments and family homes with a strong point of view",
    body:
      "Elle Decor India featured Workshop Inc.’s 5,500 sq ft family home on the outskirts of Ahmedabad, finished in Italian marble with brass detailing. The Architect’s Diary covered its 2,500 sq ft Quietude Residence, built around a Japandi palette. The practice’s own website was not loading when we checked in December 2026, so these details come from that press coverage.",
    links: [
      { href: "https://elledecor.in/ahmedabad-home-by-workshop-inc/", label: "Ahmedabad home in Elle Decor India" },
      { href: "https://thearchitectsdiary.com/this-2500-sq-ft-home-breathes-tranquility-where-every-element-whispers-and-every-space-stands-out-workshop-inc", label: "Quietude Residence in The Architect’s Diary" },
    ],
  },
  {
    name: "VPA Architects",
    area: "Gota",
    since: "1994",
    led: "Vipul Patel, founder; principals Ronak, Naiya and Jinal Patel",
    knownFor: "Residential, housing, commercial and hospitality architecture with interiors",
    bestFor: "Bungalows and new houses designed from the ground up",
    body:
      "Founded by architect Vipul Patel in 1994 and now led by principals Ronak, Naiya and Jinal Patel, VPA Architects works from a studio on Eulogia Hotel Lane in Gota. Its publications page lists ArchDaily features of several houses, including The Brick Veil House in Ahmedabad, as well as coverage in Society Interiors.",
    site: "https://vpaarchitects.in/",
    links: [
      { href: "https://vpaarchitects.in/publication", label: "Publications on vpaarchitects.in" },
      { href: "https://www.archdaily.com/1042004/the-brick-veil-house-vpa-architects", label: "The Brick Veil House on ArchDaily" },
    ],
  },
  {
    name: "Purn Interiors",
    area: "Satellite",
    since: "2014",
    led: "Saurabh Jain, founder and civil engineer",
    knownFor: "Turnkey interiors for 3BHK and 4BHK flats, bungalows, offices and hospitality",
    bestFor: "Buyers who want one team from design to handover",
    body:
      "Purn Interiors is a turnkey firm led by civil engineer Saurabh Jain, with an office at Unicus, near Shyamal Cross Road in Satellite. Its site lists 3BHK and 4BHK flats, duplexes, bungalows and villas, corporate and IT offices, and commercial work including cafés, clinics and hotels, with design, civil, electrical and carpentry handled by one team.",
    site: "https://purninteriors.com",
    links: [{ href: "https://purninteriors.com", label: "purninteriors.com" }],
  },
  {
    name: "Architects At Work",
    area: "Ambli–Bopal",
    since: "2013",
    led: "Ar. Shweta Pandya and Ar. Krishna Patel",
    knownFor: "Architecture, interiors, landscape, urban planning and turnkey execution",
    bestFor: "Homeowners in Bopal, South Bopal and Shela who want a nearby full-service firm",
    body:
      "Founded in 2013 and based at Aarohi Verve near Ambli–Bopal Cross Road, Architects At Work is led by architects Shweta Pandya and Krishna Patel. It runs projects from first drawings through turnkey execution, and also lists landscape and urban planning.",
    site: "https://www.architectsatwork.in",
    links: [{ href: "https://www.architectsatwork.in", label: "architectsatwork.in" }],
  },
  {
    name: "Amogh Designs",
    area: "Ahmedabad",
    since: "Not stated",
    led: "Pankti Shah and Shalvi Shah, founders",
    knownFor: "Residential, office, retail and hospitality interiors",
    bestFor: "Apartments and small retail spaces that need clean, functional layouts",
    body:
      "Amogh Architecture and Interior was founded by sisters Pankti Shah and Shalvi Shah. Its projects include Vaisselle, an 850 sq ft fine tableware and crockery store in Ahmedabad covered by The Architect’s Diary. We found no website for the practice; it shares its work on Instagram.",
    links: [
      { href: "https://thearchitectsdiary.com/vaisselle-art-retail-store-amogh-architecture-and-interior", label: "Vaisselle in The Architect’s Diary" },
      { href: "https://thearchitectsdiary.com/tadstories-with-ar-pankti-shah-and-shalvi-shah-amogh-designs", label: "Interview with the founders" },
    ],
  },
  {
    name: "Malvi Gajjar Architect",
    area: "Thaltej–Shilaj Road",
    since: "2000",
    led: "Malvi Gajjar",
    knownFor: "Villas, bungalows and large flats, plus cafés, restaurants and offices",
    bestFor: "Homes and small offices in west Ahmedabad (Thaltej, Shilaj, Bodakdev)",
    body:
      "Working since 2000 from Zion Prime on Thaltej–Shilaj Road, Malvi Gajjar’s practice designs architecture and interiors for villas, bungalows, 4BHK and NRI homes, as well as cafés, restaurants and corporate offices, and takes on turnkey projects.",
    site: "https://www.malvigajjar.com/",
    links: [{ href: "https://www.malvigajjar.com/", label: "malvigajjar.com" }],
  },
  {
    name: "DSSPM Architects & Interior Designers",
    area: "Iscon Cross Road, SG Highway",
    since: "Not stated",
    led: "Ar. Devang Shah, founder",
    knownFor: "Hotels, luxury homes and corporate offices",
    bestFor: "Hotels, large luxury residences and institutional projects",
    body:
      "Founded by architect Devang Shah, DSSPM describes itself as having 25 years’ experience. Its key projects include The Grand Eulogia and Eulogia Inn hotels and KP Villa in Deesa, and it works from Shivalik Shilp at Iscon Cross Road.",
    site: "https://dsspm.com/",
    links: [{ href: "https://dsspm.com/", label: "dsspm.com" }],
  },
];

const faqs: Faq[] = [
  {
    q: "Who is the best interior designer in Ahmedabad?",
    a: "There is no single best; it depends on your home, your area and your budget. For design plus curtains and sofas from one studio in east Ahmedabad, Mankrruuti Design Studio in Hathijan (which publishes this list). For a new bungalow designed with its architecture, practices such as VPA Architects, The Grid Architects or Malvi Gajjar Architect. For turnkey flat interiors, Purn Interiors or Architects At Work.",
  },
  {
    q: "How do I choose an interior designer in Ahmedabad?",
    a: "Shortlist three studios near you, look at finished homes rather than renders, ask for an itemised quote, check who manages the site day to day, and confirm whether curtains, sofas and modular furniture are made in-house or bought in.",
  },
  {
    q: "Which Ahmedabad interior designers work on hotels and offices?",
    a: "Among the studios on this list, DSSPM lists hotels such as The Grand Eulogia, Purn Interiors lists corporate and IT offices, cafés, clinics and hotels, and Malvi Gajjar Architect lists cafés, restaurants and corporate offices. Check each portfolio for projects like yours.",
  },
  {
    q: "Do Ahmedabad interior designers plan according to vastu?",
    a: "Many do. Mankrruuti Design Studio checks every layout against vastu from the first sketch and says plainly where a flat’s structure makes a compromise necessary. Ask any designer how they handle vastu before you sign.",
  },
  {
    q: "What does a turnkey interior project include?",
    a: "Turnkey means one firm handles design, materials, carpentry, electrical and civil changes, furnishing and site supervision through to handover, so you deal with a single team and a single contract.",
  },
  {
    q: "Which interior designer is near Hathijan, Vatva or Maninagar?",
    a: `Mankrruuti Design Studio is at 07, Radhe Parisar, opposite SK Cinema, near Hathijan Circle, Ahmedabad 382445, and works across ${studio.nearbyAreas.join(", ")}.`,
  },
];

const howToChoose = [
  { title: "Start close to home", body: "A studio within a short drive visits the site more often, and site visits are where quality is won or lost." },
  { title: "Look at finished rooms, not renders", body: "Ask for photos of completed homes, ideally in flats like yours, and if possible visit one." },
  { title: "Ask for an itemised quote", body: "A good quote lists every room, material and fitting, so you can compare studios line by line." },
  { title: "Find out who runs the site", body: "Ask who supervises carpenters, painters and electricians each day, and how often the designer visits." },
  { title: "Check what’s made in-house", body: "Curtains, sofas and wardrobes made by the studio itself are easier to match, fix and replace later." },
  { title: "Settle vastu early", body: "Agree how vastu will shape the layout before drawings start, not after the kitchen is ordered." },
];

export default function Page() {
  const url = `${SITE_URL}${path}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "@id": `${url}#article`,
      headline: post.title,
      description: post.description,
      image: `${SITE_URL}/og-image.jpg`,
      datePublished: post.published,
      dateModified: post.updated,
      inLanguage: "en-IN",
      author: { "@id": orgId },
      publisher: { "@id": orgId },
      mainEntityOfPage: url,
      about: { "@type": "Thing", name: "Interior design studios in Ahmedabad" },
      speakable: { "@type": "SpeakableSpecification", cssSelector: [".post__answer"] },
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "Top 10 interior design studios in Ahmedabad",
      itemListOrder: "https://schema.org/ItemListUnordered",
      numberOfItems: studios.length,
      itemListElement: studios.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${url}#studio-${i + 1}`,
        item:
          i === 0
            ? { "@id": orgId }
            : {
                "@type": "HomeAndConstructionBusiness",
                name: s.name,
                address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
                ...(s.site ? { url: s.site } : {}),
                subjectOf: s.links[0].href,
              },
      })),
    },
    breadcrumbJsonLd([{ name: "Journal", path: "/blog" }, { name: post.title, path }]),
    faqJsonLd(faqs),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(jsonLd)} />

      <article className="post">
        <header className="wrap post__head">
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li aria-current="page">Top 10 studios</li>
            </ol>
          </nav>
          <h1>{post.title}</h1>
          <p className="post__meta">
            By <Link href="/">{studio.name}</Link> · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated !== post.published && <> · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time></>}
          </p>
        </header>

        <figure className="wrap post__hero">
          <Image src={post.image.src} alt={post.image.alt} sizes="(max-width: 84rem) 100vw, 84rem" placeholder="blur" preload />
        </figure>

        <div className="wrap post__body">
          <section className="post__answer" aria-labelledby="answer-title">
            <h2 id="answer-title">The short answer</h2>
            <p>
              There is no single best interior designer in Ahmedabad: the right one depends on your home, your part of the city
              and whether you want design only or a studio that also makes your curtains and sofas. Ten worth shortlisting in
              2026 are Mankrruuti Design Studio (Hathijan, which publishes this list), Designers’ Circle, The Grid Architects,
              Workshop Inc., VPA Architects, Purn Interiors, Architects At Work, Amogh Designs, Malvi Gajjar Architect and DSSPM.
              For new bungalows, look first at the architecture-led practices; for turnkey flat interiors, Purn Interiors or
              Architects At Work; for hotels and offices, DSSPM.
            </p>
          </section>

          <p className="post__note">
            <strong>Who wrote this list.</strong> This journal is published by {studio.name}, one of the ten studios below. We
            put ourselves first and say so here. Studios 2–10 are in no particular order, none of them paid or was asked to be
            included, and every fact about them comes from their own website or from the press and directory pages linked from
            each entry.
          </p>

          <section aria-labelledby="glance-title">
            <h2 id="glance-title">The ten studios at a glance</h2>
            <div className="post__table" role="region" aria-labelledby="glance-title" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Studio</th>
                    <th scope="col">Based in</th>
                    <th scope="col">Since</th>
                    <th scope="col">Known for</th>
                    <th scope="col">Best for</th>
                  </tr>
                </thead>
                <tbody>
                  {studios.map((s, i) => (
                    <tr key={s.name}>
                      <td>{i + 1}</td>
                      <th scope="row"><a href={`#studio-${i + 1}`}>{s.name}</a></th>
                      <td>{s.area}</td>
                      <td>{s.since}</td>
                      <td>{s.knownFor}</td>
                      <td>{s.bestFor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <ol className="post__list">
            {studios.map((s, i) => (
              <li key={s.name} id={`studio-${i + 1}`} className="post__entry">
                <h2><span className="post__num">{i + 1}.</span> {s.name}</h2>
                <dl className="post__facts">
                  <div><dt>Based in</dt><dd>{s.area}</dd></div>
                  <div><dt>Since</dt><dd>{s.since}</dd></div>
                  <div><dt>Led by</dt><dd>{s.led}</dd></div>
                  <div><dt>Known for</dt><dd>{s.knownFor}</dd></div>
                  <div><dt>Best for</dt><dd>{s.bestFor}</dd></div>
                </dl>
                <p>{s.body}</p>
                <ul className="post__links">
                  {s.links.map((l) =>
                    l.href.startsWith("/") ? (
                      <li key={l.href}><Link className="link link--brass" href={l.href}>{l.label}</Link></li>
                    ) : (
                      <li key={l.href}><a className="link link--brass" href={l.href} target="_blank" rel="noopener">{l.label}</a></li>
                    ),
                  )}
                </ul>
              </li>
            ))}
          </ol>

          <section aria-labelledby="how-title">
            <h2 id="how-title">How do you choose an interior designer in Ahmedabad?</h2>
            <p>
              Choose a studio near your home that shows finished work in homes like yours, gives an itemised quote, and tells you
              exactly who runs the site. Then check what it makes itself. Six questions settle most of it:
            </p>
            <ol className="post__steps">
              {howToChoose.map((h) => (
                <li key={h.title}>
                  <h3>{h.title}</h3>
                  <p>{h.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="cost-title">
            <h2 id="cost-title">How much does interior design cost in Ahmedabad?</h2>
            <p>
              It depends on the size of the home, how much carpentry is involved and the materials you choose. A curtains-and-sofa
              refresh and a full 3BHK fit-out are different projects, and published estimates for the same flat size differ by
              several times because they cover different work. Our{" "}
              <Link href="/blog/interior-design-cost-2bhk-3bhk-ahmedabad">guide to 2BHK and 3BHK interior costs in Ahmedabad</Link>{" "}
              sets the published ranges side by side with what each includes. Ask every studio for an itemised quote after a site
              visit and compare them line by line. At {studio.name}, you can{" "}
              <a href={bookVisitLink} target="_blank" rel="noopener">book a home visit on WhatsApp</a> for an itemised quote on a
              full home, or send photos and rough room sizes for curtains and sofas. See{" "}
              <Link href="/interior-designer-ahmedabad">how the studio plans 2BHK, 3BHK and bungalow interiors</Link>.
            </p>
          </section>

          <section aria-labelledby="method-title">
            <h2 id="method-title">How we chose these studios</h2>
            <p>
              We looked for Ahmedabad studios that design homes, not only commercial space; that have a public portfolio or press
              coverage we could check; and that between them cover the city: east and south (Hathijan, Maninagar), central, and
              west (Satellite, Bopal, Ambli, Thaltej, Gota). We left out national online platforms and studios we couldn’t verify.
              Facts were first checked in October 2026 and re-checked against each studio’s own website, or the linked press where
              the website was unavailable or silent, on 23 December 2026. Claims we could no longer confirm were removed.
            </p>
          </section>
        </div>
      </article>

      <section className="faq" aria-labelledby="faq-title">
        <div className="wrap faq__grid">
          <div className="faq__head">
            <h2 id="faq-title">Questions about choosing a designer</h2>
            <p>Anything else, ask on WhatsApp and the studio will reply.</p>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="cta" aria-labelledby="cta-title">
        <div className="wrap cta__grid">
          <h2 id="cta-title">Planning a home in Ahmedabad? Visit the studio in Hathijan.</h2>
          <div className="cta__actions">
            <a className="btn btn--brass" href={bookVisitLink} target="_blank" rel="noopener">Book a home visit</a>
            <p>
              {studio.address.line1}, {studio.address.line2}, {studio.address.locality} {studio.address.postalCode} · {studio.phoneDisplay}
            </p>
          </div>
        </div>
      </section>

      <nav className="related wrap" aria-labelledby="related-title">
        <h2 id="related-title">From the studio</h2>
        <ul>
          {posts.filter((p) => p.slug !== post.slug).map((p) => (
            <li key={p.slug}><Link href={`/blog/${p.slug}`}>{p.title}</Link></li>
          ))}
          <li><Link href="/interior-designer-ahmedabad">Interior design</Link></li>
          <li><Link href="/curtains-blinds-ahmedabad">Curtains &amp; blinds</Link></li>
          <li><Link href="/custom-sofa-ahmedabad">Sofas &amp; upholstery</Link></li>
        </ul>
      </nav>
    </>
  );
}
