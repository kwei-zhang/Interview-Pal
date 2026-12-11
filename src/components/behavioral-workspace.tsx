"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, AudioLines, BookOpen, Check, CloudOff, Edit3, Eye, Plus, RefreshCw, Search, Trash2, X } from "lucide-react";
import { behavioralQuestions } from "@/lib/data/behavioral";
import { competencies, principleLabel, type Story } from "@/lib/types";
import { normalizeStoryPrinciples, setStoryPrinciple, storiesForPrinciple, storyHasPrinciple, storyPrinciples } from "@/lib/story-principles";
import { storySchema } from "@/lib/validation";
import { FormattedStoryText } from "./formatted-bullet";
import { FormattedTextEditor } from "./formatted-text-editor";
import { StoryReadout } from "./story-readout";
import { useWorkspace } from "./workspace-provider";
import { Badge, EmptyState, PageHeading, relativeDate } from "./ui";

function blankStory(questionId?: string): Story {
  return {id: crypto.randomUUID(), title: "", situation: "", task: "", action: "", result: "", reflection: "", tags: [], questionIds: questionId ? [questionId] : [], updatedAt: new Date().toISOString()};
}
const fields = [
  {key: "situation", title: "Situation", hint: "Set the scene. What was happening, and why did it matter?"},
  {key: "task", title: "Task", hint: "What were you responsible for? What was the goal?"},
  {key: "action", title: "Action", hint: "What did you personally do? Explain your choices."},
  {key: "result", title: "Result", hint: "What changed? Include evidence or measurements where possible."},
] as const;

function StorySectionEditor({id, title, placeholder, value, onChange}: {id: string; title: string; placeholder: string; value: string; onChange: (value: string) => void}) {
  return <FormattedTextEditor id={id} value={value} placeholder={placeholder} maxLength={20000} rows={4} autoGrow comments
    toolbarLabel={`Formatting for ${title}`} previewLabel={`Preview of ${title}`}
    emptyPreview={`Your formatted ${title.toLowerCase()} will appear here.`} render={text => <FormattedStoryText text={text}/>}
    onChange={onChange}/>;
}

const AUTOSAVE_DELAY = 800;
type AutoSave = "idle" | "needs-title" | "pending" | "saved" | "invalid";

/** The story exactly as it would be stored, or the first reason it cannot be. */
function prepareStory(draft: Story) {
  return storySchema.safeParse({...normalizeStoryPrinciples(draft), title: draft.title.trim(), updatedAt: new Date().toISOString()});
}
/** Compares stories by content, ignoring when they were saved. */
function storyContent(story: Story) {
  return JSON.stringify({...normalizeStoryPrinciples(story), title: story.title.trim(), updatedAt: ""});
}

function StoryEditor({story, onClose, onSave, onAutoSave}: {story: Story; onClose: () => void; onSave: (story: Story) => void; onAutoSave: (story: Story) => void}) {
  const {syncState} = useWorkspace();
  const [draft, setDraft] = useState(story);
  const [error, setError] = useState("");
  const [previewing, setPreviewing] = useState(false);
  const [autoSave, setAutoSave] = useState<AutoSave>("idle");
  const [autoSaveError, setAutoSaveError] = useState("");
  const savedContent = useRef(storyContent(story));
  const latest = useRef({draft, onAutoSave});
  useEffect(() => {latest.current = {draft, onAutoSave};});
  // Saves the latest draft if it changed and is valid; returns the reason when it is not.
  const saveNow = useRef(() => {
    const {draft, onAutoSave} = latest.current;
    if (storyContent(draft) === savedContent.current) return "";
    const result = prepareStory(draft);
    if (!result.success) return result.error.issues[0].message;
    savedContent.current = storyContent(draft);
    onAutoSave(result.data);
    return "";
  });
  useEffect(() => {
    if (storyContent(draft) === savedContent.current) return;
    if (!draft.title.trim()) {setAutoSave("needs-title"); return;}
    setAutoSave("pending");
    const timer = setTimeout(() => {
      const problem = saveNow.current();
      setAutoSaveError(problem); setAutoSave(problem ? "invalid" : "saved");
    }, AUTOSAVE_DELAY);
    return () => clearTimeout(timer);
  }, [draft]);
  // Closing the editor mid-pause still keeps what was typed.
  useEffect(() => { const save = saveNow.current; return () => {save();}; }, []);
  const modal = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => {close.current = onClose;});
  // Runs once: re-running would move focus back to the title after every auto-save re-render.
  useEffect(() => {
    const before = document.activeElement as HTMLElement;
    modal.current?.querySelector<HTMLInputElement>("input")?.focus();
    const handle = (event: KeyboardEvent) => {
      // A comment panel or tooltip inside the dialog handles its own Escape first.
      if (event.key === "Escape" && !event.defaultPrevented) close.current();
      if (event.key === "Tab") {
        const elements = [...(modal.current?.querySelectorAll<HTMLElement>("button:not(:disabled), input, textarea, select, a[href]") ?? [])].filter(element => element.getClientRects().length);
        if (!elements.length) return;
        const first = elements[0], last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) {event.preventDefault(); last.focus();}
        else if (!event.shiftKey && document.activeElement === last) {event.preventDefault(); first.focus();}
      }
    };
    const previousOverflow = document.body.style.overflow; document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handle);
    return () => {document.removeEventListener("keydown", handle); document.body.style.overflow = previousOverflow; before?.focus();};
  }, []);
  const set = (field: keyof Story, value: unknown) => setDraft(previous => ({...previous, [field]: value}));
  return <div className="modal-overlay"><div ref={modal} className="modal" role="dialog" aria-modal="true" aria-labelledby="story-dialog-title"><div className="modal-header"><div><h2 id="story-dialog-title">{story.title ? "Shape your story" : "A story worth telling"}</h2><p>Build a clear narrative, one STAR step at a time.</p></div><div className="button-row"><div className="segmented" role="group" aria-label="Story view"><button type="button" aria-pressed={!previewing} onClick={() => setPreviewing(false)}><Edit3 size={13}/>Edit</button><button type="button" aria-pressed={previewing} onClick={() => setPreviewing(true)}><Eye size={13}/>Full preview</button></div><button className="icon-button" aria-label="Close story editor" onClick={onClose}><X size={18}/></button></div></div>{previewing && <div className="modal-body story-preview" role="region" aria-label="Story preview"><StoryReadout story={draft} showTitle/></div>}<form id="story-form" className="modal-body" hidden={previewing} onSubmit={event => {event.preventDefault(); const result = prepareStory(draft); if (!result.success) {setError(result.error.issues[0].message); return;} savedContent.current = storyContent(draft); onSave(result.data);}}><div className="form-grid"><div className="field-full"><label htmlFor="story-title">Story title</label><input id="story-title" required maxLength={200} placeholder="A short title you’ll remember" value={draft.title} onChange={e => set("title", e.target.value)}/></div>{fields.map(field => <div className="field-full" key={field.key}><label htmlFor={`story-${field.key}`}>{field.title}</label><StorySectionEditor id={`story-${field.key}`} title={field.title} placeholder={field.hint} value={draft[field.key]} onChange={value => set(field.key, value)}/></div>)}<div className="field-full"><label htmlFor="story-reflection">Reflection <span className="muted" style={{fontWeight: 400}}>(optional)</span></label><StorySectionEditor id="story-reflection" title="Reflection" placeholder="What did you learn? What would you do differently?" value={draft.reflection} onChange={value => set("reflection", value)}/></div><div className="field-full"><label id="story-principles-label">Leadership Principles</label><p className="field-hint">One story can work for several principles. Several stories can answer the same principle.</p><div className="tag-row" role="group" aria-labelledby="story-principles-label">{behavioralQuestions.map(principle => {const selected = storyHasPrinciple(draft, principle); return <button type="button" className={`tag-toggle ${selected ? "active" : ""}`} aria-pressed={selected} key={principle.id} onClick={() => setDraft(previous => setStoryPrinciple(previous, principle, !selected))}>{principleLabel(principle.competency)}</button>;})}</div></div></div>{error && <p className="form-error" role="alert">{error}</p>}</form><div className="modal-footer"><AutoSaveStatus state={autoSave} syncState={syncState} problem={autoSaveError} isNew={!story.title}/><div className="button-row"><button className="button button-secondary" onClick={onClose}>Close</button><button className="button button-primary" type="submit" form="story-form" onClick={event => {if (previewing && !draft.title.trim()) {event.preventDefault(); setPreviewing(false); setError("Give your story a title before saving."); requestAnimationFrame(() => document.getElementById("story-title")?.focus());}}}>Save story<ArrowRight size={13}/></button></div></div></div></div>;
}

function AutoSaveStatus({state, syncState, problem, isNew}: {state: AutoSave; syncState: string; problem: string; isNew: boolean}) {
  const saving = state === "pending" || (state === "saved" && syncState === "saving");
  const failed = state === "invalid" || (state === "saved" && syncState === "error");
  const text = state === "needs-title" ? "Add a title to start auto-saving."
    : state === "invalid" ? `Not saved yet: ${problem}`
    : failed ? "Your changes could not be saved."
    : saving ? "Saving…"
    : state === "saved" ? "All changes saved"
    : isNew ? "Your story saves automatically once it has a title." : "Changes save automatically as you type.";
  return <span className={`field-hint autosave-status ${failed ? "autosave-error" : ""}`} role="status" aria-live="polite">
    {failed ? <CloudOff size={12}/> : saving ? <RefreshCw size={11} className="spin"/> : state === "saved" ? <Check size={12}/> : null}{text}
  </span>;
}

export function BehavioralWorkspace() {
  const {data, mutate, notify} = useWorkspace();
  const [tab, setTab] = useState<"stories" | "questions">("stories");
  const [editing, setEditing] = useState<Story | null>(null);
  const [competency, setCompetency] = useState("");
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState("");
  const principle = behavioralQuestions.find(q => q.competency === competency);
  const stories = (principle ? storiesForPrinciple(data.stories, principle) : data.stories).filter(s => `${s.title} ${s.situation} ${s.action}`.toLowerCase().includes(search.toLowerCase()));
  const questions = behavioralQuestions.filter(q => (!competency || q.competency === competency) && q.question.toLowerCase().includes(search.toLowerCase()));
  return <>
    <PageHeading eyebrow="YOUR EXPERIENCE, CLEARLY TOLD" title="Find the story behind your skills." description="Turn meaningful moments into answers that show how you think, work, and make an impact." action={<button className="button button-primary" onClick={() => setEditing(blankStory())}><Plus size={15}/>Add a story</button>}/>
    <div className="tabs" role="tablist" aria-label="Behavioral preparation"><button className={`tab ${tab === "stories" ? "active" : ""}`} role="tab" aria-selected={tab === "stories"} onClick={() => {setTab("stories"); setSearch("");}}><BookOpen size={15}/>Your story bank<span>{data.stories.length}</span></button><button className={`tab ${tab === "questions" ? "active" : ""}`} role="tab" aria-selected={tab === "questions"} onClick={() => {setTab("questions"); setSearch("");}}><AudioLines size={15}/>Leadership Principles<span>{behavioralQuestions.length}</span></button></div>
    <div className="filters card" style={{borderBottom: "1px solid var(--border)", marginBottom: 22}}><div className="search-input"><Search size={15}/><input aria-label={tab === "stories" ? "Search stories" : "Search Leadership Principles"} placeholder={tab === "stories" ? "Search your stories…" : "Search Leadership Principles…"} value={search} onChange={e => setSearch(e.target.value)}/></div><select aria-label="Filter Leadership Principle" value={competency} onChange={e => setCompetency(e.target.value)}><option value="">All Leadership Principles</option>{competencies.map(c => <option key={c} value={c}>{principleLabel(c)}</option>)}</select></div>
    {tab === "stories" ? stories.length ? <div className="story-grid">{stories.map(story => <article className="card story-card" key={story.id}><div className="story-card-header"><div><h3>{story.title}</h3></div><button className="icon-button" aria-label={`Edit ${story.title}`} onClick={() => setEditing(story)}><Edit3 size={14}/></button></div><div className="story-card-summary">{story.situation.trim() ? <FormattedStoryText text={story.situation}/> : <p>Set the scene to start developing this story.</p>}</div><div className="tag-row">{storyPrinciples(story).map(p => <Badge key={p.id} tone="purple">{principleLabel(p.competency)}</Badge>)}</div><div className="story-card-footer"><div className="star-completion" aria-label={`${fields.filter(f => story[f.key].trim()).length} of 4 STAR sections filled`}>{fields.map(f => <span key={f.key} className={story[f.key].trim() ? "filled" : ""}>{f.title[0]}</span>)}</div><span>{storyPrinciples(story).length} linked · {relativeDate(story.updatedAt)}</span></div><div className="button-row" style={{marginTop: 14, justifyContent: "space-between"}}><Link className="text-link" href={`/interviews?type=behavioral&question=${storyPrinciples(story)[0]?.id || behavioralQuestions[0].id}&timed=false`}>Practice aloud<ArrowRight size={12}/></Link>{deleteId === story.id ? <div className="confirmed-delete"><span>Delete?</span><button className="text-link" style={{color: "var(--red)"}} onClick={() => {mutate({kind: "delete-story", id: story.id}); setDeleteId(""); notify("Story deleted");}}>Yes</button><button className="text-link" onClick={() => setDeleteId("")}>Cancel</button></div> : <button className="icon-button" style={{border: 0}} aria-label={`Delete ${story.title}`} onClick={() => setDeleteId(story.id)}><Trash2 size={13}/></button>}</div></article>)}</div> : <div className="card"><EmptyState icon={<BookOpen size={24}/>} title={data.stories.length ? "No matching stories" : "You already have stories worth telling"} description={data.stories.length ? "Try another search or Leadership Principle." : "A challenging project. A teammate you helped. A mistake you learned from. Start with one moment and build from there."} action={<button className="button button-primary" onClick={() => setEditing(blankStory())}><Plus size={14}/>Write your first story</button>}/></div> : <section className="card">{questions.length ? questions.map(question => {const linked = storiesForPrinciple(data.stories, question); return <article className="question-card" key={question.id}><div><Badge tone="purple">{principleLabel(question.competency)}</Badge><h3>{question.question}</h3><p>{question.description}</p><div className="question-links">{linked.map(story => <button className="question-link" key={story.id} onClick={() => setEditing(story)}><BookOpen size={10} style={{display: "inline", marginRight: 4}}/>{story.title}</button>)}<button className="text-link" style={{fontSize: 10}} onClick={() => setEditing(blankStory(question.id))}><Plus size={11}/>Add a story for this principle</button></div></div><Link className="button button-secondary button-small" href={`/interviews?type=behavioral&question=${question.id}&timed=false`}><AudioLines size={13}/>Practice</Link></article>;}) : <EmptyState title="No matching principles" description="Try another search or Leadership Principle."/>}</section>}
    {editing && <StoryEditor key={editing.id} story={editing} onClose={() => setEditing(null)} onSave={story => {mutate({kind: "story", value: story}); setEditing(null); notify("Story saved to your bank");}} onAutoSave={story => mutate({kind: "story", value: story})}/>}
  </>;
}
