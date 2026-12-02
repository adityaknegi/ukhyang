import ReactMarkdown from "react-markdown";

/** One line of markdown (links, bold, italics) rendered without a paragraph. */
export function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      allowedElements={["p", "a", "strong", "em"]}
      unwrapDisallowed
      components={{
        p: ({ children }) => <>{children}</>,
        a: ({ href, children }) => (
          <a href={href} className="text-rose underline decoration-rose/40 underline-offset-2 hover:decoration-rose">
            {children}
          </a>
        ),
      }}
    >
      {children}
    </ReactMarkdown>
  );
}

/** Renders admin-written markdown. Raw HTML in the source is not rendered. */
export function Markdown({ children }: { children: string }) {
  return (
    <div className="prose-ukhyang">
      <ReactMarkdown>{children}</ReactMarkdown>
    </div>
  );
}
