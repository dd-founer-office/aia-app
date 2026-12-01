import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  VINOTHKUMAR_GUIDES_ACT,
  VINOTHKUMAR_GUIDES_ACT_ID,
  VINOTHKUMAR_GUIDES_EVIDENCE,
  VINOTHKUMAR_GUIDES_HERO,
  VINOTHKUMAR_GUIDES_IMPACT_BANNER,
  VINOTHKUMAR_GUIDES_IMPACT_RECORD,
  VINOTHKUMAR_GUIDES_PARTNER,
  VINOTHKUMAR_GUIDES_SNAPSHOT,
  VINOTHKUMAR_GUIDES_VIDEO,
} from "@/lib/exam-guides-content";

const TITLE = VINOTHKUMAR_GUIDES_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Exam guides, given | Aram in Action",
  description: VINOTHKUMAR_GUIDES_HERO.description,
  openGraph: {
    title: TITLE,
    description: VINOTHKUMAR_GUIDES_HERO.description,
    url: "/aram/vinothkumar-g2d6w4",
    type: "article",
    images: [
      { url: VINOTHKUMAR_GUIDES_HERO.heroImageUrl, width: 1400, height: 630 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: VINOTHKUMAR_GUIDES_HERO.description,
    images: [VINOTHKUMAR_GUIDES_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the exam guides were given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/exam-guides-content.ts.
export default function VinothkumarGuidesPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={VINOTHKUMAR_GUIDES_ACT_ID}
        heroImageUrl={VINOTHKUMAR_GUIDES_HERO.heroImageUrl}
        title={VINOTHKUMAR_GUIDES_HERO.title}
        description={VINOTHKUMAR_GUIDES_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={VINOTHKUMAR_GUIDES_HERO.imageObjectPosition}
        highlightWord={VINOTHKUMAR_GUIDES_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={VINOTHKUMAR_GUIDES_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={VINOTHKUMAR_GUIDES_VIDEO} />
      </div>
      <ActTheAct
        actId={VINOTHKUMAR_GUIDES_ACT_ID}
        content={VINOTHKUMAR_GUIDES_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={VINOTHKUMAR_GUIDES_PARTNER}
          evidence={VINOTHKUMAR_GUIDES_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={VINOTHKUMAR_GUIDES_IMPACT_RECORD}
        banner={VINOTHKUMAR_GUIDES_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
