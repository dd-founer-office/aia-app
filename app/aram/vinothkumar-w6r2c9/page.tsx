import type { Metadata } from "next";
import { ActDetailHero } from "@/components/acts/ActDetailHero";
import { ActTestimonial } from "@/components/acts/ActTestimonial";
import { ActTheAct } from "@/components/acts/ActTheAct";
import { ActEvidence } from "@/components/acts/ActEvidence";
import { ContributionImpactRecord } from "@/components/acts/ContributionImpactRecord";
import { ActReflection } from "@/components/acts/ActReflection";
import { TestimonialFadeOut } from "@/components/acts/TestimonialFadeOut";
import {
  SALEM_LUNCH_ACT,
  SALEM_LUNCH_ACT_ID,
  SALEM_LUNCH_EVIDENCE,
  SALEM_LUNCH_HERO,
  SALEM_LUNCH_IMPACT_BANNER,
  SALEM_LUNCH_IMPACT_RECORD,
  SALEM_LUNCH_PARTNER,
  SALEM_LUNCH_SNAPSHOT,
  SALEM_LUNCH_VIDEO,
} from "@/lib/salem-lunch-content";

const TITLE = SALEM_LUNCH_HERO.title.replace("\n", " ");

// A private page for one person: the address carries an id, and search
// engines are asked not to list it.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "A warm lunch for 28 elders | Aram in Action",
  description: SALEM_LUNCH_HERO.description,
  openGraph: {
    title: TITLE,
    description: SALEM_LUNCH_HERO.description,
    url: "/aram/vinothkumar-w6r2c9",
    type: "article",
    images: [
      { url: SALEM_LUNCH_HERO.heroImageUrl, width: 1400, height: 1054 },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SALEM_LUNCH_HERO.description,
    images: [SALEM_LUNCH_HERO.heroImageUrl],
  },
};

// No-sign-in page shared directly with the person the lunch was given
// for. Same composition as /share/annadhanam-for-elders, with this act's own
// content from lib/salem-lunch-content.ts.
export default function SalemLunchPage() {
  return (
    <div
      className="mx-auto flex min-h-screen w-full max-w-md flex-col gap-10 px-5 pb-16 pt-6"
      style={{ background: "#FFFFFF" }}
    >
      <ActDetailHero
        actId={SALEM_LUNCH_ACT_ID}
        heroImageUrl={SALEM_LUNCH_HERO.heroImageUrl}
        title={SALEM_LUNCH_HERO.title}
        description={SALEM_LUNCH_HERO.description}
        cause="Annadhanam"
        showEyebrow={false}
        imageObjectPosition={SALEM_LUNCH_HERO.imageObjectPosition}
        highlightWord={SALEM_LUNCH_HERO.highlightWord}
        ctaLabel="Your Aram in Action"
        snapshotContent={SALEM_LUNCH_SNAPSHOT}
      />

      <div className="-my-10">
        <ActTestimonial content={SALEM_LUNCH_VIDEO} />
      </div>
      <ActTheAct
        actId={SALEM_LUNCH_ACT_ID}
        content={SALEM_LUNCH_ACT}
      />
      <TestimonialFadeOut />

      <div className="-my-10">
        <ActEvidence
          organization={SALEM_LUNCH_PARTNER}
          evidence={SALEM_LUNCH_EVIDENCE}
        />
      </div>

      <ContributionImpactRecord
        data={SALEM_LUNCH_IMPACT_RECORD}
        banner={SALEM_LUNCH_IMPACT_BANNER}
      />

      <ActReflection />
    </div>
  );
}
