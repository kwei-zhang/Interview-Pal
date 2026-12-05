/**
 * Story comments live inside the Markdown text as a link to "#note" whose title is the comment:
 *   [the words commented on](#note "the comment")
 * Markdown parses this natively, so formatting inside the commented words keeps working,
 * and stories need no extra storage.
 */
export const COMMENT_HREF = "#note";

export type StoryComment = {start: number; end: number; label: string; note: string};
export type CommentEdit = {text: string; start: number; end: number} | {error: string};

const commentPattern = /\[((?:\\.|[^\]\\])*)\]\(#note "((?:\\.|[^"\\])*)"\)/g;

const escapeNote = (note: string) => note.replace(/\s+/g, " ").trim().replace(/[\\"]/g, match => `\\${match}`);
const unescapeNote = (note: string) => note.replace(/\\(.)/g, "$1");
const escapeLabel = (label: string) => label.replace(/(?<!\\)[[\]]/g, match => `\\${match}`);
const unescapeLabel = (label: string) => label.replace(/\\([[\]])/g, "$1");

export function findComments(text: string): StoryComment[] {
  return [...text.matchAll(commentPattern)].map(match => ({
    start: match.index, end: match.index + match[0].length, label: unescapeLabel(match[1]), note: unescapeNote(match[2]),
  }));
}

/** The comment the selection touches, or the one the caret sits in. */
export function commentAt(text: string, start: number, end: number) {
  return findComments(text).find(comment => start === end ? start > comment.start && start < comment.end : start < comment.end && end > comment.start);
}

export function addComment(text: string, start: number, end: number, note: string): CommentEdit {
  // Keep leading and trailing spaces outside the highlight.
  while (start < end && /\s/.test(text[start])) start++;
  while (end > start && /\s/.test(text[end - 1])) end--;
  const label = text.slice(start, end);
  if (!label) return {error: "Select the words you want to comment on."};
  if (!escapeNote(note)) return {error: "Write a comment first."};
  if (/\n\s*\n|\n\s*([-*+]|\d+[.)])\s/.test(label)) return {error: "A comment can cover text within one paragraph or list item."};
  if (commentAt(text, start, end)) return {error: "That text already has a comment."};
  const markup = `[${escapeLabel(label)}](${COMMENT_HREF} "${escapeNote(note)}")`;
  return {text: text.slice(0, start) + markup + text.slice(end), start, end: start + markup.length};
}

export function updateComment(text: string, comment: StoryComment, note: string): CommentEdit {
  if (!escapeNote(note)) return {error: "Write a comment first."};
  const markup = `[${escapeLabel(comment.label)}](${COMMENT_HREF} "${escapeNote(note)}")`;
  return {text: text.slice(0, comment.start) + markup + text.slice(comment.end), start: comment.start, end: comment.start + markup.length};
}

export function removeComment(text: string, comment: StoryComment): CommentEdit {
  return {text: text.slice(0, comment.start) + comment.label + text.slice(comment.end), start: comment.start, end: comment.start + comment.label.length};
}
