type MarkdownNode = {type: string; value?: string; children?: MarkdownNode[]};

/** Remark plugin: keep single line breaks the writer typed, as <br>, without preserving markup whitespace. */
export function remarkSoftBreaks() {
  const walk = (node: MarkdownNode) => {
    if (!node.children) return;
    node.children = node.children.flatMap(child => {
      if (child.type !== "text" || !child.value?.includes("\n")) {walk(child); return [child];}
      return child.value.split(/\r?\n/).flatMap((value, index) => index ? [{type: "break"}, {type: "text", value}] : [{type: "text", value}]);
    });
  };
  return (tree: MarkdownNode) => walk(tree);
}

export const inlineMarkdownElements = ["p", "strong", "em", "code", "br"];
export const storyMarkdownElements = [...inlineMarkdownElements, "ul", "ol", "li", "a"];
