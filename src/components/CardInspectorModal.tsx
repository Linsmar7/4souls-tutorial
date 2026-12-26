import React from 'react';
import { CardDef, CardInstance, Lang } from '../types/game';
import { t, UI } from '../data/i18n';
import { FourSoulsCard } from './FourSoulsCard';
import { X, Sparkles } from 'lucide-react';

interface CardInspectorModalProps {
  card: CardDef | null;
  instance?: CardInstance;
  lang: Lang;
  onClose: () => void;
}

const ANATOMY_NOTES: {
  key: string;
  check: (c: CardDef) => boolean;
  label: { en: string; 'pt-BR': string };
  desc: { en: string; 'pt-BR': string };
}[] = [
  {
    key: 'border',
    check: () => true,
    label: { en: 'Border & Card Type', 'pt-BR': 'Borda & Tipo de Carta' },
    desc: {
      en: 'Gold = Active (↷) or Paid ($) Item • Silver = Passive Item / Trinket • Slate Blue = Loot • Dark = Monster/Boss • Purple = Curse • Wood = Room.',
      'pt-BR': 'Dourado = Item Ativo (↷) ou Pago ($) • Prata = Item Passivo / Trinket • Azul = Loot • Escuro = Monstro/Chefe • Roxo = Maldição • Madeira = Sala.',
    },
  },
  {
    key: 'stats',
    check: (c) => Boolean(c.stats),
    label: { en: 'Stat Bar (♥ HP / 🎲 Evasion / ⚔ ATK)', 'pt-BR': 'Barra de Status (♥ HP / 🎲 Esquiva / ⚔ ATQ)' },
    desc: {
      en: 'HP is damage needed to kill it (heals at End of Turn!). Evasion is the minimum D6 roll needed to hit. ATK is damage dealt on a hit (or monster counter-damage on a miss).',
      'pt-BR': 'HP é o dano para matar (cura no Fim do Turno!). Esquiva é o valor mínimo no D6 para acertar. ATQ é o dano causado ao acertar (ou contra-ataque do monstro ao errar).',
    },
  },
  {
    key: 'tap',
    check: (c) => c.abilities.some((a) => a.type === 'tap'),
    label: { en: 'Activated Ability (↷)', 'pt-BR': 'Habilidade Ativada (↷)' },
    desc: {
      en: 'Turn the card sideways (Deactivate) to put its effect on the Stack. Recharges during your Start Phase Step 1.',
      'pt-BR': 'Gire a carta de lado (Desativar) para colocar o efeito na Pilha. Recarrega no Passo 1 da sua Fase Inicial.',
    },
  },
  {
    key: 'paid',
    check: (c) => c.abilities.some((a) => a.type === 'paid'),
    label: { en: 'Paid Ability ($)', 'pt-BR': 'Habilidade Paga ($)' },
    desc: {
      en: 'Pay the listed cost to use as many times as you can afford — even while the item is Deactivated (↷)!',
      'pt-BR': 'Pague o custo indicado para usar quantas vezes puder — mesmo com o item Desativado (↷)!',
    },
  },
  {
    key: 'eternal',
    check: (c) => Boolean(c.keywords?.includes('eternal')),
    label: { en: 'Eternal (∞)', 'pt-BR': 'Eterno (∞)' },
    desc: {
      en: 'Cannot be destroyed, discarded, stolen, rerolled, or sacrificed to Death Penalties.',
      'pt-BR': 'Não pode ser destruído, descartado, roubado, rerolado ou sacrificado na Penalidade de Morte.',
    },
  },
  {
    key: 'souls',
    check: (c) => Boolean(c.souls && c.souls > 0),
    label: { en: 'Soul Value (👻)', 'pt-BR': 'Valor em Almas (👻)' },
    desc: {
      en: 'First player to reach 4 Souls wins immediately via State-Based Check! Epic Bosses grant 2 Souls on 1 card.',
      'pt-BR': 'O primeiro jogador a atingir 4 Almas vence imediatamente por Checagem de Estado! Chefes Épicos dão 2 Almas em 1 carta.',
    },
  },
];

export const CardInspectorModal: React.FC<CardInspectorModalProps> = ({ card, instance, lang, onClose }) => {
  if (!card) return null;
  const notes = ANATOMY_NOTES.filter((n) => n.check(card));

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="parchment-panel rounded-2xl max-w-2xl w-full p-5 sm:p-6 text-[#1a110d] relative max-h-[92vh] overflow-y-auto"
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

        <h3 className="isaac-section-tag text-lg sm:text-xl mb-4 flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[#ffd24c]" />
          {t(UI.cardAnatomyTitle, lang)}
        </h3>

        <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
          <div className="shrink-0">
            <FourSoulsCard cardId={card.id} instance={instance} lang={lang} size="lg" />
          </div>

          <div className="flex-1 space-y-2.5 w-full">
            {notes.map((n) => (
              <div key={n.key} className="parchment-card rounded-xl p-3">
                <div className="font-isaac font-bold text-sm text-[#4a2614] mb-0.5">
                  {t(n.label, lang)}
                </div>
                <p className="text-xs sm:text-sm text-[#2b1b12] leading-relaxed">
                  {t(n.desc, lang)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="fs-btn bg-[#e5b349] text-[#1a110d] px-5 py-2 rounded-xl text-sm"
          >
            {t(UI.close, lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
