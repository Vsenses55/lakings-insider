// Every category shares one landing template and one article template;
// only the label changes. Add a label here to give it both pages.
const LABELS = [
  "Off the Ice",
  "Behind the Scenes",
  "Looking to the Future",
  "The Nitty Gritty",
  "Game Analysis",
  "Ontario Reign",
  "All The Kings Men",
  "Fox & Faust",
  "The Reign Check",
  "Kings of the Podcast",
  "Videos",
  // Used as article labels on the homepage
  "Postgame Notes",
  "Featured Stories",
  "Game Preview",
  "Angeles Analysis",
];

export type Category = { slug: string; label: string };

export function slugify(label: string) {
  return label
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const categories: Category[] = LABELS.map((label) => ({ slug: slugify(label), label }));

export function getCategory(slug?: string) {
  return categories.find((category) => category.slug === slug);
}

export const categoryPath = (label: string) => `/category/${slugify(label)}`;
export const articlePath = (label: string) => `/article/${slugify(label)}`;
