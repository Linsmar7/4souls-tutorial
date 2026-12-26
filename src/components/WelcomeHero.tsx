import React from 'react';
import { Lang, MatchStageId } from '../types/game';
import { STAGE_LABELS, t, UI } from '../data/i18n';
import { FourSoulsCard } from './FourSoulsCard';
import { BookOpen, Play } from 'lucide-react';

interface WelcomeHeroProps {
  lang: Lang;
  hasProgress: boolean;
  onStart: () => void;
  onJumpToStage: (stage: MatchStageId) => void;
  onOpenCodex: () => void;
}

const STAGES: MatchStageId[] = ['setup', 'turn_shop', 'combat_stack', 'tricks_death', 'advanced', 'victory'];

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  lang,
  hasProgress,
  onStart,
  onJumpToStage,
  onOpenCodex,
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-14 flex flex-col items-center justify-center min-h-[calc(100vh-115px)]">
      <div className="parchment-panel rounded-3xl p-6 sm:p-10 text-[#1a110d] w-full">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Short, human pitch + Play CTA */}
          <div className="lg:col-span-7 space-y-5">
            <h1 className="isaac-title text-3xl sm:text-5xl leading-[1.08]">
              THE BINDING OF ISAAC:
              <span className="block text-[#ffd24c]">FOUR SOULS</span>
            </h1>

            <p className="font-isaac font-bold text-lg sm:text-xl text-[#3b2112]">
              {t(UI.heroTitle, lang)}
            </p>

            <p className="text-sm sm:text-base text-[#2e1e14] leading-relaxed max-w-xl">
              {t(UI.heroDesc, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onStart}
                className="fs-btn bg-[#ffd24c] text-[#1a110d] px-7 py-3.5 rounded-2xl text-base sm:text-lg flex items-center gap-2.5"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>{hasProgress ? t(UI.resumeMatch, lang) : t(UI.startMatch, lang)}</span>
              </button>

              <button
                type="button"
                onClick={onOpenCodex}
                className="fs-btn bg-[#e8d7c3] text-[#1a110d] px-5 py-3.5 rounded-2xl text-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t(UI.rulesBtn, lang)}</span>
              </button>
            </div>

            {/* Subtle quick-jump pills so returning players can skip directly to any part */}
            <div className="pt-3 border-t border-[#1a110d]/15 space-y-2">
              <span className="text-xs font-isaac font-bold text-[#5e3d26] block">
                {t(UI.jumpToLabel, lang)}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {STAGES.map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => onJumpToStage(stage)}
                    className="px-2.5 py-1 rounded-lg bg-[#241711]/10 hover:bg-[#241711] hover:text-[#ffd24c] text-[#2e1c12] font-isaac font-bold text-xs transition-colors cursor-pointer"
                  >
                    {t(STAGE_LABELS[stage], lang)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Real Four Souls Cards Fan */}
          <div className="lg:col-span-5 flex items-center justify-center py-2">
            <div className="relative flex items-center justify-center">
              <div className="-rotate-12 translate-x-7 translate-y-4">
                <FourSoulsCard cardId="the_d6" lang={lang} size="sm" />
              </div>
              <div className="z-20 -translate-y-1">
                <FourSoulsCard cardId="isaac" lang={lang} size="md" />
              </div>
              <div className="rotate-12 -translate-x-7 translate-y-4">
                <FourSoulsCard cardId="monstro" lang={lang} size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
