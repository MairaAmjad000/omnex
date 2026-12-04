"use client";

import { useRef, useState } from "react";
import type { DragEvent } from "react";
import type { FormField } from "@/types/forms";
import { Icon } from "@/components/ui/Icon";
import { UPLOAD_ICON } from "@/components/ui/icons";

const MAX_BYTES = 10 * 1024 * 1024;
const fmt = (n: number) => (n > 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

type Props = { field: Extract<FormField, { kind: "dropzone" }>; onReject: (message: string) => void };

/** Drag-and-drop file picker that keeps the real <input type="file"> in sync for form submission. */
export function Dropzone({ field, onReject }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);

  const sync = (next: File[]) => {
    setFiles(next);
    if (!inputRef.current) return;
    const dt = new DataTransfer();
    next.forEach((f) => dt.items.add(f));
    inputRef.current.files = dt.files;
  };

  const add = (list: FileList | File[]) => {
    const next = [...files];
    const bad: string[] = [];
    Array.from(list).forEach((f) => {
      if (f.size > MAX_BYTES) bad.push(f.name);
      else if (!next.some((x) => x.name === f.name && x.size === f.size)) next.push(f);
    });
    sync(next);
    if (bad.length) onReject(`These files are over 10 MB and were not added: ${bad.join(", ")}`);
  };

  const prevent = (e: DragEvent) => { e.preventDefault(); };

  return (
    <div className={field.full ? "field full" : "field"}>
      <label htmlFor={field.id}>{field.label}</label>
      <label
        className={over ? "drop over" : "drop"}
        htmlFor={field.id}
        id="drop"
        onDragEnter={(e) => { prevent(e); setOver(true); }}
        onDragOver={(e) => { prevent(e); setOver(true); }}
        onDragLeave={(e) => { prevent(e); setOver(false); }}
        onDrop={(e) => { prevent(e); setOver(false); if (e.dataTransfer.files) add(e.dataTransfer.files); }}
      >
        <Icon markup={UPLOAD_ICON} hidden />
        <b>{field.title}</b>
        <span>{field.hint}</span>
      </label>
      <input
        ref={inputRef}
        className="sr"
        id={field.id}
        name={field.id}
        type="file"
        multiple
        accept={field.accept}
        onChange={(e) => { if (e.target.files) add(e.target.files); }}
      />
      <ul className="fl" id="flist" aria-live="polite">
        {files.map((f, i) => (
          <li key={`${f.name}-${f.size}`}>
            <span>{f.name}</span>
            <em>{fmt(f.size)}</em>
            <button type="button" aria-label={`Remove ${f.name}`} onClick={() => sync(files.filter((_, j) => j !== i))}>Remove</button>
          </li>
        ))}
      </ul>
      {field.help && <small>{field.help}</small>}
    </div>
  );
}
