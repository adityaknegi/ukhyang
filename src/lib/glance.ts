/** Headings that mark a village's quick-facts section, in each language. */
const GLANCE_HEADINGS = ["At a glance", "एक नज़र में"];

export type GlanceFact = { label: string; value: string };

/**
 * Splits a village description into its "At a glance" facts and the rest.
 * The section is a markdown list of `- **Label:** value` lines under a
 * `## At a glance` heading. A description without one is returned unchanged.
 */
export function splitGlance(markdown: string): { facts: GlanceFact[]; body: string } {
  const lines = markdown.split("\n");
  const start = lines.findIndex((line) =>
    GLANCE_HEADINGS.some((h) => line.trim() === `## ${h}`),
  );
  if (start === -1) return { facts: [], body: markdown };

  let end = lines.findIndex((line, i) => i > start && line.startsWith("## "));
  if (end === -1) end = lines.length;

  const facts: GlanceFact[] = [];
  for (const line of lines.slice(start + 1, end)) {
    const match = line.match(/^\s*[-*]\s+\*\*(.+?):?\*\*:?\s*(.+)$/);
    if (match) facts.push({ label: match[1].replace(/:$/, ""), value: match[2].trim() });
  }
  if (facts.length === 0) return { facts, body: markdown };

  const body = [...lines.slice(0, start), ...lines.slice(end)].join("\n").replace(/\n{3,}/g, "\n\n");
  return { facts, body: body.trim() };
}
