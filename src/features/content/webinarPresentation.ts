/** Keep the CMS HTML intact while grouping its top-level sections for layout. */
export function splitWebinarSections(html: string): string[] {
  return html.split(/(?=<h2(?:\s|>))/i).filter((section) => section.trim());
}

export function splitWebinarTitle(title: string) {
  const withoutBadge = title.replace(/^【無料ウェビナー】\s*/, "");
  const questionEnd = withoutBadge.indexOf("？");
  return questionEnd < 0
    ? { heading: withoutBadge, subtitle: "" }
    : {
        heading: withoutBadge.slice(0, questionEnd + 1),
        subtitle: withoutBadge.slice(questionEnd + 1).trim(),
      };
}
