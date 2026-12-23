import type { StaticImageData } from "next/image";
import diningWalnut from "@/assets/photos/dining-walnut.jpg";
import studioSketches from "@/assets/photos/studio-sketches.jpg";
import curtainsSheerDrape from "@/assets/photos/curtains-sheer-drape.jpg";
import sofaGreen from "@/assets/photos/sofa-green.jpg";
import swatchesSketches from "@/assets/photos/swatches-sketches.jpg";

// Groups on the journal index, in display order.
export const topics = [
  {
    id: "choosing",
    title: "Choosing a designer",
    intro: "Who to shortlist in Ahmedabad and what to ask before you sign.",
    serviceSlug: "interior-designer-ahmedabad",
  },
  {
    id: "planning",
    title: "Planning and budgeting a home",
    intro: "Layouts, storage, quotes and costs for 2BHK and 3BHK flats.",
    serviceSlug: "interior-designer-ahmedabad",
  },
  {
    id: "furnishing",
    title: "Curtains, blinds and sofas",
    intro: "Choosing window treatments and seating that suit the room and the Ahmedabad sun.",
    serviceSlug: "curtains-blinds-ahmedabad",
  },
] as const;

export type TopicId = (typeof topics)[number]["id"];

// Journal posts. Each post's page lives at app/blog/<slug>/page.tsx; this list feeds the
// journal index, the sitemap and llms.txt.
export type Post = {
  slug: string;
  title: string;
  metaTitle: string;
  description: string;
  published: string;
  updated: string;
  serviceSlug: string;
  topic: TopicId;
  image: { src: StaticImageData; alt: string };
};

export const posts: Post[] = [
  {
    slug: "interior-design-cost-2bhk-3bhk-ahmedabad",
    title: "Interior design cost for a 2BHK or 3BHK in Ahmedabad: what the published ranges include",
    metaTitle: "2BHK & 3BHK Interior Design Cost in Ahmedabad (2026)",
    description:
      "Published 2BHK and 3BHK interior cost ranges for Ahmedabad, side by side with what each one covers, why they differ, and how to get quotes you can compare.",
    published: "2026-12-23",
    updated: "2026-12-23",
    serviceSlug: "interior-designer-ahmedabad",
    topic: "planning",
    image: { src: swatchesSketches, alt: "Fabric swatches laid beside interior sketches on a table" },
  },
  {
    slug: "2bhk-3bhk-interior-planning-ahmedabad",
    title: "Planning 2BHK and 3BHK interiors in Ahmedabad: a room-by-room checklist",
    metaTitle: "2BHK & 3BHK Interior Planning Guide | Ahmedabad",
    description:
      "Plan your Ahmedabad flat before work starts: room layouts, storage, electrical points, material choices and the details to compare in an interior design quote.",
    published: "2026-11-07",
    updated: "2026-11-07",
    serviceSlug: "interior-designer-ahmedabad",
    topic: "planning",
    image: { src: studioSketches, alt: "Interior sketches displayed beside a sunlit window with sheer curtains" },
  },
  {
    slug: "curtains-vs-blinds-ahmedabad",
    title: "Curtains or blinds for an Ahmedabad home? A room-by-room guide",
    metaTitle: "Curtains vs Blinds for Ahmedabad Homes | Room Guide",
    description:
      "Compare curtains, sheers, zebra and roller blinds for Ahmedabad bedrooms, living rooms and studies, with advice on privacy, sunlight, measuring and cleaning.",
    published: "2026-11-07",
    updated: "2026-11-07",
    serviceSlug: "curtains-blinds-ahmedabad",
    topic: "furnishing",
    image: { src: curtainsSheerDrape, alt: "Taupe curtains layered over white sheers beside a bright window" },
  },
  {
    slug: "custom-sofa-buying-guide-ahmedabad",
    title: "Buying a custom sofa in Ahmedabad: size, comfort, fabric and delivery",
    metaTitle: "Custom Sofa Buying Guide | Ahmedabad Homes",
    description:
      "A practical custom sofa checklist for Ahmedabad homes: measure the room and delivery route, test seat comfort, compare fabrics and confirm the written specification.",
    published: "2026-11-07",
    updated: "2026-11-07",
    serviceSlug: "custom-sofa-ahmedabad",
    topic: "furnishing",
    image: { src: sofaGreen, alt: "Green upholstered sofa with patterned cushions and a wooden side table" },
  },
  {
    slug: "top-interior-design-studios-ahmedabad",
    title: "Top 10 interior design studios in Ahmedabad (2026)",
    metaTitle: "Top 10 Interior Design Studios in Ahmedabad (2026)",
    description:
      "Ten Ahmedabad interior design studios to shortlist in 2026: who runs each, where they are, what they do best, and how to choose a designer for your home.",
    published: "2026-10-24",
    updated: "2026-12-23",
    serviceSlug: "interior-designer-ahmedabad",
    topic: "choosing",
    image: { src: diningWalnut, alt: "Dining room with dark walnut panelling, a long table and a globe chandelier" },
  },
];

export function getPost(slug: string) {
  const p = posts.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown post: ${slug}`);
  return p;
}

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00+05:30`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}
