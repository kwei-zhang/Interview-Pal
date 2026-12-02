"use client";

import { FormattedBullet } from "./formatted-bullet";
import { FormattedTextEditor } from "./formatted-text-editor";

export function ResumeBulletEditor({id, number, value, placeholder, onChange, inputRef}: {
  id: string; number: number; value: string; placeholder: string;
  onChange: (value: string) => void;
  inputRef: (element: HTMLTextAreaElement | null) => void;
}) {
  return <FormattedTextEditor id={id} value={value} placeholder={placeholder} maxLength={4000} required rows={3}
    toolbarLabel={`Formatting for bullet point ${number}`} previewLabel={`Preview of bullet point ${number}`}
    emptyPreview="Your formatted bullet point will appear here." render={text => <FormattedBullet text={text}/>}
    onChange={onChange} inputRef={inputRef}/>;
}
