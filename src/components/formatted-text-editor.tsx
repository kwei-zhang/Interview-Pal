"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Bold, Code2, Eye, Italic, MessageSquarePlus } from "lucide-react";
import { formatBulletSelection, type BulletFormat } from "@/lib/bullet-formatting";
import { addComment, commentAt, removeComment, updateComment, type CommentEdit, type StoryComment } from "@/lib/story-comments";
import styles from "./resume-bullet-editor.module.css";

const formats = [
  {format: "bold", label: "Bold", shortcut: "Ctrl/⌘ B", icon: Bold},
  {format: "italic", label: "Italic", shortcut: "Ctrl/⌘ I", icon: Italic},
  {format: "code", label: "Inline code", shortcut: "", icon: Code2},
] as const;

type CommentDraft = {start: number; end: number; existing?: StoryComment; note: string};

export function FormattedTextEditor({id, value, placeholder, maxLength, toolbarLabel, previewLabel, emptyPreview, render, onChange, inputRef, required, rows = 3, autoGrow = false, comments = false}: {
  id: string; value: string; placeholder: string; maxLength: number;
  toolbarLabel: string; previewLabel: string; emptyPreview: string;
  render: (text: string) => ReactNode;
  onChange: (value: string) => void;
  inputRef?: (element: HTMLTextAreaElement | null) => void;
  required?: boolean; rows?: number; autoGrow?: boolean;
  /** Lets the writer attach comments to selected words; they show on hover in the preview. */
  comments?: boolean;
}) {
  const input = useRef<HTMLTextAreaElement | null>(null);
  const selection = useRef<{start: number; end: number} | null>(null);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");
  const [comment, setComment] = useState<CommentDraft | null>(null);

  const resize = useCallback(() => {
    const element = input.current;
    if (!autoGrow || !element) return;
    element.style.height = "auto";
    element.style.height = `${element.scrollHeight + element.offsetHeight - element.clientHeight}px`;
  }, [autoGrow]);

  useLayoutEffect(() => {
    resize();
    if (selection.current) {
      input.current?.focus();
      input.current?.setSelectionRange(selection.current.start, selection.current.end);
      selection.current = null;
    }
  }, [value, resize]);

  useEffect(() => {
    if (!autoGrow || !input.current) return;
    const observer = new ResizeObserver(resize);
    observer.observe(input.current.parentElement ?? input.current);
    return () => observer.disconnect();
  }, [autoGrow, resize]);

  const format = (style: BulletFormat) => {
    if (!input.current) return;
    const result = formatBulletSelection(value, input.current.selectionStart, input.current.selectionEnd, style);
    if (result.text.length > maxLength) {setError(`Leave a little room for formatting within the ${maxLength.toLocaleString("en-US")}-character limit.`); return;}
    input.current.focus();
    if (result.text !== value) {
      selection.current = result;
      onChange(result.text);
    }
    setError(""); setPreview(true);
  };

  const openComment = () => {
    const element = input.current;
    if (!element) return;
    const [start, end] = [element.selectionStart, element.selectionEnd];
    const existing = commentAt(value, start, end);
    if (!existing && start === end) {setError("Select the words you want to comment on."); element.focus(); return;}
    setError(""); setComment({start, end, existing, note: existing?.note ?? ""});
  };
  const closeComment = () => {
    const draft = comment;
    setComment(null);
    input.current?.focus();
    if (draft) input.current?.setSelectionRange(draft.start, draft.end);
  };
  const applyComment = (result: CommentEdit) => {
    if ("error" in result) {setError(result.error); return;}
    if (result.text.length > maxLength) {setError(`Leave a little room for comments within the ${maxLength.toLocaleString("en-US")}-character limit.`); return;}
    setError(""); setComment(null);
    selection.current = result;
    onChange(result.text);
    setPreview(true);
  };
  const saveComment = () => {
    if (!comment) return;
    applyComment(comment.existing ? updateComment(value, comment.existing, comment.note) : addComment(value, comment.start, comment.end, comment.note));
  };
  const quoted = comment ? (comment.existing?.label ?? value.slice(comment.start, comment.end)).trim() : "";

  return <div>
    <div className={styles.toolbar} role="group" aria-label={toolbarLabel}>
      {formats.map(({format: style, label, shortcut, icon: Icon}) => <button key={style} type="button" aria-label={label} title={shortcut ? `${label} (${shortcut})` : label} onMouseDown={event => event.preventDefault()} onClick={() => format(style)}><Icon size={14}/></button>)}
      {comments && <button type="button" aria-label="Comment" aria-expanded={Boolean(comment)} aria-controls={`${id}-comment-panel`} title="Comment on the selected words (Ctrl/⌘ Alt M)" onMouseDown={event => event.preventDefault()} onClick={() => comment ? closeComment() : openComment()}><MessageSquarePlus size={14}/></button>}
      <button type="button" className={styles.previewToggle} aria-expanded={preview} aria-controls={`${id}-preview`} onClick={() => setPreview(current => !current)}><Eye size={14}/>Preview</button>
    </div>
    {comment && <div id={`${id}-comment-panel`} className={styles.commentPanel} role="group" aria-label={comment.existing ? "Edit comment" : "Add comment"}>
      <p className={styles.commentQuote}><span>{comment.existing ? "Edit comment on" : "Comment on"}</span> “{quoted.length > 120 ? `${quoted.slice(0, 120)}…` : quoted}”</p>
      <textarea id={`${id}-comment`} aria-label="Comment" rows={2} maxLength={1000} autoFocus placeholder="A reminder, a number to mention, a follow-up to expect…" value={comment.note}
        onChange={event => setComment({...comment, note: event.target.value})}
        onKeyDown={event => {
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Escape") {event.preventDefault(); event.stopPropagation(); closeComment();}
          if (event.key === "Enter" && !event.shiftKey) {event.preventDefault(); saveComment();}
        }}/>
      <div className={styles.commentActions}>
        {comment.existing && <button type="button" className="button button-secondary button-small" onClick={() => applyComment(removeComment(value, comment.existing!))}>Remove comment</button>}
        <button type="button" className="button button-secondary button-small" onClick={closeComment}>Cancel</button>
        <button type="button" className="button button-primary button-small" onClick={saveComment}>{comment.existing ? "Save comment" : "Add comment"}</button>
      </div>
    </div>}
    <textarea ref={element => {input.current = element; inputRef?.(element);}} className={`${styles.input} ${autoGrow ? styles.autoGrow : ""}`} id={id} required={required} maxLength={maxLength} rows={rows} placeholder={placeholder} value={value} aria-describedby={error ? `${id}-format-error` : undefined} onChange={event => {setError(""); onChange(event.target.value);}} onKeyDown={event => {
      if (comments && (event.metaKey || event.ctrlKey) && event.altKey && event.code === "KeyM") {event.preventDefault(); openComment(); return;}
      if (event.nativeEvent.isComposing || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return;
      const key = event.key.toLowerCase();
      if (key === "b" || key === "i") {event.preventDefault(); format(key === "b" ? "bold" : "italic");}
    }}/>
    {error && <p id={`${id}-format-error`} className="form-error" role="alert">{error}</p>}
    <div id={`${id}-preview`} className={styles.preview} hidden={!preview} role="region" aria-label={previewLabel}>
      <span className={styles.previewLabel}>Preview</span>
      {value.trim() ? render(value) : <p className="field-hint">{emptyPreview}</p>}
    </div>
  </div>;
}
