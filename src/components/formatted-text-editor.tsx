"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Bold, Code2, Eye, Italic } from "lucide-react";
import { formatBulletSelection, type BulletFormat } from "@/lib/bullet-formatting";
import styles from "./resume-bullet-editor.module.css";

const formats = [
  {format: "bold", label: "Bold", shortcut: "Ctrl/⌘ B", icon: Bold},
  {format: "italic", label: "Italic", shortcut: "Ctrl/⌘ I", icon: Italic},
  {format: "code", label: "Inline code", shortcut: "", icon: Code2},
] as const;

export function FormattedTextEditor({id, value, placeholder, maxLength, toolbarLabel, previewLabel, emptyPreview, render, onChange, inputRef, required, rows = 3, autoGrow = false}: {
  id: string; value: string; placeholder: string; maxLength: number;
  toolbarLabel: string; previewLabel: string; emptyPreview: string;
  render: (text: string) => ReactNode;
  onChange: (value: string) => void;
  inputRef?: (element: HTMLTextAreaElement | null) => void;
  required?: boolean; rows?: number; autoGrow?: boolean;
}) {
  const input = useRef<HTMLTextAreaElement | null>(null);
  const selection = useRef<{start: number; end: number} | null>(null);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState("");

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

  return <div>
    <div className={styles.toolbar} role="group" aria-label={toolbarLabel}>
      {formats.map(({format: style, label, shortcut, icon: Icon}) => <button key={style} type="button" aria-label={label} title={shortcut ? `${label} (${shortcut})` : label} onMouseDown={event => event.preventDefault()} onClick={() => format(style)}><Icon size={14}/></button>)}
      <button type="button" className={styles.previewToggle} aria-expanded={preview} aria-controls={`${id}-preview`} onClick={() => setPreview(current => !current)}><Eye size={14}/>Preview</button>
    </div>
    <textarea ref={element => {input.current = element; inputRef?.(element);}} className={`${styles.input} ${autoGrow ? styles.autoGrow : ""}`} id={id} required={required} maxLength={maxLength} rows={rows} placeholder={placeholder} value={value} aria-describedby={error ? `${id}-format-error` : undefined} onChange={event => {setError(""); onChange(event.target.value);}} onKeyDown={event => {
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
