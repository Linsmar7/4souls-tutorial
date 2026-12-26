import React from 'react';
import { CardDef, CardInstance, Lang } from '../types/game';
import { DeckBackKind, getCard, getCardImageUrl, getDeckBackUrl } from '../data/cards';
import { t } from '../data/i18n';
import { ZoomIn } from 'lucide-react';

interface FourSoulsCardProps {
  instance?: CardInstance;
  cardId?: string;
  lang: Lang;
  size?: 'xxs' | 'xs' | 'sm' | 'md' | 'lg';
  onClick?: () => void;
  onInspect?: (card: CardDef, instance?: CardInstance) => void;
  highlighted?: boolean;
  tutorialId?: string;
  actionBadge?: string;
  coveredCount?: number;
  disabled?: boolean;
  dimmed?: boolean;
  faceDown?: DeckBackKind;
}

const PORTRAIT_SIZES = {
  xxs: 'w-[54px] sm:w-[62px]',
  xs: 'w-[74px] sm:w-[84px]',
  sm: 'w-[96px] sm:w-[112px]',
  md: 'w-[122px] sm:w-[140px]',
  lg: 'w-[250px] sm:w-[290px]',
};

const LANDSCAPE_SIZES = {
  xxs: 'w-[78px] sm:w-[88px]',
  xs: 'w-[104px] sm:w-[118px]',
  sm: 'w-[132px] sm:w-[152px]',
  md: 'w-[160px] sm:w-[185px]',
  lg: 'w-[320px] sm:w-[370px]',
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
  faceDown,
}) => {
  const card = getCard(instance?.cardId ?? cardId ?? 'fly');
  const tapped = Boolean(instance?.tapped);
  const damage = instance?.damage ?? 0;
  const counters = instance?.counters ?? 0;
  const currentHp = card.stats ? Math.max(0, card.stats.hp - damage) : undefined;
  const imgSrc = faceDown ? getDeckBackUrl(faceDown) : getCardImageUrl(card.id, lang);
  const widthClass = card.isHorizontal && !faceDown ? LANDSCAPE_SIZES[size] : PORTRAIT_SIZES[size];

  return (
    <div
      className={`relative inline-flex flex-col select-none transition-transform duration-250 ${
        tapped ? 'rotate-[13deg]' : ''
      } ${dimmed ? 'opacity-50 grayscale-[0.4]' : ''}`}
    >
      {/* Covered cards stacked underneath */}
      {coveredCount > 0 && (
        <div
          className="absolute inset-0 rounded-lg border-2 border-[#140c08] bg-[#2a1d17] shadow pointer-events-none"
          style={{ transform: 'translate(5px, 5px)', zIndex: 0 }}
        />
      )}

      <div
        role={onClick ? 'button' : undefined}
        tabIndex={onClick && !disabled ? 0 : undefined}
        data-tutorial-id={tutorialId}
        onClick={() => {
          if (!disabled && onClick) onClick();
        }}
        onContextMenu={(e) => {
          if (onInspect && !faceDown) {
            e.preventDefault();
            onInspect(card, instance);
          }
        }}
        onKeyDown={(e) => {
          if (!disabled && onClick && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            onClick();
          }
        }}
        className={`group relative z-10 ${widthClass} rounded-[9px] overflow-hidden border-[2px] border-[#140c08] bg-[#1a110d] shadow-[0_5px_10px_rgba(0,0,0,0.65)] transition-all duration-150 ${
          onClick && !disabled ? 'cursor-pointer hover:-translate-y-1.5 hover:scale-[1.03] hover:z-30' : ''
        } ${highlighted ? 'tutorial-target' : ''}`}
      >
        <img
          src={imgSrc}
          alt={faceDown ? faceDown : t(card.name, lang)}
          draggable={false}
          className="w-full h-auto block object-cover"
          loading="eager"
        />

        {/* Tapped overlay indicator */}
        {tapped && !faceDown && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center pointer-events-none">
            <span className="px-1.5 py-0.5 rounded bg-[#140c08]/90 border border-[#ffd24c] text-[#ffd24c] font-isaac font-bold text-[9px] tracking-wider -rotate-12 shadow">
              ↷ {lang === 'pt-BR' ? 'VIRADO' : 'TAPPED'}
            </span>
          </div>
        )}

        {/* Damage token on damaged monsters */}
        {damage > 0 && typeof currentHp === 'number' && !faceDown && (
          <div
            title={`HP: ${currentHp}/${card.stats?.hp}`}
            className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-[#c9242b] border-2 border-[#140c08] text-white font-isaac font-bold text-[10px] shadow-md"
          >
            ♥ {currentHp}/{card.stats?.hp}
          </div>
        )}

        {/* Counters token */}
        {counters > 0 && !faceDown && (
          <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-full bg-[#ffd24c] border-2 border-[#140c08] text-[#140c08] font-isaac font-bold text-[10px] shadow-md">
            ★ {counters}
          </div>
        )}

        {/* Zoom button on hover (like holding Alt in TTS) */}
        {onInspect && !faceDown && size !== 'lg' && (
          <button
            type="button"
            title={lang === 'pt-BR' ? 'Ampliar carta (ou clique direito)' : 'Zoom card (or right-click)'}
            onClick={(e) => {
              e.stopPropagation();
              onInspect(card, instance);
            }}
            className="absolute bottom-1.5 right-1.5 opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity p-1 rounded-md bg-[#140c08]/85 hover:bg-[#ffd24c] hover:text-[#140c08] text-white border border-white/25 shadow"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
        )}

        {/* Covered stack badge */}
        {coveredCount > 0 && (
          <div className="absolute top-1 right-1 px-1.5 py-0.5 rounded-full bg-[#3b1c1c]/95 border border-[#ffadad] text-[#ffdad4] font-isaac font-bold text-[9px] shadow">
            +{coveredCount} {lang === 'pt-BR' ? 'coberto' : 'covered'}
          </div>
        )}
      </div>

      {/* Floating action badge */}
      {actionBadge && !disabled && (
        <div className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 z-30 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#ffd24c] border-2 border-[#140c08] text-[#140c08] font-isaac font-bold text-[10px] shadow-md">
          {actionBadge}
        </div>
      )}
    </div>
  );
};

export const RealDeckPile: React.FC<{
  kind: DeckBackKind;
  count: number;
  label: string;
  onClick?: () => void;
  highlighted?: boolean;
  tutorialId?: string;
  size?: 'xs' | 'sm';
}> = ({ kind, count, label, onClick, highlighted, tutorialId, size = 'sm' }) => {
  const widthClass = size === 'xs' ? 'w-[70px] sm:w-[78px]' : 'w-[86px] sm:w-[98px]';
  return (
    <button
      type="button"
      data-tutorial-id={tutorialId}
      onClick={onClick}
      disabled={!onClick}
      className={`group relative ${widthClass} select-none transition-transform ${
        onClick ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'
      } ${highlighted ? 'tutorial-target rounded-[10px]' : ''}`}
    >
      {/* Physical deck thickness illusion */}
      <div className="absolute inset-0 translate-x-[4px] translate-y-[4px] rounded-[9px] bg-[#1a110d] border border-black/80" />
      <div className="absolute inset-0 translate-x-[2px] translate-y-[2px] rounded-[9px] bg-[#2a1c14] border border-black/80" />

      <div className="relative z-10 rounded-[9px] overflow-hidden border-2 border-[#140c08] shadow-[0_4px_8px_rgba(0,0,0,0.6)]">
        <img
          src={getDeckBackUrl(kind)}
          alt={label}
          draggable={false}
          className="w-full h-auto block"
        />
        <div className="absolute bottom-1 inset-x-1 flex items-center justify-between px-1.5 py-0.5 rounded bg-[#140c08]/85 text-[#f7ebd9] font-isaac font-bold text-[9px]">
          <span className="truncate">{label}</span>
          <span className="text-[#ffd24c] ml-1">{count}</span>
        </div>
      </div>
    </button>
  );
};
