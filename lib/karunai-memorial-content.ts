import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the breakfast served to 28 residents of Annai Aravindar Karunai
 * Illam (Sreenivasanallur, Kumbakonam) on 2 January 2027, shared privately with
 * Karthikeyan and Preethi, who gave it in loving memory of the late
 * Sundaramohan. Written to them ("you"); the copy keeps the programme name out
 * (only the record's Source line names it). Same home and pin as
 * lib/karunai-illam-content.ts. Video shows
 * the residents' blessing as the quote.
 */
export const KARUNAI_MEMORIAL_ACT_ID = "karunai-illam-memorial-020127";
export const KARUNAI_MEMORIAL_PARTNER = "Annai Aravindar Karunai Illam";
export const KARUNAI_MEMORIAL_PLACE = "Sreenivasanallur, Kumbakonam";

const IMG = "/mock/karunai-memorial";
// Pin dropped on Annai Aravindar Karunai Illam in Google Maps.
const LAT = 10.958894;
const LNG = 79.421826;

export const KARUNAI_MEMORIAL_HERO = {
  title: "In Loving Memory of\nTheivathiru Sundaramohan",
  description:
    "Karthikeyan and Preethi, to keep the memory of Theivathiru Sundaramohan alive, you gave 28 residents of Annai Aravindar Karunai Illam a warm breakfast, served with love and remembrance.",
  heroImageUrl: `${IMG}/p2.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Memory",
};

export const KARUNAI_MEMORIAL_SNAPSHOT: SnapshotContent = {
  dateLines: ["2 January", "Saturday"],
  locationLines: ["Sreenivasanallur", "Kumbakonam"],
  keyLine: "28 residents",
  keySub: "breakfast served",
  partnerLines: ["Annai Aravindar", "Karunai Illam"],
  icon: "food",
};

export const KARUNAI_MEMORIAL_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/tribute.mp4`,
  posterSrc: `${IMG}/tribute-poster.jpg`,
  subtitle: "Hear from the residents who shared this breakfast.",
  quote: "அவர்களது குடும்பம் கை கால் சுகத்துடன், சீக்கு இல்லாமல், நலமாக வாழ வேண்டும்",
  speaker: "Residents",
  organization: KARUNAI_MEMORIAL_PARTNER,
};

const ACT_DESCRIPTION =
  "In loving memory of Theivathiru Sundaramohan: a warm breakfast of idli, pongal, sevai and kesari, served with care and shared together.";
export const KARUNAI_MEMORIAL_ACT: ActContent = {
  heading: "Where Your Remembrance Became Breakfast",
  moments: [
    {
      title: "Prepared",
      image: `${IMG}/p1.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Served",
      image: `${IMG}/p3.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Shared",
      image: `${IMG}/p2.jpg`,
      description: ACT_DESCRIPTION,
      focus: "40% 50%",
    },
  ],
};

// Most recent first, inside the 8:21 - 8:43 AM window on 2 January.
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  at: [number, number, number];
}[] = [
  {
    file: "p2.jpg",
    title: "Breakfast Across the Hall",
    narrative: "Residents eating together along both rows of cots.",
    at: [8, 38, 24],
  },
  {
    file: "p3.jpg",
    title: "Breakfast on the Plate",
    narrative: "Idli, pongal, sevai and kesari, with sambar and chutney, served.",
    at: [8, 31, 47],
  },
  {
    file: "p1.jpg",
    title: "Breakfast Ready to Serve",
    narrative: "Idli, pongal, sevai and kesari, with sambar and chutney, ready to serve.",
    at: [8, 24, 16],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2027-01-02T0${h}:${mm}:${ss}+05:30`,
    short: `${h}:${mm} AM`,
    full: `${h}:${mm}:${ss} AM GMT+5:30`,
  };
}

export const KARUNAI_MEMORIAL_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `karunai-memorial-evidence-${index + 1}`,
      actId: KARUNAI_MEMORIAL_ACT_ID,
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
      landmark: KARUNAI_MEMORIAL_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "2 January 2027",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: KARUNAI_MEMORIAL_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const KARUNAI_MEMORIAL_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Ninaivin Anjali",
    recordId: "DD-C-00412",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: KARUNAI_MEMORIAL_PARTNER,
    recordId: "AL-AAK-00412",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "28 residents breakfast served",
    recordId: "IM-AAK-00412",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-AAK-00412",
  },
};

// Informational only: no button, no WhatsApp.
export const KARUNAI_MEMORIAL_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
