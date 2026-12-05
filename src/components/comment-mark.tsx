"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MessageSquare } from "lucide-react";
import styles from "./comment-mark.module.css";

type Placement = {left: number; top: number; below: boolean};

/** Commented words: highlighted in the text, with the comment shown on hover or keyboard focus. */
export function CommentMark({note, children}: {note: string; children: ReactNode}) {
  const mark = useRef<HTMLElement>(null);
  const id = useId();
  const [placement, setPlacement] = useState<Placement | null>(null);
  const show = () => {
    const box = mark.current?.getBoundingClientRect();
    if (!box) return;
    // Rendered in <body> with fixed positioning so scrolling panels and dialogs cannot clip it.
    const below = box.top < 96;
    const left = Math.min(Math.max(box.left + box.width / 2, 150), window.innerWidth - 150);
    setPlacement({left, top: below ? box.bottom + 8 : box.top - 8, below});
  };
  const hide = () => setPlacement(null);
  useEffect(() => {
    if (!placement) return;
    window.addEventListener("scroll", hide, true); window.addEventListener("resize", hide);
    return () => {window.removeEventListener("scroll", hide, true); window.removeEventListener("resize", hide);};
  }, [placement]);
  return <>
    <mark ref={mark} className={styles.mark} tabIndex={0} aria-describedby={placement ? id : undefined}
      onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}
      onKeyDown={event => {if (event.key === "Escape" && placement) {event.preventDefault(); event.stopPropagation(); hide();}}}>{children}</mark>
    {placement && createPortal(<span className={`${styles.tooltip} ${placement.below ? styles.below : ""}`} id={id} role="tooltip" style={{left: placement.left, top: placement.top}}><MessageSquare size={12} aria-hidden/>{note}</span>, document.body)}
  </>;
}
