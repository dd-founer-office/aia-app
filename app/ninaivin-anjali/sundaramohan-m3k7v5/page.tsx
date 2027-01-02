import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  KARUNAI_MEMORIAL_ACT,
  KARUNAI_MEMORIAL_ACT_ID,
  KARUNAI_MEMORIAL_EVIDENCE,
  KARUNAI_MEMORIAL_HERO,
  KARUNAI_MEMORIAL_IMPACT_BANNER,
  KARUNAI_MEMORIAL_IMPACT_RECORD,
  KARUNAI_MEMORIAL_PARTNER,
  KARUNAI_MEMORIAL_SNAPSHOT,
  KARUNAI_MEMORIAL_VIDEO,
} from "@/lib/karunai-memorial-content";

const TITLE = KARUNAI_MEMORIAL_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "In loving memory of Theivathiru Sundaramohan | Aram in Action",
  description: KARUNAI_MEMORIAL_HERO.description,
  openGraph: {
    title: TITLE,
    description: KARUNAI_MEMORIAL_HERO.description,
    url: "/ninaivin-anjali/sundaramohan-m3k7v5",
    type: "article",
    images: [
      { url: KARUNAI_MEMORIAL_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: KARUNAI_MEMORIAL_HERO.description,
    images: [KARUNAI_MEMORIAL_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the breakfast was given in memory
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/karunai-memorial-content.ts.
export default function KarunaiMemorialPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={KARUNAI_MEMORIAL_ACT_ID}
        heroImageUrl={KARUNAI_MEMORIAL_HERO.heroImageUrl}
        title={KARUNAI_MEMORIAL_HERO.title}
        description={KARUNAI_MEMORIAL_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={KARUNAI_MEMORIAL_HERO.imageObjectPosition}
        highlightWord={KARUNAI_MEMORIAL_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={KARUNAI_MEMORIAL_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={KARUNAI_MEMORIAL_VIDEO} />
      </div>
      <ActTheAct
        actId={KARUNAI_MEMORIAL_ACT_ID}
        content={KARUNAI_MEMORIAL_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={KARUNAI_MEMORIAL_PARTNER}
          evidence={KARUNAI_MEMORIAL_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={KARUNAI_MEMORIAL_IMPACT_RECORD}
        banner={KARUNAI_MEMORIAL_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
