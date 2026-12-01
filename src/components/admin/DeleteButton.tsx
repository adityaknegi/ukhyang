"use client";

export function DeleteButton({
  action,
  id,
  what,
  returnTo,
}: {
  action: (formData: FormData) => Promise<void>;
  id: number;
  /** Shown in the confirmation, e.g. `the village "Sapni"`. */
  what: string;
  /** Admin page to go back to afterwards, if not the section's list. */
  returnTo?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(event) => {
        if (!window.confirm(`Delete ${what}? This cannot be undone.`)) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="id" value={id} />
      {returnTo && <input type="hidden" name="returnTo" value={returnTo} />}
      <button type="submit" className="text-sm font-medium text-rose hover:underline">
        Delete
      </button>
    </form>
  );
}
