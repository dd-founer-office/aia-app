import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  SUDAR_MEMORIAL_ACT,
  SUDAR_MEMORIAL_ACT_ID,
  SUDAR_MEMORIAL_EVIDENCE,
  SUDAR_MEMORIAL_HERO,
  SUDAR_MEMORIAL_IMPACT_BANNER,
  SUDAR_MEMORIAL_IMPACT_RECORD,
  SUDAR_MEMORIAL_PARTNER,
  SUDAR_MEMORIAL_SNAPSHOT,
  SUDAR_MEMORIAL_VIDEO,
} from "@/lib/sudar-memorial-content";

const TITLE = SUDAR_MEMORIAL_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "In loving remembrance | Aram in Action",
  description: SUDAR_MEMORIAL_HERO.description,
  openGraph: {
    title: TITLE,
    description: SUDAR_MEMORIAL_HERO.description,
    url: "/ninaivin-anjali/manojkumar-r6w2h8",
    type: "article",
    images: [
      { url: SUDAR_MEMORIAL_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SUDAR_MEMORIAL_HERO.description,
    images: [SUDAR_MEMORIAL_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the lunch was given in remembrance
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/sudar-memorial-content.ts.
export default function SudarMemorialPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={SUDAR_MEMORIAL_ACT_ID}
        heroImageUrl={SUDAR_MEMORIAL_HERO.heroImageUrl}
        title={SUDAR_MEMORIAL_HERO.title}
        description={SUDAR_MEMORIAL_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={SUDAR_MEMORIAL_HERO.imageObjectPosition}
        highlightWord={SUDAR_MEMORIAL_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={SUDAR_MEMORIAL_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={SUDAR_MEMORIAL_VIDEO} />
      </div>
      <ActTheAct
        actId={SUDAR_MEMORIAL_ACT_ID}
        content={SUDAR_MEMORIAL_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={SUDAR_MEMORIAL_PARTNER}
          evidence={SUDAR_MEMORIAL_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={SUDAR_MEMORIAL_IMPACT_RECORD}
        banner={SUDAR_MEMORIAL_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
