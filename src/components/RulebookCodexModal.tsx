import React, { useMemo, useRef, useState } from 'react';
import { Lang } from '../types/game';
import { t, UI } from '../data/i18n';
import {
  EXTENDED_RULEBOOK_CHAPTERS,
  RulebookBlock,
  RulebookChapter,
  RulebookListBlock,
} from '../data/extendedRulebook';
import { EXTENDED_RULEBOOK_CHAPTERS_PT_BR } from '../data/extendedRulebookPtBr';
import { BookOpen, ExternalLink, Search, X } from 'lucide-react';

interface RulebookCodexModalProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

/** Renders inline **bold** and *italic* from verbatim official Extended Rulebook text. */
function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-bold text-[#2b140a]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return (
        <em key={i} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

const RenderList: React.FC<{ list: RulebookListBlock; depth?: number }> = ({ list, depth = 0 }) => {
  const Tag = list.type === 'ol' ? 'ol' : 'ul';
  const listStyle =
    list.type === 'ol'
      ? 'list-decimal pl-5 space-y-1'
      : depth > 0
        ? 'list-[circle] pl-5 mt-1 space-y-1'
        : 'list-disc pl-5 space-y-1';

  return (
    <Tag className={`${listStyle} text-xs sm:text-sm text-[#24160e] leading-relaxed`}>
      {list.items.map((item, idx) => (
        <li key={idx}>
          <span>{renderInline(item.text)}</span>
          {item.sub?.map((subList, sIdx) => (
            <RenderList key={sIdx} list={subList} depth={depth + 1} />
          ))}
        </li>
      ))}
    </Tag>
  );
};

const RenderBlock: React.FC<{ block: RulebookBlock }> = ({ block }) => {
  if (block.type === 'p') {
    return (
      <p className="text-xs sm:text-sm text-[#24160e] leading-relaxed">
        {renderInline(block.text)}
      </p>
    );
  }
  if (block.type === 'ul' || block.type === 'ol') {
    return <RenderList list={block} />;
  }
  if (block.type === 'table') {
    const [header, ...rows] = block.rows;
    return (
      <div className="overflow-x-auto my-2">
        <table className="w-full max-w-md text-xs sm:text-sm border-collapse border-2 border-[#1a110d] bg-[#f7efe4]">
          {header && (
            <thead>
              <tr className="bg-[#c7ae93] text-[#1a110d]">
                {header.map((cell, cIdx) => (
                  <th key={cIdx} className="border border-[#1a110d]/60 px-3 py-1.5 text-left font-bold">
                    {renderInline(cell)}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-[#f7efe4]' : 'bg-[#efe2d1]'}>
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="border border-[#1a110d]/40 px-3 py-1">
                    {renderInline(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
};

function blockMatches(block: RulebookBlock, q: string): boolean {
  if (block.type === 'p') return block.text.toLowerCase().includes(q);
  if (block.type === 'table') {
    return block.rows.some((r) => r.some((c) => c.toLowerCase().includes(q)));
  }
  return block.items.some(
    (it) => it.text.toLowerCase().includes(q) || (it.sub ? it.sub.some((s) => blockMatches(s, q)) : false)
  );
}

export const RulebookCodexModal: React.FC<RulebookCodexModalProps> = ({ open, lang, onClose }) => {
  const [selectedChapterId, setSelectedChapterId] = useState<string>('all');
  const [query, setQuery] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  const chapters = lang === 'pt-BR' ? EXTENDED_RULEBOOK_CHAPTERS_PT_BR : EXTENDED_RULEBOOK_CHAPTERS;

  const filteredChapters = useMemo<RulebookChapter[]>(() => {
    const q = query.trim().toLowerCase();
    return chapters.filter((ch) => {
      if (selectedChapterId !== 'all' && ch.id !== selectedChapterId) return false;
      if (!q) return true;
      if (ch.title.toLowerCase().includes(q)) return true;
      return ch.sections.some(
        (sec) =>
          (sec.title && sec.title.toLowerCase().includes(q)) ||
          sec.blocks.some((b) => blockMatches(b, q))
      );
    }).map((ch) => {
      if (!q || ch.title.toLowerCase().includes(q)) return ch;
      return {
        ...ch,
        sections: ch.sections.filter(
          (sec) =>
            (sec.title && sec.title.toLowerCase().includes(q)) ||
            sec.blocks.some((b) => blockMatches(b, q))
        ),
      };
    });
  }, [chapters, selectedChapterId, query]);

  if (!open) return null;

  const selectChapter = (id: string) => {
    setSelectedChapterId(id);
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/78 backdrop-blur-xs flex items-center justify-center p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        className="parchment-panel rounded-2xl max-w-6xl w-full h-[92vh] flex flex-col overflow-hidden text-[#1a110d]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-3.5 sm:p-4 border-b-3 border-[#1a110d] bg-[#c7ae93] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="w-6 h-6 text-[#5e2a16] shrink-0" />
            <div className="min-w-0">
              <h2 className="isaac-section-tag text-base sm:text-xl leading-tight truncate">
                {lang === 'pt-BR'
                  ? 'Extended Rulebook — Tradução Integral Oficial'
                  : 'Extended Rulebook — Official Original Text'}
              </h2>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-[#3b2517] font-semibold">
                <span>
                  {lang === 'pt-BR'
                    ? 'Tradução integral do texto oficial de'
                    : 'Verbatim original text from'}
                </span>
                <a
                  href="https://foursouls.com/rules/extended-rulebook/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 underline text-[#5e2a16] hover:text-[#1a110d]"
                >
                  foursouls.com/rules/extended-rulebook
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="fs-btn bg-[#d9534f] text-white p-2 rounded-xl shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar + Mobile Chapter Select */}
        <div className="p-3 border-b-2 border-[#1a110d]/30 bg-[#dac5ae] flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#5e4028]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'pt-BR'
                  ? 'Buscar no livro de regras (ex: pilha, prioridade, morte, curar, eterno...)'
                  : 'Search official rulebook text (e.g. heal, stack, priority, death, fizzle...)'
              }
              className="w-full pl-9 pr-3 py-1.5 rounded-xl border-2 border-[#1a110d] bg-[#f7efe4] text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#e5b349]"
            />
          </div>

          <select
            value={selectedChapterId}
            onChange={(e) => selectChapter(e.target.value)}
            className="lg:hidden px-3 py-1.5 rounded-xl border-2 border-[#1a110d] bg-[#f7efe4] text-xs font-isaac font-bold"
            aria-label="Select chapter"
          >
            <option value="all">
              {lang === 'pt-BR'
                ? `Todos os Capítulos (${chapters.length})`
                : `All Chapters (${chapters.length})`}
            </option>
            {chapters.map((ch) => (
              <option key={ch.id} value={ch.id}>
                {ch.title}
              </option>
            ))}
          </select>
        </div>

        {/* Main Split Layout: Desktop Chapter Sidebar + Verbatim Content */}
        <div className="flex-1 flex min-h-0">
          {/* Sidebar TOC (Desktop) */}
          <aside className="hidden lg:flex flex-col w-60 shrink-0 border-r-2 border-[#1a110d]/30 bg-[#d4bea5] overflow-y-auto p-2.5 space-y-1">
            <button
              type="button"
              onClick={() => selectChapter('all')}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg font-isaac font-bold text-xs transition-colors cursor-pointer ${
                selectedChapterId === 'all'
                  ? 'bg-[#241711] text-[#ffd24c]'
                  : 'text-[#2e1c12] hover:bg-black/10'
              }`}
            >
              {lang === 'pt-BR'
                ? `Todos os Capítulos (${chapters.length})`
                : `All Chapters (${chapters.length})`}
            </button>
            <div className="border-t border-[#1a110d]/15 my-1" />
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => selectChapter(ch.id)}
                className={`w-full text-left px-2.5 py-1.5 rounded-lg font-isaac font-bold text-xs transition-colors cursor-pointer ${
                  selectedChapterId === ch.id
                    ? 'bg-[#ffd24c] text-[#1a110d] border border-[#1a110d]'
                    : 'text-[#362216] hover:bg-black/10'
                }`}
              >
                {ch.title}
              </button>
            ))}
          </aside>

          {/* Verbatim Chapters */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
            {filteredChapters.map((chapter) => (
              <article key={chapter.id} className="parchment-card rounded-2xl p-4 sm:p-5 space-y-4">
                <div className="pb-2 border-b-2 border-[#1a110d]/25 flex items-center justify-between gap-2">
                  <h3 className="font-isaac font-bold text-lg sm:text-xl text-[#4a1f14]">
                    {chapter.title}
                  </h3>
                  <span className="px-2 py-0.5 rounded bg-[#2b1f1a] text-[#ffd86b] text-[10px] font-bold uppercase shrink-0">
                    {lang === 'pt-BR' ? 'OFICIAL' : 'OFFICIAL'}
                  </span>
                </div>

                <div className="space-y-4">
                  {chapter.sections.map((section, sIdx) => (
                    <section key={sIdx} className="space-y-2">
                      {section.title && (
                        section.level === 3 ? (
                          <h5 className="font-isaac font-bold text-sm text-[#6b3416] pt-1">
                            {section.title}
                          </h5>
                        ) : (
                          <h4 className="font-isaac font-bold text-base text-[#3b1c0e] pt-1 border-b border-[#1a110d]/15 pb-0.5">
                            {section.title}
                          </h4>
                        )
                      )}
                      {section.blocks.map((block, bIdx) => (
                        <RenderBlock key={bIdx} block={block} />
                      ))}
                    </section>
                  ))}
                </div>
              </article>
            ))}

            {filteredChapters.length === 0 && (
              <div className="text-center py-10 text-sm font-isaac text-[#5e4028]">
                {lang === 'pt-BR'
                  ? 'Nenhum trecho encontrado no Extended Rulebook.'
                  : 'No matching sections found in the Extended Rulebook.'}
              </div>
            )}
          </div>
        </div>

        <div className="p-3 border-t-2 border-[#1a110d]/30 bg-[#c7ae93] flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold text-[#3b2517]">
            {lang === 'pt-BR'
              ? `${chapters.length} capítulos traduzidos integralmente de foursouls.com/rules/extended-rulebook`
              : `${chapters.length} official chapters from foursouls.com/rules/extended-rulebook`}
          </span>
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
