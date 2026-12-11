import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { asNeonUser } from "./helpers/neon-database";
import { archivedBehavioralQuestions, behavioralQuestions } from "../src/lib/data/behavioral";
import { loadWorkspace, saveMutation } from "../src/lib/server/workspace";
import { storySchema } from "../src/lib/validation";

test("Leadership Principle migrations add the principles and keep earlier stories working", async () => {
  const db = new PGlite();
  const owner = "33333333-3333-4333-8333-333333333333";
  const storyId = "44444444-4444-4444-8444-444444444444";
  try {
    // An existing deployment: the original 20 questions and a story tagged with a retired competency.
    await db.exec(readFileSync("neon/migrations/001_application.sql", "utf8"));
    await db.exec(readFileSync("neon/migrations/007_resume_bullets.sql", "utf8"));
    await db.exec("insert into public.role_tracks(id,name) values ('software-engineer','Software engineer')");
    const originals = archivedBehavioralQuestions.slice(0, 20);
    for (const {archived: _archived, ...q} of originals) await db.query("insert into public.behavioral_questions(id,role_id,data) values ($1,'software-engineer',$2)", [q.id, q]);
    await db.query("insert into public.app_accounts(user_id,email,verified_at) values ($1,'bq@example.test',now())", [owner]);
    await asNeonUser(db, owner);
    await db.query("select public.save_story($1,$2,ARRAY['team-collaboration']::text[],$3)", [storyId, {id: storyId, title: "Old story", situation: "", task: "", action: "", result: "", reflection: "", tags: ["Teamwork"], updatedAt: "2026-10-10T12:00:00Z"}, "2026-10-10T12:00:00Z"]);
    await db.exec("reset role");

    for (const name of ["010_leadership_principle_questions", "011_leadership_principle_entries", "012_all_leadership_principles"]) {
      const migration = readFileSync(`neon/migrations/${name}.sql`, "utf8");
      await db.exec(migration);
      await db.exec(migration);
    }
    const rows = (await db.query<{id: string; data: {archived?: boolean}}>("select id,data from public.behavioral_questions")).rows;
    assert.deepEqual(rows.filter(r => !r.data.archived).map(r => r.id).sort(), behavioralQuestions.map(q => q.id).sort());
    assert.equal(rows.filter(r => r.data.archived).length, archivedBehavioralQuestions.length);

    await asNeonUser(db, owner);
    const [story] = (await loadWorkspace(db, owner)).stories;
    assert.deepEqual(story.tags, [], "retired competency tags are dropped on load");
    assert.deepEqual(story.questionIds, ["team-collaboration"], "links to retired questions are preserved");
    // The loaded story can be re-saved and linked to a new Leadership Principle question.
    const edited = storySchema.parse({...story, tags: ["Earn Trust"], questionIds: [...story.questionIds, "earn-trust"], updatedAt: "2026-12-01T00:00:00Z"});
    await saveMutation(db, owner, {kind: "story", value: edited});
    const [saved] = (await loadWorkspace(db, owner)).stories;
    assert.deepEqual(saved.tags, ["Earn Trust"]);
    assert.deepEqual(saved.questionIds.sort(), ["earn-trust", "team-collaboration"]);
  } finally {
    await db.close();
  }
});
