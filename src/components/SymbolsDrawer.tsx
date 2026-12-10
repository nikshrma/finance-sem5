import { BookOpen, X } from 'lucide-react';
import katex from 'katex';
import { useEffect, useMemo } from 'react';
import type { SymbolEntry } from '../types/chapter';

interface SymbolsDrawerProps {
  open: boolean;
  chapterNumber: string;
  chapterTitle: string;
  symbols: SymbolEntry[];
  onClose: () => void;
}

export function SymbolsDrawer({
  open,
  chapterNumber,
  chapterTitle,
  symbols,
  onClose,
}: SymbolsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const renderedSymbols = useMemo(
    () =>
      symbols.map((entry) => ({
        ...entry,
        html: katex.renderToString(entry.symbol, {
          displayMode: false,
          throwOnError: false,
        }),
      })),
    [symbols]
  );

  if (!open) return null;

  return (
    <div
      className="symbols-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Symbols for Chapter ${chapterNumber}`}
    >
      <aside className="symbols-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="symbols-handle-bar mobile-only" aria-hidden="true">
          <span className="symbols-handle" />
        </div>

        <div className="symbols-header">
          <div className="symbols-title-wrap">
            <span className="symbols-eyebrow">
              <BookOpen size={13} /> Ch {chapterNumber} Symbols
            </span>
            <h2 className="symbols-heading">{chapterTitle}</h2>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close symbols panel"
          >
            <X size={18} />
          </button>
        </div>

        <div className="symbols-body">
          {renderedSymbols.length === 0 ? (
            <div className="symbols-empty">No symbols listed for this chapter yet.</div>
          ) : (
            <ul className="symbols-list">
              {renderedSymbols.map((item) => (
                <li key={item.symbol} className="symbol-row">
                  <span
                    className="symbol-badge"
                    dangerouslySetInnerHTML={{ __html: item.html }}
                  />
                  <span className="symbol-meaning">{item.meaning}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
