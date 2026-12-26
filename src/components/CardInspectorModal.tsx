import React from 'react';
import { CardDef, CardInstance, Lang } from '../types/game';
import { t, UI } from '../data/i18n';
import { FourSoulsCard } from './FourSoulsCard';
import { X } from 'lucide-react';

interface CardInspectorModalProps {
  card: CardDef | null;
  instance?: CardInstance;
  lang: Lang;
  onClose: () => void;
}

export const CardInspectorModal: React.FC<CardInspectorModalProps> = ({ card, instance, lang, onClose }) => {
  if (!card) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="parchment-panel rounded-2xl max-w-xl w-full p-5 text-[#1a110d] relative flex flex-col sm:flex-row gap-5 items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 fs-btn bg-[#d9534f] text-white p-1.5 rounded-lg"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="shrink-0">
          <FourSoulsCard cardId={card.id} instance={instance} lang={lang} size="lg" />
        </div>

        <div className="flex-1 space-y-3 text-center sm:text-left">
          <h3 className="font-isaac font-bold text-xl text-[#3b1c10]">{t(card.name, lang)}</h3>
          <p className="text-sm text-[#26170f] leading-relaxed font-semibold">
            {t(card.summary, lang)}
          </p>

          {card.keywords && card.keywords.length > 0 && (
            <div className="flex flex-wrap gap-1.5 justify-center sm:justify-start">
              {card.keywords.map((kw) => (
                <span
                  key={kw}
                  className="px-2 py-0.5 rounded bg-[#241711] text-[#ffd24c] font-isaac font-bold text-xs uppercase"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}

          <div className="pt-2">
            <button
              type="button"
              onClick={onClose}
              className="fs-btn bg-[#ffd24c] text-[#1a110d] px-5 py-1.5 rounded-xl text-sm"
            >
              {t(UI.close, lang)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
