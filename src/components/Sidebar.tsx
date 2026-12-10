import { BookOpen, ChevronDown, ChevronRight, X } from 'lucide-react';
import { useState } from 'react';
import { extractHeadings } from '../data/chapters';
import type { Chapter } from '../types/chapter';

interface SidebarProps {
  chapters: Chapter[];
  activeChapterId: string;
  activeHeadingId: string;
  desktopOpen: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectChapter: (chapterId: string, headingId?: string) => void;
}

export function Sidebar({
  chapters,
  activeChapterId,
  activeHeadingId,
  desktopOpen,
  mobileOpen,
  onCloseMobile,
  onSelectChapter,
}: SidebarProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    [activeChapterId]: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleChapterClick = (chapterId: string) => {
    setExpandedIds((prev) => ({ ...prev, [chapterId]: true }));
    onSelectChapter(chapterId);
    onCloseMobile();
  };

  const handleHeadingClick = (chapterId: string, headingId: string) => {
    onSelectChapter(chapterId, headingId);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`sidebar ${desktopOpen ? 'sidebar-desktop-open' : 'sidebar-desktop-closed'} ${
          mobileOpen ? 'sidebar-mobile-open' : ''
        }`}
        aria-label="Chapter Index"
      >
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <span className="brand-icon">
              <BookOpen size={16} />
            </span>
            <div>
              <div className="brand-title">Finance Sem 5</div>
              <div className="brand-subtitle">
                {chapters.length} {chapters.length === 1 ? 'Chapter' : 'Chapters'}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Chapters</div>
          <ul className="chapter-list">
            {chapters.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              const headings = extractHeadings(chapter.content);
              const isExpanded = expandedIds[chapter.id] ?? isActive;

              return (
                <li key={chapter.id} className="chapter-item">
                  <div className={`chapter-row ${isActive ? 'active' : ''}`}>
                    <button
                      type="button"
                      className="chapter-link"
                      onClick={() => handleChapterClick(chapter.id)}
                    >
                      <span className="chapter-num">{chapter.number}</span>
                      <span className="chapter-name">{chapter.title}</span>
                    </button>
                    {headings.length > 0 && (
                      <button
                        type="button"
                        className="expand-btn"
                        onClick={() => toggleExpand(chapter.id)}
                        aria-label={isExpanded ? 'Collapse sections' : 'Expand sections'}
                      >
                        {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                      </button>
                    )}
                  </div>

                  {isExpanded && headings.length > 0 && (
                    <ul className="heading-sublist">
                      {headings.map((h) => (
                        <li key={h.id}>
                          <button
                            type="button"
                            className={`heading-link level-${h.level} ${
                              isActive && activeHeadingId === h.id ? 'active' : ''
                            }`}
                            onClick={() => handleHeadingClick(chapter.id, h.id)}
                          >
                            {h.text}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>
    </>
  );
}
