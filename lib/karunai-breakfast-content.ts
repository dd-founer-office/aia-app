import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the breakfast served to 28 residents of Annai Aravindar Karunai
 * Illam (Sreenivasanallur, Kumbakonam) on 31 December 2026, shared privately
 * with Vignesh C, who gave it. Written to him ("you"); the copy keeps the
 * programme name out (only the record's Source line names it). Same home and
 * pin as lib/karunai-illam-content.ts.
 */
export const KARUNAI_BREAKFAST_ACT_ID = "karunai-illam-breakfast-311226";
export const KARUNAI_BREAKFAST_PARTNER = "Annai Aravindar Karunai Illam";
export const KARUNAI_BREAKFAST_PLACE = "Sreenivasanallur, Kumbakonam";

const IMG = "/mock/karunai-breakfast";
// Pin dropped on Annai Aravindar Karunai Illam in Google Maps.
const LAT = 10.958894;
const LNG = 79.421826;

export const KARUNAI_BREAKFAST_HERO = {
  title: "A Warm Breakfast to\nStart Their Morning",
  description:
    "Vignesh, you gave 28 residents of Annai Aravindar Karunai Illam a warm breakfast this morning, and they blessed you and your family for it.",
  heroImageUrl: `${IMG}/p2.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Warm",
};

export const KARUNAI_BREAKFAST_SNAPSHOT: SnapshotContent = {
  dateLines: ["31 December", "Thursday"],
  locationLines: ["Sreenivasanallur", "Kumbakonam"],
  keyLine: "28 residents",
  keySub: "breakfast served",
  partnerLines: ["Annai Aravindar", "Karunai Illam"],
  icon: "food",
};

export const KARUNAI_BREAKFAST_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/blessing.mp4`,
  posterSrc: `${IMG}/blessing-poster.jpg`,
  subtitle: "Hear from the residents who shared this breakfast.",
  quote:
    "நல்ல ஆரோக்கியத்துடனும், நீண்ட ஆயுளுடனும் அவர்களும் அவர்களது குடும்பமும் வாழ வேண்டும்",
  speaker: "Residents",
  organization: KARUNAI_BREAKFAST_PARTNER,
};

const ACT_DESCRIPTION =
  "A warm breakfast of idli, sevai and sambar, served with care and shared together, because you thought of them.";
export const KARUNAI_BREAKFAST_ACT: ActContent = {
  heading: "Where Your Kindness Became Breakfast",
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

// Most recent first, inside the 7:20 - 7:40 AM window on 31 December.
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
    at: [7, 34, 12],
  },
  {
    file: "p3.jpg",
    title: "Breakfast on the Plate",
    narrative: "Idli, sevai, upma, sambar, chutney and kesari, served.",
    at: [7, 27, 40],
  },
  {
    file: "p1.jpg",
    title: "Breakfast Ready to Serve",
    narrative: "Idli, sevai, upma, kesari, sambar and chutney, ready to serve.",
    at: [7, 21, 5],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2026-12-31T0${h}:${mm}:${ss}+05:30`,
    short: `${h}:${mm} AM`,
    full: `${h}:${mm}:${ss} AM GMT+5:30`,
  };
}

export const KARUNAI_BREAKFAST_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `karunai-breakfast-evidence-${index + 1}`,
      actId: KARUNAI_BREAKFAST_ACT_ID,
      category: "annadhanam",
      mediaKind: "photo",
      photoUrl: `${IMG}/${photo.file}`,
      momentTitle: photo.title,
      narrative: photo.narrative,
      captureDate: "31 December 2026",
      captureDateIso: t.iso,
      captureTime: t.short,
      captureDateLong: "31 Dec 2026",
      captureTimeWithOffset: t.full,
      capturedBy: "AiA Operations",
      landmark: KARUNAI_BREAKFAST_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "31 December 2026",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: KARUNAI_BREAKFAST_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const KARUNAI_BREAKFAST_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Monthly Aram",
    recordId: "DD-C-00411",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: KARUNAI_BREAKFAST_PARTNER,
    recordId: "AL-AAK-00411",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "28 residents breakfast served",
    recordId: "IM-AAK-00411",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-AAK-00411",
  },
};

// Informational only: no button, no WhatsApp.
export const KARUNAI_BREAKFAST_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
