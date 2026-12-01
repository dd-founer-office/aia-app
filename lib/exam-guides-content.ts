import type { EvidenceTraceItem } from "@/components/acts/living-trace/types";
import type { ContributionImpactRecordData } from "@/components/acts/ContributionImpactRecord";
import type { SnapshotContent } from "@/components/acts/ActSnapshot";
import type { ActContent } from "@/components/acts/ActTheAct";
import type { TestimonialContent } from "@/components/acts/ActTestimonial";

/**
 * Two private pages for the same act: a full school year of supplies (books,
 * notebooks, bags, uniform, footwear, stationery) for two +2 students,
 * Roshini and Inbarasu, handed over at Rainbow Public Welfare Trust,
 * Koneripatti, Rasipuram, on 17 November 2026. One page for each contributor,
 * Marimuthu and Vinothkumar (whose page is dedicated to his children
 * Vetrivendhan and Keerthanya). Both Monthly Aram contributors; the copy keeps
 * the programme name out (only the record's Source line names it). The trust's
 * location is shown as text only, with no map pin, because students appear.
 */
/**
 * Two private pages for the same act: 41 exam guides (Tamil medium, classes
 * 6, 7, 8, 9 and 11) handed to the children of Voice of Friend Trust,
 * Siruganur, Trichy, on 30 November 2026, between 6:00 and 6:30 PM (the
 * children's prayer was at about 6:10). One page each for the Monthly Aram
 * contributors Rabia (dedicated in honour of Jalsa Restaurant) and Vinothkumar
 * (dedicated to his children Vetrivendhan and Keerthanya). The notes were given by the
 * children on 23 November. The map pin is the trust's own.
 */
const PARTNER = "Voice of Friend Trust";
const PLACE = "Siruganur, Trichy";
const IMG = "/mock/guides";
// Pin dropped on Voice Trust in Google Maps (same trust as lib/voice-trust-content.ts).
const LAT = 10.846804;
const LNG = 78.699675;

const SNAPSHOT: SnapshotContent = {
  dateLines: ["30 November", "Monday"],
  locationLines: ["Voice of Friend", "Siruganur", "Trichy"],
  keyLine: "41 guides",
  keySub: "classes 6 to 11",
  partnerLines: ["Voice of Friend", "Trust"],
  icon: "education",
};

// Most recent first. The guides and parcels were photographed on 30 November
// (6:00 - 6:30 PM); the children's handwritten notes were given on 23 November
// (5:00 - 5:25 PM).
const PHOTOS: {
  file: string;
  title: string;
  narrative: string;
  day: 23 | 30;
  at: [number, number, number];
}[] = [
  {
    file: "p1.jpg",
    title: "Guides Ready for Every Class",
    narrative: "Loyola guides for classes 8 and 11, stacked and ready.",
    day: 30,
    at: [18, 6, 41],
  },
  {
    file: "p2.jpg",
    title: "Bundled and Brought In",
    narrative: "Two parcels of guides, tied and ready to hand over.",
    day: 30,
    at: [18, 3, 27],
  },
  {
    file: "p5.jpg",
    title: "A Note From Class 7",
    narrative: "A child's handwritten list for class 7-B Tamil.",
    day: 23,
    at: [17, 23, 10],
  },
  {
    file: "p4.jpg",
    title: "A Note From Class 8",
    narrative: "A child's handwritten list for class 8-B: Tamil, Social and Maths.",
    day: 23,
    at: [17, 14, 36],
  },
  {
    file: "p3.jpg",
    title: "The Children's Own List",
    narrative: "Handwritten counts for classes 9 and 6, Tamil medium.",
    day: 23,
    at: [17, 6, 48],
  },
];

function format(day: number, [h, m, sec]: [number, number, number]) {
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return {
    iso: `2026-11-${day}T${String(h).padStart(2, "0")}:${mm}:${ss}+05:30`,
    short: `${h - 12}:${mm} PM`,
    full: `${h - 12}:${mm}:${ss} PM GMT+5:30`,
  };
}

function evidence(idPrefix: string, actId: string): EvidenceTraceItem[] {
  return PHOTOS.map((photo, index) => {
    const t = format(photo.day, photo.at);
    return {
      id: `${idPrefix}-evidence-${index + 1}`,
      actId,
      category: "student",
      mediaKind: "photo",
      photoUrl: `${IMG}/${photo.file}`,
      momentTitle: photo.title,
      narrative: photo.narrative,
      captureDate: `${photo.day} November 2026`,
      captureDateIso: t.iso,
      captureTime: t.short,
      captureDateLong: `${photo.day} Nov 2026`,
      captureTimeWithOffset: t.full,
      capturedBy: "AiA Operations",
      landmark: PLACE,
      gpsLat: LAT,
      gpsLng: LNG,
      gpsAccuracyMeters: 0,
      approvedBy: "AiA Operations",
      approvedDate: `${photo.day} November 2026`,
      trust: {
        kind: "map",
        verificationStatus: "verified",
        locationLabel: PLACE,
        lat: LAT,
        lng: LNG,
      },
    };
  });
}

const VIDEO: TestimonialContent = {
  videoSrc: `${IMG}/prayer.mp4`,
  posterSrc: `${IMG}/prayer-poster.jpg`,
  subtitle: "Hear from the children who received these guides.",
  quote:
    "நீண்ட ஆயுளையும், சிறந்த எதிர்காலத்தையும், நல்ல உடல்நலத்தையும் தரவேண்டும்",
  speaker: "Children",
  organization: PARTNER,
};

function act(description: string): ActContent {
  return {
    heading: "Where Your Kindness Became Learning",
    moments: [
      {
        title: "Gathered",
        image: `${IMG}/p2.jpg`,
        description,
        focus: "50% 50%",
      },
      {
        title: "Counted",
        image: `${IMG}/p3.jpg`,
        description,
        focus: "50% 30%",
      },
      {
        title: "Received",
        image: `${IMG}/p1.jpg`,
        description,
        focus: "50% 50%",
      },
    ],
  };
}

function record(idNumber: string): ContributionImpactRecordData {
  return {
    contribution: {
      dataLabel: "Source",
      dataValue: "Monthly Aram",
      recordId: `DD-C-${idNumber}`,
    },
    allocation: {
      dataLabel: "Recipient",
      dataValue: PARTNER,
      recordId: `AL-VFT-${idNumber}`,
    },
    impact: {
      dataLabel: "Outcome",
      dataValue: "41 exam guides, classes 6 to 11",
      recordId: `IM-VFT-${idNumber}`,
    },
    verification: {
      dataLabel: "Status",
      dataValue: "Completed",
      recordId: `VR-VFT-${idNumber}`,
    },
  };
}

// Informational only: no button, no WhatsApp.
const BANNER = {
  title: "Coming soon: the story behind every step",
  subtitle: "See how and why your contribution was placed here",
};

export const RABIA_GUIDES_ACT_ID = "exam-guides-rabia-301126";
export const RABIA_GUIDES_PARTNER = PARTNER;
export const RABIA_GUIDES_HERO = {
  title: "41 Guides, and a Prayer\nfor Their Future",
  description:
    "Rabia, you gave the children of Voice of Friend Trust the guides to study for their exams, in honour of Jalsa Restaurant, and they paused to pray for you.",
  heroImageUrl: `${IMG}/hero.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Prayer",
};
export const RABIA_GUIDES_SNAPSHOT = SNAPSHOT;
export const RABIA_GUIDES_VIDEO = VIDEO;
export const RABIA_GUIDES_ACT = act(
  "Exam guides for classes 6, 7, 8, 9 and 11, given in honour of Jalsa Restaurant, because you thought of these children.",
);
export const RABIA_GUIDES_EVIDENCE = evidence("rabia-guides", RABIA_GUIDES_ACT_ID);
export const RABIA_GUIDES_IMPACT_RECORD = record("00406");
export const RABIA_GUIDES_IMPACT_BANNER = BANNER;

export const VINOTHKUMAR_GUIDES_ACT_ID = "exam-guides-vinothkumar-301126";
export const VINOTHKUMAR_GUIDES_PARTNER = PARTNER;
export const VINOTHKUMAR_GUIDES_HERO = {
  title: "Guides for Every Class,\nGiven in Two Names",
  description:
    "Vinothkumar, you gave the children of Voice of Friend Trust the guides to study for their exams, dedicated to your children, Vetrivendhan and Keerthanya.",
  heroImageUrl: `${IMG}/hero.jpg`,
  imageObjectPosition: "50% 50%",
  highlightWord: "Names",
};
export const VINOTHKUMAR_GUIDES_SNAPSHOT = SNAPSHOT;
export const VINOTHKUMAR_GUIDES_VIDEO = VIDEO;
export const VINOTHKUMAR_GUIDES_ACT = act(
  "Dedicated to Vetrivendhan and Keerthanya: exam guides for classes 6, 7, 8, 9 and 11, handed to the children of Voice of Friend Trust.",
);
export const VINOTHKUMAR_GUIDES_EVIDENCE = evidence(
  "vinothkumar-guides",
  VINOTHKUMAR_GUIDES_ACT_ID,
);
export const VINOTHKUMAR_GUIDES_IMPACT_RECORD = record("00407");
export const VINOTHKUMAR_GUIDES_IMPACT_BANNER = BANNER;
