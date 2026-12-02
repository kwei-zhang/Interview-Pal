import test from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import Markdown from "react-markdown";
import { inlineMarkdownElements, remarkSoftBreaks, storyMarkdownElements } from "../src/lib/markdown";

// Newlines between tags are whitespace the browser collapses, so compare without them.
const render = (text: string, allowedElements: string[]) => renderToStaticMarkup(createElement(Markdown, {allowedElements, remarkPlugins: [remarkSoftBreaks], unwrapDisallowed: true}, text)).replace(/\n/g, "");

const html = (text: string) => render(text, storyMarkdownElements);

test("nested bullet lists render without stray line breaks", () => {
  assert.equal(html("- Mid-cycle developing and testing\n  - ssiajdjiwa\n\nasd\nasd"),
    "<ul><li>Mid-cycle developing and testing<ul><li>ssiajdjiwa</li></ul></li></ul><p>asd<br/>asd</p>");
});

test("single line breaks inside text become <br> and formatting still works", () => {
  assert.equal(html("**Bold** line\n_next_ `x\ny`"), "<p><strong>Bold</strong> line<br/><em>next</em> <code>x y</code></p>");
});

test("resume bullets keep line breaks but drop lists", () => {
  const markup = render("one\ntwo\n\n- item", inlineMarkdownElements);
  assert.ok(markup.includes("one<br/>two"));
  assert.ok(!markup.includes("<ul>"));
});
