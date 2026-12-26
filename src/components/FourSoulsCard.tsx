import React from 'react';
import { CardDef, CardInstance, Lang } from '../types/game';
import { getCard } from '../data/cards';
import { t } from '../data/i18n';
import { CardArt, IconDice, IconEternal, IconHeart, IconSoul, IconSword } from './CardArt';
import { Info } from 'lucide-react';

interface FourSoulsCardProps {
  instance?: CardInstance;
  cardId?: string;
  lang: Lang;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  onInspect?: (card: CardDef, instance?: CardInstance) => void;
  highlighted?: boolean;
  tutorialId?: string;
  actionBadge?: string;
  coveredCount?: number;
  disabled?: boolean;
  dimmed?: boolean;
}

const BORDER_STYLES: Record<CardDef['border'], { outer: string; inner: string; headerBg: string; titleColor: string }> = {
  gold: {
    outer: 'bg-gradient-to-b from-[#f0c75e] via-[#d99d2c] to-[#9c6a1a]',
    inner: 'bg-[#f4ebd9]',
    headerBg: 'bg-[#e3ba54]',
    titleColor: 'text-[#1a110d]',
  },
  silver: {
    outer: 'bg-gradient-to-b from-[#e1e8ed] via-[#b8c4cc] to-[#7c8c96]',
    inner: 'bg-[#f3f6f8]',
    headerBg: 'bg-[#cdd7de]',
    titleColor: 'text-[#1a110d]',
  },
  loot: {
    outer: 'bg-gradient-to-b from-[#96b2c2] via-[#6c8c9e] to-[#466070]',
    inner: 'bg-[#eaf0f4]',
    headerBg: 'bg-[#82a0b2]',
    titleColor: 'text-[#141a1f]',
  },
  monster: {
    outer: 'bg-gradient-to-b from-[#4f3b38] via-[#2b1f1e] to-[#1a1110]',
    inner: 'bg-[#d9c7b6]',
    headerBg: 'bg-[#362422]',
    titleColor: 'text-[#fff3e6]',
  },
  curse: {
    outer: 'bg-gradient-to-b from-[#8b4ba3] via-[#5e2c6e] to-[#34163d]',
    inner: 'bg-[#e4d5eb]',
    headerBg: 'bg-[#542266]',
    titleColor: 'text-[#f9efff]',
  },
  character: {
    outer: 'bg-gradient-to-b from-[#e8d5bc] via-[#ccb294] to-[#8c6e4f]',
    inner: 'bg-[#f5eadc]',
    headerBg: 'bg-[#d4b898]',
    titleColor: 'text-[#1a110d]',
  },
  room: {
    outer: 'bg-gradient-to-b from-[#9e744d] via-[#755233] to-[#472f1b]',
    inner: 'bg-[#eadac6]',
    headerBg: 'bg-[#634328]',
    titleColor: 'text-[#fff4e3]',
  },
  soul: {
    outer: 'bg-gradient-to-b from-[#c7f2ff] via-[#7cc9e0] to-[#3f7d94]',
    inner: 'bg-[#eefaff]',
    headerBg: 'bg-[#8ad7ed]',
    titleColor: 'text-[#122630]',
  },
};

const SIZE_CLASSES = {
  xs: 'w-[104px] min-h-[144px] text-[9px]',
  sm: 'w-[126px] sm:w-[138px] min-h-[178px] sm:min-h-[192px] text-[10px]',
  md: 'w-[148px] sm:w-[162px] min-h-[212px] sm:min-h-[228px] text-[11px]',
  lg: 'w-[240px] sm:w-[270px] min-h-[345px] text-[13px]',
};

export const FourSoulsCard: React.FC<FourSoulsCardProps> = ({
  instance,
  cardId,
  lang,
  size = 'sm',
  onClick,
  onInspect,
  highlighted,
  tutorialId,
  actionBadge,
  coveredCount = 0,
  disabled,
  dimmed,
}) => {
  const card = getCard(instance?.cardId ?? cardId ?? 'fly');
  const style = BORDER_STYLES[card.border];
  const tapped = Boolean(instance?.tapped);
  const damage = instance?.damage ?? 0;
  const counters = instance?.counters ?? 0;
  const isEternal = card.keywords?.includes('eternal') || instance?.eternalOverride;
  const currentHp = card.stats ? Math.max(0, card.stats.hp - damage) : undefined;

  return (
    <div
      className={`relative inline-flex flex-col select-none transition-all duration-200 ${
        tapped ? 'rotate-[7deg] opacity-90' : ''
      } ${dimmed ? 'opacity-60' : ''}`}
    >
      {coveredCount > 0 && (
        <div
          className="absolute -bottom-2 -right-2 inset-0 rounded-xl border-2 border-[#1a110d] bg-[#362620] pointer-events-none"
          style={{ transform: 'translate(4px, 4px)', zIndex: 0 }}
        />
      )}

      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick && !disabled ? 0 : undefined}
        data-tutorial-id={tutorialId}
        onClick={() => {
          if (!disabled && onClick) onClick();
        }}
        onKeyDown={(e) => {
          if (!disabled && onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
        className={`relative z-10 rounded-xl p-[4px] border-[3px] border-[#1a110d] shadow-[0_4px_0_#140d09] flex flex-col ${
          style.outer
        } ${SIZE_CLASSES[size]} ${
          onClick && !disabled ? 'cursor-pointer hover:-translate-y-1.5 hover:shadow-[0_7px_0_#140d09]' : ''
        } ${highlighted ? 'tutorial-target' : ''}`}
      >
        <div className={`w-full h-full flex-1 rounded-[7px] border-2 border-[#1a110d] ${style.inner} flex flex-col overflow-hidden`}>
          <div className={`px-1.5 py-1 border-b-2 border-[#1a110d] ${style.headerBg} flex items-center justify-between gap-1`}>
            <span className={`font-isaac font-bold leading-tight truncate ${style.titleColor}`}>
              {t(card.name, lang)}
            </span>
            <div className="flex items-center gap-0.5 shrink-0">
              {isEternal && (
                <span title="Eternal / Eterno">
                  <IconEternal className="w-3.5 h-3.5" />
                </span>
              )}
              {onInspect && size !== 'lg' && (
                <button
                  type="button"
                  title={lang === 'pt-BR' ? 'Inspecionar carta' : 'Inspect card'}
                  onClick={(e) => {
                    e.stopPropagation();
                    onInspect(card, instance);
                  }}
                  className="p-0.5 rounded bg-black/20 hover:bg-black/35 text-current transition-colors"
                >
                  <Info className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>

          <div className="relative border-b-2 border-[#1a110d] bg-[#d4c0ab] overflow-hidden aspect-[120/76] shrink-0">
            <CardArt artKey={card.artKey} className="w-full h-full object-cover" />

            {card.setTag && (
              <span className="absolute top-1 left-1 px-1 py-0.2 bg-[#1a110d]/80 text-[#f5e7d5] text-[8px] font-bold rounded tracking-wider">
                {card.setTag}
              </span>
            )}

            {card.souls && card.souls > 0 && (
              <div className="absolute bottom-1 right-1 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-[#1a110d]/90 border border-[#8ce7ff] text-[#8ce7ff] font-isaac font-bold text-[10px]">
                <IconSoul className="w-3.5 h-3.5" />
                <span>{card.souls}</span>
              </div>
            )}

            {tapped && (
              <div className="absolute inset-0 bg-black/35 flex items-center justify-center pointer-events-none">
                <span className="px-1.5 py-0.5 rounded bg-[#1a110d]/90 border border-[#e5b349] text-[#ffd86b] font-isaac text-[9px] font-bold tracking-wider -rotate-6">
                  ↷ {lang === 'pt-BR' ? 'DESATIVADO' : 'TAPPED'}
                </span>
              </div>
            )}

            {counters > 0 && (
              <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-[#e5b349] border-2 border-[#1a110d] text-[#1a110d] font-isaac font-bold text-[10px] shadow">
                ★ {counters}
              </div>
            )}
          </div>

          {card.stats && (
            <div className="flex items-center justify-around px-1 py-0.5 border-b-2 border-[#1a110d] bg-[#e6d6c3] text-[#1a110d] font-isaac font-bold">
              <span className="flex items-center gap-0.5" title="HP">
                <IconHeart className="w-3.5 h-3.5" />
                <span className={damage > 0 ? 'text-[#c21f28]' : ''}>
                  {currentHp ?? card.stats.hp}
                  {damage > 0 ? `/${card.stats.hp}` : ''}
                </span>
              </span>
              {typeof card.stats.evasion === 'number' && (
                <span className="flex items-center gap-0.5" title="Evasion / Esquiva">
                  <IconDice className="w-3.5 h-3.5" />
                  <span>{card.stats.evasion}+</span>
                </span>
              )}
              <span className="flex items-center gap-0.5" title="Attack / Ataque">
                <IconSword className="w-3.5 h-3.5" />
                <span>{card.stats.attack}</span>
              </span>
            </div>
          )}

          <div className="flex-1 p-1.5 flex flex-col justify-between gap-1 text-[#1a110d] leading-snug">
            <div className="space-y-1">
              {card.keywords && card.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {card.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-1 py-0.2 rounded bg-[#2b1f1a] text-[#ffe18c] text-[8px] font-bold uppercase tracking-wide"
                    >
                      {kw.replace('_', ' ')}
                    </span>
                  ))}
                </div>
              )}

              {card.abilities.map((ab, idx) => (
                <div
                  key={idx}
                  className={idx > 0 ? 'pt-1 border-t border-[#1a110d]/25' : ''}
                >
                  <p className="font-semibold">
                    {ab.type === 'tap' && (
                      <span className="inline-block mr-1 px-1 rounded bg-[#e5b349] border border-[#1a110d] text-[9px] font-bold">
                        ↷
                      </span>
                    )}
                    {ab.type === 'paid' && (
                      <span className="inline-block mr-1 px-1 rounded bg-[#73c978] border border-[#1a110d] text-[9px] font-bold">
                        $ {ab.costLabel ? `${t(ab.costLabel, lang)}:` : ''}
                      </span>
                    )}
                    {ab.triggerNum && (
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 mr-1 rounded-full border border-[#1a110d] bg-white text-[9px] font-bold">
                        {ab.triggerNum}
                      </span>
                    )}
                    {t(ab.text, lang)}
                  </p>
                </div>
              ))}

              {card.flavor && size === 'lg' && (
                <p className="font-flavor text-[#5c4839] italic text-[12px] pt-1 border-t border-[#1a110d]/15">
                  {t(card.flavor, lang)}
                </p>
              )}
            </div>

            {card.reward && (
              <div className="mt-auto pt-1 border-t-2 border-[#1a110d]/35 flex items-center justify-between text-[9px] font-isaac font-bold">
                <span className="text-[#5e4028] uppercase">
                  {lang === 'pt-BR' ? 'Recompensa:' : 'Reward:'}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-[#f0c75e] border border-[#1a110d] text-[#1a110d]">
                  {t(card.reward, lang)}
                </span>
              </div>
            )}
          </div>
        </div>

        {actionBadge && !disabled && (
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#ffd24c] border-2 border-[#1a110d] text-[#1a110d] font-isaac font-bold text-[10px] shadow">
            {actionBadge}
          </div>
        )}

        {coveredCount > 0 && (
          <div className="absolute -top-2 -right-2 px-1.5 py-0.5 rounded-full bg-[#4f2724] border-2 border-[#1a110d] text-[#ffdad4] font-isaac font-bold text-[9px] shadow">
            +{coveredCount} {lang === 'pt-BR' ? 'coberto' : 'covered'}
          </div>
        )}
      </div>
    </div>
  );
};
