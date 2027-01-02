import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the lunch served to 35 residents of Sudar Matruthiranudaiyor
 * Kapagam (Thirucherai, Kumbakonam) on 2 January 2027, shared privately with
 * Manoj, who gave it in remembrance of his father. The father's name is
 * deliberately not used. Written to Manoj ("you"); the copy keeps the programme
 * name out (only the record's Source line names it). Same home and pin as
 * lib/arihant-content.ts. Evidence photos are stills from today's video.
 */
export const SUDAR_MEMORIAL_ACT_ID = "sudar-memorial-020127";
export const SUDAR_MEMORIAL_PARTNER = "Sudar Matruthiranudaiyor Kapagam";
export const SUDAR_MEMORIAL_PLACE = "Thirucherai, Kumbakonam";

const IMG = "/mock/sudar-memorial";
// Pin dropped on Sudar, Thirucherai (same as the Arihant and Akshanth Raj pages).
const LAT = 10.878627;
const LNG = 79.452828;

export const SUDAR_MEMORIAL_HERO = {
  title: "In Loving Remembrance\nof Your Father",
  description:
    "Manoj, in remembrance of your father, you gave 35 residents of Sudar Matruthiranudaiyor Kapagam a warm lunch, served with love and shared together.",
  heroImageUrl: `${IMG}/p1.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Remembrance",
};

export const SUDAR_MEMORIAL_SNAPSHOT: SnapshotContent = {
  dateLines: ["2 January", "Saturday"],
  locationLines: ["Thirucherai", "Kumbakonam"],
  keyLine: "35 residents",
  keySub: "lunch served",
  partnerLines: ["Sudar Matruthiranudaiyor", "Kapagam"],
  icon: "food",
};

export const SUDAR_MEMORIAL_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/tribute.mp4`,
  posterSrc: `${IMG}/tribute-poster.jpg`,
  subtitle: "Hear from the residents who shared this lunch.",
  quote: "அன்னாரது ஆத்மா சாந்தி அடையவும், அன்னாரது ஆசீர்வாதம் மனோஜ் சரண்யா அவர்களது குடும்பத்திற்கும் பரிபூரணமாக கிடைக்கவேண்டும்",
  speaker: "Residents",
  organization: SUDAR_MEMORIAL_PARTNER,
};

const ACT_DESCRIPTION =
  "In remembrance of your father: a warm lunch, served with care and shared together by the residents.";
export const SUDAR_MEMORIAL_ACT: ActContent = {
  heading: "Where Your Remembrance Became Lunch",
  moments: [
    {
      title: "Gathered",
      image: `${IMG}/p5.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Served",
      image: `${IMG}/p4.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Shared",
      image: `${IMG}/p1.jpg`,
      description: ACT_DESCRIPTION,
      focus: "40% 50%",
    },
  ],
};

// Stills from the lunch video, most recent first, inside the 1:36 - 2:07 PM
// window on 2 January.
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  at: [number, number, number];
}[] = [
  {
    file: "p1.jpg",
    title: "Lunch Across the Hall",
    narrative: "Residents with folded hands beside their lunch plates.",
    at: [14, 4, 38],
  },
  {
    file: "p2.jpg",
    title: "A Moment of Prayer",
    narrative: "Residents folded their hands in prayer before the meal.",
    at: [13, 57, 12],
  },
  {
    file: "p3.jpg",
    title: "Lunch on the Plate",
    narrative: "Rice, curries and sides served on each plate.",
    at: [13, 50, 45],
  },
  {
    file: "p4.jpg",
    title: "Plates Laid Out",
    narrative: "Plates of lunch set out in front of the residents.",
    at: [13, 43, 21],
  },
  {
    file: "p6.jpg",
    title: "The Sudar Board",
    narrative: "The Sudar Matruthiranudaiyor Kapagam board at the hall where lunch was served.",
    at: [13, 40, 30],
  },
  {
    file: "p5.jpg",
    title: "Gathered for Lunch",
    narrative: "Residents took their places on the floor with their plates.",
    at: [13, 37, 53],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2027-01-02T${h}:${mm}:${ss}+05:30`,
    short: `${h - 12}:${mm} PM`,
    full: `${h - 12}:${mm}:${ss} PM GMT+5:30`,
  };
}

export const SUDAR_MEMORIAL_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `sudar-memorial-evidence-${index + 1}`,
      actId: SUDAR_MEMORIAL_ACT_ID,
      category: "annadhanam",
      mediaKind: "photo",
      photoUrl: `${IMG}/${photo.file}`,
      momentTitle: photo.title,
      narrative: photo.narrative,
      captureDate: "2 January 2027",
      captureDateIso: t.iso,
      captureTime: t.short,
      captureDateLong: "2 Jan 2027",
      captureTimeWithOffset: t.full,
      capturedBy: "AiA Operations",
      landmark: SUDAR_MEMORIAL_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "2 January 2027",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: SUDAR_MEMORIAL_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const SUDAR_MEMORIAL_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Ninaivin Anjali",
    recordId: "DD-C-00413",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: SUDAR_MEMORIAL_PARTNER,
    recordId: "AL-SUD-00413",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "35 residents lunch served",
    recordId: "IM-SUD-00413",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-SUD-00413",
  },
};

// Informational only: no button, no WhatsApp.
export const SUDAR_MEMORIAL_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
