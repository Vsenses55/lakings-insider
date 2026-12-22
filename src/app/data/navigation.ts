import { categoryPath } from "./categories";

export type NavItem = { label: string; to?: string };
export type NavSection = { label: string; items: NavItem[] };

const category = (label: string): NavItem => ({ label, to: categoryPath(label) });

export const navSections: NavSection[] = [
  {
    label: "EXPLORE",
    items: [
      category("Behind the scenes"),
      category("Off the Ice"),
      category("Looking to the future"),
      category("The Nitty Gritty"),
      category("Game Analysis"),
    ],
  },
  {
    label: "AUDIO & VIDEO",
    items: [
      { label: "LA Kings Audio Network" },
      category("All The Kings Men"),
      category("Fox & Faust"),
      category("The Reign Check"),
      category("Videos"),
    ],
  },
  {
    label: "LAKINGS.COM",
    items: [
      { label: "Home" },
      { label: "News" },
      { label: "Schedule" },
      { label: "Roster" },
      { label: "Stats" },
    ],
  },
];
