import Link from "next/link";

export function ListShell({
  title,
  addHref,
  addLabel,
  empty,
  isEmpty,
  children,
}: {
  title: string;
  addHref: string;
  addLabel: string;
  empty: string;
  isEmpty: boolean;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl text-pine-deep">{title}</h1>
        <Link
          href={addHref}
          className="rounded-lg bg-pine px-4 py-2 text-sm font-semibold text-white hover:bg-pine-deep"
        >
          {addLabel}
        </Link>
      </div>
      {isEmpty ? (
        <p className="mt-8 rounded-xl border border-dashed border-line p-8 text-center text-sm text-muted">
          {empty}
        </p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-paper">{children}</div>
      )}
    </>
  );
}

export function Badge({ on, yes, no }: { on: boolean; yes: string; no: string }) {
  return (
    <span
      className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
        on ? "bg-pine/10 text-pine" : "bg-marigold-soft text-ink"
      }`}
    >
      {on ? yes : no}
    </span>
  );
}

export const th = "px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wide text-muted";
export const td = "px-4 py-3 align-middle text-sm";
