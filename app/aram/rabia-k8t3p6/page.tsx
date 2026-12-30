import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  KARUNAI_ACT,
  KARUNAI_ACT_ID,
  KARUNAI_EVIDENCE,
  KARUNAI_HERO,
  KARUNAI_IMPACT_BANNER,
  KARUNAI_IMPACT_RECORD,
  KARUNAI_PARTNER,
  KARUNAI_SNAPSHOT,
  KARUNAI_VIDEO,
} from "@/lib/karunai-illam-content";

const TITLE = KARUNAI_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Lunch and dinner for 28 residents | Aram in Action",
  description: KARUNAI_HERO.description,
  openGraph: {
    title: TITLE,
    description: KARUNAI_HERO.description,
    url: "/aram/rabia-k8t3p6",
    type: "article",
    images: [
      { url: KARUNAI_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: KARUNAI_HERO.description,
    images: [KARUNAI_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the meals were given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/karunai-illam-content.ts.
export default function KarunaiIllamPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={KARUNAI_ACT_ID}
        heroImageUrl={KARUNAI_HERO.heroImageUrl}
        title={KARUNAI_HERO.title}
        description={KARUNAI_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={KARUNAI_HERO.imageObjectPosition}
        highlightWord={KARUNAI_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={KARUNAI_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={KARUNAI_VIDEO} />
      </div>
      <ActTheAct
        actId={KARUNAI_ACT_ID}
        content={KARUNAI_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={KARUNAI_PARTNER}
          evidence={KARUNAI_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={KARUNAI_IMPACT_RECORD}
        banner={KARUNAI_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
