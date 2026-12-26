import React, { useState } from 'react';
import { Lang } from './types/game';
import { CHAPTERS } from './data/chapters';
import { t, UI } from './data/i18n';
import { sfx } from './utils/sound';
import { WelcomeHero } from './components/WelcomeHero';
import { TabletopGame } from './components/TabletopGame';
import { ChapterDrawer } from './components/ChapterDrawer';
import { RulebookCodexModal } from './components/RulebookCodexModal';
import { BookOpen, Globe, Home, ListChecks, Volume2, VolumeX } from 'lucide-react';
import { IconSoul } from './components/CardArt';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<'welcome' | 'play'>('welcome');
  const [chapterIndex, setChapterIndex] = useState(0);
  const [completedChapters, setCompletedChapters] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('fs_tut_completed');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [codexOpen, setCodexOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sfx.enabled = next;
  };

  const handleChapterComplete = (chapterId: string) => {
    setCompletedChapters((prev) => {
      if (prev.includes(chapterId)) return prev;
      const next = [...prev, chapterId];
      try {
        localStorage.setItem('fs_tut_completed', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const openChapter = (idx: number) => {
    setChapterIndex(idx);
    setView('play');
  };

  return (
    <div className="min-h-screen basement-bg text-[#f7ebd9] flex flex-col">
      {/* Top Four Souls Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#1a110d]/95 border-b-[3px] border-[#0e0805] shadow-lg backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#382519] border-2 border-[#e5b349] flex items-center justify-center shadow group-hover:scale-105 transition-transform">
              <IconSoul className="w-6 h-6" />
            </div>
            <div>
              <div className="isaac-section-tag text-sm sm:text-base leading-none">
                FOUR SOULS <span className="text-[#ffd24c]">TUTORIAL</span>
              </div>
              <div className="text-[10px] font-semibold text-[#c7b097] hidden sm:block">
                {t(UI.appSubtitle, lang)}
              </div>
            </div>
          </button>

          {/* Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
            {view === 'play' && (
              <button
                type="button"
                onClick={() => setView('welcome')}
                className="fs-btn bg-[#3a281d] text-[#f5e6d3] px-2.5 py-1.5 rounded-xl text-xs flex items-center gap-1"
                title="Home"
              >
                <Home className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Home</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="fs-btn bg-[#e5b349] text-[#1a110d] px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5"
            >
              <ListChecks className="w-3.5 h-3.5" />
              <span>{t(UI.chaptersBtn, lang)}</span>
              <span className="px-1.5 py-0.2 rounded-full bg-[#1a110d] text-[#ffd24c] text-[10px]">
                {completedChapters.length}/{CHAPTERS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setCodexOpen(true)}
              className="fs-btn bg-[#d9c4ad] text-[#1a110d] px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t(UI.codexBtn, lang)}</span>
            </button>

            {/* Language Switcher EN / PT-BR */}
            <div
              className="inline-flex rounded-xl border-2 border-[#0e0805] bg-[#2e1f16] p-0.5"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg font-isaac font-bold text-xs flex items-center gap-1 transition-colors ${
                  lang === 'en' ? 'bg-[#ffd24c] text-[#1a110d]' : 'text-[#d6c0a8] hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" /> EN
              </button>
              <button
                type="button"
                onClick={() => setLang('pt-BR')}
                className={`px-2.5 py-1 rounded-lg font-isaac font-bold text-xs transition-colors ${
                  lang === 'pt-BR' ? 'bg-[#ffd24c] text-[#1a110d]' : 'text-[#d6c0a8] hover:text-white'
                }`}
              >
                PT-BR
              </button>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="fs-btn bg-[#3a281d] text-[#f5e6d3] p-1.5 rounded-xl"
              title={soundEnabled ? t(UI.soundOn, lang) : t(UI.soundOff, lang)}
              aria-label="Toggle Sound"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {view === 'welcome' ? (
          <WelcomeHero
            lang={lang}
            completedCount={completedChapters.length}
            onStart={() => openChapter(chapterIndex)}
            onSelectChapter={openChapter}
            onOpenCodex={() => setCodexOpen(true)}
          />
        ) : (
          <TabletopGame
            lang={lang}
            chapterIndex={chapterIndex}
            completedChapters={completedChapters}
            onChapterComplete={handleChapterComplete}
            onNextChapter={() => openChapter(Math.min(CHAPTERS.length - 1, chapterIndex + 1))}
            onOpenCodex={() => setCodexOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="py-3 px-4 text-center text-[11px] text-[#bda48c] border-t border-white/10 bg-[#170f0b]/85">
        {lang === 'pt-BR'
          ? 'Fan-made Interactive Tutorial para The Binding of Isaac: Four Souls • Regras baseadas em foursouls.com/rules/extended-rulebook'
          : 'Fan-made Interactive Tutorial for The Binding of Isaac: Four Souls • Rules based on foursouls.com/rules/extended-rulebook'}
      </footer>

      {/* Drawers & Modals */}
      <ChapterDrawer
        open={drawerOpen}
        lang={lang}
        currentChapterIndex={chapterIndex}
        completedChapters={completedChapters}
        onSelectChapter={openChapter}
        onClose={() => setDrawerOpen(false)}
      />

      <RulebookCodexModal open={codexOpen} lang={lang} onClose={() => setCodexOpen(false)} />
    </div>
  );
};

export default App;
