import Link from "next/link";
import { JournalPost, postMetadata } from "@/components/JournalPost";
import { getPost } from "@/lib/posts";
import type { Faq } from "@/lib/site";

const post = getPost("interior-design-cost-2bhk-3bhk-ahmedabad");
export const metadata = postMetadata(post);

// Every figure below is copied from the linked page, with the scope that page gives it.
// Re-open each source before changing a number; these companies revise their pages often.
type Range = { source: string; href: string; date: string; twoBhk: string; threeBhk: string; covers: string };

const ranges: Range[] = [
  {
    source: "Livspace city page",
    href: "https://www.livspace.com/in/interiors/ahmedabad",
    date: "Undated; read December 2026",
    twoBhk: "From ₹3.57 lakh",
    threeBhk: "From ₹4.23 lakh",
    covers: "Starting prices. The page’s note says they “include only modular interiors for new homes”.",
  },
  {
    source: "HomeLane cost guide",
    href: "https://www.homelane.com/design-ideas/buying-guides/unfolding-interior-design-costs-in-ahmedabad/",
    date: "18 May 2025",
    twoBhk: "₹3.4–5.8 lakh",
    threeBhk: "₹4.8–7.3 lakh",
    covers: "Described as “complete solutions” for a 2BHK, and as “covering modular kitchens and wardrobes” for a 3BHK.",
  },
  {
    source: "DesignCafe cost guide",
    href: "https://www.designcafe.com/guides/interior-design-cost-in-ahmedabad/",
    date: "18 June 2025",
    twoBhk: "₹5–7 lakh, up to ₹8–9 lakh",
    threeBhk: "₹6–8.5 lakh",
    covers: "Scope not itemised. The higher 2BHK figure is for luxury designs and premium materials; the page calls its pricing tentative.",
  },
  {
    source: "Livspace cost guide",
    href: "https://www.livspace.com/in/magazine/calculate-1bhk-2bhk-3bhk-interior-design-cost-in-ahmedabad",
    date: "25 January 2026",
    twoBhk: "₹8–12 lakh (700–1,000 sq ft)",
    threeBhk: "₹18–35 lakh (1,200–2,200 sq ft)",
    covers: "A fuller scope that lists furniture such as sofas and beds, false ceilings, electricals and painting. Excludes 18% GST.",
  },
];

const faqs: Faq[] = [
  {
    q: "How much does 2BHK interior design cost in Ahmedabad?",
    a: "Published figures from interior companies range from a starting price of about ₹3.4 lakh up to ₹12 lakh. The low end covers modular units such as a kitchen and wardrobes; the high end includes furniture, false ceilings, electrical work and painting. Compare scope before comparing prices.",
  },
  {
    q: "How much does 3BHK interior design cost in Ahmedabad?",
    a: "Published figures range from a starting price of about ₹4.2 lakh for modular interiors only, up to ₹18–35 lakh for a fuller scope with furniture, ceilings, electricals and painting in a 1,200–2,200 sq ft flat. Your quote depends on what you include and the materials you choose.",
  },
  {
    q: "Why do interior design cost estimates differ so much?",
    a: "Mostly because they price different work. Some cover only modular kitchens and wardrobes; others add loose furniture, ceilings, electrical work, painting and soft furnishings. Dates, flat sizes, material grades and whether GST is included also differ.",
  },
  {
    q: "Is GST included in interior design quotes?",
    a: "Not always. One of the cost guides we read says its figures exclude 18% GST; the others do not say. Ask every studio to show tax as a separate line so quotes can be compared.",
  },
  {
    q: "Does Mankrruuti Design Studio publish a price list?",
    a: "No. The studio visits the home, agrees the scope room by room and then shares an itemised quote with a written schedule. The ranges in this guide are other companies’ published figures, not the studio’s prices.",
  },
];

export default function Page() {
  return (
    <JournalPost
      post={post}
      faqs={faqs}
      answer="Published estimates for Ahmedabad run from a starting price of about ₹3.4 lakh for a 2BHK to ₹18–35 lakh for a larger 3BHK. They differ because they price different work: modular kitchens and wardrobes only, or a full home with furniture, ceilings, electricals and painting. Agree the scope room by room, then compare itemised quotes for that same scope."
    >
      <p className="post__note">
        <strong>About these figures.</strong> This guide is written by Mankrruuti Design Studio. The ranges below are published by
        other interior companies on their own websites, copied with the scope and date each one gives. They are not the
        studio’s prices, and the companies may change them at any time. Open the linked page before relying on a number.
      </p>

      <section aria-labelledby="ranges-title">
        <h2 id="ranges-title">Published 2BHK and 3BHK interior costs in Ahmedabad</h2>
        <p>
          In December 2026 we read four Ahmedabad cost pages from three national interior companies. Here is what each one says,
          and what its figure covers.
        </p>
        <div className="post__table" role="region" aria-labelledby="ranges-title" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">2BHK</th>
                <th scope="col">3BHK</th>
                <th scope="col">What the figure covers</th>
              </tr>
            </thead>
            <tbody>
              {ranges.map((r) => (
                <tr key={r.href}>
                  <th scope="row">
                    <a href={r.href} target="_blank" rel="noopener">{r.source}</a>
                    <br />
                    <span className="post__muted">{r.date}</span>
                  </th>
                  <td>{r.twoBhk}</td>
                  <td>{r.threeBhk}</td>
                  <td>{r.covers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Read side by side, the figures for the same flat size differ by several times. Livspace alone gives a 2BHK starting
          price of ₹3.57 lakh on its city page and ₹8–12 lakh in its cost guide, because the first covers modular interiors only
          and the second includes furniture, ceilings, electricals and painting.
        </p>
      </section>

      <section aria-labelledby="why-title">
        <h2 id="why-title">Why the same flat can cost ₹4 lakh or ₹12 lakh</h2>
        <p>
          The number of bedrooms says little about cost on its own. What moves the total is how much work is in the scope, and
          the published ranges draw that line in different places:
        </p>
        <ol className="post__steps">
          <li>
            <h3>Modular units only</h3>
            <p>
              A kitchen, bedroom wardrobes and a TV unit. This is what most “starting at” prices describe. It leaves out loose
              furniture, ceilings, lighting, painting and curtains.
            </p>
          </li>
          <li>
            <h3>Modular units plus site work</h3>
            <p>
              Add false ceilings, new electrical points and lighting, and painting. These depend on the condition of the flat and
              are hard to price before someone has visited it.
            </p>
          </li>
          <li>
            <h3>A furnished home</h3>
            <p>
              Add sofas, beds, dining furniture, curtains, blinds and decor. This is the scope behind the higher ranges, and it is
              where fabric and material choices change the total most.
            </p>
          </li>
        </ol>
        <p>
          Other things change the figure too: the carpet area rather than the BHK count, a new flat or a renovation, the grade
          of board, laminate or veneer, the hardware, and whether tax is included. Of the pages above, only the Livspace cost
          guide says whether its figures include GST (they exclude 18%).
        </p>
      </section>

      <section aria-labelledby="bhk-title">
        <h2 id="bhk-title">Where the money goes in a 2BHK and a 3BHK</h2>
        <p>
          In a 2BHK, the kitchen and two sets of wardrobes usually make up the core of the carpentry. Space is tight, so storage
          that works around the bed, the doors and the balcony matters more than extra units. A second bedroom that doubles as a
          study adds a desk and its lighting.
        </p>
        <p>
          A 3BHK adds a third wardrobe and often a larger living and dining area, so more seating, more windows to dress and more
          ceiling and lighting work. It also gives you more choice about phasing: many families finish the kitchen, the main
          bedroom and the living room first, and the third room later. Plan the whole flat before splitting the work, so the
          finishes still match. Our <Link href="/blog/2bhk-3bhk-interior-planning-ahmedabad">room-by-room planning checklist</Link>{" "}
          covers what to settle before any quote.
        </p>
      </section>

      <section aria-labelledby="compare-title">
        <h2 id="compare-title">How to get quotes you can compare</h2>
        <ol className="post__steps">
          <li>
            <h3>Write the scope first</h3>
            <p>List every room and what you want in it, and mark what you are keeping. Give the same list to every studio.</p>
          </li>
          <li>
            <h3>Ask for an itemised quote</h3>
            <p>
              Each unit with its size, the board and finish by name, the hardware, and a separate line for curtains, sofas and
              other soft furnishings.
            </p>
          </li>
          <li>
            <h3>Check the lines that are often left out</h3>
            <p>
              Electrical work, false ceilings, painting, civil changes, delivery, installation, debris disposal, design fees and
              tax. Each should be marked included or excluded.
            </p>
          </li>
          <li>
            <h3>Look at the payment terms and schedule</h3>
            <p>
              Payments should follow work completed, and the quote should come with a written schedule and a clear way to approve
              and price any change.
            </p>
          </li>
        </ol>
        <p>
          A single package total that is far below the others usually covers less work, not the same work for less money. Ask
          what it leaves out.
        </p>
      </section>

      <section aria-labelledby="studio-title">
        <h2 id="studio-title">How Mankrruuti Design Studio quotes</h2>
        <p>
          The studio in Hathijan does not publish package prices. For a full home, we visit and measure first, agree the scope
          room by room, and then share an itemised quote with a written schedule, so you can decide what to do now and what can
          wait. For curtains or a sofa on their own, WhatsApp a few photos and rough room sizes. See what an{" "}
          <Link href="/interior-designer-ahmedabad">interior design project with the studio</Link> includes, or compare{" "}
          <Link href="/blog/top-interior-design-studios-ahmedabad">ten Ahmedabad studios</Link> before you decide.
        </p>
      </section>
    </JournalPost>
  );
}
