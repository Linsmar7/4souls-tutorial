import React from 'react';
import { Lang, SeatId, StackEntry } from '../types/game';
import { t, UI } from '../data/i18n';
import { Layers, ArrowRight, Dices, Flame } from 'lucide-react';

interface StackOverlayProps {
  stack: StackEntry[];
  prioritySeat: SeatId;
  lang: Lang;
  onPassPriority: () => void;
  highlightPass: boolean;
}

const DICE_STEPS_EN = ['1. Stack', '2. Roll', '3. Priority', '4. Resolve', '5. Passive+Clamp'];
const DICE_STEPS_PT = ['1. Pilha', '2. Rolar', '3. Prioridade', '4. Resolver', '5. Passivo+1-6'];

export const StackOverlay: React.FC<StackOverlayProps> = ({
  stack,
  prioritySeat,
  lang,
  onPassPriority,
  highlightPass,
}) => {
  if (stack.length === 0) return null;

  const reversed = [...stack].reverse();

  const seatLabel = (c: StackEntry['controller']) => {
    if (c === 'player') return lang === 'pt-BR' ? 'VOCÊ' : 'YOU';
    if (c === 'game') return lang === 'pt-BR' ? 'JOGO' : 'GAME';
    return c.toUpperCase();
  };

  return (
    <div className="rounded-2xl p-3 border-[3px] border-[#140c08] bg-gradient-to-b from-[#2f1f17] to-[#1e130d] text-[#f7ebd9] shadow-[0_8px_24px_rgba(0,0,0,0.65)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-[#ffd24c]" />
          <span className="font-isaac font-bold text-xs sm:text-sm text-[#ffd24c]">
            {t(UI.stackTitle, lang)} ({stack.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-2 py-0.5 rounded-full text-[10px] font-isaac font-bold bg-[#63c76b] text-[#112413] border border-[#140c08]">
            {prioritySeat === 'player' ? t(UI.priorityYou, lang) : t(UI.priorityOther, lang)}
          </span>

          <button
            type="button"
            data-tutorial-id="pass-priority-btn"
            onClick={onPassPriority}
            className={`fs-btn bg-[#ffd24c] text-[#1a110d] px-3 py-1 rounded-xl text-xs flex items-center gap-1 ${
              highlightPass ? 'tutorial-target' : ''
            }`}
          >
            <span>{t(UI.passPriorityBtn, lang)}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-1">
        {reversed.map((entry, idx) => {
          const isTop = idx === 0;
          const clamped =
            typeof entry.diceValue === 'number' ? Math.max(1, Math.min(6, entry.diceValue)) : undefined;

          return (
            <div
              key={entry.id}
              className={`animate-stack-in rounded-xl border-2 border-[#140c08] p-2 ${
                isTop ? 'bg-[#f0dec6] text-[#1a110d] ring-2 ring-[#ffd24c]' : 'bg-[#ccb79f] text-[#1a110d] opacity-90'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="px-1.5 py-0.5 rounded bg-[#140c08] text-[#ffd24c] font-isaac text-[9px] font-bold">
                    {isTop ? (lang === 'pt-BR' ? 'TOPO · 1º' : 'TOP · 1ST') : `#${stack.length - idx}`}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                      entry.controller === 'player'
                        ? 'bg-[#2a6b34] text-white'
                        : entry.controller === 'game'
                          ? 'bg-[#4c405e] text-white'
                          : 'bg-[#9c252b] text-white'
                    }`}
                  >
                    {seatLabel(entry.controller)}
                  </span>
                  <span className="font-isaac font-bold text-xs flex items-center gap-1">
                    {entry.kind === 'dice_roll' && <Dices className="w-3.5 h-3.5 text-[#9c252b]" />}
                    {entry.kind === 'damage' && <Flame className="w-3.5 h-3.5 text-[#c23616]" />}
                    {t(entry.title, lang)}
                  </span>
                </div>

                {typeof clamped === 'number' && (
                  <div className="animate-dice px-2 py-0.5 rounded-lg bg-[#c9292f] border border-[#140c08] text-white font-isaac font-bold text-xs shrink-0">
                    🎲 {clamped}
                  </div>
                )}
              </div>

              <p className="text-[11px] mt-0.5 leading-snug opacity-90">{t(entry.description, lang)}</p>

              {entry.kind === 'dice_roll' && entry.diceStep && (
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {(lang === 'pt-BR' ? DICE_STEPS_PT : DICE_STEPS_EN).map((label, sIdx) => (
                    <span
                      key={label}
                      className={`px-1.5 py-0.2 rounded text-[9px] font-bold border border-[#140c08] ${
                        entry.diceStep === sIdx + 1
                          ? 'bg-[#ffd24c] text-[#140c08]'
                          : entry.diceStep! > sIdx + 1
                            ? 'bg-[#63c76b]/70 text-[#140c08]'
                            : 'bg-black/15 text-[#3b2a1e]'
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
