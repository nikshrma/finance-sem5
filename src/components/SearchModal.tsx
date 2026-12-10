import { FileText, Hash, Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { searchChapters } from '../data/chapters';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectResult: (chapterId: string, headingId?: string) => void;
}

function SearchModalDialog({
  onClose,
  onSelectResult,
}: Omit<SearchModalProps, 'open'>) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchChapters(query), [query]);

  useEffect(() => {
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          results.length ? (prev - 1 + results.length) % results.length : 0
        );
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        const match = results[selectedIndex];
        onSelectResult(match.chapter.id, match.heading?.id);
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [results, selectedIndex, onSelectResult, onClose]);

  return (
    <div
      className="search-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search notes"
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} className="search-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search chapters, formulas, definitions..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
          />
          {query && (
            <button
              type="button"
              className="icon-btn"
              onClick={() => {
                setQuery('');
                setSelectedIndex(0);
              }}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
          <button type="button" className="search-esc-btn" onClick={onClose}>
            Esc
          </button>
        </div>

        <div className="search-results">
          {!query.trim() ? (
            <div className="search-empty">
              Type to search across all chapters and section headings.
            </div>
          ) : results.length === 0 ? (
            <div className="search-empty">No matches found for &ldquo;{query}&rdquo;.</div>
          ) : (
            <ul className="search-result-list">
              {results.map((item, idx) => (
                <li key={`${item.chapter.id}-${item.heading?.id ?? 'body'}-${idx}`}>
                  <button
                    type="button"
                    className={`search-result-item ${idx === selectedIndex ? 'selected' : ''}`}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      onSelectResult(item.chapter.id, item.heading?.id);
                      onClose();
                    }}
                  >
                    <span className="result-icon">
                      {item.heading ? <Hash size={15} /> : <FileText size={15} />}
                    </span>
                    <div className="result-body">
                      <div className="result-title">
                        <span className="result-badge">Ch {item.chapter.number}</span>
                        <span>{item.heading ? item.heading.text : item.chapter.title}</span>
                      </div>
                      <div className="result-snippet">{item.snippet}</div>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchModal({ open, onClose, onSelectResult }: SearchModalProps) {
  if (!open) return null;
  return <SearchModalDialog onClose={onClose} onSelectResult={onSelectResult} />;
}
