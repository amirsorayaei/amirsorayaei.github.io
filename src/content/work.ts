import { claims, deltas, type Claim, type Delta } from "./claims";

export type CaseStudyLink = {
  slug: string;
  title: string;
  /** The product's own public site. Null until a link is verified reachable. */
  url: string | null;
};

export type Engagement = {
  id: string;
  company: string;
  /** Fits inside a narrow segment of the career run. */
  shortName: string;
  /** The company's own square mark. Null when none exists. */
  mark: string | null;
  role: string;
  /** The company's public site. Null when none exists. */
  url: string | null;
  start: string;
  /** "Present" while the engagement is current. */
  end: string;
  /** Months served, counted inclusively. Drawn to true scale, never eyeballed. */
  months: number;
  /** Null where the CV shows no location for this engagement. */
  location: string | null;
  mode: "Remote" | "On-site" | null;
  /** What the company does, in plain terms. Two or three sentences, no more. */
  brief: string;
  /** The one measured change this engagement is remembered by. */
  headline: Delta;
  /** What he made here. This leads the row. */
  built: Claim[];
  /** Scale and team facts. Context for the work, never billed as his output. */
  context: Claim[];
  caseStudies: CaseStudyLink[];
};

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/**
 * A "Mon YYYY" date as a month count, so engagements can be placed on one
 * axis. "Present" is the build month: the site is static, so it is as current
 * as the last deploy.
 */
export function monthIndex(date: string): number {
  if (date === "Present") {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const [mon, year] = date.split(" ");
  const m = MONTHS.indexOf(mon);
  if (m < 0 || !year) throw new Error(`Unreadable date "${date}"`);
  return Number(year) * 12 + m;
}

/** Inclusive month count, matching how the fixed engagements are counted. */
const monthsServed = (start: string, end: string) =>
  monthIndex(end) - monthIndex(start) + 1;

export const engagements: Engagement[] = [
  {
    id: "app",
    shortName: "A.P.P",
    mark: "/marks/top-menu.png",
    company: "A.P.P Software Solutions",
    role: "Senior Full-Stack Developer",
    url: null,
    start: "Sep 2020",
    end: "Present",
    months: monthsServed("Sep 2020", "Present"),
    location: null,
    mode: null,
    brief:
      "A software consultancy with two subscription products for local businesses. Top Menu puts restaurant menus and ordering on a phone, with web panels and a desktop app for the restaurant. eCatalog did the same for product catalogues.",
    headline: deltas.topMenuLoad,
    built: [
      claims.appPromotion,
      claims.topMenuEndToEnd,
      claims.topMenuFromZero,
      claims.ecatalogArchitecture,
      claims.appTeam,
    ],
    context: [claims.topMenuCustomers, claims.topMenuVisits],
    caseStudies: [
      {
        slug: "top-menu",
        title: "A 4MB bundle and 400 restaurants",
        url: "https://topmenumarket.com",
      },
      {
        slug: "ecatalog",
        title: "Setting the architecture, then handing it over",
        url: null,
      },
    ],
  },

  {
    id: "levita",
    shortName: "Levita",
    mark: "/marks/levita.png",
    company: "Levita Health",
    role: "Senior Full-Stack Developer",
    url: "https://levitamed.com",
    start: "Dec 2025",
    end: "Aug 2026",
    months: 9,
    location: "Barcelona, serving Albania and the Balkans",
    mode: "Remote",
    brief:
      "Telemedicine for Albania. A patient picks a doctor by specialty or symptom, pays, and meets them on video inside the product. Prescriptions and lab results land back in their account afterwards.",
    headline: deltas.levitaRegistration,
    built: [
      claims.levitaOwnership,
      claims.levitaConsultation,
      claims.levitaPayments,
      claims.levitaAccess,
    ],
    context: [claims.levitaScale],
    caseStudies: [
      {
        slug: "levita-health",
        title: "Taking over a half-built telemedicine platform",
        url: "https://levitamed.com",
      },
    ],
  },
  {
    id: "roomvu",
    shortName: "Roomvu",
    mark: "/marks/roomvu.png",
    company: "Roomvu",
    role: "Senior Front-End Developer",
    url: "https://www.roomvu.com",
    start: "Sep 2023",
    end: "Dec 2025",
    months: 28,
    location: "Vancouver, Canada",
    mode: "Remote",
    brief:
      "Real-estate marketing on subscription. An agent turns a property listing into a branded video and schedules it out to their social channels without leaving the platform.",
    headline: deltas.roomvuSubscribe,
    built: [
      claims.roomvuListingVideos,
      claims.roomvuPackages,
      claims.roomvuSoleFrontend,
    ],
    context: [claims.roomvuPlatform],
    caseStudies: [
      {
        slug: "roomvu",
        title: "The page people visited and did not subscribe from",
        url: "https://www.roomvu.com",
      },
    ],
  },
  {
    id: "hoomaan",
    shortName: "Hoomaan",
    mark: null,
    company: "Hoomaan",
    role: "Front-End Developer",
    url: null,
    start: "Apr 2019",
    end: "Sep 2020",
    months: 18,
    location: "Mashhad, Iran",
    mode: "On-site",
    brief:
      "A digital agency. A new client application roughly every two months, taken from first commit through release and support.",
    headline: deltas.hoomaanSetup,
    built: [claims.hoomaanEcosystem],
    context: [],
    caseStudies: [],
  },
];

/** First month on the run and the build month, for the shared time axis. */
export const runStart = Math.min(...engagements.map((e) => monthIndex(e.start)));
export const runEnd = Math.max(...engagements.map((e) => monthIndex(e.end)));
/** Calendar span, not a sum: engagements overlap. */
export const spanMonths = runEnd - runStart + 1;
