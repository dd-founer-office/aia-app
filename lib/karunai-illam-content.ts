import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Content for the lunch and dinner served to 28 residents of Annai Aravindar
 * Karunai Illam (Sreenivasanallur, Kumbakonam) on 29 December 2026, shared
 * privately with Rabia, who gave it in honour of her sister, Rubeena Banu.
 * Written to her ("you"); the copy keeps the programme name out (only the
 * record's Source line names it). The map pin is the home's own.
 */
export const KARUNAI_ACT_ID = "karunai-illam-lunch-dinner-291226";
export const KARUNAI_PARTNER = "Annai Aravindar Karunai Illam";
export const KARUNAI_PLACE = "Sreenivasanallur, Kumbakonam";

const IMG = "/mock/karunai-illam";
// Pin dropped on Annai Aravindar Karunai Illam in Google Maps.
const LAT = 10.958894;
const LNG = 79.421826;

export const KARUNAI_HERO = {
  title: "Lunch and Dinner,\nGiven in a Sister's Name",
  description:
    "Rabia, you gave 28 residents of Annai Aravindar Karunai Illam both lunch and dinner, in honour of your sister, Rubeena Banu, and they blessed you for it.",
  heroImageUrl: `${IMG}/lunch-hall.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Sister's",
};

export const KARUNAI_SNAPSHOT: SnapshotContent = {
  dateLines: ["29 December", "Tuesday"],
  locationLines: ["Sreenivasanallur", "Kumbakonam"],
  keyLine: "28 residents",
  keySub: "lunch and dinner",
  partnerLines: ["Annai Aravindar", "Karunai Illam"],
  icon: "food",
};

export const KARUNAI_VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/blessing.mp4`,
  posterSrc: `${IMG}/blessing-poster.jpg`,
  subtitle: "Hear from the residents who shared lunch and dinner.",
  quote: "நீண்ட ஆயுள், நல்ல சுகத்துடன், சகல ஐஸ்வர்யங்களும் பெற்று வாழ வேண்டும்",
  speaker: "Residents",
  organization: KARUNAI_PARTNER,
};

const ACT_DESCRIPTION =
  "Two warm meals in one day, served with care in your sister's name, because you thought of them.";
export const KARUNAI_ACT: ActContent = {
  heading: "Where Your Kindness Became Two Meals",
  moments: [
    {
      title: "Prepared",
      image: `${IMG}/lunch-food.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
    {
      title: "Served",
      image: `${IMG}/l3.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 40%",
    },
    {
      title: "Blessed",
      image: `${IMG}/dinner-hall.jpg`,
      description: ACT_DESCRIPTION,
      focus: "50% 50%",
    },
  ],
};

// Most recent first. Lunch was 12:00 - 12:30 PM and dinner 6:45 - 7:15 PM.
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  at: [number, number, number];
}[] = [
  {
    file: "dinner-hall.jpg",
    title: "Dinner Shared Across the Hall",
    narrative: "Residents eating idli and sambar along both rows of cots.",
    at: [19, 11, 24],
  },
  {
    file: "dinner-food.jpg",
    title: "Dinner Ready to Serve",
    narrative: "Idli, upma, sambar and chutney, ready to be served.",
    at: [18, 48, 2],
  },
  {
    file: "l1.jpg",
    title: "A Full Plate for Lunch",
    narrative: "A resident with rice, vada, appalam and two curries.",
    at: [12, 25, 41],
  },
  {
    file: "l2.jpg",
    title: "Lunch, Served With Care",
    narrative: "A resident with a plate of rice, vada and dal.",
    at: [12, 21, 16],
  },
  {
    file: "l3.jpg",
    title: "Waiting to Eat",
    narrative: "A resident with a full lunch plate in front of him.",
    at: [12, 17, 39],
  },
  {
    file: "l4.jpg",
    title: "A Warm Lunch",
    narrative: "A resident seated beside her lunch.",
    at: [12, 13, 2],
  },
  {
    file: "lunch-hall.jpg",
    title: "Lunch Across the Hall",
    narrative: "Residents eating together along both rows of cots.",
    at: [12, 9, 48],
  },
  {
    file: "lunch-food.jpg",
    title: "Lunch Ready to Serve",
    narrative: "Rice, dal, vada, appalam and curries, ready to be served.",
    at: [12, 3, 15],
  },
];

function format([h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  const pm = h >= 12;
  const h12 = h > 12 ? h - 12 : h;
  return {
    iso: `2026-12-29T${String(h).padStart(2, "0")}:${mm}:${ss}+05:30`,
    short: `${h12}:${mm} ${pm ? "PM" : "AM"}`,
    full: `${h12}:${mm}:${ss} ${pm ? "PM" : "AM"} GMT+5:30`,
  };
}

export const KARUNAI_EVIDENCE: EvidenceTraceItem[] = PHOTOS.map(
  (photo, index) => {
    const t = format(photo.at);
    return {
      id: `karunai-evidence-${index + 1}`,
      actId: KARUNAI_ACT_ID,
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
      landmark: KARUNAI_PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: "29 December 2026",
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: KARUNAI_PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  },
);

// Display IDs for the record, in the same pattern as the other pages.
export const KARUNAI_IMPACT_RECORD: ContributionImpactRecordData = {
  contribution: {
    dataLabel: "Source",
    dataValue: "Monthly Aram",
    recordId: "DD-C-00409",
  },
  allocation: {
    dataLabel: "Recipient",
    dataValue: KARUNAI_PARTNER,
    recordId: "AL-AAK-00409",
  },
  impact: {
    dataLabel: "Outcome",
    dataValue: "28 residents lunch and dinner served",
    recordId: "IM-AAK-00409",
  },
  verification: {
    dataLabel: "Status",
    dataValue: "Completed",
    recordId: "VR-AAK-00409",
  },
};

// Informational only: no button, no WhatsApp.
export const KARUNAI_IMPACT_BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};
