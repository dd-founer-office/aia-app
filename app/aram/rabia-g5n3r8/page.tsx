import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  RABIA_GUIDES_ACT,
  RABIA_GUIDES_ACT_ID,
  RABIA_GUIDES_EVIDENCE,
  RABIA_GUIDES_HERO,
  RABIA_GUIDES_IMPACT_BANNER,
  RABIA_GUIDES_IMPACT_RECORD,
  RABIA_GUIDES_PARTNER,
  RABIA_GUIDES_SNAPSHOT,
  RABIA_GUIDES_VIDEO,
} from "@/lib/exam-guides-content";

const TITLE = RABIA_GUIDES_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Exam guides, given | Aram in Action",
  description: RABIA_GUIDES_HERO.description,
  openGraph: {
    title: TITLE,
    description: RABIA_GUIDES_HERO.description,
    url: "/aram/rabia-g5n3r8",
    type: "article",
    images: [
      { url: RABIA_GUIDES_HERO.heroImageUrl, width: 1400, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: RABIA_GUIDES_HERO.description,
    images: [RABIA_GUIDES_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the exam guides were given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/exam-guides-content.ts.
export default function RabiaGuidesPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={RABIA_GUIDES_ACT_ID}
        heroImageUrl={RABIA_GUIDES_HERO.heroImageUrl}
        title={RABIA_GUIDES_HERO.title}
        description={RABIA_GUIDES_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={RABIA_GUIDES_HERO.imageObjectPosition}
        highlightWord={RABIA_GUIDES_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={RABIA_GUIDES_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={RABIA_GUIDES_VIDEO} />
      </div>
      <ActTheAct
        actId={RABIA_GUIDES_ACT_ID}
        content={RABIA_GUIDES_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={RABIA_GUIDES_PARTNER}
          evidence={RABIA_GUIDES_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={RABIA_GUIDES_IMPACT_RECORD}
        banner={RABIA_GUIDES_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
