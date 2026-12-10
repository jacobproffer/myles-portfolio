/*
  All site copy lives here. It was exported from the Sanity dataset when Sanity was removed;
  fields that were never filled in Sanity keep the site's original placeholder text.
*/

export interface Link {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  client: string;
  role: string;
  year: number;
  link?: string;
  /** A square image in /public, e.g. "/images/work/project.jpg". */
  cover?: {src: string; alt: string};
  /** CSS background used as placeholder art when there's no cover. */
  art?: string;
}

/** A run of the intro statement: plain text, styled text, or a footnote marker. */
export type IntroPart = string | {text: string; marks: ("serif" | "accent")[]} | {footnote: number};

export const site = {
  name: "Myles Kedrowski",
  role: "Art Director",
  company: "Elegant Seagulls",
  location: "Marquette, MI",
  available: true,
  availabilityText: "Available for select projects",
  email: "hello@example.com",
  socials: [
    {label: "Instagram", url: "#"},
    {label: "LinkedIn", url: "#"},
  ] satisfies Link[],
  seoDescription: "Myles Kedrowski is the Art Director of Elegant Seagulls.",
  shareImage: "/images/social.jpg",
};

export const home = {
  heroBlurb: "why does everyone call jake jacob, its weird. just call him jake. ",
  marquee: ["Art Direction", "Motion Systems", "Campaigns", "Brand Identity", "Web Design"],
  introStatement: [
    "Eu irure ad esse est officia adipisicing tempor veniam et enim aliquip. Non anim magna quis adipisicing irure sit in laborum laboris elit in nostrud cillum ad pariatur. Eu ad non quis voluptate in laboris adipisicing ut nisi ad. Aute voluptate proident eu veniam sunt elit dolore incididunt est excepteur in exercitation occaecat nisi eu. In non culpa aliqua non dolor.",
  ] as IntroPart[],
  footnotes: [
    "Dolor eiusmod occaecat id nisi sint proident aliquip pariatur ad. Lorem qui consequat consectetur exercitation reprehenderit aliqua ipsum minim cillum minim est mollit. Commodo culpa irure enim officia non enim. Commodo commodo enim ut est enim anim magna in. Lorem velit veniam eu. Tempor non eiusmod ut occaecat.",
    "Ullamco id id proident ex Lorem excepteur in esse elit. Nisi amet Lorem Lorem duis magna laborum. Aliquip incididunt amet ut sunt fugiat anim consequat aute irure magna est esse consectetur aliquip sint. Officia Lorem non dolor. Eu ipsum in ea officia irure sit sint adipisicing est incididunt ut. Minim eu qui irure adipisicing ipsum anim exercitation cillum deserunt excepteur adipisicing.",
  ],
  capabilities: ["Art Direction", "Brand Identity", "Digital Design", "Motion Systems", "Campaigns", "Type & Layout", "Creative Direction"],
  capabilitiesCaption: "Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.",
  services: ["Art Direction", "Brand Identity", "Website Design", "Motion Direction", "Campaign Concepting"],
  industries: ["Lorem", "Ipsum", "Dolor Sit", "Amet"],
  recognition: ["(3) Lorem Awards", "(5) Ipsum SOTD", "(2) Dolor Honors"],
  interests: ["Music", "Film", "Photography", "Architecture", "Lorem"],
  currently: ["Reading — Lorem Ipsum", "Listening — Dolor Sit"],
};

export const projects: Project[] = [
  { title: "Lorem Ipsum", client: "Dolor Co.", role: "Art Direction", year: 2026,
    art: "radial-gradient(circle at 30% 40%, #f2f0eb 0 18%, transparent 18.5%), repeating-linear-gradient(90deg, #0a0a0a 0 14px, #1c1c1c 14px 28px)" },
  { title: "Sit Amet", client: "Consectetur", role: "Brand Identity", year: 2025,
    art: "conic-gradient(from 90deg at 50% 50%, #ff3b00, #0a0a0a 25%, #f2f0eb 50%, #0a0a0a 75%, #ff3b00)" },
  { title: "Adipiscing", client: "Elit Studio", role: "Web Design", year: 2025,
    art: "repeating-radial-gradient(circle at 70% 70%, #f2f0eb 0 2px, #0a0a0a 2px 16px)" },
  { title: "Tempor Inc.", client: "Incididunt", role: "Creative Direction", year: 2024,
    art: "linear-gradient(135deg, #0a0a0a 0 40%, #ff3b00 40% 60%, #f2f0eb 60%)" },
  { title: "Magna Aliqua", client: "Ut Enim", role: "Campaign", year: 2024,
    art: "repeating-conic-gradient(#f2f0eb 0 25%, #0a0a0a 0 50%) 0 0 / 48px 48px" },
  { title: "Veniam", client: "Quis Nostrud", role: "Motion System", year: 2023,
    art: "radial-gradient(ellipse at 50% 120%, #ff3b00 0 30%, #0a0a0a 60%), #0a0a0a" },
];

/** ① ② ③ … for footnote numbers 1–9. */
export const circled = (n: number) => String.fromCharCode(0x2460 + n - 1);
