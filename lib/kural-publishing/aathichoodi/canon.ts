/**
 * Daily Aathichoodi Series — Canonical Dataset
 * ----------------------------------------------------------------------------
 * The complete, fixed 109-line Aathichoodi sequence attributed to Avvaiyar,
 * in its ORIGINAL order. This file is the single source of truth for the
 * Tamil text itself — nothing downstream (content-engine.ts, the carousel
 * renderer, the static-card mapping) may reorder, merge, paraphrase, or
 * alter tamilText. Only the editorial layer (primaryTheme and the optional
 * curated.* fields) is new material this project adds on top of the
 * classical text.
 *
 * PROVENANCE: tamilText for all 109 lines was corrected against a founder-
 * supplied reference document ("Avvaiyar_Aathichoodi_Authentic_Order.docx"),
 * which uses word-separated (non-sandhi'd) spelling throughout, grouped by
 * classical Tamil consonant class (உயிர் வருக்கம், ககர வருக்கம், etc.).
 * 47 of 109 entries were corrected to match it -- the earlier dataset
 * (sourced from https://github.com/tk120404/Aathichudi) had used the
 * traditional sandhi'd/joined spelling for most lines while a few (like
 * Episode 1) were already split, so the file was internally inconsistent;
 * it now consistently follows the reference document's spelling. One
 * correction (Episode 23) was a genuine word-level fix, not just spacing
 * -- see that entry's own comment. `verified: false` on any entry means:
 * re-check that specific line against a primary printed source before
 * treating it as final -- per the standing rule, uncertainty is flagged,
 * never silently papered over.
 *
 * FOLLOW-UP CORRECTION PASS (2026-09): that spelling pass corrected
 * tamilText but left simpleMeaning stale on four episodes where the
 * founder-supplied reference document's own English gloss differs from
 * what was already here. Fixed:
 *   - Episode 10: "Live in harmony with the ways of the world" ->
 *     "Act virtuously" (the reference document's own gloss).
 *   - Episode 16 (சனி நீராடு): "Bathe regularly (traditionally, on
 *     Saturdays)" -> "Bathe in cool, refreshing water" -- சனி here is an
 *     archaic/dialectal word for "cold," not the day of the week.
 *   - Episode 33 (காப்பது விரதம்): "Protecting living beings is itself a
 *     sacred practice" -> "Standing by a vow you've undertaken... is
 *     itself a sacred discipline" -- விரதம் as perseverance in a
 *     commitment, not animal protection.
 *   - Episode 63 (தையல் சொல் கேளேல்): "Do not act purely on your spouse's
 *     word" -> "Do not blindly trust words spoken carelessly or by the
 *     immature" -- தையல் read as a general "unformed/young person," not
 *     specifically "wife."
 * Episode 23's simpleMeaning was already corrected as part of the
 * original spelling pass and needed no further change.
 *
 * CONTENT SOURCE (2026-11 onward): the founder's Notion database
 * "Aathichoodi Daily – Carousel Content" is now the sole canonical
 * source for curated episode content (hook/tagline/understanding/
 * familyAngle/todayAction/aiaConnection/CTA/image prompt), fed in here
 * episode by episode as the founder supplies them -- explicitly
 * superseding any prior curated batch or reference document for the
 * episodes it covers, including simpleMeaning where Notion's own gloss
 * differs (see Episode 43's own comment for a live example). tamilText
 * itself is NOT touched by this -- it remains governed by the authentic-
 * order reference document above, since Notion's rows don't claim to be
 * a classical-text-accuracy source.
 *
 * primaryTheme is a new editorial tag (this project's own taxonomy, see
 * themes.ts) used only to pick which hook/scenario/action pools apply when
 * content-engine.ts composes an episode -- it carries no claim about the
 * classical text's own structure, which content-engine.ts's own docs
 * explain is NOT reordered or grouped by theme for display purposes.
 *
 * curated is an OPTIONAL hand-authored override for family_angle /
 * child_lesson / today_action / aia_connection / distant_devotion_connection
 * / recommended_cta_type -- present only on a handful of flagship episodes
 * authored with real editorial care as voice references. Every other
 * episode gets these fields COMPOSED at generation time by
 * content-engine.ts from the theme pools, which is the actual production
 * path for all 109 episodes (curated is a quality anchor/example set, not
 * a coverage requirement) -- see content-engine.ts's own doc comment for
 * why: hand-authoring bespoke prose for all 109 lines is a genuine editorial
 * project in its own right, not something to fabricate wholesale in one
 * pass, whereas a real, working, non-repetitive composition engine is
 * exactly what's needed to generate the complete series today and is
 * straightforward to refine per-episode later without a schema change.
 */

import type { ThemeId } from "./themes";
import type { CtaTypeId } from "./cta";
import type { ActionMechanismId } from "./actions";

export interface CuratedEpisodeContent {
  /** Each field below is independently optional -- an episode can curate
   *  just one (e.g. only aiaConnection, to lock in a specific line without
   *  hand-authoring the rest) while every other field still composes from
   *  the theme pools as normal. See content-engine.ts's per-field checks
   *  (curated?.familyAngle, curated?.aiaConnection, etc.) -- never a single
   *  blanket "is this episode curated at all" check, which would silently
   *  turn every OTHER unset field into undefined. */
  familyAngle?: string;
  childLesson?: string;
  todayAction?: string;
  aiaConnection?: string;
  distantDevotionConnection?: string;
  recommendedCta?: CtaTypeId;
  /** Optional hand-authored override for Slide 2 (UNDERSTAND). When
   *  omitted, understanding.ts composes it from the theme pools like every
   *  other field content-engine.ts doesn't have curated prose for. */
  understanding?: string;
  /** Optional hand-authored override for Slide 1's hook, for the rare
   *  episode where an editor wants something more specific than the
   *  theme's own generated pool (see hooks.ts). Every other episode gets
   *  its own per-theme hook automatically -- there is no more single fixed
   *  hook repeated across the series. */
  hookOverride?: string;
  /** Optional language-development category, per the Figma redesign's new
   *  3-pill selector on Slide 4 (one pill shown active/filled) and matching
   *  footnote on Slide 5, and (per the strategy-alignment review, 2026)
   *  also the Slide 3 heading text (RETHINK THIS TODAY / ASK YOUR CHILD
   *  TODAY / TRY THIS FAMILY ROUTINE -- see
   *  aathichoodi-carousel-renderer.ts). This is a hand-authored editorial
   *  classification -- there is no mechanical way to derive it from
   *  primaryTheme or any other existing field. Being classified
   *  progressively, episode by episode, as each one gets real editorial
   *  attention -- never guessed or defaulted; an episode with no value here
   *  simply falls back to the design system's original fixed Slide 3
   *  heading and omits the pill row/footnote. See LANGUAGE_CATEGORY_LABELS
   *  below for display text. */
  languageCategory?: "beliefs" | "practices" | "management";
  /** Optional override for the composed action's mechanism tag (see
   *  ActionMechanismId in actions.ts) -- a curated todayAction doesn't come
   *  from the pool, so it has no mechanism of its own unless hand-tagged
   *  here. Used only by the "repetitive actions" quality check
   *  (quality-check.ts); omitting it just means that check skips this
   *  episode rather than guessing. */
  actionMechanism?: ActionMechanismId;
  /** Optional supporting line for a curated todayAction (Slide 4's smaller
   *  muted line under the highlighted action) -- the pool's own action
   *  templates (actions.ts) often pair one, but a curated todayAction is a
   *  plain string with no `support` of its own, so this is the only way to
   *  keep that second line once an episode's action gets locked in. Omit
   *  it and the curated episode simply shows no supporting line, same as
   *  a pool action that has none. */
  todayActionSupport?: string;
  /** Optional hand-authored override for Slide 1's tagline (the muted
   *  line under the hook) and its paired CTA button label -- explicit
   *  founder direction that both must build on THIS episode's own hook
   *  (creating curiosity toward the next slide), not a generic theme-pool
   *  line. When tagline is set but ctaLabel isn't, the button falls back
   *  to "See How". When tagline is omitted, both still come from the
   *  theme pool (taglines.ts) as normal -- same per-field-independent
   *  pattern as every other curated field here. */
  tagline?: string;
  ctaLabel?: string;
  /** Optional hand-authored override for Slide 5's own CTA copy (distinct
   *  from recommendedCta above, which only locks the CTA *type* -- the
   *  copy for a given type is otherwise one fixed template shared by
   *  every episode of that type, see cta.ts's CTA_TYPES). Set this
   *  alongside recommendedCta when an episode's call to action should
   *  reference its own content specifically, not just its type's generic
   *  phrasing. */
  recommendedCtaCopy?: string;
  /** Optional hand-authored AI image-generation prompt for Slide 2's
   *  (Family Situation's) background photo -- when set, the workspace's
   *  "Copy image prompt" button uses this verbatim instead of generating
   *  one from familyAngle via family-image-prompt.ts's rotating
   *  setting/cultural-touch pools. For an episode whose source material
   *  (e.g. a batch of approved copy) already supplies its own specific
   *  prompt -- tied to a particular scene, location, and mood -- that
   *  prompt should win over the generic generated one. */
  imagePromptOverride?: string;
  /** Optional hand-authored overrides for the Instagram caption's three
   *  caption-only pieces (see caption-copy.ts/content-engine.ts) -- by
   *  default these always come from the caption-only pools (opener/
   *  closer/cta), deliberately separate writing from the slide's own
   *  hook/tagline/cta.copy. When a source (e.g. the Notion "Instagram
   *  Caption" column) already supplies its own specific opener/closer/cta
   *  for an episode, these win over the pool selection, same per-field-
   *  independent pattern as every other curated override here. Omit any
   *  one and that piece still comes from its pool as normal. */
  captionOpenerOverride?: string;
  captionCloserOverride?: string;
  captionCtaOverride?: string;
  /** Optional hand-authored override for the caption's 3 hashtags (see
   *  hashtags.ts) -- by default these are always exactly 3 (brand + theme
   *  + a rotated reach tag). When a source supplies its own specific set,
   *  this wins verbatim (not constrained to exactly 3, since an editor
   *  deliberately chose that set). */
  hashtagsOverride?: readonly string[];
}

/** Display labels for CuratedEpisodeContent.languageCategory, matching the
 *  Figma file's own copy -- except "management", corrected from the Figma
 *  file's own "Language Managenent" typo. */
export const LANGUAGE_CATEGORY_LABELS: Record<NonNullable<CuratedEpisodeContent["languageCategory"]>, string> = {
  beliefs: "Language Beliefs",
  practices: "Language Practices",
  management: "Language Management",
};

/** Slide 3's own heading text, per nFLP stream -- the strategy-alignment
 *  review (2026)'s explicit action-label requirement. Distinct from
 *  LANGUAGE_CATEGORY_LABELS above (the tag-pill row's own "Language X"
 *  copy): this is the imperative instruction shown above the question
 *  itself. An episode with no languageCategory falls back to the design
 *  system's original fixed heading (Slide3Style.sectionHeadingText,
 *  "ASK YOUR CHILD TODAY") -- see aathichoodi-carousel-renderer.ts's own
 *  call site. */
export const SLIDE3_ACTION_HEADING_LABELS: Record<NonNullable<CuratedEpisodeContent["languageCategory"]>, string> = {
  beliefs: "RETHINK THIS TODAY",
  practices: "ASK YOUR CHILD TODAY",
  management: "TRY THIS FAMILY ROUTINE",
};

export interface AathichoodiCanonEntry {
  episodeNumber: number;
  /** Canonical Tamil line. Never altered, reordered, or paraphrased. */
  tamilText: string;
  /** Concise modern English meaning (a translation of the fixed text, not
   *  new content) -- maps to the existing AathichoodiContent.meaning slot
   *  when a Static card is rendered. */
  simpleMeaning: string;
  /** Plain romanized pronunciation -- maps to the existing
   *  AathichoodiContent.easyReading slot, matching how the rest of this
   *  app already uses that field (see DEFAULT_AATHICHOODI_CONTENT in
   *  content-types.ts: "Aram Seya Virumbu" under "அறம் செய விரும்பு"). */
  transliteration: string;
  primaryTheme: ThemeId;
  verified: boolean;
  curated?: CuratedEpisodeContent;
  /** Optional syllable-level phonetic breakdown of tamilText, for Slide 2's
   *  reading board (shown as its own line directly under the Tamil line,
   *  e.g. "pa–ru vath–thē  pa–yir  sey" -- a single hyphen within a word's
   *  syllables, two spaces between words). Hand-authored per episode --
   *  this is a real phonetic segmentation call, not something mechanically
   *  derivable from tamilText/transliteration alone. When omitted (the
   *  default for most episodes until these are authored), Slide 2 falls
   *  back to the plain transliteration line it always used. */
  phoneticReading?: string;
}

export const AATHICHOODI_SOURCE_URL =
  "https://github.com/tk120404/Aathichudi";

export const AATHICHOODI_CANON: readonly AathichoodiCanonEntry[] = [
  { episodeNumber: 1, tamilText: "அறம் செய விரும்பு", simpleMeaning: "Desire to do righteous deeds.", transliteration: "Aram Seya Virumbu", primaryTheme: "character", verified: true,
    // GOLD MASTER: founder-approved benchmark for the whole series (see
    // content-engine.ts's own doc comment). Every field here was reviewed
    // and corrected in two passes -- this is the exact approved copy, not
    // a draft. Do not regenerate this episode from the pools; that would
    // replace the approved benchmark with an unreviewed composition.
    // tamilText is deliberately spelled split ("அறம் செய", not the sandhi'd
    // "அறஞ்செய" the earlier tk120404/Aathichudi source used) -- explicit
    // founder style choice that turned out to match the reference document's
    // own spelling convention (see this file's PROVENANCE comment), not a
    // typo; don't "fix" it back to the sandhi'd form.
    curated: {
      understanding: "Avvaiyar begins with a powerful idea: don't just do good when someone's watching or asking. Want to. That desire, once a child has it, becomes the root every other value in this series grows from.",
      familyAngle: "Your older child sees a sibling struggling to reach something on a high shelf. No one asked them to help. But they climb up and get it anyway. That small, unprompted choice is exactly what today's line is about.",
      childLesson: "Doing good isn't a special occasion. It's a habit you build one small choice at a time.",
      todayAction: "Tonight, before bed, ask: \"What's one good thing you did today that nobody asked you to do?\" Whatever the answer, celebrate the wanting. Not just the doing.",
      aiaConnection: "Wisdom becomes meaningful when it becomes action. That's the whole idea behind Aram in Action.",
      recommendedCta: "SAVE",
    },
  },
  // Episode 2 is deliberately NOT curated -- it composes entirely from the
  // theme pools (hooks.ts/scenarios.ts/actions.ts/voice.ts/
  // understanding.ts), same as 102 of the other 108 episodes will. This is
  // the system's own test case: proof the reusable engine produces
  // Episode-1-quality output, distinctly, without hand-authored prose.
  { episodeNumber: 2, tamilText: "ஆறுவது சினம்", simpleMeaning: "Anger is meant to cool down and pass.", transliteration: "Aaruvathu Sinam", primaryTheme: "self-control", verified: true },
  { episodeNumber: 3, tamilText: "இயல்வது கரவேல்", simpleMeaning: "Do not withhold help that is within your ability to give.", transliteration: "Iyalvathu Karavel", primaryTheme: "generosity", verified: true,
    // Founder explicitly asked to lock this episode's Slide 5 line to the
    // series' primary anchor phrase (matches AIA_CONNECTIONS[0] in
    // voice.ts) rather than let it rotate -- a deliberate editorial choice,
    // not a repeat of the bug where Episode 1's curated text silently
    // escaped anti-repetition tracking. Every other field on this episode
    // (familyAngle/todayAction/childLesson/hook/etc.) still composes live
    // from the theme pools as normal -- curated fields are independently
    // optional, see CuratedEpisodeContent's doc comment.
    curated: {
      aiaConnection: "Wisdom becomes meaningful when it becomes action. That's the whole idea behind Aram in Action.",
    },
  },
  { episodeNumber: 4, tamilText: "ஈவது விலக்கேல்", simpleMeaning: "Never stop someone else from giving.", transliteration: "Eevathu Vilakkel", primaryTheme: "generosity", verified: true,
    // Curated: uncurated, this composes from the generosity pool's "be
    // generous yourself" angle, but the actual line points the other way
    // -- never get in the way of someone ELSE giving.
    curated: {
      hookOverride: "Does your child encourage others to give, instead of getting in the way?",
      understanding: "Avvaiyar's wisdom here points the other way: don't be the reason someone else couldn't give. It isn't only about being generous yourself. It's about never standing in the way of someone else's generosity.",
      familyAngle: "A sibling wants to give away a toy or share their snack, and your child thinks it's a bad idea and says so. Encouraging them to go ahead instead of talking them out of it is exactly what this line means.",
      todayAction: "The next time someone in your family wants to give or share something today, encourage them instead of questioning it: \"That's really kind of you. Go ahead.\"",
      childLesson: "Don't just be generous yourself. Never get in the way of someone else being generous.",
    },
  },
  { episodeNumber: 5, tamilText: "உடையது விளம்பேல்", simpleMeaning: "Do not boast about what you own.", transliteration: "Udaiyathu Vilambel", primaryTheme: "character", verified: true,
    // Curated: uncurated, this composes from the character pool's "do
    // right when unseen" angle, which has nothing to do with the actual
    // line -- not boasting about possessions.
    curated: {
      hookOverride: "Does your child know that what they own doesn't need to be announced?",
      understanding: "Avvaiyar's wisdom here is simple: don't boast about what you own. True character shows in how you treat others, not in showing off what you have.",
      familyAngle: "Your child gets a new toy, gadget, or pair of shoes, and wants to show it off to everyone at school to feel important. Being proud of it quietly, without needing to make others feel like they have less, is what this line is really about.",
      todayAction: "The next time your child shows off something new today, gently ask: \"Does everyone need to know you have this, or can you just enjoy it?\"",
      childLesson: "What you own doesn't make you better than anyone. How you treat people does.",
    },
  },
  { episodeNumber: 6, tamilText: "ஊக்கமது கைவிடேல்", simpleMeaning: "Never give up your enthusiasm.", transliteration: "Ookkamathu Kaividel", primaryTheme: "responsibility", verified: true },
  { episodeNumber: 7, tamilText: "எண் எழுத்து இகழேல்", simpleMeaning: "Never look down on numbers and letters. Keep learning them.", transliteration: "Enn Ezhuthu Igazhel", primaryTheme: "education", verified: true },
  { episodeNumber: 8, tamilText: "ஏற்பது இகழ்ச்சி", simpleMeaning: "Living by begging when you're able to work is shameful.", transliteration: "Erpathu Igazhchi", primaryTheme: "responsibility", verified: true,
    // Curated per explicit founder correction: this line is specifically
    // about self-reliance and the dignity of labor -- not begging when
    // you're able to earn your own way -- not generic task-completion
    // "responsibility" (the theme it's tagged under here only for pool
    // bookkeeping; the responsibility POOL's own hook/understanding/
    // scenario/action entries are about finishing tasks properly, which
    // has nothing to do with self-reliance, so composing this episode
    // from that pool silently drifted its meaning). Every field below is
    // hand-authored so this episode never drifts again regardless of
    // what the responsibility pool itself contains.
    curated: {
      hookOverride: "Does your child know the pride of earning something themselves?",
      understanding: "Avvaiyar draws a clear line here: there's no shame in honest work, however small. The real disgrace is choosing to depend on others' charity when you're able to earn your own way. This line is about self-reliance and the dignity of labor, not about refusing to ever accept real help.",
      familyAngle: "Your child wants a new toy and asks you to just buy it. Instead of handing it over, you ask them to earn part of it. Extra chores, saved allowance, a small job around the house. Watching them work for it, instead of simply being given it, is exactly what today's line is teaching.",
      childLesson: "Earning something yourself feels different from being given it. And that difference is worth protecting.",
      todayAction: "The next time your child asks for something today, before saying yes, ask: \"What could you do to earn part of this yourself?\"",
      aiaConnection: "Self-reliance isn't coldness. It's dignity. Aram in Action is about helping people stand on their own, not just get by.",
      recommendedCta: "TRY_TODAY",
    },
  },
  { episodeNumber: 9, tamilText: "ஐயம் இட்டு உண்", simpleMeaning: "Give alms to those in need before you eat.", transliteration: "Aiyam Ittu Un", primaryTheme: "generosity", verified: true,
    curated: {
      familyAngle: "Before a family meal, there's often a moment to notice who has less. And choose to share first.",
      childLesson: "Generosity isn't what's left over. It's what you set aside on purpose, before you take your own share.",
      todayAction: "At today's meal, set aside a small portion, for a neighbor, a shelter, or anyone who needs it, before anyone eats.",
      aiaConnection: "This one line is Aram in Action's whole philosophy in four words: don't just feel for others, feed them.",
      recommendedCta: "AIA_PARTICIPATION",
    },
  },
  { episodeNumber: 10, tamilText: "ஒப்புரவு ஒழுகு", simpleMeaning: "Act virtuously.", transliteration: "Oppuravu Ozhugu", primaryTheme: "community", verified: true },
  { episodeNumber: 11, tamilText: "ஓதுவது ஒழியேல்", simpleMeaning: "Never stop studying.", transliteration: "Oathuvathu Ozhiyel", primaryTheme: "education", verified: true },
  { episodeNumber: 12, tamilText: "ஔவியம் பேசேல்", simpleMeaning: "Never speak with envy or jealousy.", transliteration: "Auviyam Pesel", primaryTheme: "speech", verified: true },
  { episodeNumber: 13, tamilText: "அஃகம் சுருக்கேல்", simpleMeaning: "Do not shortchange grain (or goods) when trading.", transliteration: "Ahkam Surukkel", primaryTheme: "honesty", verified: true },
  { episodeNumber: 14, tamilText: "கண்டொன்று சொல்லேல்", simpleMeaning: "Do not say something different from what you actually saw.", transliteration: "Kandondru Sollel", primaryTheme: "honesty", verified: true },
  { episodeNumber: 15, tamilText: "ஙப் போல் வளை", simpleMeaning: "Bend like the letter 'nga'. Stay connected to your own people.", transliteration: "Ngapol Valai", primaryTheme: "community", verified: true },
  { episodeNumber: 16, tamilText: "சனி நீராடு", simpleMeaning: "Bathe in cool, refreshing water.", transliteration: "Sani Neeradu", primaryTheme: "self-control", verified: true,
    // Curated per founder report: uncurated, this episode composed entirely
    // from the generic "self-control" pool (siblings fighting, anger,
    // screen-time standoffs) -- thematically tagged correctly but with zero
    // connection to the episode's own literal meaning (bathing in cool
    // water), reading as made-up/unrelated content bolted onto the real
    // line. Every field below is hand-authored around the actual meaning --
    // a small, concrete bodily discipline -- instead of general anger/
    // patience content, same fix pattern as episode 8's own curated block.
    curated: {
      hookOverride: "Does your child follow through on a hard morning routine, even when it's tempting to skip it?",
      understanding: "Avvaiyar's wisdom here is simple: bathe in cool, refreshing water. It's a small, concrete discipline: doing something bracing and unglamorous, on purpose, because it's good for you, not because it's easy.",
      familyAngle: "Your child would rather skip the shower and go straight to screen time this morning. Getting up and doing it anyway, without being nagged twice, is this Aathichoodi, in one ordinary morning.",
      todayAction: "Notice one small daily discipline your child follows through on without complaint today, and name it: \"I saw you do that even though you didn't feel like it.\"",
      childLesson: "Some good habits aren't fun in the moment. They're worth keeping anyway.",
    },
  },
  { episodeNumber: 17, tamilText: "ஞயம்பட உரை", simpleMeaning: "Speak so that your words bring sweetness to the listener.", transliteration: "Nyayampada Urai", primaryTheme: "speech", verified: true },
  { episodeNumber: 18, tamilText: "இடம்பட வீடு எடேல்", simpleMeaning: "Do not build a house larger than you need.", transliteration: "Idampada Veedu Edel", primaryTheme: "responsibility", verified: true,
    // Curated per founder report: uncurated, this episode pulled from the
    // generic "responsibility" pool (finishing chores, keeping promises) --
    // nothing to do with the actual line, which is about not wanting more
    // than you need. Every field below is written plainly and tied to the
    // real meaning instead, same fix pattern as episodes 8 and 16.
    curated: {
      hookOverride: "Does your child know when \"enough\" is actually enough?",
      understanding: "Avvaiyar's wisdom here is simple: don't build a house bigger than you need. It isn't only about houses. It's about not wanting more just because you can get more.",
      familyAngle: "Your child wants a bigger room, or a second toy just like the one they already have. Stopping to ask \"do I really need this?\" before asking for it is what this line is really about.",
      todayAction: "Before buying or asking for something today, ask together: \"Do we need this, or do we just want it?\"",
      childLesson: "More isn't always better. Sometimes enough is better.",
    },
  },
  { episodeNumber: 19, tamilText: "இணக்கம் அறிந்து இணங்கு", simpleMeaning: "Know a person's true character before befriending them.", transliteration: "Inakkam Arindhu Inangu", primaryTheme: "community", verified: true,
    curated: {
      hookOverride: "Does your child know how to tell who's a good friend before getting close to them?",
      understanding: "Avvaiyar's wisdom here is simple: know someone well before you get close to them. Friendship should come after you understand who someone really is, not before.",
      familyAngle: "Your child wants to be close friends with someone new, right away. Taking a little time to notice how that person actually treats others, before trusting them completely, is this Aathichoodi in real life.",
      todayAction: "Ask your child today: \"What have you noticed about how your new friend treats other people?\"",
      childLesson: "Get to know someone first. Closeness should come after you understand who they really are, not before.",
      aiaConnection: "Knowing someone's true character before trusting them is one thing. Aram in Action helps your child practice that kind of discernment, not just hear about it.",
    },
  },
  { episodeNumber: 20, tamilText: "தந்தை தாய்ப் பேண்", simpleMeaning: "Care for and protect your father and mother.", transliteration: "Thandhai Thaai Pen", primaryTheme: "family", verified: true,
    curated: {
      familyAngle: "The quiet, unglamorous work of checking in on aging parents, or simply thanking them, often gets crowded out by a busy week.",
      childLesson: "The people who cared for you when you couldn't care for yourself deserve that same care back, for as long as they need it.",
      todayAction: "Call, visit, or simply sit with a parent or grandparent today. No occasion needed.",
      aiaConnection: "Protecting family is the first circle of Aram in Action. Action starts closest to home before it reaches the world.",
      distantDevotionConnection: "For families honoring a parent who has passed, Distant Devotion offers a way to keep this care alive through remembrance.",
      recommendedCta: "DISTANT_DEVOTION",
    },
  },
  { episodeNumber: 21, tamilText: "நன்றி மறவேல்", simpleMeaning: "Never forget a kindness done to you.", transliteration: "Nandri Maravel", primaryTheme: "gratitude", verified: true,
    curated: {
      familyAngle: "A grandmother's sacrifices, a teacher's patience, a friend's help in hard times. Easy to receive, easy to forget.",
      childLesson: "Remembering who helped you isn't just politeness. It's what keeps a family and a community bound together.",
      todayAction: "Ask your child to name one person who helped them this week, and help them say thank you today.",
      aiaConnection: "Gratitude remembered becomes gratitude in action. The same spirit that drives every Aram in Action initiative.",
      recommendedCta: "PARENT_REFLECTION",
    },
  },
  { episodeNumber: 22, tamilText: "பருவத்தே பயிர் செய்", simpleMeaning: "Sow the crop in its proper season.", transliteration: "Paruvathey Payirsey", primaryTheme: "responsibility", verified: true,
    // Curated: uncurated, this composes from the responsibility pool's
    // "finish your chores properly" angle -- the actual line is about
    // TIMING (acting at the right moment), not task-completion.
    // phoneticReading: founder-supplied (Figma Slide 2 redesign).
    phoneticReading: "pa–ru vath–thē  pa–yir  sey",
    curated: {
      hookOverride: "Does your child know that the right time to act is now, not later?",
      understanding: "Avvaiyar's wisdom here uses farming: sow the crop in its proper season, not whenever it's convenient. A farmer who waits too long loses the harvest. Some things in life only work if you do them at the right time, not late.",
      familyAngle: "Your child has a school project due in two weeks and keeps putting it off, thinking there's plenty of time. By the time they start, the time that actually mattered is already gone.",
      // The trailing sentence (after the quoted question) is founder-
      // supplied (Figma Slide 4 redesign) -- splitQuotedAction's "after"
      // segment, drawn as the panel's muted supporting line.
      todayAction: "Ask your child today: \"What's one thing you've been putting off that really needs to start now, not later?\" Start with whatever they've been saying, \"I'll do it later,\" about.",
      childLesson: "Some things only work if you do them at the right time. Waiting too long can lose the chance completely.",
      // Founder-supplied (Figma Slide 5 redesign) -- a single centered
      // statement now, not the lead/trailing-clause em-dash shape most
      // other episodes' generated aiaConnection has.
      aiaConnection: "Aram in Action turns a lesson in responsibility into something your child actually lives out.",
      // Guarantees the TRY_TODAY CTA copy ("Don't just read it — try
      // today's action...") the Figma mockup shows, rather than leaving
      // it to classifyCta's own rotation/history logic.
      recommendedCta: "TRY_TODAY",
      // Founder-supplied (Figma Slide 4/5 redesign) -- the middle pill
      // ("Language Practices") is the one shown active in the Figma file
      // for this episode.
      languageCategory: "practices",
    },
  },
  // Corrected from the earlier "மன்றுபறித் துண்ணேல்" (mandru = court/
  // tribunal) to the reference document's "மண் பறித்து உண்ணேல்" (maN =
  // land/earth) -- a genuine word-level fix, not just a spacing/sandhi
  // difference like the other 46 corrections in this file. simpleMeaning
  // updated to match: this line is specifically about not seizing land
  // that isn't yours, not the broader "position/bribery" framing the old
  // (incorrect) word had implied.
  { episodeNumber: 23, tamilText: "மண் பறித்து உண்ணேல்", simpleMeaning: "Do not seize land that is not rightfully yours.", transliteration: "Man Parithu Unnel", primaryTheme: "honesty", verified: true,
    // Founder-supplied syllable-level reading (see AathichoodiCanonEntry's
    // own doc comment on this field).
    phoneticReading: "maṇ  pa–ṟi–th–thu  uṇ–ṇēl",
    curated: {
      // Only the tag-pill category is curated here -- the Figma dark-mode
      // pass for this episode's Slide 3 is matched by the generated
      // hook/understanding/action copy already, so every other field is
      // left to fall back to the generated content (per-field fallback,
      // see content-engine.ts). "Beliefs" fits this line's actual content
      // -- not taking what isn't yours is a value, not a routine practice
      // or a managed behaviour like the other two pills.
      languageCategory: "beliefs",
    },
  },
  { episodeNumber: 24, tamilText: "இயல்பு அலாதன செய்யேல்", simpleMeaning: "Do not act against good, natural conduct.", transliteration: "Iyalbu Alathana Seyyel", primaryTheme: "character", verified: true,
    curated: {
      // Only the tag-pill category is curated here, same pattern as
      // episode 23's own curated block -- every other field falls back to
      // the generated content. Per explicit founder direction: this line
      // is about holding to good, natural conduct as a value, not a
      // specific routine practice or a managed behaviour, so "beliefs"
      // fits.
      languageCategory: "beliefs",
    },
  },
  { episodeNumber: 25, tamilText: "அரவம் ஆட்டேல்", simpleMeaning: "Do not handle or provoke a snake.", transliteration: "Aravam Aattel", primaryTheme: "character", verified: true,
    // Curated: uncurated, this composes from the character pool's "do
    // right when unseen" angle -- the actual line is about not provoking
    // needless danger, a different idea entirely. languageCategory/
    // aiaConnection added under the strategy-alignment review (2026); a
    // later pass (same review cycle) also found familyAngle/todayAction
    // below were both single-clause strings with no second sentence/colon
    // and no text after the closing quote -- Slide 2/Slide 3's own muted
    // "supporting line" text has nothing to draw from in that shape (see
    // splitEditorialParagraphs/splitQuotedAction in
    // aathichoodi-carousel-renderer.ts), so neither slide was showing one.
    // Both extended with a second clause/trailing line below; the
    // original first sentence in each is unchanged.
    curated: {
      hookOverride: "Does your child know that some risks just aren't worth taking, even to show off?",
      understanding: "Avvaiyar's wisdom here is literal: don't play with a snake. It isn't really about snakes. It's about not provoking danger just to prove you're brave or because it seems exciting.",
      familyAngle: "Your child wants to try something clearly risky, climbing somewhere unsafe, teasing an unfamiliar dog, daring a friend to do something dangerous, just because it feels exciting in the moment. That urge to prove something isn't really about the risk itself. It's about being seen as brave.",
      todayAction: "The next time your child wants to try something risky today just for a thrill, ask together: \"Is this worth the risk, or just the excitement?\" Help them name the difference out loud, rather than deciding it for them.",
      childLesson: "Being brave doesn't mean taking every risk. Knowing which risks aren't worth it is its own kind of wisdom.",
      aiaConnection: "Growing up isn't only learning what to try. It's learning when to step back.",
      languageCategory: "management",
      actionMechanism: "question",
    },
  },
  { episodeNumber: 26, tamilText: "இலவம் பஞ்சில் துயில்", simpleMeaning: "Sleep on a cotton-soft bed (rest with proper care for your body).", transliteration: "Ilavam Panjil Thuyil", primaryTheme: "self-control", verified: true,
    // Curated: uncurated, this composes from the self-control pool's
    // anger/screen-time angle -- the actual line is about bodily
    // self-care through proper rest, same drift pattern as episode 16.
    // languageCategory/aiaConnection added under the strategy-alignment
    // review (2026); a later pass (same review cycle) also found
    // todayAction below had nothing after its closing quote, so Slide 3's
    // muted supporting line had nothing to draw from -- see episode 25's
    // own comment for why.
    curated: {
      hookOverride: "Does your child take rest as seriously as they take play?",
      understanding: "Avvaiyar's wisdom here is simple: rest your body properly, with real care, not however's convenient. Taking care of your body through good rest is its own quiet discipline, easy to skip when there's always something more exciting to do.",
      familyAngle: "Your child wants to stay up late one more time, again, even though they're clearly tired. Choosing proper rest over squeezing in one more thing is exactly what this line is about.",
      todayAction: "Tonight, help your child wind down for proper rest at a reasonable time, and name it: \"Taking care of your body matters, even when staying up feels more fun.\" Say it warmly, not as a scold. The goal is noticing, not nagging.",
      childLesson: "Resting well isn't lazy. It's how you take care of yourself so you can actually show up tomorrow.",
      aiaConnection: "Rest isn't something a child should have to earn after a perfect day. A good day also needs a gentle ending.",
      languageCategory: "management",
      actionMechanism: "routine",
    },
  },
  { episodeNumber: 27, tamilText: "வஞ்சகம் பேசேல்", simpleMeaning: "Never speak with deceit.", transliteration: "Vanjagam Pesel", primaryTheme: "honesty", verified: true,
    // Curated under the strategy-alignment review (2026), using the
    // founder's own benchmark script for this episode as creative
    // reference -- own wording throughout, not copied verbatim.
    curated: {
      hookOverride: "What happens to trust when the truth becomes inconvenient?",
      understanding: "Avvaiyar's wisdom here is direct: never speak with deceit. Not just avoiding outright lies, but refusing to shape the truth into whatever sounds better in the moment.",
      familyAngle: "Your child breaks something at home while no one's watching, and has a few seconds to decide: stay quiet and hope it goes unnoticed, or come find you and say what happened.",
      todayAction: "Tonight, make it safe to tell you the truth first: \"What would make it easier to come tell me next time, even if it's something you broke?\" Listen to the whole answer before you respond to the mistake itself.",
      childLesson: "Trust isn't built in the moments honesty is easy. It's built in the ones where it costs something.",
      aiaConnection: "A home where honesty is safe to bring is one your child will keep coming back to, mistake or not.",
      languageCategory: "practices",
      actionMechanism: "question",
      recommendedCta: "PARENT_REFLECTION",
    },
  },
  { episodeNumber: 28, tamilText: "அழகு அலாதன செய்யேல்", simpleMeaning: "Do not do disgraceful things.", transliteration: "Azhagu Alathana Seyyel", primaryTheme: "character", verified: true,
    // Curated under the strategy-alignment review (2026), using the
    // founder's own benchmark script for this episode as creative
    // reference -- own wording throughout, not copied verbatim. A
    // "beliefs"-stream episode: todayAction is deliberately a question the
    // PARENT asks themselves, not one posed to the child (see
    // SLIDE3_ACTION_HEADING_LABELS' "RETHINK THIS TODAY") -- still phrased
    // with a quoted question so splitQuotedAction (the renderer) extracts
    // it into Slide 3's highlighted panel the normal way.
    curated: {
      hookOverride: "Would your child still do the right thing if you weren't the one keeping score?",
      understanding: "Avvaiyar's wisdom here is about what happens offstage: don't do shameful things, even unseen. Not because you'd be caught, but because what you'd allow yourself to do in private is who you actually are.",
      familyAngle: "A group leaves a mess behind after an activity your child was part of. Nobody's watching, nobody's asking them to clean it up. It would be easy to just walk away with everyone else.",
      todayAction: "Before correcting your child today, rethink it yourself first: \"Is this only right because someone's watching?\" Notice what you excuse or quietly let slide when nobody's checking. Children learn from that as much as from what you say.",
      childLesson: "What you'd do with nobody watching is closer to who you really are than what you do for an audience.",
      aiaConnection: "Character isn't a performance for your child to copy. It's a practice they'll only trust if they see it when the room is empty too.",
      languageCategory: "beliefs",
      actionMechanism: "reflection",
      recommendedCta: "COMMENT",
    },
  },
  { episodeNumber: 29, tamilText: "இளமையில் கல்", simpleMeaning: "Learn while you are young.", transliteration: "Ilamaiyil Kal", primaryTheme: "education", verified: true,
    curated: {
      // familyAngle/todayAction extended in the strategy-alignment review
      // (2026): both were single-clause strings, so Slide 2/Slide 3's
      // muted supporting line had nothing to draw from -- see episode 25's
      // own comment for why. todayAction also had no quoted portion at
      // all (splitQuotedAction's whole-string fallback, see actions.ts's
      // own doc comment on why that reads as a confusing parent
      // instruction dressed up as a question) -- now gives Slide 3's
      // highlighted panel an actual short phrase, matching how every
      // other "learning"-mechanism entry in the actions.ts pool is shaped.
      familyAngle: "Homework fatigue and busy schedules can make learning feel like a chore instead of a gift while there's still time for it. It's easy to let curiosity wait for a less busy week that never quite arrives.",
      childLesson: "The years when learning comes easiest don't come back. What you build now, you carry for life.",
      todayAction: "Spend fifteen unhurried minutes today learning something new together: \"Let's find out something neither of us knows yet.\" Follow their curiosity, even if it's not what you expected to explore.",
      aiaConnection: "A mind shaped early toward learning is more likely to grow into a life shaped toward action.",
      recommendedCta: "SAVE",
      // languageCategory/actionMechanism added under the strategy-alignment
      // review (2026) -- the rest of this block is unchanged.
      languageCategory: "practices",
      actionMechanism: "learning",
    },
  },
  { episodeNumber: 30, tamilText: "அறனை மறவேல்", simpleMeaning: "Never forget righteousness.", transliteration: "Aranai Maravel", primaryTheme: "character", verified: true,
    // Curated under the strategy-alignment review (2026), using the
    // founder's own benchmark script for this episode as creative
    // reference. That script frames this line specifically around
    // charitable giving; simpleMeaning above (righteousness/virtue more
    // broadly) is left untouched since it's the already-provenanced
    // canonical gloss -- the curated fields below explore giving as ONE
    // concrete, relatable expression of that broader virtue, not a
    // restatement of the verse's own meaning (see this file's standing
    // rule: keep the original teaching distinct from the modern
    // application).
    curated: {
      hookOverride: "Does your child see doing right as a value, or just a rule to follow?",
      understanding: "Avvaiyar's wisdom here is broad: never forget virtue. Not one good deed to check off, but something to carry into everything, including the ordinary chances to give that come up along the way.",
      familyAngle: "Your family is getting ready for a celebration. Food, gifts, excitement to share. In the middle of the planning, there's a quiet opening: could a small part of that go to someone who has less?",
      todayAction: "Pick one act of giving to do together this week: \"What's one thing we could share with someone who needs it more than we do?\" Let your child help choose, not just watch.",
      childLesson: "Virtue isn't one big gesture remembered forever. It's showing up for it in the small, ordinary chances, over and over.",
      aiaConnection: "Children forget most of what we tell them about virtue. They remember who we helped, and that we let them help too.",
      languageCategory: "management",
      actionMechanism: "giving",
      recommendedCta: "SHARE",
    },
  },
  { episodeNumber: 31, tamilText: "அனந்தல் ஆடேல்", simpleMeaning: "Do not indulge in excessive sleep.", transliteration: "Anandhal Aadel", primaryTheme: "self-control", verified: true,
    // Curated under the strategy-alignment review (2026), using the
    // founder's own benchmark script for this episode as creative
    // reference -- own wording throughout, not copied verbatim. That
    // script also cautions against framing persistent tiredness as
    // laziness; todayAction/childLesson here stay about the evening
    // routine, not about judging the child's morning behaviour.
    curated: {
      hookOverride: "Is your child's slow morning about needing rest, or about putting off the day?",
      understanding: "Avvaiyar's wisdom here is practical: don't indulge in excessive sleep. Not a warning against rest itself, but against using it to avoid the day ahead.",
      familyAngle: "The morning is already moving, bags need packing, breakfast is waiting, and your child keeps finding one more reason to stay under the covers. Some mornings that's genuine tiredness. Most mornings, it's something else.",
      todayAction: "Tonight, make tomorrow morning easier before it starts: \"What's one thing we can get ready tonight so tomorrow isn't a scramble?\" Agree on a realistic bedtime and lay out what the morning needs.",
      childLesson: "A calm morning isn't won by rushing harder at 7am. It's decided the night before.",
      aiaConnection: "A gentler start to the day is a small, repeatable practice. Exactly the kind Aram in Action is built around.",
      languageCategory: "management",
      actionMechanism: "routine",
      recommendedCta: "TRY_TODAY",
    },
  },
  { episodeNumber: 32, tamilText: "கடிவது மற", simpleMeaning: "Never hurt someone with your words, especially in anger.", transliteration: "Kadivathu Mara", primaryTheme: "self-control", verified: true,
    // Curated per founder review (2026 voice-alignment week): "never hurt
    // with your words" is the founder-approved rendering of this line,
    // closer to real-world application than a literal "give up anger"
    // gloss -- scolding in anger is, in practice, hurting with words.
    curated: {
      hookOverride: "Do angry words ever come out before you can stop them?",
      tagline: "There's one small habit that can change how every argument ends.",
      ctaLabel: "See How",
      understanding: "Avvaiyar begins with a powerful idea: never hurt someone with your words, especially in anger. Angry words come out fast, but they stay with people a long time. A short pause before you speak can save you from saying something you don't mean.",
      familyAngle: "Your child is upset and snaps something sharp at a sibling without thinking. The words come out faster than the anger that caused them. What happens next, an apology, or silence, teaches as much as the moment itself.",
      todayAction: "The next time anger rises in your home today, agree on one phrase to use before harsh words come out: \"I need a minute before I say this.\" Practice the phrase once in a calm moment, so it's ready when you actually need it.",
      actionMechanism: "routine",
      childLesson: "Angry words hurt even after the anger is gone.",
      aiaConnection: "A pause before angry words is a small thing. But it's one of the most powerful habits a family can build together.",
      languageCategory: "management",
      recommendedCta: "TRY_TODAY",
      recommendedCtaCopy: "Don't just read it. Try this phrase with your family before the day ends.",
    },
  },
  { episodeNumber: 33, tamilText: "காப்பது விரதம்", simpleMeaning: "Keeping a promise you made, all the way through, is itself a kind of discipline.", transliteration: "Kaappathu Viratham", primaryTheme: "generosity", verified: true,
    // Curated: uncurated, this composes from the generosity pool's "give
    // something away" angle -- the actual line is about staying with a
    // commitment you've made, closer to discipline/follow-through than
    // giving.
    curated: {
      hookOverride: "Does your child keep a promise even after the excitement of making it fades?",
      tagline: "What happens after the excitement fades says more than the promise itself.",
      ctaLabel: "Find Out",
      understanding: "Avvaiyar's message here is clear: keep a promise you made, without giving up on it. It's easy to promise something. Staying with it, especially once it stops being exciting, is where the real discipline is.",
      familyAngle: "Your child signs up for something, a class, a team, a project, and a few weeks in, the excitement wears off. Whether they keep going anyway is exactly what this line is about.",
      todayAction: "Ask your child tonight: \"Is there something you promised to do that you've been putting off?\" If they name something, help them take just the next small step tonight, not the whole thing.",
      actionMechanism: "question",
      childLesson: "A promise is easy to make. Keeping it, once it's no longer exciting, is what actually counts.",
      aiaConnection: "Aram in Action is built on exactly this. Not just deciding to live a value, but staying with it.",
      languageCategory: "practices",
      recommendedCta: "TRY_TODAY",
      recommendedCtaCopy: "Don't just read it. Ask your child this tonight.",
    },
  },
  { episodeNumber: 34, tamilText: "கிழமைப்பட வாழ்", simpleMeaning: "Live so that your body and wealth are of use to others.", transliteration: "Kizhamaipada Vaazh", primaryTheme: "responsibility", verified: true,
    // Curated: uncurated, this composes from the responsibility pool's
    // "finish your chores properly" angle -- the actual line is about
    // putting what you have and can do to use for OTHERS, closer to
    // service than task-completion.
    curated: {
      hookOverride: "Does your child know that what they have and what they can do is meant to help others too?",
      tagline: "The things your child is good at were never meant to stay just theirs.",
      ctaLabel: "See Why",
      understanding: "Avvaiyar's wisdom here is simple: live so that your body and what you have are actually useful to others. Not just to yourself. What you can do, and what you own, means more when it helps someone besides you.",
      familyAngle: "Your child is strong, skilled, or has something useful, and a neighbor or classmate could really use that help. Offering it, instead of keeping it just for themselves, is exactly what this line means.",
      todayAction: "Ask your child today: \"Is there something you're good at, or something you have, that could help someone else this week?\"",
      actionMechanism: "question",
      childLesson: "What you can do, and what you have, means more when you use it to help someone else too.",
      aiaConnection: "Reliability isn't built in one big test. It's built in ordinary, forgettable tasks like today's.",
      languageCategory: "practices",
      recommendedCta: "SAVE",
    },
  },
  { episodeNumber: 35, tamilText: "கீழ்மை அகற்று", simpleMeaning: "Get rid of behavior that's beneath you. Not just manage it better, drop it completely.", transliteration: "Keezhmai Agatru", primaryTheme: "character", verified: true,
    // Curated per founder review (2026 voice-alignment week).
    curated: {
      hookOverride: "Does your child know some habits are worth dropping completely, not just hiding better?",
      tagline: "Hiding a habit and ending one are not the same thing.",
      ctaLabel: "See the Difference",
      understanding: "Here's what Avvaiyar wants every child to carry: remove behavior that's unworthy of you. Some habits don't need to be hidden better. They need to end.",
      familyAngle: "Your child has picked up a small habit, teasing, name-calling, cutting corners, that they know isn't really who they want to be. It would be easy to just do it more quietly. Choosing to actually stop is what this line asks for.",
      todayAction: "Ask your child today: \"Is there a habit you've picked up that you'd be proud to just stop doing?\" Let them name it themselves. It lands differently than if you name it for them.",
      actionMechanism: "question",
      childLesson: "Some habits don't need managing. They need to end.",
      aiaConnection: "Letting go of a bad habit, not just hiding it better, is character actually changing.",
      languageCategory: "practices",
      recommendedCta: "COMMENT",
      recommendedCtaCopy: "Comment below: what's one habit your family has worked on letting go of?",
    },
  },
  { episodeNumber: 36, tamilText: "குணமது கைவிடேல்", simpleMeaning: "Once you've built good character, don't let it slip away.", transliteration: "Gunamathu Kaividel", primaryTheme: "character", verified: true,
    // Curated per founder review (2026 voice-alignment week).
    curated: {
      hookOverride: "Is your child holding onto their good habits even when it gets harder to keep them up?",
      tagline: "Good character can slip away faster than it was built.",
      ctaLabel: "See How",
      understanding: "Avvaiyar teaches us this: never let go of good character, once you have it. Building good character takes time. Losing it can happen fast, if you stop paying attention.",
      familyAngle: "Your child has been doing well, honest, kind, following through, and a bad day makes it easier to let one of those slip. Noticing that slip, and getting back to it, is exactly what this line means.",
      todayAction: "Tonight, when you notice it, say it out loud: \"I've noticed you keep doing that, don't stop.\" Be specific about what you noticed, vague praise is easy to forget.",
      actionMechanism: "observation",
      childLesson: "Good character isn't locked in once you have it. It needs to be kept up, like anything else worth having.",
      aiaConnection: "Noticing and naming a good habit in the moment is exactly how character gets reinforced, not just hoped for.",
      languageCategory: "management",
      recommendedCta: "TRY_TODAY",
      recommendedCtaCopy: "Don't just read it. Notice and say it out loud today.",
    },
  },
  { episodeNumber: 37, tamilText: "கூடிப் பிரியேல்", simpleMeaning: "Having befriended someone good, do not abandon them.", transliteration: "Koodi Piriyel", primaryTheme: "community", verified: true,
    // Curated: uncurated, this composes from the community pool's
    // "welcome new people in" angle -- the actual line is about loyalty
    // to a good friendship you already have, a different idea.
    curated: {
      hookOverride: "Does your child stick with a good friend, even when a newer, more exciting friendship shows up?",
      tagline: "The friendships worth keeping rarely feel urgent. Until they're gone.",
      ctaLabel: "See Why",
      understanding: "Avvaiyar's wisdom here is about loyalty: once you've found a good friend, don't just drop them. Making a good friend is only half of it. Staying one is the harder, more important half.",
      familyAngle: "Your child makes a new, more exciting friend and starts drifting away from an old, genuinely good one without really meaning to. Noticing that drift, and making the effort to stay close anyway, is exactly what this line is about.",
      todayAction: "Ask your child today: \"Is there a good friend you haven't checked in with in a while? Reach out to them today.\"",
      actionMechanism: "question",
      childLesson: "Making a good friend is easy. Staying one takes more effort. And it's worth it.",
      aiaConnection: "A friendship worth having is worth keeping. Aram in Action is about actually following through on the values we claim to have, loyalty included.",
      languageCategory: "practices",
      recommendedCta: "TRY_TODAY",
      recommendedCtaCopy: "Don't just read it. Reach out to that friend before the day ends.",
    },
  },
  { episodeNumber: 38, tamilText: "கெடுப்பது ஒழி", simpleMeaning: "Stop any habit of putting others down or causing them harm.", transliteration: "Keduppathu Ozhi", primaryTheme: "character", verified: true,
    // Curated per founder review (2026 voice-alignment week).
    curated: {
      hookOverride: "Does your child know that putting someone else down never actually lifts them up?",
      tagline: "It feels like it helps, for about five seconds.",
      ctaLabel: "Find Out Why",
      understanding: "Avvaiyar puts it plainly: give up any habit of hurting or ruining others. Tearing someone else down never actually makes anyone better. It just leaves two people worse off.",
      familyAngle: "Your child notices a friend or sibling struggling at something, and for a second, making fun of it feels like it would feel good. Choosing not to is exactly what this line is about.",
      todayAction: "The next time your child is tempted to put someone down today, ask: \"Would saying that make things better, or just make you feel bigger for a second?\" Ask it as a real question, not a trap. The point is for them to actually think about it.",
      actionMechanism: "question",
      childLesson: "Putting someone else down never actually lifts you up. It just costs someone else something.",
      aiaConnection: "Choosing not to tear someone else down, even when it's easy, is character showing up exactly when it's inconvenient.",
      languageCategory: "beliefs",
      recommendedCta: "PARENT_REFLECTION",
    },
  },
  { episodeNumber: 39, tamilText: "கேள்வி முயல்", simpleMeaning: "Make effort to listen to and learn from the wise.", transliteration: "Kelvi Muyal", primaryTheme: "education", verified: true,
    // Fully curated/locked (founder-approved week-39-45 batch, 2026-10) --
    // every field below is the exact text the composer produced at
    // approval time, pinned so it can never drift from anti-repetition
    // history growing in a browser's localStorage across later sessions.
    curated: {
      hookOverride: "Have you shown them that curiosity is worth protecting?",
      tagline: "One question today.\nA lifetime of learning tomorrow.",
      ctaLabel: "Ask Today",
      understanding: "Here's what Avvaiyar wants every child to carry: make effort to listen to and learn from the wise. Learning that sticks isn't the kind memorized for a test. It's the kind a child chases because they actually want to know.",
      familyAngle: "A subject is genuinely hard for your child this term, and it would be easier to just avoid it. Sticking with it anyway is learning, chosen the hard way.",
      todayAction: "Tonight, share something you learned recently that surprised you, and ask what surprised them this week.",
      todayActionSupport: "Go first with your own answer. It makes theirs easier to share.",
      childLesson: "Curiosity today becomes capability tomorrow.",
      aiaConnection: "Aram in Action treats learning as a lifelong habit, not something that ends when school lets out.",
      recommendedCta: "SAVE",
      recommendedCtaCopy: "Save this now. You'll want it the next time this comes up at home.",
      languageCategory: "practices",
    },
  },
  { episodeNumber: 40, tamilText: "கைவினை கரவேல்", simpleMeaning: "Do not hide the craft/skill your hands know.", transliteration: "Kaivinai Karavel", primaryTheme: "responsibility", verified: true,
    // Fully curated/locked (founder-approved week-39-45 batch, 2026-10).
    curated: {
      hookOverride: "Does your child share what they're good at, instead of keeping it to themselves?",
      tagline: "Finishing well matters more than finishing fast.",
      ctaLabel: "Own It",
      understanding: "Avvaiyar's wisdom here is simple: don't hide a skill you actually have. A skill kept hidden helps no one. Not even you. What you're good at is meant to be used, and shared.",
      familyAngle: "Your child is good at something, drawing, fixing things, explaining homework, and a sibling or friend could really use that help. Offering to teach or help instead of keeping it to themselves is exactly what this line means.",
      todayAction: "Ask your child today: \"What are you good at that you could teach or help someone else with this week?\"",
      childLesson: "A skill you keep to yourself helps no one. Share what you're good at.",
      aiaConnection: "Reliability isn't built in one big test. It's built in ordinary, forgettable tasks like today's.",
      recommendedCta: "TRY_TODAY",
      recommendedCtaCopy: "Don't just read it. Try today's action with your child before bedtime.",
      languageCategory: "practices",
    },
  },
  { episodeNumber: 41, tamilText: "கொள்ளை விரும்பேல்", simpleMeaning: "Do not desire to plunder or take what is not yours.", transliteration: "Kollai Virumbel", primaryTheme: "honesty", verified: true,
    // Fully curated/locked (founder-approved week-39-45 batch, 2026-10).
    curated: {
      hookOverride: "Have you taught them that owning a mistake is stronger than covering it?",
      tagline: "One truth today.\nTrust tomorrow.",
      ctaLabel: "Speak Truth",
      understanding: "Avvaiyar's wisdom here is simple: do not desire to plunder or take what is not yours. A child learns the value of the truth by watching whether it's actually rewarded, or quietly punished, at home.",
      familyAngle: "Your child finds money on the ground at school with no name on it. Turning it in instead of pocketing it is honesty, with no one checking.",
      todayAction: "Talk with your child today about the difference between a lie and a surprise, using a real example if you can.",
      todayActionSupport: "A birthday surprise is an easy, low-stakes example to start with.",
      childLesson: "Being fair to everyone, even when it's inconvenient, is what earns real trust.",
      aiaConnection: "Fair judgment, given without playing favorites, is its own quiet form of honesty.",
      recommendedCta: "PARENT_REFLECTION",
      recommendedCtaCopy: "Sit with this tonight, then talk about it with your child tomorrow.",
      languageCategory: "practices",
    },
  },
  { episodeNumber: 42, tamilText: "கோதாட்டு ஒழி", simpleMeaning: "Give up flawed or dishonest games.", transliteration: "Kothaadu Ozhi", primaryTheme: "character", verified: true,
    // Fully curated/locked (founder-approved week-39-45 batch, 2026-10).
    curated: {
      hookOverride: "Would your child do the right thing with no one watching?",
      tagline: "Small choices, repeated, are what character is actually made of.",
      ctaLabel: "Choose Well",
      understanding: "Avvaiyar teaches us this: give up flawed or dishonest games. That desire, once a child has it, becomes the root every other value grows from.",
      familyAngle: "A stray coin sits on the classroom floor. No teacher saw it fall, and nobody's asking. Pocketing it would be easy. And nobody would ever know the difference.",
      todayAction: "Notice one moment today when your child does the right thing with no one watching, and name it out loud: \"I saw that, and it mattered.\"",
      todayActionSupport: "Say it the moment you notice it. Waiting until later makes it feel like an afterthought.",
      childLesson: "Who you are when no one's watching is who you really are.",
      aiaConnection: "A child who chooses honesty when no one's watching has already learned something most adults are still working on.",
      recommendedCta: "COMMENT",
      recommendedCtaCopy: "Comment below: how will your family live this out this week?",
      languageCategory: "management",
    },
  },
  { episodeNumber: 43, tamilText: "கௌவை அகற்று", simpleMeaning: "Remove difficulties in life.", transliteration: "Kauvai Agatru", primaryTheme: "responsibility", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 43, per explicit founder
    // direction (2026-11): that database is now the sole canonical
    // content source going forward, superseding the prior week-39-45
    // curated batch for any episode it covers, including this one's
    // simpleMeaning (Notion's own gloss, "Remove difficulties in life",
    // read differently from the Avvaiyar_Aathichoodi_Authentic_Order.docx
    // reference used earlier -- an explicit founder call, not an
    // oversight). primaryTheme changed from "speech" to "responsibility"
    // to match: every field below is curated, so the theme tag no longer
    // drives any pool content for this episode, but leaving it as
    // "speech" would have been actively wrong for the new copy.
    curated: {
      hookOverride: "Have you taught them to prevent the problems they can?",
      tagline: "A little thought today.\nLess avoidable trouble tomorrow.",
      ctaLabel: "Make Tomorrow Easier",
      understanding: "Some troubles are unavoidable. Others are created by our own careless choices or lack of preparation. Learn to recognise and remove the difficulties that need not be there.",
      familyAngle: "Your child remembers a school project only after dinner, the night before it is due. Now everyone is rushing to finish something that could have been planned earlier.",
      todayAction: "Each evening, spend ten minutes with your child checking what needs to be ready for tomorrow, starting with: \"Let's make tomorrow easier.\"",
      todayActionSupport: "Small preparation can prevent avoidable stress.",
      childLesson: "A little planning can make tomorrow lighter for the whole family.",
      aiaConnection: "Not every difficulty can be avoided. But some can be prevented by the choices we make today.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Send this to a parent who wants to make everyday family life a little easier.",
      languageCategory: "management",
      imagePromptOverride: "Create a natural, emotionally believable editorial lifestyle photograph for a parenting carousel, vertical 4:5. Scene: an everyday Tamil family living in Dubai at home in the evening. A school-age child sits at the dining table with a half-finished school project, coloured paper, glue, pencils and an open school notebook, looking worried after realising the project is due tomorrow. A parent sits nearby, calmly helping the child organise the next steps rather than scolding. Show a warm, contemporary Dubai apartment dining area with subtle residential towers visible through the window, not tourist landmarks. Authentic Tamil family appearance, natural modest home clothing, realistic lived-in details, gentle evening light, candid documentary photography, expressive but understated faces, uncluttered composition. No text, no captions, no logos, no watermarks, no exaggerated expressions or cultural stereotypes.",
    },
  },
  { episodeNumber: 44, tamilText: "சக்கர நெறி நில்", simpleMeaning: "Live according to the righteous order or just principles established by the rightful ruler or leader.", transliteration: "Chakkara Nerinil", primaryTheme: "community", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 44, per the same founder
    // direction as Episode 43 (2026-11): that database is the sole
    // canonical content source going forward, superseding the prior
    // week-39-45 curated batch for any episode it covers, including this
    // one's simpleMeaning (Notion's own English gloss). transliteration is
    // left as the authentic-order document's "Chakkara Nerinil" rather
    // than Notion's own "Sakkara Neri Nil" spelling, same as tamilText --
    // Notion's rows aren't a classical-text-accuracy source. primaryTheme
    // stays "community", which still fits the new copy (shared rules that
    // hold a community together).
    curated: {
      hookOverride: "What does it mean to follow a fair path?",
      tagline: "Rules are not just words on a page.\nThey help a community live together.",
      ctaLabel: "Understand the rule. Respect the common good.",
      understanding: "The original line speaks about living by the just order of governance. In family life, we can reflect on the value of fair, shared rules—not changing them for personal advantage.",
      familyAngle: "At home, your child wants to be first in every game and changes the rules whenever they start losing. The game stops being fun because nobody can trust the rules.",
      todayAction: "Pick one family routine—screen time, games or getting ready for school—and agree on a simple rule together, starting with: \"Make shared rules together.\"",
      todayActionSupport: "Fair rules build trust when they apply to everyone.",
      childLesson: "Children learn fairness not only from the rules we make, but from the way we follow them.",
      aiaConnection: "A fair rule is meaningful only when we respect it even when it does not favour us.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes in raising children with fairness.",
      languageCategory: "management",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5, for a parenting carousel. A contemporary Tamil family living in Dubai at home, two school-age siblings playing a simple board game at a dining table. One child looks frustrated after a disagreement about the rules; a parent calmly points to the rule sheet and helps both children agree to play fairly. Warm lived-in Dubai apartment, subtle city buildings through a window, candid documentary photography, natural expressions, realistic modest home clothing, soft daylight. No text, logos, watermarks, exaggerated expressions or stereotypes.",
    },
  },
  { episodeNumber: 45, tamilText: "சான்றோர் இனத்து இரு", simpleMeaning: "Stay in the company of people who are rich in knowledge and good conduct.", transliteration: "Saandror Inathu Iru", primaryTheme: "community", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 45 (2026-11, same policy as
    // Episodes 43-44). languageCategory now follows Notion's own pill
    // label directly ("Language Practices" here), not its Slide 3 heading
    // text -- that heading reads "TRY THIS FAMILY ROUTINE" on every row in
    // this batch regardless of category, so it's template boilerplate, not
    // a per-episode signal (confirmed against the founder; Episodes 43-44
    // were left as "management" rather than retroactively changed).
    curated: {
      hookOverride: "Who influences the person your child is becoming?",
      tagline: "The company we keep can shape the values we carry.",
      ctaLabel: "Choose the company that helps you grow.",
      understanding: "The verse advises us to associate with people whose wisdom and character are worthy of learning from. For children, this means noticing how friends behave and choosing relationships that encourage good qualities.",
      familyAngle: "Your child starts repeating unkind jokes and dismissive words heard from a group of friends. You realise that the people around them are influencing what they begin to consider normal.",
      todayAction: "At dinner, ask your child who made their day better today and how, starting with: \"Talk about the qualities of good company.\"",
      todayActionSupport: "Help children recognise the values they want in their friendships.",
      childLesson: "Let us help our children choose friends whose actions bring out their better selves.",
      aiaConnection: "Friendship is more than spending time together. It also shapes what we learn to admire and accept.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent who is guiding a child through friendships.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. In a Dubai residential community park, a Tamil parent watches their school-age child interacting with a small group of peers. One child in the group is gently including another child who is sitting alone; the main child notices and joins kindly. Contemporary everyday clothing, authentic Tamil family appearance, green community park with subtle Dubai apartment buildings in the background, candid documentary photography, warm late-afternoon light, understated emotions. No text, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 46, tamilText: "சித்திரம் பேசேல்", simpleMeaning: "Do not present false words as though they are true.", transliteration: "Chithiram Pesel", primaryTheme: "honesty", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Have you ever heard a story become bigger every time it is told?",
      tagline: "A small exaggeration can slowly become a falsehood.",
      ctaLabel: "Let truth remain truth.",
      understanding: "The verse warns against making false statements appear real. In everyday family life, this includes exaggerating, inventing details or passing on something untrue as fact. Encourage children to speak honestly, even when the truth feels ordinary.",
      familyAngle: "Your child tells a grand version of what happened at school. A small achievement becomes a much bigger story, and details are added to impress everyone. You want to encourage confidence without allowing the truth to get distorted.",
      todayAction: "When your child tells you something, listen without rushing to judge and gently ask what exactly happened, starting with: \"Make honesty safe.\"",
      todayActionSupport: "A child should know that honesty is valued more than a perfect story.",
      childLesson: "Let us raise children who do not need to decorate the truth to feel valued.",
      aiaConnection: "Trust grows when our words match what really happened.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with someone who believes honesty begins at home.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A contemporary Tamil family living in Dubai at home in the evening. A school-age child animatedly recounts a school incident at the dining table, while a parent listens attentively with a gentle, thoughtful expression and asks a calm question. Another family member listens. Warm realistic apartment interior, candid documentary photography, natural expressions, soft evening light. Avoid depicting the child as mischievous or guilty. No text, captions, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 47, tamilText: "சீர்மை மறவேல்", simpleMeaning: "Do not forget the good qualities that are the reason for honour and respect.", transliteration: "Seermai Maravel", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "When life gets busy, which good qualities do we stop practising first?",
      tagline: "Success should never make us forget our values.",
      ctaLabel: "Hold on to what makes you good.",
      understanding: "The verse reminds us not to abandon admirable qualities. Achievement, praise or changing circumstances should not make us forget the goodness that gives a person true respect.",
      familyAngle: "Your child is praised for getting the highest marks. Soon, they begin looking down on classmates who need more time to learn. A moment of achievement is becoming a moment of pride without kindness.",
      todayAction: "When your child shares a success, ask what they learned and who helped them, starting with: \"Celebrate character alongside achievement.\"",
      todayActionSupport: "Make good character part of what your family celebrates.",
      childLesson: "Let us celebrate not only what our children achieve, but also the people they are becoming.",
      aiaConnection: "Marks, prizes and praise may change from one day to the next. Good character is what we carry with us.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent who values character as much as achievement.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child living in Dubai sit together at a home study table. The child has a school test paper with a good result turned face down or without legible marks; nearby, another child's notebook is open. The parent gently encourages the child to help a classmate rather than boast. Contemporary Dubai apartment, warm natural daylight, candid documentary photography, subtle and believable expressions. No readable text, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 48, tamilText: "சுளிக்கச் சொல்லேல்", simpleMeaning: "Do not speak in a way that causes the listener anger or aversion.", transliteration: "Sulikka Sollel", primaryTheme: "speech", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Have your words ever stayed with someone longer than you intended?",
      tagline: "A sentence can hurt even when we say it casually.",
      ctaLabel: "Choose words that do not wound.",
      understanding: "The verse asks us to avoid speech that provokes anger or dislike. It is not a call to avoid every difficult conversation; it is a reminder to speak without needless harshness or hurt.",
      familyAngle: "After a tiring school day, your child makes a small mistake. An adult responds with a sharp remark in front of the family. The mistake is soon forgotten, but the child remembers how the words made them feel.",
      todayAction: "When you feel irritated, take one breath before speaking and address the action, not the child, starting with: \"Pause before responding.\"",
      todayActionSupport: "Correct the behaviour without attacking the person.",
      childLesson: "Let our children remember that correction can come with respect.",
      aiaConnection: "We cannot always choose the moment that tests our patience. We can try to choose the words that follow.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with someone who wants a kinder home.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. In a contemporary Dubai apartment, a Tamil parent and school-age child sit at a dining table after a small everyday mishap, such as spilled pencils or a knocked-over cup. The parent pauses, softens their expression and speaks gently; the child looks reassured. Capture a moment of repair and empathy, not conflict. Natural home clothing, warm indoor light, candid documentary photography, authentic family setting. No text, logos, watermarks, exaggerated distress or stereotypes.",
    },
  },
  { episodeNumber: 49, tamilText: "சூது விரும்பேல்", simpleMeaning: "Never develop a liking for gambling.", transliteration: "Soothu Virumbel", primaryTheme: "self-control", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Can a quick win become a habit that costs more than we expect?",
      tagline: "Not every game is harmless when the desire to win takes over.",
      ctaLabel: "Know the difference.",
      understanding: "The verse directly warns against gambling. Its practical lesson is to avoid treating games of chance and betting as a path to easy gain, and to understand the risks of trying to recover losses by playing again.",
      familyAngle: "Your child sees an online game that promises rewards for repeated paid chances. The colourful screen makes it look like harmless fun, but the child keeps asking to try again after losing. It becomes a chance to talk about risk, money and self-control.",
      todayAction: "When games or online rewards come up, explain the difference between skill, chance and gambling, starting with: \"Talk openly about chance and risk.\"",
      todayActionSupport: "Teach children that losing money to try again is not a strategy.",
      childLesson: "Let us teach children to value effort, patience and wise choices over the thrill of chance.",
      aiaConnection: "A promise of easy reward can hide a real cost.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that wants to build healthy digital habits.",
      languageCategory: "management",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child living in Dubai sit together on a sofa, looking at a tablet showing a generic colourful game interface with abstract shapes only, no readable text, no currency symbols and no identifiable brand. The parent calmly explains why chance-based paid games are risky; the child listens thoughtfully. Contemporary family living room, natural evening light, realistic expressions, candid documentary style. No logos, text, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 50, tamilText: "செய்வன திருந்தச் செய்", simpleMeaning: "Do the tasks you undertake without errors or shortcomings.", transliteration: "Seyvana Thiruntha Sey", primaryTheme: "responsibility", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Is finishing a task the same as doing it well?",
      tagline: "Care shows in the details we choose not to ignore.",
      ctaLabel: "Do it properly, not just quickly.",
      understanding: "The verse calls for care and correctness in the work we do. It is not about demanding impossible perfection; it is about giving a task proper attention and making a sincere effort to do it well.",
      familyAngle: "Your child rushes through a school assignment just to say it is finished. Pages are incomplete, instructions are missed and the work needs to be redone. The family has a chance to shift the focus from finishing first to doing the work carefully.",
      todayAction: "Before your child says a task is done, ask them to pause and check their work, starting with: \"Build in a final quality check.\"",
      todayActionSupport: "Help them take pride in careful effort, not just speed.",
      childLesson: "Let us teach our children to pause, check and take responsibility for what they do.",
      aiaConnection: "A task may be completed in a hurry. But care is what makes the work dependable.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent raising thoughtful, responsible learners.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A school-age Tamil child in a Dubai apartment works at a neat study table with an open notebook, pencils and a simple checklist. A parent sits nearby, guiding the child to review the work carefully rather than doing it for them. The child is checking their own work with concentration. Warm natural daylight, contemporary home, authentic family, candid documentary photography. No legible writing, text overlays, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 51, tamilText: "சேரிடம் அறிந்து சேர்", simpleMeaning: "Understand whether the people you associate with have good qualities, and then build your association with them.", transliteration: "Seridam Arindhu Ser", primaryTheme: "community", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 51 (2026-11, same policy as
    // Episodes 43-45). This resolves the prior drift noted below.
    curated: {
      hookOverride: "Before choosing a circle, do we notice what that circle brings out in us?",
      tagline: "Belonging matters. So does the influence of the people around us.",
      ctaLabel: "Choose with care.",
      understanding: "The verse advises discernment before forming close associations. It asks us to consider character and conduct, not simply popularity, convenience or social standing.",
      familyAngle: "Your child wants to join a new group because everyone seems to be part of it. But the group often excludes others and makes fun of people who are different. Your child is trying to fit in, while you are trying to help them recognise the kind of company they are choosing.",
      todayAction: "Talk about how a friendship actually feels—do they feel respected, free to be themselves—starting with: \"Look beyond popularity.\"",
      todayActionSupport: "Help children make thoughtful choices about the company they keep.",
      childLesson: "Let us help children recognise relationships that bring out their better qualities.",
      aiaConnection: "The right company does not ask us to become less kind, less honest or less ourselves just to belong.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent navigating the world of childhood friendships.",
      languageCategory: "management",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. In a Dubai community park or school-adjacent public space, a Tamil parent walks alongside their school-age child after an interaction with a peer group in the background. The parent listens attentively as the child talks; the child looks thoughtful, not distressed. Show a realistic multicultural Dubai setting without making any group look villainous. Candid documentary photography, warm afternoon light, authentic everyday clothing. No text, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 52, tamilText: "சையெனத் திரியேல்", simpleMeaning: "Do not behave carelessly or aimlessly in a way that makes elders reject you with disapproval.", transliteration: "Saiyena Thiriyel", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Would we make the same choice if we knew it would cost us our self-respect?",
      tagline: "The way we conduct ourselves shapes how others see us.",
      ctaLabel: "Carry yourself with dignity.",
      understanding: "The verse cautions against conduct that invites contempt or disapproval. In a modern family context, it can prompt a conversation about self-respect and thoughtful behaviour, without using shame as a way to control children.",
      familyAngle: "Your child begins doing silly or disruptive things in a public place just to make a group laugh. The laughter encourages them to continue, even when others are uncomfortable. You want to guide them without shaming them in front of everyone.",
      todayAction: "Before entering a public place, remind your child to respect the people around them, starting with: \"Practise dignity without humiliation.\"",
      todayActionSupport: "Teach self-respect through respectful guidance.",
      childLesson: "Let us guide children firmly, without taking away their dignity.",
      aiaConnection: "Dignity is not about pleasing everyone. It is about behaving with awareness and respect for ourselves and others.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent who believes guidance should preserve a child's self-respect.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil family living in Dubai is in a public community setting such as a mall promenade or park walkway. A school-age child is becoming overly disruptive to get attention from peers, while a parent calmly crouches beside them and speaks privately and respectfully. Other people remain softly out of focus, with no one visibly mocking the child. Realistic Dubai environment, candid documentary photography, natural expressions. No text, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 53, tamilText: "சொல் சோர்வுபடேல்", simpleMeaning: "When speaking with others, do not speak carelessly in a way that creates fault or offence.", transliteration: "Sol Sorvu Padel", primaryTheme: "speech", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    // tamilText/transliteration left as the authentic-order document's
    // spelling ("சொல் சோர்வுபடேல்" / Sol Sorvu Padel) rather than Notion's
    // own "சொற் சோர்வு படேல்" / Sor Sorvu Padel, same policy as elsewhere.
    curated: {
      hookOverride: "Have you ever said something careless simply because you were not paying attention?",
      tagline: "Words need care, especially when a conversation matters.",
      ctaLabel: "Stay thoughtful in what you say.",
      understanding: "The verse cautions us against careless or faulty speech. Its lesson is to stay attentive in conversation, think before responding and avoid words that create unnecessary hurt or misunderstanding.",
      familyAngle: "During a family conversation, your child interrupts, speaks without listening and blurts out something hurtful. Later, they realise they did not understand the full situation. It is a moment to teach the value of listening and choosing words carefully.",
      todayAction: "At dinner, practise letting the person finish speaking before you respond, starting with: \"Listen fully before replying.\"",
      todayActionSupport: "Thoughtful speech begins with attentive listening.",
      childLesson: "Let us teach children that a thoughtful response begins by giving someone our attention.",
      aiaConnection: "Listening gives our words a better chance of being fair, useful and kind.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that wants to make everyday conversations more thoughtful.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil family living in Dubai sits together at a dining table during a calm conversation. A school-age child pauses and listens while a parent speaks gently; another family member is included in the discussion. Capture attentive listening and thoughtful communication, not confrontation. Warm contemporary apartment, candid documentary photography, soft natural evening light, authentic family expressions. No text, logos, watermarks or stereotypes.",
    },
  },
  { episodeNumber: 54, tamilText: "சோம்பித் திரியேல்", simpleMeaning: "Do not go about lazily without making an effort.", transliteration: "Sombi Thiriyel", primaryTheme: "responsibility", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Are we teaching our children to keep trying—or to wait until someone reminds them?",
      tagline: "Small efforts, repeated with purpose, build a life of action.",
      ctaLabel: "Take the first step.",
      understanding: "The verse cautions against idleness and a life without effort. It encourages us to be active and make purposeful efforts rather than drifting through our responsibilities. In family life, this can begin with small tasks children learn to take responsibility for themselves.",
      familyAngle: "Your child keeps postponing a simple responsibility—packing the school bag, putting away their things or starting homework. The task is not difficult, but it remains undone until someone repeatedly reminds them.",
      todayAction: "Choose one small daily responsibility and agree on when it will be done, starting with: \"Make starting the habit easier.\"",
      todayActionSupport: "Build consistency through small actions, not constant pressure.",
      childLesson: "Let us raise children who learn to take initiative instead of waiting to be reminded.",
      aiaConnection: "A meaningful habit does not begin with a grand achievement. It begins when we choose to make an effort, even in a small task.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent who is helping a child build independence.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural, emotionally believable editorial lifestyle photograph for a parenting carousel, vertical 4:5. Scene: an everyday Tamil family living in Dubai at home in the early evening. A school-age child is sitting beside an unpacked school bag and a few schoolbooks, looking at the task they have been putting off. A parent is nearby, calmly encouraging the child to begin independently rather than doing it for them. Show a contemporary, lived-in Dubai apartment with subtle residential buildings visible through a window, not tourist landmarks. Authentic Tamil family appearance, natural modest home clothing, realistic details, warm natural light, candid documentary photography, gentle and encouraging expressions. No text, captions, logos, watermarks, exaggerated expressions or cultural stereotypes.",
    },
  },
  { episodeNumber: 55, tamilText: "தக்கோன் எனத் திரி", simpleMeaning: "Live in a way that earns the respect of others as a person of good character.", transliteration: "Thakkon Enath Thiri", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    // This batch's row also supplies its own Instagram Caption column for
    // the first time -- mapped to captionOpenerOverride/captionCloserOverride/
    // captionCtaOverride/hashtagsOverride (new fields, same per-field-
    // independent override pattern as everything else here).
    curated: {
      hookOverride: "Would your child choose to do the right thing even when nobody is watching?",
      tagline: "Good character is built through the little choices we make every day.",
      ctaLabel: "Let's help our children practise being someone others can trust.",
      understanding: "This is about becoming worthy through one's conduct, not merely seeking praise or approval. Being a good person is not about collecting praise. It is about being honest, responsible and considerate in our everyday actions. Children learn this by watching what we practise, not only by hearing what we teach.",
      familyAngle: "Your child notices a classmate being left out during a group activity. Nobody asks them to help. Nobody is watching closely. They have a choice: walk away or make room for the other child. The choice may seem small, but it says something about the person they are becoming.",
      todayAction: "At dinner, ask each child what good choice they made today, starting with: \"What was one good choice you made today?\"",
      todayActionSupport: "Let everyone share without judgement — good character is practised, not announced.",
      childLesson: "A child who learns to be honest, responsible and considerate grows into someone others can trust.",
      aiaConnection: "Let your actions introduce you. The character we build at home becomes the values we carry into the world.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent raising a child of good character.",
      languageCategory: "practices",
      imagePromptOverride: "A natural editorial lifestyle photograph, vertical 4:5. A contemporary Tamil family living in Dubai. Two school-age children at home with a parent nearby. One child notices their sibling sitting alone while the other children are engaged in an activity, and gently invites them to join. The parent observes with a quiet, encouraging expression. Warm lived-in Dubai apartment, subtle city view through a window, authentic candid expressions, natural daylight, realistic clothing and environment. Documentary family photography. No text, logos, watermarks or exaggerated expressions.",
      captionOpenerOverride: "Good character is built when we do the right thing, even when nobody is watching.",
      captionCloserOverride: "Raise children who earn respect through their actions, not just their words.",
      captionCtaOverride: "Tag a parent who believes values begin at home.",
      hashtagsOverride: ["#AramInAction", "#GoodCharacter", "#RaisingGoodHumans"],
    },
  },
  { episodeNumber: 56, tamilText: "தானமது விரும்பு", simpleMeaning: "Give to those who ask for help.", transliteration: "Thaanamathu Virumbu", primaryTheme: "generosity", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "What if giving became a habit, not just a response to a special occasion?",
      tagline: "Children learn generosity when they see that what we have can also help someone else.",
      ctaLabel: "Make giving part of growing up.",
      understanding: "The verse encourages a willingness to give. Its focus is generosity towards people in need, not giving merely to get rid of unwanted things. In family life, children can learn to notice genuine needs, share what they can and give with dignity, without expecting praise in return.",
      familyAngle: "Your child has outgrown clothes, books and toys that are still in good condition. They want to keep everything, even though another child could use them. This is a chance to talk about giving thoughtfully, with respect for the person receiving.",
      todayAction: "Choose a few good-condition books, clothes or toys together, and let your child help prepare them to give respectfully.",
      todayActionSupport: "Giving is not about clearing clutter. It is about thinking of another person's needs.",
      childLesson: "Let our children grow up knowing that giving is a meaningful part of living together.",
      aiaConnection: "A generous heart does not ask, \"What can I get?\" It learns to ask, \"What can I share?\"",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes in raising generous hearts.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A contemporary Tamil family living in Dubai at home. A parent and school-age child are carefully sorting clean, good-condition children's books, clothes and toys into a neat donation box. The child is choosing an item with a thoughtful expression while the parent explains that useful things can help another family. Warm lived-in apartment, subtle Dubai residential buildings through a window, realistic modest home clothing, candid documentary photography, natural daylight. Dignified, non-pitying mood. No text, logos, watermarks or stereotypes.",
      captionOpenerOverride: "Generosity grows when children learn to look beyond what they own.",
      captionCloserOverride: "Help them discover the joy of giving with care and dignity.",
      captionCtaOverride: "Tag a family that makes giving a habit.",
      hashtagsOverride: ["#AramInAction", "#TeachGenerosity", "#GivingWithDignity"],
    },
  },
  { episodeNumber: 57, tamilText: "திருமாலுக்கு அடிமை செய்", simpleMeaning: "Serve Narayana (Vishnu).", transliteration: "Thirumaalukku Adimai Sey", primaryTheme: "devotion", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    // This is a specifically Vaishnava devotional line (Notion's own row
    // insists it "should not be rewritten as a generic instruction that
    // removes the deity named") -- understanding/simpleMeaning keep the
    // Thirumal/Vishnu naming verbatim rather than generalising it.
    curated: {
      hookOverride: "What does devotion look like beyond prayer?",
      tagline: "For generations, devotion has also been expressed through sincere service.",
      ctaLabel: "Understand the verse. Live its lesson.",
      understanding: "This is a specifically Vaishnava devotional instruction: dedicate yourself to the service of Thirumal, or Vishnu. It should not be rewritten as a generic instruction that removes the deity named in the original line. For families who practise this tradition, children can understand devotion through prayer, reverence and sincere service connected to their faith.",
      familyAngle: "Your family is preparing for a visit to a Vishnu temple. Your child is interested in the prayers and offerings but does not understand why people also help clean, arrange or serve at the temple. It becomes an opportunity to talk about service as an expression of devotion.",
      todayAction: "If your family visits a Vishnu temple, involve your child in a small act of service, such as arranging offerings or helping keep the space tidy.",
      todayActionSupport: "This verse specifically speaks of service to Thirumal (Vishnu) — let the child's understanding grow through participation, not pressure.",
      childLesson: "Help children understand the traditions of their family with respect, meaning and lived experience.",
      aiaConnection: "Devotion is not only something we say. It is also something we practise with sincerity.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that passes its devotional values to the next generation.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child at a South Indian Vishnu temple in Dubai or a culturally authentic temple setting. The child is helping arrange simple flower offerings or hand out water under the gentle guidance of the parent, with a Vishnu shrine softly visible in the distant background, respectful and not overly ornate. Devotional atmosphere, modest traditional clothing, natural expressions, documentary photography, warm daylight. No readable signs, text, logos, watermarks or commercial staging.",
      captionOpenerOverride: "In this verse, Avvaiyar speaks specifically of serving Thirumal, or Vishnu.",
      captionCloserOverride: "For families who follow this tradition, let children experience devotion through understanding and sincere service.",
      captionCtaOverride: "Share this with someone who values living tradition.",
      hashtagsOverride: ["#Aathichoodi", "#TamilHeritage", "#VaishnavaTradition", "#AramInAction"],
    },
  },
  { episodeNumber: 58, tamilText: "தீவினை அகற்று", simpleMeaning: "Keep away from sinful or wrongful actions.", transliteration: "Theevinai Agatru", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "A wrong choice does not become right just because nobody finds out.",
      tagline: "The values we carry are revealed by the actions we choose.",
      ctaLabel: "Choose what does no harm.",
      understanding: "The verse instructs us to remove wrongful deeds from our conduct. It is a call to refrain from actions that are morally wrong, rather than merely avoiding being caught. In family life, this can mean teaching children honesty, fairness, accountability and care for the consequences of their actions.",
      familyAngle: "Your child finds a small amount of money on the floor at school. No one seems to have noticed it. They wonder whether to keep it or hand it to a teacher. A small moment becomes a lesson about choosing not to do what is wrong.",
      todayAction: "Use everyday situations to talk about right and wrong without shaming your child, starting with: \"If this belonged to someone else, what would be the fair thing to do?\"",
      todayActionSupport: "Practise returning what is not theirs, telling the truth and taking responsibility when they make a mistake.",
      childLesson: "Let our children learn to recognise a wrong choice and have the courage to choose differently.",
      aiaConnection: "Doing what is right matters most when we have the freedom to choose otherwise.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent raising children with integrity.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A contemporary Tamil school-age child in a Dubai home shows a small found coin or note to a parent, asking what to do. The parent calmly explains that it should be returned to its owner or handed to a responsible adult. Warm apartment interior, school bag nearby, authentic everyday clothing, candid documentary style, gentle thoughtful expressions, soft daylight. No readable currency details, text, logos, watermarks or stereotypes.",
      captionOpenerOverride: "Integrity is choosing what is right, even when nobody is checking.",
      captionCloserOverride: "Help children understand that our actions matter, not just the consequences we face.",
      captionCtaOverride: "Send this to a parent raising children with integrity.",
      hashtagsOverride: ["#AramInAction", "#IntegrityMatters", "#RaisingGoodHumans"],
    },
  },
  { episodeNumber: 59, tamilText: "துன்பத்திற்கு இடம் கொடேல்", simpleMeaning: "Do not abandon an effort out of fear of the physical discomfort that may come with trying.", transliteration: "Thunbathirku Idam Kodel", primaryTheme: "self-control", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 59 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Should one difficult day be enough to make us give up?",
      tagline: "Growth often asks us to stay with the effort, even when it feels uncomfortable.",
      ctaLabel: "Help children keep going.",
      understanding: "The traditional explanation speaks of not giving up an undertaking merely because effort brings bodily discomfort. It is about perseverance through the ordinary difficulty of trying, not ignoring injury, illness or genuine danger. In family life, help children distinguish between a task that is challenging and a situation that is unsafe. Encourage them to persist with support.",
      familyAngle: "Your child is learning to ride a bicycle. After a few wobbles and failed attempts, they want to stop. You know they are frustrated, but also that learning takes effort and practice. How can you encourage them without dismissing how difficult it feels?",
      todayAction: "When your child finds something difficult, acknowledge the feeling first, then agree on one manageable next attempt together.",
      todayActionSupport: "Teach persistence with encouragement, patience and sensible limits. Never ask a child to ignore pain or unsafe conditions.",
      childLesson: "Let us raise children who can meet challenges with courage, patience and good judgement.",
      aiaConnection: "Not every difficult moment is a sign to stop. Sometimes it is a sign that we are learning.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent encouraging a child to keep trying.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent in a Dubai community park gently encourages their school-age child who has paused beside a small bicycle after a difficult attempt. The child looks frustrated but willing to try again; the parent offers calm support rather than pushing. Safe open cycling path, greenery and residential buildings in the background, helmets and appropriate safety gear, warm late-afternoon light, candid documentary photography. No text, logos, watermarks or exaggerated expressions.",
      captionOpenerOverride: "A little difficulty does not always mean it is time to give up.",
      captionCloserOverride: "Encourage persistence, while teaching children to recognise their limits and stay safe.",
      captionCtaOverride: "Tag someone who helps children keep trying.",
      hashtagsOverride: ["#Aathichoodi", "#KeepTrying", "#ResilientKids", "#AramInAction"],
    },
  },
  { episodeNumber: 60, tamilText: "தூக்கி வினை செய்", simpleMeaning: "Begin an undertaking after understanding the means or method.", transliteration: "Thooki Vinaisey", primaryTheme: "responsibility", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 60 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Before you begin, have you thought the task through?",
      tagline: "Good decisions are rarely made by rushing in.",
      ctaLabel: "Pause. Understand. Then act.",
      understanding: "The traditional explanation advises understanding the appropriate method before starting an action. It encourages thought, preparation and practical judgement rather than impulsive action. In family life, children can learn to understand instructions, gather what they need and think through the steps before beginning.",
      familyAngle: "Your child wants to start a school project immediately. They begin cutting, gluing and decorating before reading the instructions. Halfway through, they realise they have missed an important requirement. A little planning could have saved time and effort.",
      todayAction: "Before starting a task, ask your child to explain what needs to be done, starting with: \"What needs to be done?\"",
      todayActionSupport: "Make planning a normal part of doing things well, not a reason to overthink every small decision.",
      childLesson: "Let us teach children that taking a moment to plan is also part of taking action.",
      aiaConnection: "A thoughtful beginning can prevent avoidable mistakes along the way.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent raising thoughtful problem-solvers.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child at a Dubai apartment dining table planning a school project before beginning. They are looking carefully at a simple instruction sheet with diagrams but no legible text, arranging paper, pencils and craft materials in order. The child is thinking through the steps while the parent guides calmly. Natural home environment, warm daylight, candid documentary photography, realistic expressions. No readable text, logos, watermarks or stereotypes.",
      captionOpenerOverride: "Rushing to begin can sometimes mean doing the work twice.",
      captionCloserOverride: "Teach children to understand the task, plan the steps and then get started.",
      captionCtaOverride: "Share this with a parent raising thoughtful problem-solvers.",
      hashtagsOverride: ["#Aathichoodi", "#ThinkBeforeYouAct", "#LifeSkillsForKids", "#AramInAction"],
    },
  },
  { episodeNumber: 61, tamilText: "தெய்வம் இகழேல்", simpleMeaning: "Do not speak disparagingly of God.", transliteration: "Deivam Igazhel", primaryTheme: "devotion", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Can we disagree without disrespecting what others hold sacred?",
      tagline: "Respect begins with understanding, even when beliefs differ.",
      ctaLabel: "Speak with care.",
      understanding: "The verse directly cautions against speaking contemptuously about the divine. It reflects the devotional outlook of the tradition in which the Aathichoodi was composed. In a family setting, this can be taught by explaining one's own faith with sincerity and modelling respectful speech about religious beliefs. The modern application should not erase the original devotional instruction.",
      familyAngle: "A child hears someone make a dismissive comment about a religious practice during a family conversation. They are unsure how to respond. The family has an opportunity to discuss faith, respect and how to speak about beliefs without insulting others.",
      todayAction: "When your child asks about God or a religious practice, invite the question rather than shutting it down, and explain what your family believes and why.",
      todayActionSupport: "Teach them not to mock or insult another person's faith — respectful understanding is stronger than fear of asking.",
      childLesson: "Let children grow in understanding without learning to ridicule what others hold sacred.",
      aiaConnection: "A belief can be deeply personal. The words we use around it can still show care and respect.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that values respectful conversations about faith.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child having a quiet conversation at home near a small, respectful family prayer space. The child is asking a thoughtful question and the parent listens patiently, explaining the importance of speaking respectfully about faith. Contemporary Dubai apartment, subtle traditional devotional details, warm natural light, authentic expressions, candid documentary photography. No visible deity depiction required, no text, logos, watermarks or stereotypes.",
      captionOpenerOverride: "Faith can be personal. Respectful speech is a choice we make every day.",
      captionCloserOverride: "Teach children to understand their tradition and speak about beliefs with care.",
      captionCtaOverride: "Share this with a family that values respectful conversations.",
      hashtagsOverride: ["#Aathichoodi", "#TamilTradition", "#RespectfulParenting", "#AramInAction"],
    },
  },
  { episodeNumber: 62, tamilText: "தேசத்தோடு ஒட்டி வாழ்", simpleMeaning: "Live in harmony with the people of the country where you reside; do not live in enmity with them.", transliteration: "Desathodu Otti Vaazh", primaryTheme: "community", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "A place becomes home when we learn to live well with the people around us.",
      tagline: "Belonging is built through respect, participation and understanding.",
      ctaLabel: "Be part of the community.",
      understanding: "The traditional explanation emphasises living without hostility alongside the people of one's country. It is a call to peaceful coexistence and social harmony. For Tamil families living in Dubai, the practical application is to respect the local community, understand shared expectations and contribute positively while retaining one's own cultural identity.",
      familyAngle: "Your child notices that neighbours in your building celebrate different festivals, speak different languages and follow different customs. They ask why everyone does things differently. It is a chance to explain how people from different backgrounds can live together with mutual respect.",
      todayAction: "Choose one small way to participate in your community together, such as greeting a neighbour or keeping shared spaces clean.",
      todayActionSupport: "Talk with your child about how everyone's small actions help people live together peacefully.",
      childLesson: "Let our children learn to respect the people and communities they are part of.",
      aiaConnection: "We do not have to be the same to live well together.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family raising children across cultures.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil family living in Dubai participating in a friendly residential community gathering with neighbours from different cultural backgrounds. Children share a simple activity at a communal table while adults greet one another warmly. Contemporary apartment community courtyard, subtle Dubai residential setting, inclusive everyday clothing, authentic candid expressions, natural daylight, documentary photography. No flags, readable signage, text, logos, watermarks or staged stereotypes.",
      captionOpenerOverride: "Belonging grows when we learn to live respectfully with the people around us.",
      captionCloserOverride: "Help children value their roots while becoming thoughtful members of the community they live in.",
      captionCtaOverride: "Share this with a family raising children across cultures.",
      hashtagsOverride: ["#Aathichoodi", "#TamilDiaspora", "#CommunityLiving", "#AramInAction"],
    },
  },
  { episodeNumber: 63, tamilText: "தையல் சொல் கேளேல்", simpleMeaning: "Do not act without examining matters simply by following your wife's words.", transliteration: "Thaiyalsol Kelel", primaryTheme: "family", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    // Notion's own row is explicit that the original line's gender
    // assumption (acting on "your wife's words" without investigation)
    // reflects its historical social context and should not be silently
    // rewritten as though it addressed everyone equally -- simpleMeaning/
    // understanding keep that specific wording rather than generalising
    // it; the contemporary family application (listen, verify, decide --
    // regardless of who the advice comes from) is in understanding/
    // todayAction, same as Notion's own row frames it.
    curated: {
      hookOverride: "Should we accept advice without thinking it through?",
      tagline: "Good judgement means listening carefully, then considering what is wise.",
      ctaLabel: "Think before you follow.",
      understanding: "The traditional commentary specifically cautions against acting without investigation merely on a wife's advice. This reflects the gender assumptions of its historical social context and should not be silently rewritten as though the original line addressed everyone equally. For a contemporary family application, we can preserve the underlying caution against unexamined advice: listen respectfully to others, consider the facts and consequences, and make a thoughtful decision. Good judgement applies regardless of gender.",
      familyAngle: "Your child hears two different suggestions about how to handle a disagreement with a friend. One suggestion sounds exciting, but could make the situation worse. You help your child pause, consider the consequences and decide what is fair.",
      todayAction: "When your child receives advice, ask them to think it through, starting with: \"Does this make sense?\"",
      todayActionSupport: "Explain that advice should be considered thoughtfully, whoever gives it — listening does not mean obeying without judgement.",
      childLesson: "Let us raise children who respect advice without surrendering their judgement.",
      aiaConnection: "Listening is important. Thinking for ourselves is important too.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent teaching thoughtful decision-making.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sit together at a dining table in a Dubai apartment, discussing a small disagreement with a friend. The child is considering two simple options represented by blank cards or drawings with no readable text. The parent listens and encourages thoughtful judgement rather than dictating the answer. Warm contemporary home, candid documentary photography, natural expressions, soft daylight. No text, logos, watermarks or stereotypes.",
      captionOpenerOverride: "Good advice deserves attention. Every decision still deserves thought.",
      captionCloserOverride: "Teach children to listen respectfully, examine the facts and think through the consequences.",
      captionCtaOverride: "Share this with a parent raising thoughtful decision-makers.",
      hashtagsOverride: ["#Aathichoodi", "#CriticalThinking", "#ThoughtfulParenting", "#AramInAction"],
    },
  },
  { episodeNumber: 64, tamilText: "தொன்மை மறவேல்", simpleMeaning: "Do not forget the old ways or heritage.", transliteration: "Thonmai Maravel", primaryTheme: "gratitude", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "What do our children carry from the generations before them?",
      tagline: "A language, a story, a practice. Heritage lives when we remember and understand it.",
      ctaLabel: "Keep the roots alive.",
      understanding: "The verse reminds us not to forget what has come from the past. Its meaning is a call to remember inherited traditions and ways of life. For families living away from their ancestral home, this can mean keeping Tamil language, family stories and meaningful cultural practices alive, while helping children understand their significance rather than following them without question.",
      familyAngle: "Your child asks why the family still speaks Tamil at home, celebrates a traditional festival or follows a custom that their friends may not know. Instead of saying \"because this is how we do it\", you share the story behind the practice.",
      todayAction: "Choose one family custom, festival memory or Tamil expression, and tell your child where it came from and what it means to your family.",
      todayActionSupport: "Invite grandparents to share their memories when possible — help children inherit understanding, not just instructions.",
      childLesson: "Let our children know not only where they come from, but the stories that make those roots meaningful.",
      aiaConnection: "A tradition stays alive when someone takes the time to pass its meaning on.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with someone preserving family heritage for the next generation.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil grandparent and school-age grandchild in a contemporary Dubai home looking together at an old family photograph album and a small traditional household object. A parent sits nearby, listening as the grandparent shares a memory. Warm intergenerational connection, authentic Tamil family appearance, lived-in apartment, soft natural daylight, candid documentary photography. No readable text, logos, watermarks, staged nostalgia or stereotypes.",
      captionOpenerOverride: "Heritage is more than what we inherit. It is what we take the time to understand and pass on.",
      captionCloserOverride: "Share a Tamil word, family story or tradition with your child today.",
      captionCtaOverride: "Send this to someone keeping their roots alive across generations.",
      hashtagsOverride: ["#TamilHeritage", "#TamilAtHome", "#IntergenerationalLearning", "#AramInAction"],
    },
  },
  { episodeNumber: 65, tamilText: "தோற்பன தொடரேல்", simpleMeaning: "Do not pursue an undertaking when you know it will end in failure.", transliteration: "Thorpana Thodarel", primaryTheme: "responsibility", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 65 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Is persistence always the right choice?",
      tagline: "Wisdom is knowing when to continue and when a plan needs to change.",
      ctaLabel: "Choose your efforts wisely.",
      understanding: "The traditional explanation advises against beginning or continuing an undertaking when its failure is already known. It is a reminder to use judgement before investing effort in a course that cannot succeed. In family life, children can learn to assess a plan, recognise when it is not working and choose a wiser course. This is not an instruction to quit every difficult task; it is about avoiding knowingly futile efforts.",
      familyAngle: "Your child keeps trying the same approach to solve a difficult puzzle, but it is not working. They are becoming frustrated and refusing to try another way. You help them recognise that changing strategy is not the same as giving up.",
      todayAction: "When your child gets stuck, ask them to reflect, starting with: \"Is this approach working?\"",
      todayActionSupport: "Praise the ability to reflect and adapt — help children understand the difference between wisely changing direction and giving up.",
      childLesson: "Let us help children combine perseverance with good judgement.",
      aiaConnection: "Courage is not only about carrying on. Sometimes wisdom is choosing a better way forward.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent teaching children to make thoughtful choices.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child at a Dubai apartment table working on a challenging jigsaw puzzle or simple construction activity. The child pauses, looks thoughtfully at the pieces, and the parent gently suggests trying a different approach. The mood is calm and encouraging, showing problem-solving rather than failure. Contemporary lived-in home, natural daylight, candid documentary photography, authentic expressions. No text, logos, watermarks or exaggerated expressions.",
      captionOpenerOverride: "Persistence matters. So does knowing when a plan will not work.",
      captionCloserOverride: "Help children learn to pause, assess and choose a wiser way forward.",
      captionCtaOverride: "Share this with a parent teaching thoughtful problem-solving.",
      hashtagsOverride: ["#Aathichoodi", "#WiseChoices", "#ProblemSolvingKids", "#AramInAction"],
    },
  },
  { episodeNumber: 66, tamilText: "நன்மை கடைப்பிடி", simpleMeaning: "Continue doing good deeds firmly, even when obstacles arise.", transliteration: "Nanmai Kadaipidi", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Doing good is easy when everything goes well. What about when it becomes difficult?",
      tagline: "A good action becomes a value when we stay committed to it.",
      ctaLabel: "Keep choosing what is right.",
      understanding: "The verse teaches steadfastness in doing what is good. It is not simply about being pleasant; it asks us to remain committed to beneficial and righteous actions despite difficulties. In family life, children can learn to keep choosing kindness, fairness and responsibility even when those choices require effort.",
      familyAngle: "Your child notices that a classmate is often left out during group activities. Including them may mean changing the usual plan or giving up a preferred role. You talk about choosing what is kind and fair, even when it takes extra effort.",
      todayAction: "Choose one small good action as a family each week, such as including someone or helping a neighbour, and when it becomes inconvenient, talk about why it still matters.",
      todayActionSupport: "Build goodness through steady practice, not occasional grand gestures.",
      childLesson: "Let children see that goodness is something we practise consistently.",
      aiaConnection: "Doing good once is a moment. Continuing to do good, even when it is difficult, is a value.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes small good actions shape character.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child in a contemporary Dubai apartment building common area or community park, kindly inviting another child who is standing alone to join a simple activity. The children are interacting naturally, with the parent observing warmly without directing the moment. Candid documentary photography, genuine expressions, soft daylight, modern Dubai family environment. No text, logos, watermarks or staged promotional feel.",
      captionOpenerOverride: "Goodness is not only what we do when it is easy. It is what we continue to choose when it takes effort.",
      captionCloserOverride: "Help children stay committed to kindness, fairness and doing what is right.",
      captionCtaOverride: "Share this with a family raising children with strong values.",
      hashtagsOverride: ["#Aathichoodi", "#ChooseGoodness", "#TamilHeritage", "#AramInAction"],
    },
  },
  { episodeNumber: 67, tamilText: "நாடு ஒப்பன செய்", simpleMeaning: "Do good things that the people of the country can broadly agree are beneficial.", transliteration: "Naadu Oppana Sey", primaryTheme: "community", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Do our choices make life better for the people around us?",
      tagline: "A good society is built when we think beyond ourselves.",
      ctaLabel: "Choose what benefits everyone.",
      understanding: "The traditional explanation encourages actions that are good and acceptable to the wider society. It points towards public-minded conduct, not merely doing whatever is popular. In modern family life, this can mean considering the common good, fairness and the effect our choices have on the community.",
      familyAngle: "Your apartment community is discussing how to keep the shared play area clean and safe. Some families leave toys behind or ignore the common rules. Your child asks why everyone should follow the same arrangements when each family has its own preferences.",
      todayAction: "When a family or community decision affects everyone, ask your child who will be helped and whether the choice is fair.",
      todayActionSupport: "Explain that a good decision is not just convenient for us; it should be beneficial and reasonable for the wider community.",
      childLesson: "Teach children to ask not only, \"Is this good for me?\" but also, \"Is this good for everyone?\"",
      aiaConnection: "A thoughtful choice looks beyond personal convenience and considers the people who share our world.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that values community-minded living.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child in a Dubai residential community park, joining a few neighbours in a simple community clean-up or arranging shared play equipment neatly. Show cooperative participation across families, a safe clean shared space, contemporary apartment buildings in the background. Candid documentary photography, warm natural daylight, realistic expressions. No text, logos, watermarks or staged corporate volunteering.",
      captionOpenerOverride: "A better community begins when we think beyond our own convenience.",
      captionCloserOverride: "Teach children to consider fairness, shared responsibility and the common good.",
      captionCtaOverride: "Share this with a family that believes good values build good communities.",
      hashtagsOverride: ["#Aathichoodi", "#CommonGood", "#CommunityValues", "#AramInAction"],
    },
  },
  { episodeNumber: 68, tamilText: "நிலையில் பிரியேல்", simpleMeaning: "Do not fall away from your good state or standing.", transliteration: "Nilaiyil Piriyel", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "When life changes, what should we hold on to?",
      tagline: "Do not let changing circumstances pull you away from a good and principled way of living.",
      ctaLabel: "Stay grounded in what is right.",
      understanding: "The traditional explanation advises a person not to descend from a good and established state. Here, \"நிலை\" is about one's good standing or condition, not simply remaining in the same job, rank or social position. A contemporary application is to remain grounded in good character and principles through changing circumstances, while continuing to learn and improve.",
      familyAngle: "Your child sees classmates changing their behaviour to fit into a group. They wonder whether they should also join in, even when the group is being unkind to someone. You talk about staying true to good values while still being open to learning and growing.",
      todayAction: "Talk about one value your family wants to hold on to, and when your child faces peer pressure, ask what choice would reflect that value.",
      todayActionSupport: "Remind them that growing and changing is healthy, but abandoning what is right just to fit in can hurt them and others.",
      childLesson: "Raise children who can grow with the world without losing their sense of what is right.",
      aiaConnection: "Life will change. The people around us may change too. Let our good values remain a steady guide.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent teaching children to stay grounded.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child walking together along a Dubai school campus pathway after school. The child is talking thoughtfully about a social situation, while the parent listens with calm reassurance. Other children are visible in the distance, naturally grouped, without depicting bullying or conflict. Contemporary setting, warm daylight, candid documentary photography, authentic expressions. No text, logos or watermarks.",
      captionOpenerOverride: "Growing up means changing. It does not mean giving up the values that guide us.",
      captionCloserOverride: "Help children stay grounded in honesty, kindness and fairness, even when circumstances change.",
      captionCtaOverride: "Share this with a family raising children with strong values.",
      hashtagsOverride: ["#Aathichoodi", "#StayGrounded", "#GoodCharacter", "#AramInAction"],
    },
  },
  { episodeNumber: 69, tamilText: "நீர் விளையாடேல்", simpleMeaning: "Do not swim or play in floodwater.", transliteration: "Neervilai Yaadel", primaryTheme: "self-control", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 69 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Some risks look like harmless fun. But do children always recognise the danger?",
      tagline: "Knowing when not to take a risk is also good judgement.",
      ctaLabel: "Teach safety before danger appears.",
      understanding: "The traditional explanation warns against playing or swimming in overflowing, dangerous water. It is a practical safety instruction, not a prohibition against every form of supervised water activity. For families today, the lesson is to recognise water hazards, respect safety boundaries and never treat floodwater or fast-moving water as a place to play.",
      familyAngle: "During a family outing, your child sees water flowing strongly after heavy rain and wants to step in or play near it. It looks exciting to them, but the moving water may be deeper and stronger than it appears.",
      todayAction: "Teach children never to play in floodwater, drainage channels, fast-moving water or unfamiliar water bodies.",
      todayActionSupport: "During outings, agree on clear boundaries and stay close to children near pools, beaches and waterways — water can be deeper or stronger than it looks.",
      childLesson: "Teach children to recognise danger around water and to follow safety boundaries every time.",
      aiaConnection: "A moment of excitement is never worth risking a child's safety.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this reminder with families, especially during rainy days and outings.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent holding their school-age child's hand at a safe distance from a visibly fast-flowing rainwater channel or flooded walkway in Dubai after rain. The parent calmly points out the danger while the child watches attentively. Clear visual separation from the water, no one entering it, safe public path, realistic post-rain environment, candid documentary photography, soft overcast daylight. No text, logos or watermarks.",
      captionOpenerOverride: "Water can look inviting and still be dangerous. Safety must come before curiosity.",
      captionCloserOverride: "Teach children to stay away from floodwater and fast-moving water, and to follow safe boundaries near every water body.",
      captionCtaOverride: "Share this important reminder with parents.",
      hashtagsOverride: ["#Aathichoodi", "#WaterSafety", "#ChildSafety", "#AramInAction"],
    },
  },
  { episodeNumber: 70, tamilText: "நுண்மை நுகரேல்", simpleMeaning: "Do not consume excessive amounts of snacks that can lead to ill health.", transliteration: "Nunmai Nugarel", primaryTheme: "self-control", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 70 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "A small snack may seem harmless. But what happens when it becomes an everyday habit?",
      tagline: "Care for the body through thoughtful everyday choices.",
      ctaLabel: "Choose with awareness.",
      understanding: "The traditional commentary cautions against eating too many small snack foods that may cause illness. The emphasis is on excess and its effect on health. In contemporary family life, this can be applied as mindful eating: build balanced habits, avoid excess and guide children without food shaming or unnecessary restriction.",
      familyAngle: "After school, your child reaches for packaged snacks and sweet drinks every day. They are convenient, familiar and easy to ask for. You want to guide healthier habits without making food a source of guilt or conflict.",
      todayAction: "Prepare a few balanced snack options together and let your child help choose, talking about how food helps the body feel and function.",
      todayActionSupport: "Keep highly sugary or heavily processed snacks as occasional choices rather than automatic daily habits — model balance instead of using fear or shame.",
      childLesson: "Help children develop a balanced relationship with food, guided by care and awareness.",
      aiaConnection: "Healthy habits are built through everyday choices, not through fear or strictness.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family building healthy routines together.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child in a bright contemporary Dubai apartment kitchen preparing a simple after-school snack together. Fresh fruit, yoghurt and a small bowl of nuts or other age-appropriate snack options are arranged naturally on the counter. The child is helping wash or portion food while the parent guides gently. Warm daylight, realistic home environment, candid documentary photography. No packaging brands, readable text, logos or watermarks.",
      captionOpenerOverride: "Healthy habits grow through small, thoughtful choices repeated every day.",
      captionCloserOverride: "Guide children towards balance and mindful snacking without turning food into guilt or conflict.",
      captionCtaOverride: "Share this with a family building healthier routines.",
      hashtagsOverride: ["#Aathichoodi", "#HealthyHabits", "#MindfulEating", "#AramInAction"],
    },
  },
  { episodeNumber: 71, tamilText: "நூல் பல கல்", simpleMeaning: "Read many books that develop knowledge.", transliteration: "Noolpala Kal", primaryTheme: "education", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Learning should not stop when the school day ends.",
      tagline: "Every book opens a door to a new idea, a different world or a deeper understanding.",
      ctaLabel: "Keep curiosity growing.",
      understanding: "The verse encourages learning through a wide range of books. It values reading as a way to expand knowledge and understanding, not merely as preparation for examinations. For children today, this means exploring different subjects, stories and perspectives, and developing the habit of lifelong learning.",
      familyAngle: "Your child finishes homework and reaches for a screen. There is little interest in picking up a book unless school requires it. You want reading to feel like an enjoyable part of family life, not another assignment.",
      todayAction: "Set aside 15 minutes for reading together, letting your child choose from stories, nature, science or books in Tamil and other languages.",
      todayActionSupport: "Ask what surprised them or what they want to learn more about — let curiosity, not pressure, lead the habit.",
      childLesson: "Keep books, questions and conversations alive in your home.",
      aiaConnection: "A child who learns to love reading discovers that learning can continue far beyond the classroom.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family raising curious readers.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child reading different books together in a cosy corner of a contemporary Dubai apartment. A small varied stack of storybooks, illustrated non-fiction and age-appropriate books is nearby. The child is engaged and curious, pointing to something on a page while the parent listens. Warm natural window light, authentic candid expressions, documentary photography. No readable book titles, text, logos or watermarks.",
      captionOpenerOverride: "School teaches many things. A love of reading helps children keep learning for life.",
      captionCloserOverride: "Make room for stories, discovery and books in every language your family treasures.",
      captionCtaOverride: "Tag a family that loves reading together.",
      hashtagsOverride: ["#Aathichoodi", "#LoveOfReading", "#CuriousMinds", "#TamilHeritage"],
    },
  },
  { episodeNumber: 72, tamilText: "நெற்பயிர் விளைவு செய்", simpleMeaning: "Make the cultivation of paddy your livelihood.", transliteration: "Nerpayir Vilaivu Sey", primaryTheme: "gratitude", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    // Notion's own row is explicit that the original is a specific
    // occupational instruction (cultivate paddy as one's livelihood) and
    // that the modern respect-for-farming application "does not replace"
    // it -- understanding keeps both, rather than only the modern
    // reading. primaryTheme changed from "responsibility" to "gratitude"
    // to match: the curated copy is about gratitude for food and the
    // people who grow it, not task-completion responsibility.
    curated: {
      hookOverride: "Have we ever stopped to think about the work behind the food on our table?",
      tagline: "Every grain carries the effort of people who grow and nurture it.",
      ctaLabel: "Respect the hands that feed us.",
      understanding: "The original instruction specifically encourages cultivating paddy as one's occupation. It reflects the importance of agriculture and rice cultivation in the society of its time. For families today, especially those living away from agricultural life, we can connect the lesson to respect for farming, food production and the labour that sustains our communities. This modern application does not replace the original occupational instruction.",
      familyAngle: "At dinner, your child leaves rice uneaten and asks why the family talks so much about not wasting food. It becomes a chance to explain where rice comes from, the work involved in growing it and the people whose livelihoods depend on agriculture.",
      todayAction: "Show children how rice and other foods are grown, harvested and brought to the table — visit a farm, speak with a grower, or grow a small plant at home.",
      todayActionSupport: "Involve children in serving appropriate portions and avoiding food waste — build gratitude through understanding, not guilt.",
      childLesson: "Help children respect food, farming and the people who make our meals possible.",
      aiaConnection: "The rice on our plate did not appear by itself. It carries the work, knowledge and care of many people.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that teaches gratitude through everyday life.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child visiting a green paddy field in Tamil Nadu during a family trip, with a farmer working in the field in the middle distance. The parent gently shows the child the growing rice plants. Authentic agricultural landscape, realistic paddy cultivation, respectful portrayal of the farmer, warm early morning light, candid documentary photography. No text, logos, watermarks or romanticised stereotypes.",
      captionOpenerOverride: "Before food reaches our table, many hands have worked to grow and bring it to us.",
      captionCloserOverride: "Teach children to respect farmers, value food and understand the effort behind every meal.",
      captionCtaOverride: "Share this with a family that believes gratitude begins at home.",
      hashtagsOverride: ["#Aathichoodi", "#RespectFarmers", "#FoodGratitude", "#TamilHeritage"],
    },
  },
  { episodeNumber: 73, tamilText: "நேர்பட ஒழுகு", simpleMeaning: "Live honestly and follow the righteous path without departing from good conduct.", transliteration: "Nerpada Ozhugu", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Doing the right thing is not always the easiest choice.",
      tagline: "Integrity means choosing the honest path, even when nobody is watching.",
      ctaLabel: "Let actions speak clearly.",
      understanding: "The verse calls for upright conduct and a life guided by integrity. It is broader than simply telling the truth in one situation; it asks a person to behave consistently along a just and principled path. In family life, this includes honesty, fairness, accountability and doing the right thing even when it is inconvenient.",
      familyAngle: "Your child accidentally damages something at home or makes a mistake during homework. They consider hiding it because they are worried about being scolded. You have an opportunity to show that telling the truth and taking responsibility matter more than pretending to be perfect.",
      todayAction: "When a mistake happens, give your child space to explain what happened, listen before reacting, then work together on how to put things right.",
      todayActionSupport: "Keep family rules consistent: tell the truth, admit mistakes and take responsibility for repairing harm.",
      childLesson: "Let children experience a home where truth is welcomed and mistakes become opportunities to learn.",
      aiaConnection: "Integrity is built in the small moments when we choose honesty over hiding and responsibility over excuses.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that values integrity.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting together at a table in a contemporary Dubai apartment. The child is honestly explaining a small mistake, such as a torn craft project or a harmless spill, while the parent listens calmly and reassuringly. The scene conveys trust, honesty and responsibility, not punishment. Soft daylight, genuine expressions, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Integrity is choosing the honest path, even when telling the truth feels difficult.",
      captionCloserOverride: "Help children practise honesty, fairness and responsibility in everyday moments.",
      captionCtaOverride: "Share this with a parent raising children of good character.",
      hashtagsOverride: ["#Aathichoodi", "#Integrity", "#HonestyAtHome", "#AramInAction"],
    },
  },
  { episodeNumber: 74, tamilText: "நைவினை நணுகேல்", simpleMeaning: "Do not engage in harmful actions that would cause others distress.", transliteration: "Naivinai Nanugel", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "A quick reaction can leave someone carrying the hurt for a long time.",
      tagline: "Think about the pain our actions may cause before we act.",
      ctaLabel: "Choose not to harm.",
      understanding: "The verse warns against actions that make other people suffer. It asks us to consider the consequences of our conduct for those around us. In modern family life, this includes avoiding cruelty, bullying, deliberate humiliation and actions that cause avoidable harm. Children can learn to manage difficult feelings without hurting others.",
      familyAngle: "Your child is upset after losing a game and wants to say something hurtful to the child who won. You help them pause and understand that disappointment is real, but it does not give us the right to hurt someone else.",
      todayAction: "When your child is angry or disappointed, help them name the feeling before responding, starting with: \"Could this hurt someone?\"",
      todayActionSupport: "Practise apologising and making amends when harm has happened — strong feelings are understandable, but hurting others is not an acceptable way to express them.",
      childLesson: "Raise children who pause, consider and care about the effect of their actions.",
      aiaConnection: "We cannot control every feeling that rises within us. We can learn to choose actions that do not cause others harm.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family teaching empathy and responsibility.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. Two school-age children in a Dubai community park after a friendly game. One child looks disappointed after losing, while a Tamil parent kneels nearby and gently guides a calm conversation. The other child is present without looking distressed. The mood is empathetic and realistic, showing a moment of learning to manage feelings without hurting others. Natural daylight, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Feeling upset is human. Choosing to hurt someone is not the answer.",
      captionCloserOverride: "Help children pause, manage strong feelings and consider how their actions affect others.",
      captionCtaOverride: "Share this with a family raising empathetic children.",
      hashtagsOverride: ["#Aathichoodi", "#Empathy", "#KindnessMatters", "#AramInAction"],
    },
  },
  { episodeNumber: 75, tamilText: "நொய்ய உரையேல்", simpleMeaning: "Do not speak trivial words that have no value or purpose.", transliteration: "Noiya Uraiyel", primaryTheme: "speech", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-11).
    curated: {
      hookOverride: "Do all words deserve to be spoken?",
      tagline: "Words that add no value can distract, diminish or hurt.",
      ctaLabel: "Speak with thought and purpose.",
      understanding: "The traditional explanation cautions against speaking empty or insignificant words. It encourages care in speech and a preference for words that have meaning or usefulness. This does not mean children should stay silent or avoid light-hearted conversation. It means learning to avoid needless talk that wastes time, spreads rumours or diminishes others.",
      familyAngle: "During a family gathering, your child repeats a rumour they heard at school. The story is not useful and may embarrass another child. You explain why repeating every piece of talk is not harmless, and why it is worth thinking before speaking.",
      todayAction: "Before repeating something, ask whether it is true, useful and kind.",
      todayActionSupport: "Encourage children to share ideas and speak freely, while learning not to spread rumours or mock others — model thoughtful speech in the way adults talk about other people.",
      childLesson: "Help children understand when words add value, and when silence or a kinder response is better.",
      aiaConnection: "Thoughtful speech does not mean speaking less out of fear. It means choosing words with care.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that values meaningful conversations.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting together at a dining table during a relaxed family gathering in a contemporary Dubai home. The child is speaking while the parent listens attentively and gently encourages thoughtful conversation. Other family members are softly present in the background, engaged in warm conversation. Natural expressions, candid documentary photography, warm indoor daylight. No text, logos or watermarks.",
      captionOpenerOverride: "Words can build understanding, or they can spread noise and hurt. Choose them with care.",
      captionCloserOverride: "Teach children to avoid rumours and hurtful talk while keeping their curiosity and voices alive.",
      captionCtaOverride: "Share this with a family that values thoughtful conversations.",
      hashtagsOverride: ["#Aathichoodi", "#ThoughtfulSpeech", "#WordsMatter", "#AramInAction"],
    },
  },
  { episodeNumber: 76, tamilText: "நோய்க்கு இடம் கொடேல்", simpleMeaning: "Do not create conditions for illness through excess in food, sleep and similar habits.", transliteration: "Noikku Idam Kodel", primaryTheme: "self-control", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 76 (2026-11), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Our daily routines shape how we feel and function.",
      tagline: "Rest, food and movement all need balance.",
      ctaLabel: "Build habits that care for the body.",
      understanding: "The traditional explanation warns against excess in eating, sleeping and other habits that may lead to ill health. It encourages moderation and care for the body. In family life today, this can mean building balanced routines around food, rest, activity and everyday wellbeing. It is a general principle of moderation, not a substitute for medical guidance.",
      familyAngle: "On weekends, your child stays up late, skips a proper meal and spends long hours sitting with a screen. By the start of the school week, they feel tired and struggle to settle into their routine.",
      todayAction: "Create a predictable family rhythm for meals, sleep, movement and screen time, keeping bedtime and wake-up times reasonably consistent, including on weekends.",
      todayActionSupport: "Invite children to help plan simple meals and choose enjoyable physical activities — teach balance through habits, not fear.",
      childLesson: "Help children discover balance through nourishing food, enough rest and active family time.",
      aiaConnection: "Caring for ourselves is built into the ordinary rhythm of each day.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family building healthy everyday routines.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child preparing for a calm evening routine in a contemporary Dubai apartment. The child is putting away a tablet while the parent helps set out a school bag and a glass of water, with a simple bedtime routine visible in the background. Warm soft evening light, peaceful realistic home atmosphere, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Wellbeing is shaped by the small habits we repeat: how we eat, rest, move and spend our time.",
      captionCloserOverride: "Build balanced family routines that help children care for their bodies and minds.",
      captionCtaOverride: "Share this with a family working towards healthier everyday habits.",
      hashtagsOverride: ["#Aathichoodi", "#HealthyRoutines", "#FamilyWellbeing", "#AramInAction"],
    },
  },
  { episodeNumber: 77, tamilText: "பழிப்பன பகரேல்", simpleMeaning: "Do not speak words that wise and discerning people would condemn.", transliteration: "Pazhippana Pagarel", primaryTheme: "speech", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "Words can leave a mark long after a conversation ends.",
      tagline: "Before speaking, ask whether your words are worthy of being heard.",
      ctaLabel: "Choose words with care.",
      understanding: "The traditional explanation warns against degrading, blameworthy speech, including falsehood and harsh words. In family life today, this means avoiding insults, humiliation, cruel remarks and speech that needlessly harms another person. It does not mean avoiding honest or difficult conversations; it means expressing them with dignity.",
      familyAngle: "In a family WhatsApp group, someone makes a hurtful comment about another person. Others begin repeating it as a joke. Your child notices and asks why people speak this way about someone who is not present.",
      todayAction: "When discussing someone who is not present, ask whether the words are fair, necessary and respectful.",
      todayActionSupport: "If they have hurt someone, help them take responsibility and make amends — let children hear adults speak about others with dignity.",
      childLesson: "Let children learn that the dignity of another person matters, whether that person is in the room or not.",
      aiaConnection: "A joke is not harmless when it depends on humiliating someone.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes words should build, not wound.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting together at a dining table in a contemporary Dubai apartment, calmly discussing something on a smartphone. The screen is turned away and shows no readable content. The parent listens and explains thoughtfully while the child reflects. Warm natural indoor light, authentic expressions, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Our words reveal the values we carry. A laugh is never worth another person's humiliation.",
      captionCloserOverride: "Teach children to avoid insults, cruel jokes and hurtful speech, even when others join in.",
      captionCtaOverride: "Share this with someone who values respectful communication.",
      hashtagsOverride: ["#Aathichoodi", "#RespectfulSpeech", "#WordsMatter", "#TamilHeritage", "#AramInAction"],
    },
  },
  { episodeNumber: 78, tamilText: "பாம்பொடு பழகேல்", simpleMeaning: "Do not associate closely with people who have a harmful or dangerous nature, like a snake.", transliteration: "Paambodu Pazhagel", primaryTheme: "community", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 78 (2026-12), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "Not every friendly face has a good influence.",
      tagline: "Choose the company that helps you grow, not the company that slowly pulls you towards harm.",
      ctaLabel: "Be thoughtful about your circle.",
      understanding: "The traditional image uses the snake as a warning against dangerous company. The point is to avoid close association with those whose conduct may bring harm. For children today, this means recognising repeated harmful influence and choosing friendships where people treat one another with care and respect. It is not a reason to label or reject someone because of a single mistake.",
      familyAngle: "Your child enjoys spending time with a group of friends. But lately, they have started copying unkind behaviour and breaking rules just to fit in. You help them recognise how company can influence choices.",
      todayAction: "Ask your child how they feel around their friends, starting with: \"Do you feel safe, respected and free to make good choices?\"",
      todayActionSupport: "Talk through examples of peer pressure and practise simple ways to say no or step away — do not judge a friend by one mistake, but notice repeated patterns of harmful behaviour.",
      childLesson: "Help children choose friendships that make room for kindness, honesty and good judgement.",
      aiaConnection: "The people around us can influence the choices we make.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent guiding children through friendship and peer pressure.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child walking together through a Dubai neighbourhood park after school. The child is talking about friends while the parent listens attentively. A small group of children can be seen playing in the distant background, naturally and peacefully. Contemporary Dubai residential setting, warm late-afternoon light, authentic candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "The right friendships help us become better. The wrong influence can slowly pull us away from our values.",
      captionCloserOverride: "Help children recognise healthy friendships and step away from repeated harmful influence.",
      captionCtaOverride: "Share this with a parent navigating the world of childhood friendships.",
      hashtagsOverride: ["#Aathichoodi", "#HealthyFriendships", "#PeerPressure", "#ParentingWithPurpose", "#AramInAction"],
    },
  },
  { episodeNumber: 79, tamilText: "பிழைபடச் சொல்லேல்", simpleMeaning: "Do not speak in a way that creates fault or leads to wrongdoing.", transliteration: "Pizhaipada Sollel", primaryTheme: "honesty", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "A careless statement can create a problem that was never there.",
      tagline: "Check what you know before you say it as fact.",
      ctaLabel: "Speak accurately.",
      understanding: "The traditional commentary cautions against speech that causes an error or fault. It includes speaking inaccurately or saying things that may lead to unjust consequences. In modern family life, this means checking facts, avoiding false accusations and being careful not to present guesses or rumours as truth.",
      familyAngle: "Your child hears a story at school and repeats it at home as though it is true. Later, you discover that important details were missing. You explain why it matters to check before repeating something.",
      todayAction: "When your child shares surprising news, ask: \"How do you know? Who told you?\"",
      todayActionSupport: "Teach the difference between what they saw, what they heard and what they are guessing — encourage them to correct a mistake openly when they discover one.",
      childLesson: "Teach children to check what is true, speak carefully and correct themselves when they are wrong.",
      aiaConnection: "Once words leave us, they can travel further than we intended.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family raising thoughtful communicators.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting at a kitchen table in a contemporary Dubai apartment, looking together at a notebook while discussing a story the child heard. The parent gently asks questions and the child thinks carefully. Smartphone placed nearby but screen blank and unreadable. Soft daylight, authentic expressions, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Before repeating a story, make sure it is true. Accuracy is also a form of responsibility.",
      captionCloserOverride: "Help children distinguish facts from guesses and avoid spreading rumours or false claims.",
      captionCtaOverride: "Share this with someone who values truthful communication.",
      hashtagsOverride: ["#Aathichoodi", "#ThinkBeforeYouSpeak", "#TruthMatters", "#DigitalResponsibility", "#AramInAction"],
    },
  },
  { episodeNumber: 80, tamilText: "பீடு பெற நில்", simpleMeaning: "Stand firm on the good path so that you may attain honour and respect.", transliteration: "Peedu Perranil", primaryTheme: "character", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "Respect is not something we demand. It grows from the way we live.",
      tagline: "Stand by values that make you worthy of trust.",
      ctaLabel: "Live with dignity.",
      understanding: "The traditional explanation urges a person to remain on a good and honourable path and live in a way that earns dignity. In family life, this means building self-respect through integrity, responsibility and principled conduct, rather than seeking admiration through status or display.",
      familyAngle: "Your child sees someone being praised for popularity or expensive possessions. They wonder whether those things are what make a person important. You talk about the quiet strength of honesty, responsibility and good conduct.",
      todayAction: "When your child faces a difficult choice, ask which action they would be proud to stand by later.",
      todayActionSupport: "Praise integrity and effort rather than status, popularity or possessions — let children see adults practise the same values.",
      childLesson: "Raise children who find confidence in good character and the courage to do what is right.",
      aiaConnection: "A person's worth is not measured by what they own or how many people applaud them.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes dignity begins with conduct.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child walking together in a contemporary Dubai residential community, sharing a thoughtful conversation. The child looks engaged while the parent speaks gently. Everyday clothing, modest realistic setting, warm late-afternoon sunlight, candid documentary photography. The mood conveys confidence, dignity and trust without luxury displays. No text, logos or watermarks.",
      captionOpenerOverride: "Real dignity is built through the choices we make when nobody is applauding.",
      captionCloserOverride: "Help children build self-respect through honesty, responsibility and good conduct.",
      captionCtaOverride: "Share this with a family raising children of character.",
      hashtagsOverride: ["#Aathichoodi", "#Dignity", "#GoodCharacter", "#ValuesAtHome", "#AramInAction"],
    },
  },
  { episodeNumber: 81, tamilText: "புகழ்ந்தாரைப் போற்றி வாழ்", simpleMeaning: "Live by protecting and supporting those who place their trust in you.", transliteration: "Pugazhndhaarai Potri Vaazh", primaryTheme: "responsibility", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    // primaryTheme changed from "gratitude" to "responsibility" to match
    // the curated copy (the duty to protect those who trust and depend
    // on you, not thankfulness).
    curated: {
      hookOverride: "When someone places their trust in us, what do we owe them?",
      tagline: "Care for the people who depend on you. Do not take their trust lightly.",
      ctaLabel: "Be worthy of trust.",
      understanding: "The traditional commentary explains this as caring for and protecting those who look up to, depend on or trust you. In family life, this applies to the responsibility we carry towards children, relatives, friends and others who rely on our care. Trust should be honoured through dependable actions.",
      familyAngle: "A younger cousin or family friend looks up to your child and asks for help with schoolwork. Your child is busy but notices how much the younger one relies on them. You talk about the responsibility that comes with being trusted.",
      todayAction: "Give children small, age-appropriate opportunities to care for someone who trusts them, such as helping a younger sibling or keeping a promise.",
      todayActionSupport: "If they cannot fulfil a promise, encourage them to communicate honestly rather than disappear or make excuses — show that trust is protected through consistent actions.",
      childLesson: "Teach children that those who rely on them deserve care, honesty and support.",
      aiaConnection: "Being trusted is a gift. Being dependable is how we honour it.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with someone who believes trust is built through action.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. Two Tamil children of different ages sitting together at a table in a contemporary Dubai home, with the older child patiently helping the younger child with a school exercise. A parent watches warmly from nearby. Realistic books and stationery, natural expressions, warm indoor daylight, candid documentary photography. No readable text, logos or watermarks.",
      captionOpenerOverride: "When someone trusts us, our responsibility is to be worthy of that trust.",
      captionCloserOverride: "Teach children to care for those who depend on them and to keep the promises they make.",
      captionCtaOverride: "Share this with a family that values dependable relationships.",
      hashtagsOverride: ["#Aathichoodi", "#Trust", "#Responsibility", "#FamilyValues", "#AramInAction"],
    },
  },
  { episodeNumber: 82, tamilText: "பூமி திருத்தி உண்", simpleMeaning: "Cultivate the land and earn your food from it.", transliteration: "Bhoomi Thiruthi Un", primaryTheme: "gratitude", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    // Same fidelity note as Episode 72's paddy-cultivation line: Notion's
    // own row is explicit that the modern respect-for-farming connection
    // "does not replace the original instruction to cultivate the land" --
    // understanding keeps both. primaryTheme changed from "responsibility"
    // to "gratitude" to match, same precedent as Episode 72.
    curated: {
      hookOverride: "Food does not simply appear on our plates.",
      tagline: "It begins with land, knowledge, labour and patience.",
      ctaLabel: "Respect the work that feeds us.",
      understanding: "The traditional explanation specifically encourages preparing and cultivating one's agricultural land to produce food. It reflects the importance of farming and productive work. For families today, this can open conversations about agriculture, food security, the dignity of farmers and the labour behind every meal. This contemporary connection does not replace the original instruction to cultivate the land.",
      familyAngle: "Your child sees rice left uneaten after dinner and does not understand why wasting food matters. You talk about the people who grow our food and the care needed to bring it to our table.",
      todayAction: "Show children where everyday foods come from — visit a farm when possible, grow a small plant, or explore how rice is cultivated.",
      todayActionSupport: "At mealtimes, encourage children to serve an amount they can finish and avoid unnecessary waste — build respect for agriculture through understanding and gratitude.",
      childLesson: "Help children respect farmers, value food and understand the work behind what they eat.",
      aiaConnection: "Every meal carries the effort of people who work the land and bring food to us.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that teaches gratitude at the dining table.",
      languageCategory: "beliefs",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child visiting a working paddy field in Tamil Nadu during a family trip. The child observes a farmer tending the crop while the parent explains the work involved. Authentic agricultural setting, realistic green paddy plants, respectful portrayal of farming, early morning natural light, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "The food on our table begins with the hands that prepare and cultivate the land.",
      captionCloserOverride: "Teach children to respect farming, value food and understand the effort behind every meal.",
      captionCtaOverride: "Share this with a family that believes gratitude begins at home.",
      hashtagsOverride: ["#Aathichoodi", "#RespectFarmers", "#FoodGratitude", "#TamilHeritage", "#AramInAction"],
    },
  },
  { episodeNumber: 83, tamilText: "பெரியாரைத் துணைக்கொள்", simpleMeaning: "Seek the support of people who are great in wisdom and knowledge.", transliteration: "Periyarai Thunaikol", primaryTheme: "community", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "You do not have to figure out everything alone.",
      tagline: "The right guidance can help us see what experience has already taught others.",
      ctaLabel: "Learn from the wise.",
      understanding: "The traditional explanation advises us to keep wise and knowledgeable elders as our support and guidance. In modern family life, this means learning from experienced and thoughtful people, asking for help when needed and considering advice with good judgement.",
      familyAngle: "Your child is unsure how to handle a disagreement with a friend. They want to solve it alone but are finding it difficult to see the situation clearly. You encourage them to seek guidance from a trusted adult who can help them think it through.",
      todayAction: "Help children identify trusted people they can approach, such as parents, grandparents, teachers or experienced mentors.",
      todayActionSupport: "When they face a challenge, encourage them to explain the situation, listen to advice and ask questions — remind them that seeking guidance does not mean giving up their own judgement.",
      childLesson: "Let children know that asking for guidance is a sign of strength, not weakness.",
      aiaConnection: "Wisdom grows when we are humble enough to learn from those who have walked before us.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that values the wisdom of elders and mentors.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil grandparent or respected older family member sitting with a school-age child and parent in a contemporary Dubai living room. The elder is listening and offering thoughtful guidance while the child speaks. Warm intergenerational connection, relaxed natural expressions, modest home setting, soft daylight, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "We grow wiser when we learn from people whose experience can guide us.",
      captionCloserOverride: "Encourage children to seek guidance from trusted elders, teachers and mentors while learning to think for themselves.",
      captionCtaOverride: "Share this with someone whose guidance has shaped your life.",
      hashtagsOverride: ["#Aathichoodi", "#WisdomOfElders", "#LifelongLearning", "#TamilHeritage", "#AramInAction"],
    },
  },
  { episodeNumber: 84, tamilText: "பேதைமை அகற்று", simpleMeaning: "Remove ignorance. Overcome what you do not know.", transliteration: "Pedhaimai Agatru", primaryTheme: "education", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "Not knowing something is not a weakness.",
      tagline: "Refusing to learn when we have the chance is what holds us back.",
      ctaLabel: "Stay curious. Keep learning.",
      understanding: "The traditional explanation is direct: remove ignorance. The instruction encourages the pursuit of knowledge and understanding. In family life, this means staying curious, asking questions, checking reliable information and being willing to learn from mistakes. Not knowing is the beginning of learning, not a reason for shame.",
      familyAngle: "Your child makes a mistake in a school assignment but feels embarrassed to ask questions. They would rather pretend to understand than admit they are confused. You reassure them that learning begins when we recognise what we do not yet know.",
      todayAction: "When your child says \"I don't know,\" respond with curiosity rather than criticism, and explore the answer together.",
      todayActionSupport: "Ask what they learned and what they still want to understand — show that changing our minds when we learn new facts is a strength.",
      childLesson: "Raise children who are not afraid to ask, explore, question and learn.",
      aiaConnection: "A curious mind is never finished growing.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that keeps curiosity alive.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child at a study desk in a contemporary Dubai apartment. The child points to a confusing part of a workbook while the parent patiently explains and encourages questions. Books, pencils and school materials arranged naturally, warm daylight, authentic expressions, candid documentary photography. No readable text, logos or watermarks.",
      captionOpenerOverride: "Not knowing is not the problem. Being unwilling to learn is.",
      captionCloserOverride: "Make questions welcome. Help children learn from mistakes and keep exploring the world around them.",
      captionCtaOverride: "Share this with a curious learner.",
      hashtagsOverride: ["#Aathichoodi", "#KeepLearning", "#Curiosity", "#GrowthMindset", "#AramInAction"],
    },
  },
  { episodeNumber: 85, tamilText: "பையலோடு இணங்கேல்", simpleMeaning: "Do not associate with foolish or immature companions.", transliteration: "Paiyalodu Inangel", primaryTheme: "community", verified: true,
    // Replaced with the Notion-sourced "Aathichoodi Daily – Carousel
    // Content" database row for Episode 85 (2026-12), resolving the prior
    // drift noted below (it was pulling from the wrong pool angle).
    curated: {
      hookOverride: "The people we follow can shape the choices we make.",
      tagline: "Do not let immature influence decide the person you become.",
      ctaLabel: "Choose your company wisely.",
      understanding: "The traditional commentary cautions against keeping company with immature or unwise companions. Its historical wording reflects the social language of its time. For children today, the useful application is to avoid being drawn into repeated reckless or harmful behaviour by a group. It is not a licence to look down on younger children or anyone who makes a mistake.",
      familyAngle: "Your child starts joining in when a group of classmates makes fun of others. They know it is unkind, but they do not want to be left out. You talk about the courage to step away from behaviour that goes against their values.",
      todayAction: "Practise simple responses to peer pressure, starting with: \"I don't want to do that.\"",
      todayActionSupport: "Reassure children that they can seek help if they feel pressured or unsafe — focus on repeated behaviour and influence, not on labelling another child as bad.",
      childLesson: "Give children the confidence to choose good company and the courage to step away from harmful influence.",
      aiaConnection: "Belonging should never require a child to hurt someone or abandon what they know is right.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a parent guiding children through peer pressure.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting together on a bench in a Dubai community park after school. The child looks thoughtful while the parent listens and offers calm guidance. A few children play in the background at a distance, with no bullying or conflict depicted. Natural late-afternoon light, authentic candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "Fitting in should never come at the cost of our values.",
      captionCloserOverride: "Help children recognise harmful peer pressure and find the confidence to make thoughtful choices.",
      captionCtaOverride: "Share this with a parent guiding a child through friendships.",
      hashtagsOverride: ["#Aathichoodi", "#PeerPressure", "#GoodInfluence", "#Parenting", "#AramInAction"],
    },
  },
  { episodeNumber: 86, tamilText: "பொருள்தனைப் போற்றி வாழ்", simpleMeaning: "Live by protecting your resources and avoiding wasteful spending.", transliteration: "Porulthanai Potri Vaazh", primaryTheme: "responsibility", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "What we earn matters. How we care for it matters too.",
      tagline: "Use resources thoughtfully instead of letting waste become a habit.",
      ctaLabel: "Value what you have.",
      understanding: "The traditional explanation advises preserving one's wealth and possessions rather than spending them wastefully. In modern family life, this includes thoughtful spending, saving, caring for belongings and using resources responsibly. It is about stewardship, not making wealth the measure of a person's value.",
      familyAngle: "Your child sees small purchases and online orders arriving regularly at home. They begin to think that buying something new is the easiest way to feel happy. You talk about caring for money and using what the family has wisely.",
      todayAction: "Give children a simple way to divide pocket money between spending, saving and giving, appropriate to their age.",
      todayActionSupport: "Involve them in comparing needs and wants and avoiding unnecessary waste — teach that money is a resource to manage responsibly, not a measure of personal worth.",
      childLesson: "Help children learn the difference between wanting more and looking after what they already have.",
      aiaConnection: "The value of what we have is seen in the care we take of it.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family building thoughtful money habits.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child at a table in a contemporary Dubai apartment, sorting household items and planning a simple savings jar together. A notebook and a few coins are visible, with no readable writing or currency emphasis. The parent explains thoughtfully while the child participates. Warm natural light, realistic family setting, candid documentary photography. No text, logos or watermarks.",
      captionOpenerOverride: "A healthy relationship with money begins with learning to value what we have.",
      captionCloserOverride: "Teach children to save thoughtfully, care for their belongings and avoid unnecessary waste.",
      captionCtaOverride: "Share this with a family building responsible habits.",
      hashtagsOverride: ["#Aathichoodi", "#MoneyHabits", "#FinancialLiteracy", "#FamilyValues", "#AramInAction"],
    },
  },
  { episodeNumber: 87, tamilText: "போர்த்தொழில் புரியேல்", simpleMeaning: "Do not make fighting or warfare your occupation.", transliteration: "Porthozhil Puriyel", primaryTheme: "self-control", verified: true,
    // Notion-sourced "Aathichoodi Daily – Carousel Content" row (2026-12).
    curated: {
      hookOverride: "Conflict should never become our way of life.",
      tagline: "Not every disagreement needs to become a battle.",
      ctaLabel: "Choose peace where you can.",
      understanding: "The traditional explanation cautions against taking up fighting as one's occupation and against making conflict a way of life. In today's family and community settings, this can be applied as a reminder not to seek quarrels, provoke others or keep disagreements alive unnecessarily. It does not mean avoiding the courage to stand against injustice or protect someone from harm.",
      familyAngle: "Two adults in a community WhatsApp group disagree over an issue. Instead of discussing it calmly, the conversation turns into repeated accusations and personal attacks. Children watching the exchange learn more from the behaviour than from the original disagreement.",
      todayAction: "When a disagreement arises at home, model calm listening and explain your point without insults or threats.",
      todayActionSupport: "Teach children to pause, ask questions and look for a fair solution — let children see that peace is an active choice, not a sign of weakness.",
      childLesson: "Let children learn that strength can be shown through restraint, respectful dialogue and the ability to choose peace.",
      aiaConnection: "A disagreement may be unavoidable. Turning every disagreement into a battle is a choice.",
      recommendedCta: "SHARE",
      recommendedCtaCopy: "Share this with a family that believes peaceful communities begin with everyday behaviour.",
      languageCategory: "practices",
      imagePromptOverride: "Create a natural editorial lifestyle photograph, vertical 4:5. A Tamil parent and school-age child sitting together in a contemporary Dubai apartment, putting a smartphone aside after a tense online discussion and returning to a calm face-to-face conversation. The parent models composure while the child listens. Warm home environment, gentle evening light, candid documentary photography, no visible screen content. No text, logos or watermarks.",
      captionOpenerOverride: "Not every disagreement needs to become a fight. Sometimes the strongest response is to choose calm and clarity.",
      captionCloserOverride: "Teach children to disagree respectfully, avoid provocation and choose peaceful solutions wherever possible.",
      captionCtaOverride: "Share this with someone who believes respect builds stronger communities.",
      hashtagsOverride: ["#Aathichoodi", "#ChoosePeace", "#ConflictResolution", "#CommunityValues", "#AramInAction"],
    },
  },
  { episodeNumber: 88, tamilText: "மனம் தடுமாறேல்", simpleMeaning: "Do not let your mind waver or grow confused.", transliteration: "Manam Thadumaarel", primaryTheme: "self-control", verified: true },
  { episodeNumber: 89, tamilText: "மாற்றானுக்கு இடம் கொடேல்", simpleMeaning: "Do not give your adversary an opening to harm you.", transliteration: "Matraanukku Idam Kodel", primaryTheme: "community", verified: true,
    // Curated: uncurated, this composes from the community pool's
    // "welcome new people in" angle -- the actual line is about caution
    // around someone who means harm, the opposite emphasis.
    curated: {
      hookOverride: "Does your child know how to protect themselves without starting a fight?",
      understanding: "Avvaiyar's wisdom here is about caution: don't give someone who means you harm an easy opening to act on it. Being kind doesn't mean being careless about people who clearly don't have your best interest at heart.",
      familyAngle: "Your child keeps sharing something private with someone who's shown, more than once, that they'll use it against them. Being more careful about what they share, without becoming unkind, is exactly what this line is about.",
      todayAction: "Ask your child today: \"Is there something you've been sharing with someone who hasn't earned that trust yet?\"",
      childLesson: "Being kind to people and being careful about who you trust with things that matter aren't the same decision.",
      aiaConnection: "Protecting yourself wisely, without becoming unkind, is a value worth practicing deliberately. Which is exactly what Aram in Action is about.",
    },
  },
  { episodeNumber: 90, tamilText: "மிகைபடச் சொல்லேல்", simpleMeaning: "Do not speak in exaggeration.", transliteration: "Migaipada Sollel", primaryTheme: "speech", verified: true },
  { episodeNumber: 91, tamilText: "மீதூண் விரும்பேல்", simpleMeaning: "Do not desire to overeat.", transliteration: "Meethoon Virumbel", primaryTheme: "self-control", verified: true },
  { episodeNumber: 92, tamilText: "முனைமுகத்து நில்லேல்", simpleMeaning: "Do not stand at the front line of an unjust fight.", transliteration: "Munaimugathu Nillel", primaryTheme: "self-control", verified: true },
  { episodeNumber: 93, tamilText: "மூர்க்கரோடு இணங்கேல்", simpleMeaning: "Do not associate with the stubborn or violent.", transliteration: "Moorkkarodu Inangel", primaryTheme: "community", verified: true,
    // Curated: uncurated, this composes from the community pool's
    // "welcome new people in" angle -- the actual line is about avoiding
    // violent/aggressive company, the opposite emphasis.
    curated: {
      hookOverride: "Does your child know how to stay clear of someone who reacts with aggression?",
      understanding: "Avvaiyar's wisdom here is a warning: don't keep close company with someone who's stubborn or violent. Spending time around aggression, even if it's never aimed at you, shapes what starts to feel normal.",
      familyAngle: "Your child keeps spending time with someone who regularly loses their temper or pushes people around, and it's starting to feel normal to them. Noticing that, and stepping back, is exactly what this line is about.",
      todayAction: "Ask your child today: \"Is there someone in your group who often gets aggressive? How does being around that make you feel, over time?\"",
      childLesson: "Spending time around aggression, even when it's not aimed at you, shapes what starts to feel normal. Pay attention to that.",
      aiaConnection: "Choosing your company with real care is a value worth practicing deliberately. Which is exactly what Aram in Action is about: turning a value like this into action, not just advice.",
    },
  },
  { episodeNumber: 94, tamilText: "மெல்லினல்லாள் தோள் சேர்", simpleMeaning: "Remain devoted to your own spouse.", transliteration: "Mellinallaal Tholser", primaryTheme: "family", verified: true,
    // Curated: uncurated, this composes from the family pool's
    // "care for grandparents/siblings" angle -- the actual line is about
    // marital faithfulness, reframed here for a parent's own modeling
    // (the series' audience is a parent raising a child, not the child
    // directly, on this one).
    curated: {
      hookOverride: "What is your child learning about commitment, just from watching how you keep yours?",
      understanding: "Avvaiyar's wisdom here is about faithfulness: stay devoted to the commitments you've made, especially in your closest relationship. Children learn what commitment actually looks like by watching the adults around them keep theirs, not by being told to.",
      familyAngle: "Your child watches how you and your partner treat each other on an ordinary, unremarkable day. Not just on anniversaries. That ordinary day is where they're actually learning what a committed relationship looks like.",
      todayAction: "Today, let your child see one small, ordinary moment of care between you and your partner. And name it simply: \"This is what keeping a promise looks like, every day.\"",
      childLesson: "Commitment isn't one big promise. It's a hundred small, ordinary choices to keep it.",
    },
  },
  { episodeNumber: 95, tamilText: "மேன்மக்கள் சொல் கேள்", simpleMeaning: "Listen to the words of noble, upright people.", transliteration: "Menmakkal Sol Kel", primaryTheme: "community", verified: true },
  { episodeNumber: 96, tamilText: "மைவிழியார் மனை அகல்", simpleMeaning: "Stay away from homes/relationships of moral hazard.", transliteration: "Maivizhiyaar Manai Agal", primaryTheme: "family", verified: true,
    // Curated: uncurated, this composes from the family pool's
    // "care for grandparents/siblings" angle, nothing to do with the
    // actual line -- generalized here to a family-appropriate lesson
    // about staying out of situations that lead toward wrongdoing,
    // rather than the classical text's specific, adult-oriented framing.
    curated: {
      hookOverride: "Does your child know how to recognize a situation that's quietly leading them toward trouble?",
      understanding: "Avvaiyar's wisdom here is about staying away from situations that are likely to lead you into wrongdoing, even if nothing's gone wrong yet. Some situations are easier to avoid than to get out of once you're already in them.",
      familyAngle: "Your child is invited somewhere, or into a situation, that quietly feels like it's headed toward trouble, even though nothing's happened yet. Choosing not to go, before it becomes a harder decision, is exactly what this line is about.",
      todayAction: "Ask your child today: \"Has a situation ever felt like it was quietly heading somewhere you shouldn't go? What did you do?\"",
      childLesson: "It's easier to stay out of a bad situation than to get out of one once you're already in it.",
    },
  },
  { episodeNumber: 97, tamilText: "மொழிவது அற மொழி", simpleMeaning: "Speak clearly, so what you say is beyond doubt.", transliteration: "Mozhivathu Aram Mozhi", primaryTheme: "speech", verified: true },
  { episodeNumber: 98, tamilText: "மோகத்தை முனி", simpleMeaning: "Turn away from excessive desire/attachment.", transliteration: "Mohathai Muni", primaryTheme: "self-control", verified: true },
  { episodeNumber: 99, tamilText: "வல்லமை பேசேல்", simpleMeaning: "Do not boast of your own ability.", transliteration: "Vallamai Pesel", primaryTheme: "character", verified: true,
    // Curated: uncurated, this composes from the character pool's "do
    // right when unseen" angle -- the actual line is about humility
    // regarding ability, same drift pattern as episode 5.
    curated: {
      hookOverride: "Does your child let their work speak for itself, instead of announcing it?",
      understanding: "Avvaiyar's wisdom here is simple: don't boast about your own ability. What you can actually do shows up in doing it. It doesn't need to be announced beforehand.",
      familyAngle: "Your child is good at something and wants to tell everyone how good they are before they've even done it. Letting the result speak for itself instead is exactly what this line means.",
      todayAction: "The next time your child wants to brag about something they're good at today, ask: \"Can you show it instead of saying it?\"",
      childLesson: "What you're actually good at doesn't need an announcement. It shows up on its own.",
    },
  },
  { episodeNumber: 100, tamilText: "வாது முற்கூறேல்", simpleMeaning: "Do not argue ahead of your elders/betters.", transliteration: "Vaadhumurr Koorel", primaryTheme: "speech", verified: true },
  { episodeNumber: 101, tamilText: "வித்தை விரும்பு", simpleMeaning: "Cherish the desire to learn skills and knowledge.", transliteration: "Vithai Virumbu", primaryTheme: "education", verified: true },
  { episodeNumber: 102, tamilText: "வீடு பெற நில்", simpleMeaning: "Stand firm on the path that leads to liberation.", transliteration: "Veedu Perranil", primaryTheme: "devotion", verified: true },
  { episodeNumber: 103, tamilText: "உத்தமனாய் இரு", simpleMeaning: "Be a person of the highest, most upright character.", transliteration: "Uthamanaai Iru", primaryTheme: "character", verified: true },
  { episodeNumber: 104, tamilText: "ஊருடன் கூடிவாழ்", simpleMeaning: "Live together in harmony with your town/village.", transliteration: "Oorudan Koodivaazh", primaryTheme: "community", verified: true },
  { episodeNumber: 105, tamilText: "வெட்டெனப் பேசேல்", simpleMeaning: "Do not speak harshly, as if cutting with a blade.", transliteration: "Vettena Pesel", primaryTheme: "speech", verified: true },
  { episodeNumber: 106, tamilText: "வேண்டி வினை செயேல்", simpleMeaning: "Do not deliberately, knowingly do wrong.", transliteration: "Vendi Vinaiseyel", primaryTheme: "character", verified: true },
  { episodeNumber: 107, tamilText: "வைகறைத் துயில் எழு", simpleMeaning: "Rise from sleep at dawn.", transliteration: "Vaigarai Thuyil Ezhu", primaryTheme: "self-control", verified: true,
    // Curated: uncurated, this composes from the self-control pool's
    // anger/screen-time angle -- the actual line is about a daily bodily
    // discipline, same drift pattern as episode 16.
    curated: {
      hookOverride: "Does your child follow through on a hard morning habit, even when staying in bed is easier?",
      understanding: "Avvaiyar's wisdom here is simple: rise early. It's a small, unglamorous discipline: choosing to start the day on purpose instead of however it happens to begin.",
      familyAngle: "Your child's alarm goes off and it would be so easy to just go back to sleep for ten more minutes, again. Getting up anyway, without three reminders, is this Aathichoodi, in one ordinary morning.",
      todayAction: "Notice if your child gets up without being nagged today, and name it: \"I saw you just get up. That's not nothing.\"",
      childLesson: "How you start your day isn't a small thing. It's practice for how you'll handle everything else in it.",
    },
  },
  { episodeNumber: 108, tamilText: "ஒன்னாரைத் தேறேல்", simpleMeaning: "Do not place your trust in an adversary.", transliteration: "Onnaarai Therel", primaryTheme: "community", verified: true },
  { episodeNumber: 109, tamilText: "ஓரம் சொல்லேல்", simpleMeaning: "Do not speak with bias. Be fair and impartial.", transliteration: "Oram Sollel", primaryTheme: "honesty", verified: true,
    curated: {
      familyAngle: "Refereeing a dispute between siblings, or judging one child's story against another's, tests fairness at home every day.",
      childLesson: "Being fair means judging the situation, not who you love more or who spoke first.",
      todayAction: "The next time you settle a disagreement between children today, say out loud why your decision is fair. Not just what it is.",
      aiaConnection: "A closing line for the series: Aram in Action asks us to act rightly for everyone, not just for our own.",
      recommendedCta: "SHARE",
    },
  },
];

export function getCanonEntry(episodeNumber: number): AathichoodiCanonEntry | undefined {
  return AATHICHOODI_CANON.find((e) => e.episodeNumber === episodeNumber);
}

export const TOTAL_EPISODES = AATHICHOODI_CANON.length;
