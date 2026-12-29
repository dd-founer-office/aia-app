import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  SALEM_DINNER_ACT,
  SALEM_DINNER_ACT_ID,
  SALEM_DINNER_EVIDENCE,
  SALEM_DINNER_HERO,
  SALEM_DINNER_IMPACT_BANNER,
  SALEM_DINNER_IMPACT_RECORD,
  SALEM_DINNER_PARTNER,
  SALEM_DINNER_SNAPSHOT,
  SALEM_DINNER_VIDEO,
} from "@/lib/salem-dinner-content";

const TITLE = SALEM_DINNER_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "A warm dinner for 24 elders | Aram in Action",
  description: SALEM_DINNER_HERO.description,
  openGraph: {
    title: TITLE,
    description: SALEM_DINNER_HERO.description,
    url: "/aram/marimuthu-d4n7k2",
    type: "article",
    images: [
      { url: SALEM_DINNER_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SALEM_DINNER_HERO.description,
    images: [SALEM_DINNER_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the dinner was given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/salem-dinner-content.ts.
export default function SalemDinnerPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={SALEM_DINNER_ACT_ID}
        heroImageUrl={SALEM_DINNER_HERO.heroImageUrl}
        title={SALEM_DINNER_HERO.title}
        description={SALEM_DINNER_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={SALEM_DINNER_HERO.imageObjectPosition}
        highlightWord={SALEM_DINNER_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={SALEM_DINNER_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={SALEM_DINNER_VIDEO} />
      </div>
      <ActTheAct
        actId={SALEM_DINNER_ACT_ID}
        content={SALEM_DINNER_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={SALEM_DINNER_PARTNER}
          evidence={SALEM_DINNER_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={SALEM_DINNER_IMPACT_RECORD}
        banner={SALEM_DINNER_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
