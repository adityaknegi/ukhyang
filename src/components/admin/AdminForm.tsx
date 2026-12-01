"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { FormState } from "@/app/admin/actions";

export function AdminForm({
  action,
  submitLabel = "Save",
  cancelHref,
  children,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  submitLabel?: string;
  cancelHref?: string;
  children: React.ReactNode;
}) {
  const [state, formAction, pending] = useActionState(action, null);
  const fieldErrors = Object.entries(state?.fieldErrors ?? {}).filter(
    ([, messages]) => messages && messages.length > 0,
  );

  return (
    <form action={formAction} className="space-y-6">
      {state?.error && (
        <div role="alert" className="rounded-lg border border-rose/40 bg-rose/10 px-4 py-3 text-sm text-rose">
          <p className="font-semibold">{state.error}</p>
          {fieldErrors.length > 0 && (
            <ul className="mt-1 list-disc pl-5">
              {fieldErrors.map(([field, messages]) => (
                <li key={field}>
                  <span className="font-mono text-xs">{field}</span>: {messages?.join(", ")}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {children}

      <div className="flex items-center gap-3 border-t border-line pt-5">
        <button
          type="submit"
          disabled={pending}
          className="rounded-lg bg-pine px-5 py-2.5 text-sm font-semibold text-white hover:bg-pine-deep disabled:opacity-60"
        >
          {pending ? "Saving…" : submitLabel}
        </button>
        {cancelHref && (
          <Link href={cancelHref} className="text-sm text-muted hover:text-ink">
            Cancel
          </Link>
        )}
      </div>
    </form>
  );
}
