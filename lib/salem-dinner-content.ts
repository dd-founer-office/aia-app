import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the dinner served to 24 elders at Sevagan Muthiyor Illam
 * (Guptha Nagar, Salem) on 29 December 2026, shared privately with Marimuthu,
 * who gave it. Written to him ("you"); the copy keeps the programme name out
 * (only the record's Source line names it). No dedication.
 */
export const SALEM_DINNER_ACT_ID = "sevagan-dinner-291226";
export const SALEM_DINNER_PARTNER = "Sevagan Muthiyor Illam";
export const SALEM_DINNER_PLACE = "Guptha Nagar, Salem";

const IMG = "/mock/salem-dinner";
// Pin dropped on Sevagan Muthiyor Illam in Google Maps.
const LAT = 11.665937;
const LNG = 78.140512;

export const SALEM_DINNER_HERO = {
  title: "Tonight, Their Plates\nWere Full of Care",
  description:
    "You sent a warm dinner to a long table of 24 elders, and before the first bite, they folded their hands for you.",
  heroImageUrl: `${IMG}/p1.jpg`,
  imageObjectPosition: "50% 45%",
  highlightWord: "Care",
};

export const SALEM_DINNER_SNAPSHOT: SnapshotContent = {
  dateLines: ["29 December", "Tuesday"],
  locationLines: ["Guptha Nagar", "Salem"],
  keyLine: "24 elders",
  keySub: "dinner served",
  partnerLines: ["Sevagan", "Muthiyor Illam"],
  icon: "food",
};

export const SALEM_DINNER_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/dinner.mp4`,
  posterSrc: `${IMG}/dinner-poster.jpg`,
  subtitle: "Hear from the elders who shared this dinner.",
  quote: "பதினாறு செல்வங்களும் பெற்று, நோய் நொடி இன்றி பல்லாண்டு வாழ வேண்டும்",
  speaker: "Elders",
  organization: SALEM_DINNER_PARTNER,
};

const ACT_DESCRIPTION =
  "A warm dinner, served with care and shared at one table, because you thought of them.";
export const SALEM_DINNER_ACT: ActContent = {
  heading: "Where Your Kindness Became a Warm Dinner",
  moments: [
    {
      title: "Served",
      image: `${IMG}/p2.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Shared",
      image: `${IMG}/p3.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Enjoyed",
      image: `${IMG}/p4.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
  ],
};

// Most recent first, inside the 7:00 - 7:20 PM window on 29 December.
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  at: [number, number, number];
}[] = [
  {
    file: "p4.jpg",
    title: "Dinner Enjoyed Together",
    narrative: "Women elders enjoying idli and sambar at the long table.",
    at: [19, 17, 38],
  },
  {
    file: "p3.jpg",
    title: "Eating Side by Side",
    narrative: "Elders sharing dinner, each with a packet of biscuits.",
    at: [19, 13, 5],
  },
  {
    file: "p2.jpg",
    title: "A Warm Meal in Cold Weather",
    narrative: "Men elders in caps and sweaters enjoying their dinner.",
    at: [19, 9, 21],
  },
  {
    file: "p1.jpg",
    title: "First Bites",
    narrative: "Elders tucking in to idli and sambar.",
    at: [19, 5, 47],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2026-12-29T${String(h).padStart(2, "0")}:${mm}:${ss}+05:30`,
    short: `${h - 12}:${mm} PM`,
    full: `${h - 12}:${mm}:${ss} PM GMT+5:30`,
  };
}

export const SALEM_DINNER_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `sevagan-dinner-evidence-${index + 1}`,
      actId: SALEM_DINNER_ACT_ID,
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
      landmark: SALEM_DINNER_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "29 December 2026",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: SALEM_DINNER_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const SALEM_DINNER_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Monthly Aram",
    recordId: "DD-C-00408",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: SALEM_DINNER_PARTNER,
    recordId: "AL-SMI-00408",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "24 elders dinner served",
    recordId: "IM-SMI-00408",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-SMI-00408",
  },
};

// Informational only: no button, no WhatsApp.
export const SALEM_DINNER_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
