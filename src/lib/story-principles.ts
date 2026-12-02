import { behavioralQuestions } from "./data/behavioral";
import type { Story } from "./types";

type Principle = {id: string; competency: string};

/**
 * Each Leadership Principle is stored twice on a story: as a competency tag and as a linked
 * question id. Older stories may have only one of the two, so either counts as a match.
 */
export function storyHasPrinciple(story: Story, principle: Principle) {
  return story.questionIds.includes(principle.id) || (story.tags as string[]).includes(principle.competency);
}

export function storiesForPrinciple(stories: Story[], principle: Principle) {
  return stories.filter(story => storyHasPrinciple(story, principle));
}

export function storyPrinciples(story: Story) {
  return behavioralQuestions.filter(principle => storyHasPrinciple(story, principle));
}

/** Writes the principle selection to both fields, keeping links to retired questions. */
export function setStoryPrinciple(story: Story, principle: Principle & {competency: Story["tags"][number]}, selected: boolean): Story {
  const tags = story.tags.filter(tag => tag !== principle.competency);
  const questionIds = story.questionIds.filter(id => id !== principle.id);
  return selected ? {...story, tags: [...tags, principle.competency], questionIds: [...questionIds, principle.id]} : {...story, tags, questionIds};
}

export function normalizeStoryPrinciples(story: Story): Story {
  return behavioralQuestions.reduce((current, principle) => setStoryPrinciple(current, principle, storyHasPrinciple(story, principle)), story);
}
