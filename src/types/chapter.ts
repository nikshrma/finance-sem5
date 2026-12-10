export interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface SymbolEntry {
  symbol: string;
  meaning: string;
}

export interface Chapter {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  content: string;
  symbols?: SymbolEntry[];
}

export interface SearchMatch {
  chapter: Chapter;
  heading?: HeadingItem;
  snippet: string;
  score: number;
}
