const OWNER = 'Graiff Zurita';

/** Render an author list, abbreviated as on the printed page. */
export function isOwner(author: string): boolean {
  return author.includes(OWNER);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatMonthYear(date: Date): string {
  return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'short' });
}

/** Effective sort timestamp: the update date when present, otherwise the original date. */
export function sortDate(data: { date: Date; updated?: Date }): number {
  return (data.updated ?? data.date).valueOf();
}

/** The update date to surface in a badge, or undefined when it should stay hidden. */
export function badgeDate(data: { updated?: Date; 'show-updated': boolean }): Date | undefined {
  return data['show-updated'] ? data.updated : undefined;
}

/** Best external link for a publication (no on-site detail page): DOI → arXiv → PDF. */
export function pubPrimaryLink(data: {
  doi?: string;
  arxiv?: string;
  pdf?: string;
}): string | undefined {
  if (data.doi) return `https://doi.org/${data.doi}`;
  if (data.arxiv) return `https://arxiv.org/abs/${data.arxiv}`;
  if (data.pdf) return data.pdf;
  return undefined;
}
