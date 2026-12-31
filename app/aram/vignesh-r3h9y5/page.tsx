import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  KARUNAI_BREAKFAST_ACT,
  KARUNAI_BREAKFAST_ACT_ID,
  KARUNAI_BREAKFAST_EVIDENCE,
  KARUNAI_BREAKFAST_HERO,
  KARUNAI_BREAKFAST_IMPACT_BANNER,
  KARUNAI_BREAKFAST_IMPACT_RECORD,
  KARUNAI_BREAKFAST_PARTNER,
  KARUNAI_BREAKFAST_SNAPSHOT,
  KARUNAI_BREAKFAST_VIDEO,
} from "@/lib/karunai-breakfast-content";

const TITLE = KARUNAI_BREAKFAST_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "A warm breakfast for 28 residents | Aram in Action",
  description: KARUNAI_BREAKFAST_HERO.description,
  openGraph: {
    title: TITLE,
    description: KARUNAI_BREAKFAST_HERO.description,
    url: "/aram/vignesh-r3h9y5",
    type: "article",
    images: [
      { url: KARUNAI_BREAKFAST_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: KARUNAI_BREAKFAST_HERO.description,
    images: [KARUNAI_BREAKFAST_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the breakfast was given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/karunai-breakfast-content.ts.
export default function KarunaiBreakfastPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={KARUNAI_BREAKFAST_ACT_ID}
        heroImageUrl={KARUNAI_BREAKFAST_HERO.heroImageUrl}
        title={KARUNAI_BREAKFAST_HERO.title}
        description={KARUNAI_BREAKFAST_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={KARUNAI_BREAKFAST_HERO.imageObjectPosition}
        highlightWord={KARUNAI_BREAKFAST_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={KARUNAI_BREAKFAST_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={KARUNAI_BREAKFAST_VIDEO} />
      </div>
      <ActTheAct
        actId={KARUNAI_BREAKFAST_ACT_ID}
        content={KARUNAI_BREAKFAST_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={KARUNAI_BREAKFAST_PARTNER}
          evidence={KARUNAI_BREAKFAST_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={KARUNAI_BREAKFAST_IMPACT_RECORD}
        banner={KARUNAI_BREAKFAST_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
