import {
  ArrowLeft,
  ArrowRight,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Sun,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import './App.css';
import { MarkdownRenderer } from './components/MarkdownRenderer';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { chapters, extractHeadings } from './data/chapters';

function parseHash(): { chapterId: string; headingId?: string } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { chapterId: chapters[0].id };
  const [chapterId, headingId] = raw.split('/');
  const exists = chapters.some((c) => c.id === chapterId);
  return {
    chapterId: exists ? chapterId : chapters[0].id,
    headingId: headingId || undefined,
  };
}

export function App() {
  const initial = useMemo(() => parseHash(), []);
  const [activeChapterId, setActiveChapterId] = useState<string>(initial.chapterId);
  const [activeHeadingId, setActiveHeadingId] = useState<string>(initial.headingId ?? '');
  const [desktopSidebarOpen, setDesktopSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark')
  );

  const activeIndex = useMemo(
    () => Math.max(0, chapters.findIndex((c) => c.id === activeChapterId)),
    [activeChapterId]
  );
  const activeChapter = chapters[activeIndex];
  const prevChapter = activeIndex > 0 ? chapters[activeIndex - 1] : null;
  const nextChapter = activeIndex < chapters.length - 1 ? chapters[activeIndex + 1] : null;
  const pageHeadings = useMemo(
    () => extractHeadings(activeChapter.content),
    [activeChapter.content]
  );

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem('theme', next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const scrollToHeading = useCallback((headingId?: string) => {
    if (!headingId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setTimeout(() => {
      const el = document.getElementById(headingId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  }, []);

  const selectChapter = useCallback(
    (chapterId: string, headingId?: string) => {
      setActiveChapterId(chapterId);
      setActiveHeadingId(headingId ?? '');
      const nextHash = headingId ? `#${chapterId}/${headingId}` : `#${chapterId}`;
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, '', nextHash);
      }
      scrollToHeading(headingId);
    },
    [scrollToHeading]
  );

  // Sync browser back/forward hash changes
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveChapterId(parsed.chapterId);
      setActiveHeadingId(parsed.headingId ?? '');
      scrollToHeading(parsed.headingId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [scrollToHeading]);

  // Scroll to initial heading on load if hash includes one
  useEffect(() => {
    if (initial.headingId) {
      scrollToHeading(initial.headingId);
    }
  }, [initial.headingId, scrollToHeading]);

  // Global keyboard shortcuts: Cmd/Ctrl+K for search, Cmd/Ctrl+B for sidebar
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        setDesktopSidebarOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section heading while scrolling
  useEffect(() => {
    if (pageHeadings.length === 0) return;
    const elements = pageHeadings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveHeadingId(visible[0].target.id);
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeChapter.id, pageHeadings]);

  return (
    <div className="app-shell">
      <Sidebar
        chapters={chapters}
        activeChapterId={activeChapter.id}
        activeHeadingId={activeHeadingId}
        desktopOpen={desktopSidebarOpen}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
        onSelectChapter={selectChapter}
      />

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button
              type="button"
              className="icon-btn desktop-only"
              onClick={() => setDesktopSidebarOpen((prev) => !prev)}
              aria-label={desktopSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
              title={desktopSidebarOpen ? 'Hide sidebar (⌘B)' : 'Show sidebar (⌘B)'}
            >
              {desktopSidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeftOpen size={18} />}
            </button>

            <button
              type="button"
              className="icon-btn mobile-only"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open chapter index"
            >
              <Menu size={19} />
            </button>

            <div className="topbar-breadcrumb">
              <span className="topbar-ch-badge">Ch {activeChapter.number}</span>
              <span className="topbar-ch-title">{activeChapter.title}</span>
            </div>
          </div>

          <div className="topbar-right">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search notes"
            >
              <Search size={15} />
              <span className="search-trigger-text">Search...</span>
              <kbd className="search-kbd desktop-only">⌘K</kbd>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </header>

        <div className="content-layout">
          <main className="article-container">
            <article className="chapter-article">
              <header className="chapter-hero">
                <div className="chapter-eyebrow">Chapter {activeChapter.number}</div>
                <h1 className="chapter-title">{activeChapter.title}</h1>
                {activeChapter.subtitle && (
                  <p className="chapter-subtitle">{activeChapter.subtitle}</p>
                )}
              </header>

              <MarkdownRenderer content={activeChapter.content} />

              <footer className="chapter-footer">
                {prevChapter ? (
                  <button
                    type="button"
                    className="nav-card prev"
                    onClick={() => selectChapter(prevChapter.id)}
                  >
                    <span className="nav-label">
                      <ArrowLeft size={14} /> Previous
                    </span>
                    <span className="nav-title">
                      Ch {prevChapter.number}: {prevChapter.title}
                    </span>
                  </button>
                ) : (
                  <div />
                )}

                {nextChapter && (
                  <button
                    type="button"
                    className="nav-card next"
                    onClick={() => selectChapter(nextChapter.id)}
                  >
                    <span className="nav-label">
                      Next <ArrowRight size={14} />
                    </span>
                    <span className="nav-title">
                      Ch {nextChapter.number}: {nextChapter.title}
                    </span>
                  </button>
                )}
              </footer>
            </article>
          </main>

          {pageHeadings.length > 0 && (
            <aside className="toc-rail" aria-label="On this page">
              <div className="toc-sticky">
                <div className="toc-title">On this page</div>
                <ul className="toc-list">
                  {pageHeadings.map((h) => (
                    <li key={h.id}>
                      <button
                        type="button"
                        className={`toc-link level-${h.level} ${
                          activeHeadingId === h.id ? 'active' : ''
                        }`}
                        onClick={() => selectChapter(activeChapter.id, h.id)}
                      >
                        {h.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectResult={selectChapter}
      />
    </div>
  );
}

export default App;
