import ReactMarkdown from "react-markdown";

/** Renders admin-written markdown. Raw HTML in the source is not rendered. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-ukhyang">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
