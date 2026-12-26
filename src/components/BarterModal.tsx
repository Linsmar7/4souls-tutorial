import React from 'react';
import { BarterOffer, Lang } from '../types/game';
import { t, UI } from '../data/i18n';
import { Handshake, AlertTriangle } from 'lucide-react';
import { IconCoin } from './CardArt';

interface BarterModalProps {
  offer: BarterOffer | null;
  lang: Lang;
  onAccept: () => void;
  onDecline: () => void;
  highlightAccept?: boolean;
}

export const BarterModal: React.FC<BarterModalProps> = ({
  offer,
  lang,
  onAccept,
  onDecline,
  highlightAccept,
}) => {
  if (!offer || !offer.active) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="parchment-panel rounded-2xl max-w-lg w-full p-5 sm:p-6 text-[#1a110d]">
        <div className="flex items-center gap-2 mb-3">
          <Handshake className="w-6 h-6 text-[#9c6a1a]" />
          <h3 className="isaac-section-tag text-lg">{t(UI.barterTitle, lang)}</h3>
        </div>

        <div className="parchment-card rounded-xl p-4 mb-3 space-y-2">
          <p className="font-isaac font-bold text-base text-[#7a1e24]">Judas:</p>
          <p className="text-sm leading-relaxed font-medium">“{t(offer.message, lang)}”</p>
          <div className="pt-2 border-t border-[#1a110d]/20 flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1 text-[#6b4810]">
              <IconCoin className="w-4 h-4" />
              {lang === 'pt-BR' ? `Judas te oferece: +${offer.askCoins}¢` : `Judas offers you: +${offer.askCoins}¢`}
            </span>
            <span className="px-2 py-0.5 rounded bg-[#2d1e17] text-[#ffd86b]">
              {t(offer.promise, lang)}
            </span>
          </div>
        </div>

        <div className="rounded-xl bg-[#4a2d18]/15 border-2 border-[#7a4b1f] p-3 mb-4 flex items-start gap-2 text-xs text-[#3b210e]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[#a85519]" />
          <span>{t(UI.barterWarning, lang)}</span>
        </div>

        <div className="flex flex-wrap justify-end gap-2.5">
          <button
            type="button"
            onClick={onDecline}
            className="fs-btn bg-[#c7b39d] text-[#1a110d] px-4 py-2 rounded-xl text-sm"
          >
            {t(UI.declineDeal, lang)}
          </button>
          <button
            type="button"
            data-tutorial-id="accept-barter-btn"
            onClick={onAccept}
            className={`fs-btn bg-[#63c76b] text-[#112413] px-4 py-2 rounded-xl text-sm ${
              highlightAccept ? 'tutorial-target' : ''
            }`}
          >
            {t(UI.acceptDeal, lang)} (+{offer.askCoins}¢)
          </button>
        </div>
      </div>
    </div>
  );
};
