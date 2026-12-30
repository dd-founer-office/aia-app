import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the lunch served to 28 elders at Sevagan Muthiyor Illam
 * (Guptha Nagar, Salem) on 29 December 2026, shared privately with
 * Vinothkumar, who gave it, dedicated to his children Vetrivendhan and
 * Keerthanya. Written to him ("you"); the copy keeps the programme name out
 * (only the record's Source line names it). Same home and pin as the dinner
 * page in lib/salem-dinner-content.ts.
 */
export const SALEM_LUNCH_ACT_ID = "sevagan-lunch-vinothkumar-291226";
export const SALEM_LUNCH_PARTNER = "Sevagan Muthiyor Illam";
export const SALEM_LUNCH_PLACE = "Guptha Nagar, Salem";

const IMG = "/mock/salem-lunch";
// Pin dropped on Sevagan Muthiyor Illam in Google Maps.
const LAT = 11.665937;
const LNG = 78.140512;

export const SALEM_LUNCH_HERO = {
  title: "A Warm Lunch,\nGiven in Two Names",
  description:
    "Vinothkumar, you gave 28 elders at Sevagan Muthiyor Illam a warm lunch, dedicated to your children, Vetrivendhan and Keerthanya, and they blessed you for it.",
  heroImageUrl: `${IMG}/p1.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Names",
};

export const SALEM_LUNCH_SNAPSHOT: SnapshotContent = {
  dateLines: ["29 December", "Tuesday"],
  locationLines: ["Guptha Nagar", "Salem"],
  keyLine: "28 elders",
  keySub: "lunch served",
  partnerLines: ["Sevagan", "Muthiyor Illam"],
  icon: "food",
};

export const SALEM_LUNCH_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/lunch.mp4`,
  posterSrc: `${IMG}/lunch-poster.jpg`,
  subtitle: "Hear from the elders who shared this lunch.",
  quote: "பதினாறு செல்வங்களும் பெற்று, பல்லாண்டு வாழ வேண்டும்",
  speaker: "Elders",
  organization: SALEM_LUNCH_PARTNER,
};

const ACT_DESCRIPTION =
  "Dedicated to Vetrivendhan and Keerthanya: a warm lunch, served with care and shared at one table.";
export const SALEM_LUNCH_ACT: ActContent = {
  heading: "Where Your Kindness Became a Warm Lunch",
  moments: [
    {
      title: "Served",
      image: `${IMG}/p2.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Shared",
      image: `${IMG}/p4.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Enjoyed",
      image: `${IMG}/p3.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
  ],
};

// Most recent first, inside the 12:15 - 12:40 PM window on 29 December.
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  at: [number, number, number];
}[] = [
  {
    file: "p4.jpg",
    title: "Lunch Shared at the Table",
    narrative: "Men elders eating rice, sambar and curries together.",
    at: [12, 37, 18],
  },
  {
    file: "p2.jpg",
    title: "Enjoying the Meal",
    narrative: "Women elders at a long table, sharing their lunch.",
    at: [12, 31, 45],
  },
  {
    file: "p3.jpg",
    title: "A Full Plate for Lunch",
    narrative: "Women elders eating lunch on steel trays.",
    at: [12, 24, 6],
  },
  {
    file: "p1.jpg",
    title: "Lunch Under the Home's Banner",
    narrative: "Elders eating beneath the Sevagan Muthiyor Illam banner.",
    at: [12, 18, 52],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2026-12-29T${String(h).padStart(2, "0")}:${mm}:${ss}+05:30`,
    short: `${h}:${mm} PM`,
    full: `${h}:${mm}:${ss} PM GMT+5:30`,
  };
}

export const SALEM_LUNCH_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `sevagan-lunch-evidence-${index + 1}`,
      actId: SALEM_LUNCH_ACT_ID,
      category: "annadhanam",
      mediaKind: "photo",
      photoUrl: `${IMG}/${photo.file}`,
      momentTitle: photo.title,
      narrative: photo.narrative,
      captureDate: "29 December 2026",
      captureDateIso: t.iso,
      captureTime: t.short,
      captureDateLong: "29 Dec 2026",
      captureTimeWithOffset: t.full,
      capturedBy: "AiA Operations",
      landmark: SALEM_LUNCH_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "29 December 2026",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: SALEM_LUNCH_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const SALEM_LUNCH_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Monthly Aram",
    recordId: "DD-C-00410",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: SALEM_LUNCH_PARTNER,
    recordId: "AL-SMI-00410",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "28 elders lunch served",
    recordId: "IM-SMI-00410",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-SMI-00410",
  },
};

// Informational only: no button, no WhatsApp.
export const SALEM_LUNCH_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
