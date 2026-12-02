import Markdown from "react-markdown";
import styles from "./resume-bullet-editor.module.css";

const inlineElements = ["p", "strong", "em", "code", "br"];
const storyElements = [...inlineElements, "ul", "ol", "li"];

export function FormattedBullet({text}: {text: string}) {
  return <div className={styles.formatted}><Markdown allowedElements={inlineElements} unwrapDisallowed>{text}</Markdown></div>;
}

/** Story sections are longer narratives, so they also render Markdown lists. */
export function FormattedStoryText({text, className = ""}: {text: string; className?: string}) {
  return <div className={`${styles.formatted} ${className}`}><Markdown allowedElements={storyElements} unwrapDisallowed>{text}</Markdown></div>;
}
