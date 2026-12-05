import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import { remarkSoftBreaks, storyMarkdownElements } from "../src/lib/markdown";
import { addComment, commentAt, findComments, removeComment, updateComment } from "../src/lib/story-comments";

const text = "We cut deploys from an hour to ten minutes.";
const edit = (result: ReturnType<typeof addComment>) => {
  if ("error" in result) throw new Error(result.error);
  return result;
};

test("adding a comment wraps the selected words and keeps surrounding spaces outside", () => {
  const start = text.indexOf(" an hour"), end = text.indexOf(" to ten");
  const result = edit(addComment(text, start, end, "p95 was  62 min\nin Q3"));
  assert.equal(result.text, 'We cut deploys from [an hour](#note "p95 was 62 min in Q3") to ten minutes.');
  assert.equal(result.text.slice(result.start, result.end), '[an hour](#note "p95 was 62 min in Q3")');
  assert.deepEqual(findComments(result.text).map(({label, note}) => ({label, note})), [{label: "an hour", note: "p95 was 62 min in Q3"}]);
});

test("quotes, backslashes and brackets survive a round trip", () => {
  const source = "Shipped [v2] early";
  const result = edit(addComment(source, 0, source.length, 'Say "two weeks" \\ not "soon"'));
  const [comment] = findComments(result.text);
  assert.equal(comment.label, "Shipped [v2] early");
  assert.equal(comment.note, 'Say "two weeks" \\ not "soon"');
  assert.equal(edit(removeComment(result.text, comment)).text, source);
});

test("comments are found from the caret or an overlapping selection, then edited or removed", () => {
  const commented = edit(addComment(text, 0, 2, "Say I, not we")).text;
  const comment = commentAt(commented, 3, 3)!;
  assert.equal(comment.note, "Say I, not we");
  assert.equal(commentAt(commented, commented.length - 3, commented.length - 3), undefined);
  assert.equal(edit(updateComment(commented, comment, "Own it")).text, `[We](#note "Own it")${text.slice(2)}`);
  assert.equal(edit(removeComment(commented, comment)).text, text);
});

test("comments need words, a note, and one paragraph", () => {
  assert.deepEqual(addComment(text, 3, 3, "note"), {error: "Select the words you want to comment on."});
  assert.deepEqual(addComment(text, 0, 2, "  "), {error: "Write a comment first."});
  assert.deepEqual(addComment("one\n\ntwo", 0, 8, "note"), {error: "A comment can cover text within one paragraph or list item."});
  assert.deepEqual(addComment("- one\n- two", 2, 11, "note"), {error: "A comment can cover text within one paragraph or list item."});
  const commented = edit(addComment(text, 0, 2, "note")).text;
  assert.deepEqual(addComment(commented, 0, 10, "again"), {error: "That text already has a comment."});
});

test("Markdown parses a comment as a #note link with its title, keeping formatting inside", () => {
  const html = renderToStaticMarkup(createElement(Markdown, {allowedElements: storyMarkdownElements, remarkPlugins: [remarkSoftBreaks], unwrapDisallowed: true}, 'Cut [**deploys** by 80%](#note "Mention \\"p95\\"")'));
  assert.equal(html, '<p>Cut <a href="#note" title="Mention &quot;p95&quot;"><strong>deploys</strong> by 80%</a></p>');
});
