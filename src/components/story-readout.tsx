import { principleLabel, type Story } from "@/lib/types";
import { storyPrinciples } from "@/lib/story-principles";
import { FormattedStoryText } from "./formatted-bullet";
import { Badge } from "./ui";
import styles from "./story-readout.module.css";

const sections = [
  {key: "situation", title: "Situation"},
  {key: "task", title: "Task"},
  {key: "action", title: "Action"},
  {key: "result", title: "Result"},
  {key: "reflection", title: "Reflection"},
] as const;

/** A whole story as the candidate would tell it: principles, then each filled STAR section, rendered. */
export function StoryReadout({story, showTitle = false}: {story: Story; showTitle?: boolean}) {
  const principles = storyPrinciples(story);
  const filled = sections.filter(section => story[section.key].trim());
  return <div className={styles.readout}>
    {showTitle && <h3 className={styles.title}>{story.title.trim() || "Untitled story"}</h3>}
    {principles.length > 0 && <div className="tag-row">{principles.map(principle => <Badge key={principle.id} tone="purple">{principleLabel(principle.competency)}</Badge>)}</div>}
    {filled.map(section => <section key={section.key} className={styles.section} aria-label={section.title}>
      <h4>{section.title}</h4>
      <FormattedStoryText text={story[section.key]}/>
    </section>)}
    {!filled.length && <p className="field-hint">This story has no STAR details yet.</p>}
  </div>;
}
