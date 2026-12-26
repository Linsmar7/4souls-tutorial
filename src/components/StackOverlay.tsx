import React from 'react';
import { Lang, StackEntry } from '../types/game';
import { t, UI } from '../data/i18n';
import { Layers, ArrowRight, Ban, Dices, Flame } from 'lucide-react';

interface StackOverlayProps {
  stack: StackEntry[];
  priorityHolder: 'player' | 'rival' | 'none';
  lang: Lang;
  onPassPriority: () => void;
  highlightPass: boolean;
}

const DICE_STEPS_EN = ['1. Stack', '2. Roll', '3. Priority', '4. Resolve', '5. Passive+Clamp'];
const DICE_STEPS_PT = ['1. Pilha', '2. Rolar', '3. Prioridade', '4. Resolver', '5. Passivo+1-6'];

export const StackOverlay: React.FC<StackOverlayProps> = ({
  stack,
  priorityHolder,
  lang,
  onPassPriority,
  highlightPass,
}) => {
  if (stack.length === 0) return null;

  const reversed = [...stack].reverse();

  return (
    <div className="rounded-2xl p-3 sm:p-4 border-[3px] border-[#1a110d] bg-gradient-to-b from-[#33221a] to-[#21150f] text-[#f7ebd9] shadow-[0_6px_0_rgba(16,10,7,0.75),0_12px_24px_rgba(0,0,0,0.45)]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#ffd24c]" />
          <span className="font-isaac font-bold text-xs sm:text-sm tracking-wide text-[#ffd24c]">
            {t(UI.stackTitle, lang)} ({stack.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-isaac font-bold border-2 border-[#1a110d] ${
              priorityHolder === 'player'
                ? 'bg-[#63c76b] text-[#112413]'
                : 'bg-[#d9534f] text-white'
            }`}
          >
            {priorityHolder === 'player' ? t(UI.priorityYou, lang) : t(UI.priorityRival, lang)}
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

      <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
        {reversed.map((entry, idx) => {
          const isTop = idx === 0;
          const clamped =
            typeof entry.diceValue === 'number' ? Math.max(1, Math.min(6, entry.diceValue)) : undefined;

          return (
            <div
              key={entry.id}
              className={`animate-stack-in rounded-xl border-2 border-[#1a110d] p-2.5 transition-all ${
                entry.canceled || entry.fizzled
                  ? 'bg-[#422222]/80 line-through opacity-70'
                  : isTop
                    ? 'bg-[#f0dec6] text-[#1a110d] ring-2 ring-[#ffd24c]'
                    : 'bg-[#ccb79f] text-[#1a110d] opacity-90'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-1.5 py-0.5 rounded bg-[#1a110d] text-[#ffd24c] font-isaac text-[10px] font-bold">
                    {isTop ? (lang === 'pt-BR' ? 'TOPO · RESOLVE 1º' : 'TOP · RESOLVES 1ST') : `#${stack.length - idx}`}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase ${
                      entry.controller === 'player'
                        ? 'bg-[#2a6b34] text-white'
                        : entry.controller === 'rival'
                          ? 'bg-[#9c252b] text-white'
                          : 'bg-[#4c405e] text-white'
                    }`}
                  >
                    {entry.controller === 'player'
                      ? lang === 'pt-BR'
                        ? 'VOCÊ'
                        : 'YOU'
                      : entry.controller === 'rival'
                        ? 'JUDAS'
                        : lang === 'pt-BR'
                          ? 'JOGO'
                          : 'GAME'}
                  </span>
                  <span className="font-isaac font-bold text-xs sm:text-sm flex items-center gap-1">
                    {entry.kind === 'dice_roll' && <Dices className="w-4 h-4 text-[#9c252b]" />}
                    {entry.kind === 'damage' && <Flame className="w-4 h-4 text-[#c23616]" />}
                    {(entry.canceled || entry.fizzled) && <Ban className="w-4 h-4 text-[#ff6b6b]" />}
                    {t(entry.title, lang)}
                  </span>
                </div>

                {typeof clamped === 'number' && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="animate-dice px-2 py-0.5 rounded-lg bg-[#c9292f] border-2 border-[#1a110d] text-white font-isaac font-bold text-sm shadow">
                      🎲 {clamped}
                      {typeof entry.diceTargetEvasion === 'number' && (
                        <span className="text-[10px] ml-1 opacity-90">
                          ({clamped >= entry.diceTargetEvasion ? (lang === 'pt-BR' ? 'ACERTO!' : 'HIT!') : lang === 'pt-BR' ? 'ERRO!' : 'MISS!'})
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <p className="text-xs mt-1 leading-snug opacity-90">{t(entry.description, lang)}</p>

              {entry.kind === 'dice_roll' && entry.diceStep && (
                <div className="mt-2 flex flex-wrap items-center gap-1">
                  {(lang === 'pt-BR' ? DICE_STEPS_PT : DICE_STEPS_EN).map((label, sIdx) => {
                    const active = entry.diceStep === sIdx + 1;
                    const passed = entry.diceStep! > sIdx + 1;
                    return (
                      <span
                        key={label}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold border border-[#1a110d] ${
                          active
                            ? 'bg-[#ffd24c] text-[#1a110d]'
                            : passed
                              ? 'bg-[#63c76b]/70 text-[#1a110d]'
                              : 'bg-black/15 text-[#3b2a1e]'
                        }`}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
