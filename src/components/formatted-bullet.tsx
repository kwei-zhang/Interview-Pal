import Markdown, { type Components } from "react-markdown";
import { inlineMarkdownElements, remarkSoftBreaks, storyMarkdownElements } from "@/lib/markdown";
import { COMMENT_HREF } from "@/lib/story-comments";
import { CommentMark } from "./comment-mark";
import styles from "./resume-bullet-editor.module.css";

const remarkPlugins = [remarkSoftBreaks];
// Links only carry story comments; any other link shows as its plain text.
const storyComponents: Components = {
  a: ({href, title, children}) => href === COMMENT_HREF && title ? <CommentMark note={title}>{children}</CommentMark> : <>{children}</>,
};

export function FormattedBullet({text}: {text: string}) {
  return <div className={styles.formatted}><Markdown allowedElements={inlineMarkdownElements} remarkPlugins={remarkPlugins} unwrapDisallowed>{text}</Markdown></div>;
}

/** Story sections are longer narratives, so they also render Markdown lists and comments. */
export function FormattedStoryText({text, className = ""}: {text: string; className?: string}) {
  return <div className={`${styles.formatted} ${className}`}><Markdown allowedElements={storyMarkdownElements} components={storyComponents} remarkPlugins={remarkPlugins} unwrapDisallowed>{text}</Markdown></div>;
}
