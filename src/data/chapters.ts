import chapter05 from '../content/chapter-05.md?raw';
import chapter06 from '../content/chapter-06.md?raw';
import type { Chapter, HeadingItem, SearchMatch } from '../types/chapter';

export const chapters: Chapter[] = [
  {
    id: 'chapter-5',
    number: '05',
    title: 'Capital Structure Theory and Policy',
    subtitle: 'NI, NOI, Traditional, MM (with & without tax), Miller, Trade-off Theory, and Formula Sheet.',
    content: chapter05,
  },
  {
    id: 'chapter-6',
    number: '06',
    title: 'Cost of Capital',
    subtitle: 'Cost of Debt, Preference Shares, Equity (DVM & CAPM), Retained Earnings, WACC, and Formula Sheet.',
    content: chapter06,
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[`*_~]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

export function extractHeadings(markdown: string): HeadingItem[] {
  const lines = markdown.split('\n');
  const headings: HeadingItem[] = [];
  const seen = new Map<string, number>();
  let inCodeBlock = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,3})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const text = match[2].replace(/[`*_]/g, '').trim();
    const baseSlug = slugify(text) || 'section';
    const count = seen.get(baseSlug) ?? 0;
    seen.set(baseSlug, count + 1);
    const id = count === 0 ? baseSlug : `${baseSlug}-${count}`;

    headings.push({ id, text, level });
  }

  return headings;
}

function stripMarkdown(md: string): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]+\$/g, ' ')
    .replace(/[#>*_`|]/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchChapters(query: string): SearchMatch[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchMatch[] = [];

  for (const chapter of chapters) {
    const headings = extractHeadings(chapter.content);
    const titleLower = chapter.title.toLowerCase();
    const subtitleLower = (chapter.subtitle ?? '').toLowerCase();

    if (titleLower.includes(q) || subtitleLower.includes(q) || `chapter ${chapter.number}`.includes(q)) {
      results.push({
        chapter,
        snippet: chapter.subtitle || stripMarkdown(chapter.content).slice(0, 140),
        score: 100,
      });
    }

    for (const heading of headings) {
      if (heading.text.toLowerCase().includes(q)) {
        results.push({
          chapter,
          heading,
          snippet: `Section in Chapter ${chapter.number}: ${chapter.title}`,
          score: 80,
        });
      }
    }

    const plain = stripMarkdown(chapter.content);
    const plainLower = plain.toLowerCase();
    const idx = plainLower.indexOf(q);
    if (idx !== -1) {
      const start = Math.max(0, idx - 50);
      const end = Math.min(plain.length, idx + q.length + 90);
      const prefix = start > 0 ? '…' : '';
      const suffix = end < plain.length ? '…' : '';
      results.push({
        chapter,
        snippet: `${prefix}${plain.slice(start, end)}${suffix}`,
        score: 50,
      });
    }
  }

  // Deduplicate same chapter+heading keeping highest score
  const seen = new Set<string>();
  return results
    .sort((a, b) => b.score - a.score)
    .filter((item) => {
      const key = `${item.chapter.id}::${item.heading?.id ?? 'body'}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 15);
}
