import React from 'react';
import { Lang } from '../types/game';
import { CHAPTERS } from '../data/chapters';
import { t } from '../data/i18n';
import { CheckCircle2, PlayCircle, X } from 'lucide-react';

interface ChapterDrawerProps {
  open: boolean;
  lang: Lang;
  currentChapterIndex: number;
  completedChapters: string[];
  onSelectChapter: (index: number) => void;
  onClose: () => void;
}

const ACT_LABELS: Record<1 | 2 | 3 | 4, { en: string; 'pt-BR': string }> = {
  1: { en: 'Act I — Foundations & Turn Flow', 'pt-BR': 'Ato I — Fundamentos e Estrutura do Turno' },
  2: { en: 'Act II — Combat, Stack & Death', 'pt-BR': 'Ato II — Combate, Pilha e Morte' },
  3: { en: 'Act III — Advanced Card Mechanics', 'pt-BR': 'Ato III — Mecânicas Avançadas de Cartas' },
  4: { en: 'Act IV — Rooms, Bartering & Victory', 'pt-BR': 'Ato IV — Salas, Barganha e Vitória' },
};

export const ChapterDrawer: React.FC<ChapterDrawerProps> = ({
  open,
  lang,
  currentChapterIndex,
  completedChapters,
  onSelectChapter,
  onClose,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex justify-end"
      onClick={onClose}
    >
      <div
        className="parchment-panel w-full max-w-md h-full flex flex-col text-[#1a110d] rounded-l-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 border-b-3 border-[#1a110d] bg-[#c7ae93] flex items-center justify-between">
          <div>
            <h2 className="isaac-section-tag text-lg">
              {lang === 'pt-BR' ? '10 Capítulos Jogáveis' : '10 Playable Chapters'}
            </h2>
            <p className="text-xs font-bold text-[#4a2b17]">
              {completedChapters.length}/{CHAPTERS.length}{' '}
              {lang === 'pt-BR' ? 'concluídos' : 'completed'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="fs-btn bg-[#d9534f] text-white p-1.5 rounded-xl"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
          {([1, 2, 3, 4] as const).map((act) => (
            <div key={act} className="space-y-2">
              <h3 className="font-isaac font-bold text-xs uppercase tracking-wider text-[#6e3a19] px-1">
                {t(ACT_LABELS[act], lang)}
              </h3>
              {CHAPTERS.filter((c) => c.act === act).map((ch) => {
                const idx = CHAPTERS.findIndex((x) => x.id === ch.id);
                const done = completedChapters.includes(ch.id);
                const active = idx === currentChapterIndex;

                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => {
                      onSelectChapter(idx);
                      onClose();
                    }}
                    className={`w-full text-left parchment-card rounded-xl p-3 transition-transform hover:-translate-y-0.5 ${
                      active ? 'ring-3 ring-[#ffd24c] bg-[#f5e7cf]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#1a110d] text-[#ffd24c] font-isaac font-bold text-xs flex items-center justify-center shrink-0">
                          {ch.number}
                        </span>
                        <span className="font-isaac font-bold text-sm leading-tight">
                          {t(ch.title, lang)}
                        </span>
                      </div>
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[#2d8a3e] shrink-0" />
                      ) : (
                        <PlayCircle className="w-5 h-5 text-[#7a5230] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#4a3425] mt-1.5 leading-snug">{t(ch.subtitle, lang)}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {ch.mechanicsCovered.map((m, i) => (
                        <span
                          key={i}
                          className="px-1.5 py-0.5 rounded bg-[#2b1f1a]/12 text-[#3b210e] text-[10px] font-bold"
                        >
                          {t(m, lang)}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
