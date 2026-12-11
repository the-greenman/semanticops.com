/**
 * A stepped animation's words and timing, from records. Every caption and every word drawn in
 * an animation is a `story-step` or `story-label` record on the page (a step, then its labels);
 * this module only groups them and builds the manifest the explainer engine plays. The drawing
 * is a component; to add an animation, add its records and one drawing (see /styleguide).
 */
import type { Page } from "./content";

/** Seconds each step holds the stage. Timing is presentation, so it lives here, not in the records. */
export const STEP_SECONDS = 4;

export interface StoryStep {
  slug: string;
  title: string;
  line: string;
}

export interface Story {
  steps: StoryStep[];
  /** The text of a label record. A slug with no record stops the build, so a drawing and its words cannot drift apart. */
  label: (slug: string) => string;
  /** When an element of step `step` (0-based) appears: `offset` seconds into that step. */
  at: (step: number, offset?: number) => number;
  seconds: number;
  /** The explainer manifest: one silent segment, one scene, one marker per step. */
  manifest: (id: string) => object;
}

export function storyOf(page: Page): Story {
  const steps = page.story.filter((e) => e.type === "story-step").map((e) => ({ slug: e.slug, title: e.fields.title, line: e.fields.line }));
  if (!steps.length) throw new Error(`page "${page.key}" has no story-step records: add them in source/ and run npm run source`);
  const labels = new Map(page.story.filter((e) => e.type === "story-label").map((e) => [e.slug, e.fields.title]));
  const seconds = steps.length * STEP_SECONDS;
  return {
    steps,
    seconds,
    label(slug) {
      const text = labels.get(slug);
      if (text === undefined) throw new Error(`the animation on "${page.key}" draws the label "${slug}", but no story-label record has that slug`);
      return text;
    },
    at: (step, offset = 0) => step * STEP_SECONDS + offset,
    manifest: (id) => ({
      id,
      title: page.title,
      segments: [{ id: "s", kind: "none", in: 0, out: seconds, ends: "stop", still: seconds }],
      markers: steps.map((s, i) => ({ id: s.slug, segment: "s", t: i * STEP_SECONDS, label: s.title })),
      cues: [{ id: "scene", segment: "s", start: 0, end: seconds, renders: "com.semanticops.explainer/scene@1", data: { template: id } }],
    }),
  };
}
