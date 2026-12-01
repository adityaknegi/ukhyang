const inputClass =
  "mt-1 block w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink shadow-sm placeholder:text-muted/60 focus:border-pine focus:outline-none focus:ring-1 focus:ring-pine";

export function Label({
  htmlFor,
  children,
  hint,
}: {
  htmlFor: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-ink">
      {children}
      {hint && <span className="ml-2 font-normal text-muted">{hint}</span>}
    </label>
  );
}

export function TextField({
  name,
  label,
  hint,
  ...rest
}: {
  name: string;
  label: string;
  hint?: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <Label htmlFor={name} hint={hint}>
        {label}
      </Label>
      <input id={name} name={name} className={inputClass} {...rest} />
    </div>
  );
}

export function TextArea({
  name,
  label,
  hint,
  rows = 3,
  ...rest
}: {
  name: string;
  label: string;
  hint?: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div>
      <Label htmlFor={name} hint={hint}>
        {label}
      </Label>
      <textarea id={name} name={name} rows={rows} className={inputClass} {...rest} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  children,
  ...rest
}: {
  name: string;
  label: string;
} & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <select id={name} name={name} className={inputClass} {...rest}>
        {children}
      </select>
    </div>
  );
}

export function Checkbox({
  name,
  label,
  hint,
  defaultChecked,
}: {
  name: string;
  label: string;
  hint?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 size-4 rounded border-line accent-pine"
      />
      <span>
        <span className="font-medium text-ink">{label}</span>
        {hint && <span className="block text-muted">{hint}</span>}
      </span>
    </label>
  );
}

/** Two inputs side by side: English and Hindi. */
export function Pair({ children }: { children: React.ReactNode }) {
  return <div className="grid gap-4 sm:grid-cols-2">{children}</div>;
}

export function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4 rounded-xl border border-line bg-paper p-5">
      <legend className="px-2 text-sm font-semibold text-pine">{title}</legend>
      {children}
    </fieldset>
  );
}

export { inputClass };
