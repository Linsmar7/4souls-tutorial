import React, { useMemo, useState } from 'react';
import { Lang } from '../types/game';
import { CODEX_CATEGORIES, CODEX_ENTRIES, CodexEntry, t, UI } from '../data/i18n';
import { BookOpen, Search, X } from 'lucide-react';

interface RulebookCodexModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export const RulebookCodexModal: React.FC<RulebookCodexModalProps> = ({ open, lang, onClose }) => {
  const [category, setCategory] = useState<CodexEntry['category'] | 'all'>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODEX_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        t(entry.title, lang).toLowerCase().includes(q) ||
        t(entry.summary, lang).toLowerCase().includes(q) ||
        t(entry.details, lang).toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/78 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="parchment-panel rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden text-[#1a110d]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b-3 border-[#1a110d] bg-[#c7ae93] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-[#5e2a16]" />
            <div>
              <h2 className="isaac-section-tag text-lg sm:text-xl leading-tight">
                {lang === 'pt-BR'
                  ? 'Codex Completo das Regras Estendidas'
                  : 'Complete Extended Rulebook Codex'}
              </h2>
              <p className="text-xs text-[#3b2517] font-semibold">
                {lang === 'pt-BR'
                  ? 'Referência oficial completa de foursouls.com/rules/extended-rulebook'
                  : 'Complete reference from foursouls.com/rules/extended-rulebook'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="fs-btn bg-[#d9534f] text-white p-2 rounded-xl"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 sm:p-4 border-b-2 border-[#1a110d]/30 bg-[#dac5ae] space-y-2.5">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e4028]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'pt-BR'
                  ? 'Buscar regra, keyword, pilha, D6, Solo, Co-op...'
                  : 'Search rule, keyword, stack, D6, Solitaire, Co-op...'
              }
              className="w-full pl-9 pr-3 py-2 rounded-xl border-2 border-[#1a110d] bg-[#f7efe4] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e5b349]"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CODEX_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategory(cat.id)}
                className={`fs-btn px-3 py-1 rounded-lg text-xs ${
                  category === cat.id
                    ? 'bg-[#ffd24c] text-[#1a110d]'
                    : 'bg-[#eadac6] text-[#3b2517]'
                }`}
              >
                {t(cat.label, lang)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {filtered.map((entry) => (
            <div key={entry.id} className="parchment-card rounded-xl p-4">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-isaac font-bold text-base text-[#4a1f14]">
                  {t(entry.title, lang)}
                </h3>
                <span className="px-2 py-0.5 rounded bg-[#2b1f1a] text-[#ffd86b] text-[10px] font-bold uppercase shrink-0">
                  {entry.category.replace('_', ' ')}
                </span>
              </div>
              <p className="text-xs font-bold text-[#6e401e] mb-2">{t(entry.summary, lang)}</p>
              <p className="text-xs sm:text-sm text-[#24160e] whitespace-pre-line leading-relaxed">
                {t(entry.details, lang)}
              </p>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-sm font-isaac text-[#5e4028]">
              {lang === 'pt-BR' ? 'Nenhuma regra encontrada.' : 'No matching rules found.'}
            </div>
          )}
        </div>

        <div className="p-3 border-t-2 border-[#1a110d]/30 bg-[#c7ae93] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="fs-btn bg-[#e5b349] text-[#1a110d] px-5 py-1.5 rounded-xl text-sm"
          >
            {t(UI.close, lang)}
          </button>
        </div>
      </div>
    </div>
  );
};
