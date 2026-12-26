import React, { useState } from 'react';
import { Lang, MatchStageId } from './types/game';
import { t, UI } from './data/i18n';
import { getStageStartStepIndex } from './data/matchScript';
import { sfx } from './utils/sound';
import { WelcomeHero } from './components/WelcomeHero';
import { TabletopMatch } from './components/TabletopMatch';
import { RulebookCodexModal } from './components/RulebookCodexModal';
import { BookOpen, Globe, Home, Volume2, VolumeX } from 'lucide-react';
import { IconSoul } from './components/CardArt';

export const App: React.FC = () => {
  const [lang, setLang] = useState<Lang>('en');
  const [view, setView] = useState<'welcome' | 'play'>('welcome');
  const [savedStep, setSavedStep] = useState<number>(0);
  const [codexOpen, setCodexOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    sfx.enabled = next;
  };

  const handleJumpToStage = (stage: MatchStageId) => {
    setSavedStep(getStageStartStepIndex(stage));
    setView('play');
  };

  return (
    <div className="min-h-screen basement-bg text-[#f7ebd9] flex flex-col">
      {/* Clean Header */}
      <header className="sticky top-0 z-40 bg-[#1a110d]/95 border-b-[3px] border-[#0e0805] shadow-lg backdrop-blur-xs">
        <div className="max-w-[1520px] mx-auto px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setView('welcome')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-xl bg-[#382519] border-2 border-[#e5b349] flex items-center justify-center shadow group-hover:scale-105 transition-transform">
              <IconSoul className="w-5 h-5" />
            </div>
            <div>
              <div className="isaac-section-tag text-sm sm:text-base leading-none">
                FOUR SOULS <span className="text-[#ffd24c]">TUTORIAL</span>
              </div>
              <div className="text-[10px] font-semibold text-[#c7b097] hidden sm:block">
                {t(UI.brandSub, lang)}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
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
              onClick={() => setCodexOpen(true)}
              className="fs-btn bg-[#d9c4ad] text-[#1a110d] px-3 py-1.5 rounded-xl text-xs flex items-center gap-1.5"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t(UI.rulesBtn, lang)}</span>
            </button>

            <div
              className="inline-flex rounded-xl border-2 border-[#0e0805] bg-[#2e1f16] p-0.5"
              role="group"
              aria-label="Language"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg font-isaac font-bold text-xs flex items-center gap-1 transition-colors cursor-pointer ${
                  lang === 'en' ? 'bg-[#ffd24c] text-[#1a110d]' : 'text-[#d6c0a8] hover:text-white'
                }`}
              >
                <Globe className="w-3 h-3" /> EN
              </button>
              <button
                type="button"
                onClick={() => setLang('pt-BR')}
                className={`px-2.5 py-1 rounded-lg font-isaac font-bold text-xs transition-colors cursor-pointer ${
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

      <main className="flex-1">
        {view === 'welcome' ? (
          <WelcomeHero
            lang={lang}
            hasProgress={savedStep > 0}
            onStart={() => setView('play')}
            onJumpToStage={handleJumpToStage}
            onOpenCodex={() => setCodexOpen(true)}
          />
        ) : (
          <TabletopMatch
            lang={lang}
            initialStepIndex={savedStep}
            onStepChange={setSavedStep}
            onOpenCodex={() => setCodexOpen(true)}
          />
        )}
      </main>

      <footer className="py-2.5 px-4 text-center text-[11px] text-[#bda48c] border-t border-white/10 bg-[#170f0b]/85">
        {lang === 'pt-BR'
          ? 'Tutorial interativo de fã para The Binding of Isaac: Four Souls • Regras oficiais em foursouls.com/rules/extended-rulebook'
          : 'Fan-made interactive tutorial for The Binding of Isaac: Four Souls • Official rules at foursouls.com/rules/extended-rulebook'}
      </footer>

      <RulebookCodexModal open={codexOpen} lang={lang} onClose={() => setCodexOpen(false)} />
    </div>
  );
};

export default App;
