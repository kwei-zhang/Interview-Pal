"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { BookOpen, ExternalLink } from "lucide-react";
import type { Story } from "@/lib/types";
import { storyPrinciples } from "@/lib/story-principles";
import { FormattedStoryText } from "./formatted-bullet";
import { Badge } from "./ui";
import styles from "./story-bank-preview.module.css";

const sections = [
  {key: "situation", title: "Situation"},
  {key: "task", title: "Task"},
  {key: "action", title: "Action"},
  {key: "result", title: "Result"},
  {key: "reflection", title: "Reflection"},
] as const;

export function StoryBankPreview({stories, competency}: {stories: Story[]; competency?: string}) {
  const [selectedId, setSelectedId] = useState("");
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const selectedIndex = Math.max(0, stories.findIndex(story => story.id === selectedId));
  const story = stories[selectedIndex];
  const label = competency ? `${competency} stories` : "Stories for this question";

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = event.key === "ArrowRight" ? selectedIndex + 1 : event.key === "ArrowLeft" ? selectedIndex - 1 : event.key === "Home" ? 0 : event.key === "End" ? stories.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    const index = (next + stories.length) % stories.length;
    setSelectedId(stories[index].id);
    tabs.current[index]?.focus();
  };

  return <section className={`card ${styles.panel}`} aria-label="Your story bank">
    <div className="panel-heading"><span><BookOpen size={14}/>Your story bank</span><Badge>{stories.length ? `${stories.length} ${stories.length === 1 ? "story" : "stories"}` : "No stories yet"}</Badge></div>
    {story ? <>
      <div className={styles.tabs} role="tablist" aria-label={label}>
        {stories.map((item, index) => <button key={item.id} ref={element => {tabs.current[index] = element;}} type="button" role="tab" id={`story-tab-${item.id}`} aria-controls="story-preview-panel" aria-selected={index === selectedIndex} tabIndex={index === selectedIndex ? 0 : -1} className={index === selectedIndex ? styles.active : ""} onClick={() => setSelectedId(item.id)} onKeyDown={moveFocus}>{item.title || "Untitled story"}</button>)}
      </div>
      <div className={styles.body} role="tabpanel" id="story-preview-panel" aria-labelledby={`story-tab-${story.id}`}>
        {storyPrinciples(story).length > 0 && <div className="tag-row">{storyPrinciples(story).map(principle => <Badge key={principle.id} tone="purple">{principle.competency}</Badge>)}</div>}
        {sections.filter(section => story[section.key].trim()).map(section => <div key={section.key} className={styles.section}>
          <h4>{section.title}</h4>
          <FormattedStoryText text={story[section.key]}/>
        </div>)}
        {!sections.some(section => story[section.key].trim()) && <p className="field-hint">This story has no STAR details yet.</p>}
      </div>
    </> : <div className={styles.empty}>
      <p>{competency ? <>You have no stories tagged <strong>{competency}</strong> or linked to this principle yet.</> : "You have no stories linked to this question yet."}</p>
      <p className="field-hint">Answer from memory now, or add stories in your story bank for next time.</p>
    </div>}
    <div className={styles.footer}><a className="text-link" href="/behavioral" target="_blank" rel="noopener">Open story bank in a new tab<ExternalLink size={11}/></a></div>
  </section>;
}
