export function itemHref(type: string, slug: string): string {
  switch (type) {
    case "caseStudy": return `/research-and-action/case-studies/${slug}`;
    case "livedExperience": return `/lived-experiences/${slug}`;
    case "newsPost": return `/news/${slug}`;
    case "researchOutput": return `/research-and-action/research-outputs/${slug}`;
    case "event": return `/events/${slug}`;
    default: return "#";
  }
}
