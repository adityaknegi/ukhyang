"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { inputClass, Label } from "./fields";

export function MarkdownField({
  name,
  label,
  defaultValue = "",
  rows = 14,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  rows?: number;
}) {
  const [value, setValue] = useState(defaultValue);
  const [preview, setPreview] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between">
        <Label htmlFor={name} hint="markdown: ## heading, **bold**, - list, [link](https://…)">
          {label}
        </Label>
        <button
          type="button"
          onClick={() => setPreview((p) => !p)}
          className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-pine hover:bg-marigold-soft"
        >
          {preview ? "Edit" : "Preview"}
        </button>
      </div>
      {/* The textarea stays mounted so its value is always submitted. */}
      <textarea
        id={name}
        name={name}
        rows={rows}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`${inputClass} font-mono ${preview ? "hidden" : ""}`}
      />
      {preview && (
        <div className="prose-ukhyang mt-1 min-h-40 rounded-lg border border-line bg-white px-4 py-3">
          {value.trim() ? <ReactMarkdown>{value}</ReactMarkdown> : <p className="text-muted">Nothing to preview.</p>}
        </div>
      )}
    </div>
  );
}
