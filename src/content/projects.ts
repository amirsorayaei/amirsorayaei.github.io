import { claims, type Claim } from "./claims";

/**
 * Work outside the employment run: an independent product and a freelance
 * engagement. Same rule as everywhere else: what he built renders from a
 * claim, never from free prose.
 */
export type Project = {
  id: string;
  name: string;
  /** Independent, freelance, and so on. Plain, no adjectives. */
  kind: string;
  /** What the product is, in one sentence. */
  brief: string;
  /** Null until a public link is verified reachable. */
  url: string | null;
  built: Claim;
  tools: string[];
};

export const projects: Project[] = [
  {
    id: "goftar",
    name: "Goftar",
    kind: "Independent project",
    brief:
      "Subtitles for Persian and English video. Upload a file, get a transcript, fix the captions, and export them.",
    url: null,
    built: claims.goftarLaunch,
    tools: ["Next.js", "Convex", "Soniox"],
  },
  {
    id: "monshi",
    name: "Monshi",
    kind: "Freelance",
    brief:
      "A CRM and reservation product for clinics, with messages from several channels landing in one inbox.",
    url: null,
    built: claims.monshiReservations,
    tools: ["React", "Next.js", "REST APIs"],
  },
];
