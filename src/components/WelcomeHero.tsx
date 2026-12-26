import React from 'react';
import { Lang } from '../types/game';
import { t, UI } from '../data/i18n';
import { CHAPTERS } from '../data/chapters';
import { FourSoulsCard } from './FourSoulsCard';
import { BookOpen, Play, Sparkles, ShieldCheck, Layers, Dices } from 'lucide-react';

interface WelcomeHeroProps {
  lang: Lang;
  completedCount: number;
  onStart: () => void;
  onSelectChapter: (idx: number) => void;
  onOpenCodex: () => void;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  lang,
  completedCount,
  onStart,
  onSelectChapter,
  onOpenCodex,
}) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-10 space-y-8">
      <div className="parchment-panel rounded-3xl p-6 sm:p-8 text-[#1a110d] relative overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#241711] text-[#ffd24c] font-isaac text-xs font-bold border-2 border-[#1a110d]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {lang === 'pt-BR'
                  ? 'BASEADO NO EXTENDED RULEBOOK OFICIAL (REQUIEM)'
                  : 'BASED ON THE OFFICIAL EXTENDED RULEBOOK (REQUIEM)'}
              </span>
            </div>

            <h1 className="isaac-title text-3xl sm:text-5xl leading-tight">
              THE BINDING OF ISAAC:
              <span className="block text-[#ffd24c]">FOUR SOULS</span>
            </h1>

            <p className="text-sm sm:text-base font-semibold text-[#2e1e14] leading-relaxed max-w-2xl">
              {lang === 'pt-BR'
                ? 'Aprenda jogando em uma mesa interativa completa! Domine a Pilha (LIFO), Prioridade, Rolagens de 5 Passos, Combate, Truques de Bomba, Morte, Trinkets, Itens Pagos ($), Maldições, Indomável, Emboscada, Salas, Barganha e Almas Bônus — tudo explicado passo a passo em Português e Inglês.'
                : 'Learn by actually playing on an interactive tabletop! Master the LIFO Stack, Priority, 5-Step Dice Rolls, Combat, Bomb Tricks, Death Penalties, Trinkets, Paid ($) Items, Curses, Indomitable, Ambush, Rooms, Bartering, and Bonus Souls — guided step by step in English & PT-BR.'}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onStart}
                className="fs-btn bg-[#ffd24c] text-[#1a110d] px-6 py-3 rounded-2xl text-base flex items-center gap-2"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>
                  {completedCount > 0 ? t(UI.continueChapter, lang) : t(UI.playNow, lang)}
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenCodex}
                className="fs-btn bg-[#e8d7c3] text-[#1a110d] px-5 py-3 rounded-2xl text-sm flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t(UI.codexBtn, lang)}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
              <div className="parchment-card rounded-xl p-2.5 flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#9c252b] shrink-0" />
                <span className="text-xs font-bold leading-tight">
                  {lang === 'pt-BR' ? 'Simulador real da Pilha LIFO & Prioridade' : 'Live LIFO Stack & Priority Simulator'}
                </span>
              </div>
              <div className="parchment-card rounded-xl p-2.5 flex items-center gap-2">
                <Dices className="w-5 h-5 text-[#8a5a14] shrink-0" />
                <span className="text-xs font-bold leading-tight">
                  {lang === 'pt-BR' ? 'Dados de 5 Passos, D6, Travamento 1–6' : '5-Step Dice Rolls, D6 & 1–6 Clamping'}
                </span>
              </div>
              <div className="parchment-card rounded-xl p-2.5 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-[#2d7a3e] shrink-0" />
                <span className="text-xs font-bold leading-tight">
                  {lang === 'pt-BR' ? 'Traduções autênticas PT-BR + Inglês' : 'Authentic PT-BR & English Card Texts'}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center justify-center py-4">
            <div className="relative flex items-center justify-center">
              <div className="-rotate-12 translate-x-6 translate-y-3 hidden sm:block">
                <FourSoulsCard cardId="the_d6" lang={lang} size="sm" />
              </div>
              <div className="z-20 -translate-y-2">
                <FourSoulsCard cardId="isaac" lang={lang} size="md" />
              </div>
              <div className="rotate-12 -translate-x-6 translate-y-3 hidden sm:block">
                <FourSoulsCard cardId="monstro" lang={lang} size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="isaac-section-tag text-xl sm:text-2xl">
            {lang === 'pt-BR' ? 'Jornada dos 10 Capítulos Jogáveis' : '10-Chapter Playable Curriculum'}
          </h2>
          <span className="px-3 py-1 rounded-full bg-[#1a110d]/80 border-2 border-[#e5b349] text-[#ffd24c] font-isaac text-xs font-bold">
            {completedCount}/{CHAPTERS.length} {lang === 'pt-BR' ? 'Completos' : 'Completed'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSelectChapter(idx)}
              className="parchment-panel rounded-2xl p-4 text-left text-[#1a110d] hover:-translate-y-1 transition-transform group"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#241711] text-[#ffd24c] border-2 border-[#1a110d] font-isaac font-bold text-base flex items-center justify-center shrink-0 group-hover:bg-[#ffd24c] group-hover:text-[#1a110d] transition-colors">
                  {ch.number}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-isaac font-bold text-base leading-tight">
                    {t(ch.title, lang)}
                  </h3>
                  <p className="text-xs text-[#453022] mt-1 leading-snug">{t(ch.subtitle, lang)}</p>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {ch.mechanicsCovered.map((m, mIdx) => (
                      <span
                        key={mIdx}
                        className="px-2 py-0.5 rounded-md bg-[#2b1f1a]/15 border border-[#1a110d]/25 text-[#2b180c] text-[10px] font-bold"
                      >
                        {t(m, lang)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
