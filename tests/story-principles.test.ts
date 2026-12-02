import test from "node:test";
import assert from "node:assert/strict";
import { normalizeStoryPrinciples, setStoryPrinciple, storiesForPrinciple, storyPrinciples } from "../src/lib/story-principles";
import { behavioralQuestions } from "../src/lib/data/behavioral";
import type { Story } from "../src/lib/types";

const story = (overrides: Partial<Story> = {}): Story => ({id: crypto.randomUUID(), title: "Story", situation: "", task: "", action: "", result: "", reflection: "", tags: [], questionIds: [], updatedAt: new Date().toISOString(), ...overrides});
const principle = (id: string) => behavioralQuestions.find(q => q.id === id)!;

test("a story matches a principle through either its tag or its linked question", () => {
  const tagged = story({tags: ["Dive Deep"]});
  const linked = story({questionIds: ["dive-deep"]});
  const other = story({tags: ["Ownership"]});
  assert.deepEqual(storiesForPrinciple([tagged, linked, other], principle("dive-deep")), [tagged, linked]);
  assert.deepEqual(storyPrinciples(tagged).map(p => p.id), ["dive-deep"]);
});

test("selecting a principle writes both fields and keeps retired question links", () => {
  const selected = setStoryPrinciple(story({questionIds: ["team-support"]}), principle("earn-trust"), true);
  assert.deepEqual(selected.tags, ["Earn Trust"]);
  assert.deepEqual(selected.questionIds, ["team-support", "earn-trust"]);
  const cleared = setStoryPrinciple(selected, principle("earn-trust"), false);
  assert.deepEqual(cleared.tags, []);
  assert.deepEqual(cleared.questionIds, ["team-support"]);
});

test("normalizing fills in whichever half an older story is missing", () => {
  const normalized = normalizeStoryPrinciples(story({tags: ["Ownership"], questionIds: ["dive-deep", "team-support"]}));
  assert.deepEqual([...normalized.tags].sort(), ["Dive Deep", "Ownership"]);
  assert.deepEqual([...normalized.questionIds].sort(), ["dive-deep", "ownership", "team-support"]);
});
