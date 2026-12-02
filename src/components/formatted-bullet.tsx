import Markdown from "react-markdown";
import { inlineMarkdownElements, remarkSoftBreaks, storyMarkdownElements } from "@/lib/markdown";
import styles from "./resume-bullet-editor.module.css";

const remarkPlugins = [remarkSoftBreaks];

export function FormattedBullet({text}: {text: string}) {
  return <div className={styles.formatted}><Markdown allowedElements={inlineMarkdownElements} remarkPlugins={remarkPlugins} unwrapDisallowed>{text}</Markdown></div>;
}

/** Story sections are longer narratives, so they also render Markdown lists. */
export function FormattedStoryText({text, className = ""}: {text: string; className?: string}) {
  return <div className={`${styles.formatted} ${className}`}><Markdown allowedElements={storyMarkdownElements} remarkPlugins={remarkPlugins} unwrapDisallowed>{text}</Markdown></div>;
}
